'use strict';

const { historyKey, changedClosedDays, syncDailyHistory, storeLiveHistory } = require('./lib/daily-history');
const { publishPeriods, publishMonthlyArchive } = require('./lib/period-totals');
const MeasurementCache = require('./lib/measurement-cache');
const SnapshotPublisher = require('./lib/snapshot');
const PollSchedule = require('./lib/poll-schedule');
const utils = require('@iobroker/adapter-core');
const accumulate = require('./lib/consumption');
const { meterOverlap, measuredPower, roomContributions, meterLinkChoices, prefillMeterLinks } = require('./lib/meter-overlap');
const readDevices = require('./lib/sources');
const { detectedMeters, formatMeterCatalog, formatCatalogUnavailable, mergeDetectedMeters } = require('./lib/meter-catalog');
const energyInsights = require('./lib/energy-insights');
const costManager = require('./lib/cost-manager');
const { priceSnapshot, normalizePriceFeed, normalizeEnergyCharts, marketFeed } = require('./lib/prices');
const { version } = require('./package.json');
const { instanceObjects } = require('./io-package.json');

const priceRetryMs = 60_000;
const priceRefreshMs = 900_000;

const historyStates = {
    power: ['Current power', 'value.power', 'W'],
    todayEnergy: ['Energy today', 'value', 'kWh'],
    todayCost: ['Recorded variable cost today', 'value', 'EUR'],
};

const states = {
    snapshot: ['Energy snapshot', 'string', 'json'],
    snapshotLive: ['Compact dashboard update', 'string', 'json'],
    todayEnergy: ['Energy today', 'number', 'value', 'kWh'],
    todayCost: ['Recorded variable cost today', 'number', 'value', 'EUR'],
    currentMarketPrice: ['Current market price', 'number', 'value', 'ct/kWh'],
    currentGrossPrice: ['Current gross energy rate', 'number', 'value', 'ct/kWh'],
    houseMeterEnergy: ['Main meter reading', 'number', 'value', 'kWh'],
    totalPower: ['Measured power', 'number', 'value.power', 'W'],
    consumption: ['Daily consumption ledger', 'string', 'json'],
    costSummary: ['Cost manager summary', 'string', 'json'],
    'info.marketPriceAvailable': ['Market price source available', 'boolean', 'indicator'],
    energyInsights: ['Energy insights for scripts', 'string', 'json'],
    displayPower: ['Current power', 'string', 'text'],
    displayToday: ['Consumption today', 'string', 'text'],
    displayMarket: ['Market price', 'string', 'text'],
    displayTariff: ['Contract tariff', 'string', 'text'],
    displayCost: ['Recorded variable cost', 'string', 'text'],
};

class EnergyManager extends utils.Adapter {
    constructor(options = {}) {
        super({ ...options, name: 'hotwin-energy-manager' });
        this.measurements = new MeasurementCache(this);
        this.snapshots = new SnapshotPublisher();
        this.pollSchedule = new PollSchedule(this, () => { this.pending = this.poll(); });
        this.on('objectChange', id => {
            this.measurements.invalidate(id);
            this.pollSchedule.objectChanged(id);
        });
        this.on('stateChange', (id, state) => this.measurements.update(id, state));
        this.catalogCache = new Map();
        this.on('message', message => void this.onConfigMessage(message));
        this.on('ready', () => {
            this.pending = this.start().catch(error => this.log.error(String(error)));
        });
        this.on('unload', callback => void this.unloadAdapter().finally(callback));
    }

    getDetectedMeters(brand) {
        const time = Date.now();
        let entry = this.catalogCache.get(brand);
        if (!entry || time >= entry.until) {
            entry = { until: time + 60_000, result: detectedMeters(this, brand, this.catalogDevices || [])
                .catch(() => null) };
            this.catalogCache.set(brand, entry);
        }
        return entry.result;
    }

    async onConfigMessage(message) {
        if (!message?.callback) return;
        const reply = result => this.sendTo(message.from, message.command, result, message.callback);
        if (message.command === 'getSnapshot') {
            reply(this.latestSnapshot || null);
            return;
        }
        if (message.command === 'listLinkableMeters') reply(this.linkableMeters || []);
        if (message.command === 'listMeterIdentity') reply(this.meterIdentity || []);
        if (message.command === 'listIncludedPowerIds') reply(this.includedPowerIds || []);
        if (message.command === 'prefillMeterLinks') {
            if (this.catalogDevices && Array.isArray(message.message?.rows)) {
                const catalog = await Promise.all(['shelly', 'tuya', 'zigbee'].map(brand => this.getDetectedMeters(brand)));
                const selections = Array.isArray(message.message.selections) ? message.message.selections : [];
                reply({ native: {
                    meterOverlaps: prefillMeterLinks(this.catalogDevices, message.message.rows),
                    detectedMeterSelections: mergeDetectedMeters(catalog.flatMap(rows => rows || []), selections),
                } });
            } else {
                reply({});
            }
            return;
        }
        if (message.command !== 'meterCatalog') return;
        const { brand } = message.message ?? {};
        if (!['shelly', 'tuya', 'zigbee'].includes(brand)) return;
        const rows = await this.getDetectedMeters(brand);
        reply(rows ? formatMeterCatalog(rows, this.language) : formatCatalogUnavailable(this.language));
    }

    async start() {
        for (const { _id, ...definition } of instanceObjects) {
            await this.setObjectNotExistsAsync(_id, definition);
        }
        for (const [id, [name, type, role, unit]] of Object.entries(states)) {
            await this.setObjectNotExistsAsync(id, {
                type: 'state', common: { name, type, role, ...(unit && { unit }), read: true, write: false }, native: {},
            });
        }
        // Fail closed on damaged history or a failed database read.
        // Leave the original state untouched and mark the instance disconnected.
        await this.clearStatus();
        if (!this.language) {
            const sysConfig = await this.getForeignObjectAsync('system.config').catch(() => null);
            if (sysConfig?.common?.language) this.language = sysConfig.common.language;
        }
        this.ledger = accumulate.parseLedger((await this.getStateAsync('consumption'))?.val);
        this.persistedLedger = this.ledger;
        for (const id of ['devices', 'rooms']) {
            await this.setObjectNotExistsAsync(id, { type: 'folder', common: { name: id }, native: {} });
        }
        const oldChannels = await this.getObjectViewAsync('system', 'channel', {
            startkey: this.namespace + '.', endkey: this.namespace + '.\u9999',
        });
        this.historyObjects = new Map(oldChannels.rows
            .map(row => row.id.slice(this.namespace.length + 1))
            .filter(id => /^(devices|rooms)\.[a-f0-9]{24}$/.test(id))
            .map(id => [id, null]));
        if (!this.stopping) await this.poll();
    }

    async poll() {
        try {
            await this.collect();
            if (!this.stopping) await this.setStateChangedAsync('info.connection', true, true);
        } catch (error) {
            if (!this.stopping) {
                this.log.warn(String(error));
                await this.setStateChangedAsync('info.connection', false, true).catch(() => {});
            }
        } finally {
            this.pollSchedule.finished();
        }
    }

    async unloadAdapter() {
        this.stopping = true;
        this.pollSchedule.stop();
        this.priceRequest?.abort();
        await this.pending;
        if (this.ledger) {
            await accumulate.writeLedger(this, this.persistedLedger, this.ledger, { force: true }).catch(() => {});
        }
        await this.dailyHistoryTask;
        await this.liveHistoryTask;
        this.measurements.begin();
        await this.measurements.finish().catch(() => {});
        await this.clearStatus().catch(() => {});
    }

    async clearStatus() {
        await Promise.all(['info.connection', 'info.awattarAvailable', 'info.marketPriceAvailable'].map(id => this.setStateAsync(id, false, true)));
    }

    async readExternalPrices() {
        const id = this.config.marketPriceStateId?.trim();
        if (!id) return { status: 'notConfigured', prices: [] };
        try {
            const state = await this.getForeignStateAsync(id);
            if (!state) return { status: 'missing', prices: [] };
            if (state.q) return { status: 'unavailable', prices: [] };
            if (typeof state.val !== 'string') return { status: 'invalid', prices: [] };
            const prices = normalizePriceFeed(JSON.parse(state.val));
            return { status: prices.length ? 'ready' : 'invalid', prices };
        } catch (error) {
            return { status: error instanceof SyntaxError ? 'invalid' : 'unavailable', prices: [] };
        }
    }

    async refreshPrices(provider) {
        if (this.stopping || Date.now() < (this.nextPricePoll || 0)) return;
        this.priceRequest = new AbortController();
        const timeout = this.setTimeout(() => this.priceRequest?.abort(), 5000);
        try {
            const response = await fetch(provider.url, { signal: this.priceRequest.signal });
            if (!response.ok) throw Error('HTTP ' + response.status);
            const payload = await response.json();
            const prices = provider.zone ? normalizeEnergyCharts(payload, provider.zone) : normalizePriceFeed(payload);
            if (prices.length === 0) throw Error('No valid price intervals');
            this.prices = prices;
            this.priceRetryDelay = priceRetryMs;
            this.nextPricePoll = Date.now() + priceRefreshMs;
        } catch (error) {
            const delay = this.priceRetryDelay ?? priceRetryMs;
            this.nextPricePoll = Date.now() + delay;
            this.priceRetryDelay = Math.min(delay * 2, priceRefreshMs);
            if (!this.stopping) this.log.warn(provider.name + ': ' + error.message);
        } finally {
            this.clearTimeout(timeout);
            this.priceRequest = null;
        }
    }

    roomEnergyTotals(day) {
        const roomTotals = new Map();
        for (const entry of Object.values(day)) {
            for (const [room, part] of roomContributions(entry)) {
                const totals = roomTotals.get(room) || { energy: 0, cost: null };
                totals.energy += part.kWh;
                if (part.pricedKWh > 0) totals.cost = (totals.cost ?? 0) + part.costEUR;
                roomTotals.set(room, totals);
            }
        }

        return roomTotals;
    }

    async publishHistory(devices, rooms, ledger, roomTotals) {
        const day = ledger.deviceDays[ledger.day] || {};
        const entries = new Map();
        for (const device of devices) {
            const key = device.aliasKey || device.id;
            const entry = day[key];
            entries.set('devices.' + historyKey(key), {
                name: device.name,
                values: [device.powerW, entry?.kWh, entry?.pricedKWh > 0 ? entry.costEUR : null],
            });
        }
        for (const key of new Set([...rooms.keys(), ...roomTotals.keys()])) {
            const room = rooms.get(key);
            const totals = roomTotals.get(key);
            entries.set('rooms.' + historyKey(key), {
                name: key || 'Unassigned',
                values: [room?.powerW ?? (room ? null : 0), totals?.energy, totals?.cost],
            });
        }

        const known = this.historyObjects ??= new Map();
        const values = {};
        for (const [id, entry] of entries) {
            if (known.get(id) !== entry.name) {
                await this.setObjectNotExistsAsync(id, { type: 'channel', common: { name: entry.name }, native: {} });
                await this.extendObjectAsync(id, { common: { name: entry.name } });
                for (const [state, [name, role, unit]] of Object.entries(historyStates)) {
                    await this.setObjectNotExistsAsync(id + '.' + state, {
                        type: 'state', common: { name, type: 'number', role, unit, read: true, write: false }, native: {},
                    });
                }
                known.set(id, entry.name);
            }
            await Promise.all(Object.keys(historyStates).map((state, index) => {
                const stateId = id + '.' + state;
                values[stateId] = entry.values[index] ?? null;
                return this.setStateChangedAsync(stateId, values[stateId], true);
            }));
        }
        for (const id of known.keys()) {
            if (entries.has(id)) continue;
            await Promise.all(Object.keys(historyStates).map(state => {
                const stateId = id + '.' + state;
                values[stateId] = null;
                return this.setStateChangedAsync(stateId, null, true);
            }));
            known.delete(id);
        }
        return values;
    }

    scheduleDailyHistory(ledger, target) {
        if (this.stopping || this.dailyHistoryTask || Date.now() < (this.nextHistoryAttempt || 0)) return;
        const previous = this.archivedHistory?.target === target ? this.archivedHistory : null;
        const dates = changedClosedDays(previous, ledger);
        if (!dates.length) return;
        this.nextHistoryAttempt = Date.now() + 300000;
        this.dailyHistoryTask = syncDailyHistory(this, ledger, target, dates)
            .then(synced => {
                if (synced) this.archivedHistory = { target, day: ledger.day, days: ledger.days, deviceDays: ledger.deviceDays };
            })
            .catch(error => this.log.warn('Daily storage: ' + error.message))
            .finally(() => { this.dailyHistoryTask = null; });
    }

    async collect() {
        const externalPrices = this.config.marketPriceSource === 'state';
        const provider = marketFeed(this.config.marketPriceSource, Date.now());
        if (!externalPrices) await this.refreshPrices(provider);
        const externalFeed = externalPrices ? await this.readExternalPrices() : null;
        const feed = externalFeed ? externalFeed.prices : this.prices;
        if (this.stopping) return;
        const now = Date.now();
        if (accumulate.isReplay(this.ledger, now)) return;
        const { prices, currentPrice, marketCt, tariffCt, contract } = priceSnapshot(this.config, feed, now);
        const marketSource = {
            external: externalPrices,
            ...(!externalPrices && { name: provider.name }),
            status: externalFeed && externalFeed.status !== 'ready' ? externalFeed.status : currentPrice ? 'ready' : 'noInterval',
            availableUntil: feed?.at(-1)?.end_timestamp ?? null,
        };
        await Promise.all([
            this.setStateChangedAsync('info.awattarAvailable', !externalPrices && !provider.zone && Boolean(currentPrice), true),
            this.setStateChangedAsync('info.marketPriceAvailable', Boolean(currentPrice), true),
        ]);
        this.measurements.begin();
        const includedPowerIds = new Set();
        const identities = [];
        const [rawDevices, meter, solar] = await Promise.all([
            readDevices(this.measurements, includedPowerIds, identities),
            readDevices.readHouseMeter(this.measurements),
            readDevices.readSolar(this.measurements),
        ]);
        if (this.stopping) return;
        this.includedPowerIds = [...includedPowerIds];
        this.meterIdentity = identities;
        this.catalogDevices = rawDevices.map(({ name, room, exclude, powerId, meterId }) => ({ name, room, exclude, powerId, meterId }));
        this.linkableMeters = meterLinkChoices(rawDevices, [
            ...(Array.isArray(this.config.meterOverlaps) ? this.config.meterOverlaps : []),
            ...(Array.isArray(this.config.meterDeviceNames) ? this.config.meterDeviceNames : [])
                .map(row => ({ upstreamId: row?.meterId })),
        ]);
        const overlap = meterOverlap(rawDevices, this.config.meterOverlaps);
        const overlapReady = !overlap.invalid.size && ![...overlap.parents.values()].includes(null);
        const difference = meter && this.config.compareHousePower === true && overlapReady
            ? await readDevices.unassignedPower(this.measurements, meter,
                rawDevices.filter(device => !overlap.parents.has(device.id)), Date.now()) : null;
        await this.measurements.finish();
        const houseMeter = difference ? { ...meter, ...difference } : meter;
        if (this.stopping) return;
        const { devices, rooms, totalPower } = measuredPower(rawDevices, overlap, Date.now());
        const ledger = accumulate(this.ledger, devices, now, tariffCt, 'Europe/Berlin',
            currentPrice?.start_timestamp ?? null, currentPrice?.end_timestamp ?? null, overlap);
        const priceHistory = new Map(Object.entries(this.ledger?.priceHistory || {}));
        for (const item of prices) {
            const key = String(item.start_timestamp);
            if (item.end_timestamp > now || !priceHistory.has(key)) priceHistory.set(key, item);
        }
        const cutoff = now - 7 * 86400000;
        ledger.priceHistory = Object.fromEntries([...priceHistory].filter(([, item]) => item.end_timestamp > cutoff));
        if (await accumulate.writeLedger(this, this.persistedLedger, ledger, { minIntervalMs: 5 * 60 * 1000 })) {
            this.persistedLedger = ledger;
        }
        this.ledger = ledger;
        const today = ledger.days[ledger.day];
        const show = (value, unit) => Number.isFinite(value) ? value.toFixed(2) + ' ' + unit : '–';
        const costs = costManager(ledger, contract, now, this.config);
        const insights = energyInsights(ledger, prices, now);
        await publishPeriods(this, ledger);
        const monthlyArchive = await publishMonthlyArchive(this, ledger);
        const display = {
            todayEnergy: accumulate.recordedKWh(ledger, ledger.day),
            todayCost: today.pricedKWh > 0 ? today.costEUR : null,
            currentMarketPrice: marketCt,
            currentGrossPrice: tariffCt,
            houseMeterEnergy: houseMeter?.energyKWh ?? null,
            energyInsights: JSON.stringify(insights),
            costSummary: JSON.stringify(costs),
            displayPower: Math.abs(totalPower) >= 1000 ? show(totalPower / 1000, 'kW') : show(totalPower, 'W'),
            displayToday: show(accumulate.recordedKWh(ledger, ledger.day), 'kWh'),
            displayMarket: show(marketCt, 'ct/kWh'),
            displayTariff: show(tariffCt, 'ct/kWh'),
            displayCost: today.pricedKWh > 0 ? show(today.costEUR, 'EUR') : '–',
            totalPower,
        };
        const roomTotals = this.roomEnergyTotals(ledger.deviceDays[ledger.day] || {});
        const dashboardRooms = [...new Set([...rooms.keys(), ...roomTotals.keys()])].map(name => ({
            ...(rooms.get(name) || { name, devices: 0, powerW: 0 }),
            todayEnergy: roomTotals.get(name)?.energy ?? null,
        }));
        const rawPersons = Number(this.config.householdPersons);
        const householdPersons = Number.isInteger(rawPersons) && rawPersons >= 1 && rawPersons <= 20 ? rawPersons : null;
        const snapshot = { ts: now, version, language: this.language || 'en', devices: accumulate.withMeterDiagnostics(devices, ledger),
            houseMeter, solar, totalPower, marketSource, marketCt, tariffCt, currentPrice, householdPersons,
            prices: prices.filter(item => item.end_timestamp > now), insights, costs,
            monthlyArchive, daily: ledger.days, deviceDays: ledger.deviceDays, hourly: ledger.hourly,
            priceHistory: Object.values(ledger.priceHistory), contract, rooms: dashboardRooms };
        this.latestSnapshot = snapshot;
        await Promise.all([
            this.snapshots.write(this, snapshot),
            ...Object.entries(display).map(([id, value]) => this.setStateChangedAsync(id, value, true)),
        ]);
        const liveValues = await this.publishHistory(devices, rooms, ledger, roomTotals);
        const target = Object.hasOwn(this.config, 'storageInstance') ? this.config.storageInstance : 'history.0';
        if (typeof target !== 'string' || !/^(history|influxdb|sql)\.\d+$/.test(target) || this.stopping) return;
        this.scheduleDailyHistory(ledger, target);
        if (!this.liveHistoryTask) {
            this.liveHistoryTask = storeLiveHistory(this, target, now, {
                totalPower, todayEnergy: display.todayEnergy, todayCost: display.todayCost, ...liveValues,
            }).catch(error => this.log.warn('Live storage: ' + error.message))
                .finally(() => { this.liveHistoryTask = null; });
        }
    }
}

if (require.main === module) new EnergyManager();
else module.exports = options => new EnergyManager(options);

'use strict';

const { historyKey, syncDailyHistory } = require('./lib/daily-history');
const { publishChanged, due } = require('./lib/state-publisher');
const { publishPeriods, publishMonthlyArchive, monthlyTotalEnergy } = require('./lib/period-totals');
const { selectPower, recordLoad, loadView, recordPhases, phaseView } = require('./lib/load-analysis');
const MeasurementCache = require('./lib/measurement-cache');
const utils = require('@iobroker/adapter-core');
const accumulate = require('./lib/consumption');
const readDevices = require('./lib/sources');
const energyInsights = require('./lib/energy-insights');
const costManager = require('./lib/cost-manager');
const { priceSnapshot, normalizePriceFeed, normalizeEnergyCharts, marketFeed } = require('./lib/prices');
const { version } = require('./package.json');
const { checkUpdate } = require('./lib/update-check');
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
    todayEnergy: ['Energy today', 'number', 'value', 'kWh'],
    todayCost: ['Recorded variable cost today', 'number', 'value', 'EUR'],
    currentMarketPrice: ['Current market price', 'number', 'value', 'ct/kWh'],
    currentGrossPrice: ['Current gross energy rate', 'number', 'value', 'ct/kWh'],
    houseMeterEnergy: ['Main meter reading', 'number', 'value', 'kWh'],
    houseMeterToday: ['Recorded main meter consumption today', 'number', 'value', 'kWh'],
    unassignedPower: ['Unassigned power', 'number', 'value.power', 'W'],
    unassignedToday: ['Compared unassigned energy today', 'number', 'value', 'kWh'],
    unassignedTodayCost: ['Recorded variable cost of compared unassigned energy today', 'number', 'value', 'EUR'],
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
        this.on('objectChange', id => this.measurements.invalidate(id));
        this.on('stateChange', (id, state) => this.measurements.update(id, state));
        this.on('ready', () => {
            this.pending = this.start().catch(error => this.log.error(String(error)));
        });
        this.on('unload', callback => void this.unloadAdapter().finally(callback));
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
        try {
            this.ledger = JSON.parse((await this.getStateAsync('consumption'))?.val || 'null');
        } catch {
            this.ledger = null;
        }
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
        await this.clearStatus();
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
            if (!this.stopping) {
                this.timer = this.setTimeout(() => {
                    this.timer = null;
                    this.pending = this.poll();
                }, 30000);
            }
        }
    }

    async unloadAdapter() {
        this.stopping = true;
        if (this.timer) this.clearTimeout(this.timer);
        this.priceRequest?.abort();
        this.updateRequest?.abort();
        await this.pending;
        await this.dailyHistoryTask;
        await this.updateTask;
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

    async publishHistory(devices, rooms, ledger) {
        const day = ledger.deviceDays[ledger.day] || {};
        const roomTotals = new Map();
        for (const entry of Object.values(day)) {
            const totals = roomTotals.get(entry.room) || { energy: 0, cost: null };
            totals.energy += entry.kWh;
            if (entry.pricedKWh > 0) totals.cost = (totals.cost ?? 0) + entry.costEUR;
            roomTotals.set(entry.room, totals);
        }

        const entries = new Map();
        for (const device of devices) {
            const key = device.aliasKey || device.id;
            const entry = day[key];
            entries.set('devices.' + historyKey(key), {
                name: device.name,
                values: [device.powerW, entry?.kWh, entry?.pricedKWh > 0 ? entry.costEUR : null],
            });
        }
        for (const [key, room] of rooms) {
            const totals = roomTotals.get(key);
            entries.set('rooms.' + historyKey(key), {
                name: room.name || 'Unassigned',
                values: [room.powerW, totals?.energy, totals?.cost],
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
                return publishChanged(this, stateId, values[stateId]);
            }));
        }
        for (const id of known.keys()) {
            if (entries.has(id)) continue;
            await Promise.all(Object.keys(historyStates).map(state => {
                const stateId = id + '.' + state;
                values[stateId] = null;
                return publishChanged(this, stateId, null);
            }));
            known.delete(id);
        }
        return values;
    }

    scheduleDailyHistory(ledger, target) {
        if (this.stopping || this.dailyHistoryTask || this.archivedDay === ledger.day ||
            Date.now() < (this.nextHistoryAttempt || 0)) return;
        this.nextHistoryAttempt = Date.now() + 300000;
        this.dailyHistoryTask = syncDailyHistory(this, ledger, target)
            .then(synced => {
                if (synced) this.archivedDay = ledger.day;
            })
            .catch(error => this.log.warn('Daily storage: ' + error.message))
            .finally(() => { this.dailyHistoryTask = null; });
    }

    refreshUpdateStatus() {
        if (this.stopping || this.updateTask || Date.now() < (this.nextUpdatePoll || 0)) return;
        this.updateRequest = new AbortController();
        const timeout = this.setTimeout(() => this.updateRequest?.abort(), 4000);
        // Keep the registry check independent of the measurement cycle.
        this.updateTask = checkUpdate(version, this.updateRequest.signal).then(result => {
            this.availableUpdate = result;
        }).finally(() => {
            this.clearTimeout(timeout);
            this.updateRequest = null;
            this.updateTask = null;
            this.nextUpdatePoll = Date.now() + 6 * 3600000;
        });
    }

    async collect() {
        this.refreshUpdateStatus();
        const externalPrices = this.config.marketPriceSource === 'state';
        const provider = marketFeed(this.config.marketPriceSource, Date.now());
        if (!externalPrices) await this.refreshPrices(provider);
        const externalFeed = externalPrices ? await this.readExternalPrices() : null;
        const feed = externalFeed ? externalFeed.prices : this.prices;
        if (this.stopping) return;
        const now = Date.now();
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
        const [devices, meter, solar, phases] = await Promise.all([
            readDevices(this.measurements),
            readDevices.readHouseMeter(this.measurements),
            readDevices.readSolar(this.measurements),
            readDevices.readPhasePower(this.measurements),
        ]);
        if (this.stopping) return;
        const difference = meter && this.config.compareHousePower === true
            ? await readDevices.unassignedPower(this.measurements, meter, devices, Date.now()) : null;
        await this.measurements.finish();
        const houseMeter = difference ? { ...meter, ...difference } : meter;
        if (this.stopping) return;
        const rooms = new Map();
        let totalPower = null;
        for (const device of devices) {
            const room = rooms.get(device.room) || { name: device.room, devices: 0, powerW: null };
            room.devices++;
            if (!device.exclude && Number.isFinite(device.powerW)) {
                totalPower = (totalPower || 0) + device.powerW;
                room.powerW = (room.powerW || 0) + device.powerW;
            }
            rooms.set(device.room, room);
        }
        const collectedAt = Date.now();
        const accountFromHouse = this.config.compareHousePower === true && Boolean(this.config.houseEnergyId);
        const accountingMeter = accountFromHouse ? { meterId: this.config.houseEnergyId,
            energyKWh: meter?.energyKWh, energyTs: meter?.energyTs, maxPowerW: this.config.houseMaxPowerW } : null;
        const rateValid = currentPrice && currentPrice.start_timestamp <= collectedAt && collectedAt < currentPrice.end_timestamp;
        const ledger = accumulate(this.ledger, devices, collectedAt, rateValid ? tariffCt : null, 'Europe/Berlin',
            rateValid ? currentPrice.start_timestamp : null, rateValid ? currentPrice.end_timestamp : null, accountingMeter);
        ledger.loadAnalysis = recordLoad(this.ledger?.loadAnalysis, selectPower(this.config, meter, devices, collectedAt), collectedAt);
        ledger.phaseAnalysis = recordPhases(this.ledger?.phaseAnalysis, phases, collectedAt);
        const priceHistory = new Map(Object.entries(this.ledger?.priceHistory || {}));
        for (const item of prices) {
            const key = String(item.start_timestamp);
            if (item.end_timestamp > now || !priceHistory.has(key)) priceHistory.set(key, item);
        }
        const cutoff = now - 7 * 86400000;
        ledger.priceHistory = Object.fromEntries([...priceHistory].filter(([, item]) => item.end_timestamp > cutoff));
        const ledgerJson = JSON.stringify(ledger);
        await this.setStateAsync('consumption', ledgerJson, true);
        this.ledger = ledger;
        const today = ledger.days[ledger.day];
        const show = (value, unit) => Number.isFinite(value) ? value.toFixed(2) + ' ' + unit : '–';
        const costs = costManager(ledger, contract, now);
        const insights = energyInsights(ledger, prices, now);
        // Period and archive states do not need a full historical scan on every live measurement.
        if (due(this.periodPublication, collectedAt, 60000, ledger.day)) {
            await publishPeriods(this, ledger);
            this.periodPublication = { ts: collectedAt, day: ledger.day };
        }
        if (due(this.archivePublication, collectedAt, 300000, ledger.day)) {
            this.dashboardArchive = await publishMonthlyArchive(this, ledger);
            this.archivePublication = { ts: collectedAt, day: ledger.day };
        }
        const monthlyArchive = this.dashboardArchive || {};
        const display = {
            todayEnergy: accumulate.recordedKWh(ledger, ledger.day),
            todayCost: today.pricedKWh > 0 ? today.costEUR : null,
            currentMarketPrice: marketCt,
            currentGrossPrice: tariffCt,
            houseMeterEnergy: houseMeter?.energyKWh ?? null,
            houseMeterToday: accountFromHouse ? today.houseKWh ?? null : null,
            unassignedPower: difference?.unassignedW ?? null,
            unassignedToday: accountFromHouse ? today.unassignedKWh ?? null : null,
            unassignedTodayCost: accountFromHouse && today.unassignedPricedKWh > 0 ? today.unassignedCostEUR : null,
            energyInsights: JSON.stringify(insights),
            costSummary: JSON.stringify(costs),
            displayPower: Math.abs(totalPower) >= 1000 ? show(totalPower / 1000, 'kW') : show(totalPower, 'W'),
            displayToday: show(accumulate.recordedKWh(ledger, ledger.day), 'kWh'),
            displayMarket: show(marketCt, 'ct/kWh'),
            displayTariff: show(tariffCt, 'ct/kWh'),
            displayCost: today.pricedKWh > 0 ? show(today.costEUR, 'EUR') : '–',
            totalPower,
        };
        // Keep the existing snapshot schema for Admin, Web and external scripts. Publish once per minute.
        if (due(this.snapshotPublication, collectedAt, 60000, ledger.day)) {
            const fullSnapshot = JSON.stringify({ ts: collectedAt, version, update: this.availableUpdate ?? null, devices, houseMeter, solar, totalPower, houseAccounting: accountFromHouse, marketSource, marketCt, tariffCt, currentPrice,
                prices: prices.filter(item => item.end_timestamp > now),
                insights, costs,
                diagnostics: {
                    ledgerBytes: Buffer.byteLength(ledgerJson),
                    pendingMeters: Object.values(ledger.meters).filter(item => item.pendingReset || item.recoveryPending || item.pendingJump).length,
                    storageTarget: Object.hasOwn(this.config, 'storageInstance') ? this.config.storageInstance : 'history.0',
                    lastDailySync: this.archivedDay || null,
                },
                dashboardView: {
                    defaultMode: this.config.dashboardDefaultMode === 'compact' ? 'compact' : 'normal',
                    panels: Object.fromEntries(["meterSummary","deviceSummaryPanel","priceSummaryPanel","solarSection","energyInsights","flowPanel","hourPanel","weekCostPanel","priceHistoryPanel","deviceGroups","roomCards","statisticsPanel","analysisPanel","priceTablePanel","costCards","costProjectionPanel","costSevenPanel","energySevenPanel","budgetPanel","deviceComparisonPanel","paybackPanel","exportPanel","contractCards","contractForm","updatesPanel"].map(id => {
                        const mode = this.config['dashboardView_' + id];
                        return [id, ['normal', 'compact', 'hidden'].includes(mode) ? mode : 'inherit'];
                    })),
                },
                monthlyArchive, analysisMonthly: monthlyTotalEnergy(this, collectedAt), loadAnalysis: loadView(ledger.loadAnalysis), phaseAnalysis: phaseView(ledger.phaseAnalysis), phasePower: Object.fromEntries(Object.entries(phases).map(([key, item]) => [key, { value: item.value, ts: item.ts }])), daily: ledger.days, deviceDays: ledger.deviceDays, hourly: ledger.hourly,
                priceHistory: Object.values(ledger.priceHistory), contract, rooms: [...rooms.values()] });
            await this.setStateAsync('snapshot', fullSnapshot, true);
            this.snapshotPublication = { ts: collectedAt, day: ledger.day };
        }
        await Promise.all(Object.entries(display).map(([id, value]) => publishChanged(this, id, value)));
        await this.publishHistory(devices, rooms, ledger);
        const target = Object.hasOwn(this.config, 'storageInstance') ? this.config.storageInstance : 'history.0';
        if (typeof target !== 'string' || !/^(history|influxdb|sql)\.\d+$/.test(target) || this.stopping) return;
        this.scheduleDailyHistory(ledger, target);
    }
}

if (require.main === module) new EnergyManager();
else module.exports = options => new EnergyManager(options);

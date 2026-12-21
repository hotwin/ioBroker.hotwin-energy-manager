'use strict';

const { roomContributions } = require('./meter-overlap');
const { createHash } = require('node:crypto');
const { recordedKWh } = require('./consumption');

const fields = {
    energy: { name: 'Daily energy', unit: 'kWh' },
    cost: { name: 'Recorded variable cost per day', unit: 'EUR' },
};

function historyKey(key) {
    return createHash('sha256').update(key).digest('hex').slice(0, 24);
}

// Accumulation replaces an entry only when it recalculates that date. Keep the
// last exported maps by reference so unchanged polls do not rebuild history.
function changedClosedDays(previous, ledger) {
    return Object.keys(ledger.days).filter(date => date < ledger.day && (
        !previous || date >= previous.day || previous.days[date] !== ledger.days[date] ||
        previous.deviceDays?.[date] !== ledger.deviceDays?.[date]
    ));
}

function dailySeries(ledger, dates) {
    const series = new Map();
    function add(channel, name, metric, ts, value) {
        if (!Number.isFinite(value)) return;
        const id = channel + '.' + metric;
        if (!series.has(id)) series.set(id, { channel, name, metric, points: [] });
        series.get(id).points.push({ ts, val: value, ack: true });
    }

    for (const date of [...dates].sort()) {
        if (date >= ledger.day || !/^\d{4}-\d{2}-\d{2}$/.test(date)) continue;
        // Noon UTC stays within the recorded Berlin calendar day year-round.
        const ts = Date.parse(date + 'T12:00:00Z');
        if (!Number.isFinite(ts) || new Date(ts).toISOString().slice(0, 10) !== date) continue;
        const total = ledger.days[date];
        add('daily.total', 'Total', 'energy', ts, recordedKWh(ledger, date));
        if (total?.pricedKWh > 0) add('daily.total', 'Total', 'cost', ts, total.costEUR);

        const rooms = new Map();
        for (const [key, device] of Object.entries(ledger.deviceDays?.[date] || {})) {
            if (!device || !Number.isFinite(device.kWh)) continue;
            const channel = 'daily.devices.' + historyKey(key);
            const name = device.name || key;
            add(channel, name, 'energy', ts, device.kWh);
            const cost = device.pricedKWh > 0 && Number.isFinite(device.costEUR) ? device.costEUR : null;
            add(channel, name, 'cost', ts, cost);

            for (const [name, part] of roomContributions(device)) {
                const roomCost = part.pricedKWh > 0 && Number.isFinite(part.costEUR) ? part.costEUR : null;
                const totals = rooms.get(name) || { energy: 0, cost: null };
                totals.energy += part.kWh;
                if (roomCost !== null) totals.cost = (totals.cost ?? 0) + roomCost;
                rooms.set(name, totals);
            }
        }
        for (const [room, totals] of rooms) {
            const channel = 'daily.rooms.' + historyKey(room);
            add(channel, room || 'Unassigned', 'energy', ts, totals.energy);
            add(channel, room || 'Unassigned', 'cost', ts, totals.cost);
        }
    }
    return series;
}

async function syncDailyHistory(adapter, ledger, target, dates = changedClosedDays(null, ledger)) {
    if ((await adapter.getForeignStateAsync('system.adapter.' + target + '.alive'))?.val !== true) return false;
    const series = dailySeries(ledger, dates);
    if (!series.size) return true;
    for (const id of ['daily', 'daily.devices', 'daily.rooms']) {
        await adapter.setObjectNotExistsAsync(id, { type: 'folder', common: { name: id.split('.').at(-1) }, native: {} });
    }
    let supportsUpdate;
    let unsupported;
    for (const [id, { channel, name, metric, points }] of series) {
        if (adapter.stopping) return false;
        await adapter.setObjectNotExistsAsync(channel, { type: 'channel', common: { name }, native: {} });
        await adapter.setObjectNotExistsAsync(id, {
            type: 'state', common: { ...fields[metric], type: 'number', role: 'value', read: true, write: false }, native: {},
        });
        const fullId = adapter.namespace + '.' + id;
        const wanted = new Set(points.map(point => point.ts));
        const query = {
            id: fullId,
            // InfluxQL's raw history query uses strict time bounds. Include the first exact timestamp.
            options: { start: points[0].ts - 1, end: points.at(-1).ts + 1, aggregate: 'none', removeBorderValues: true,
                count: 1000, limit: 1000, round: 12 },
        };
        const read = async () => {
            const response = await adapter.sendToAsync(target, 'getHistory', query, { timeout: 5000 });
            if (response?.error || !Array.isArray(response?.result)) throw Error('Could not read History for ' + fullId);
            if (response.result.length >= query.options.limit) throw Error('History query limit reached for ' + fullId);
            const saved = new Map();
            for (const point of response.result) {
                if (!wanted.has(point.ts)) continue;
                if (saved.has(point.ts)) throw Error('Duplicate History timestamp for ' + fullId + ': ' + point.ts);
                saved.set(point.ts, point.val);
            }
            return saved;
        };
        const saved = await read();
        const missing = points.filter(point => !saved.has(point.ts));
        const revised = points.filter(point => saved.has(point.ts) && !sameReading(saved.get(point.ts), point.val));

        if (missing.length) {
            const result = await adapter.sendToAsync(target, 'storeState', {
                id: fullId, state: missing.map(point => ({ ...point, from: 'system.adapter.' + adapter.namespace })),
            }, { timeout: 5000 });
            if (!result || result.error || result.success === false ||
                (typeof result.successCount === 'number' && result.successCount !== missing.length)) {
                throw Error('Could not store History for ' + fullId);
            }
        }
        if (!revised.length) continue;
        if (supportsUpdate === undefined) {
            const features = await adapter.sendToAsync(target, 'features', {}, { timeout: 5000 });
            supportsUpdate = features?.supportedFeatures?.includes('update') === true;
        }
        if (!supportsUpdate) {
            unsupported ??= fullId;
            continue; // An unsupported correction must not block new days in other series.
        }
        for (const { ts, val } of revised) {
            if (adapter.stopping) return false;
            // Do not change tags/metadata or insert a second point. The single-state
            // message also lets History report whether it actually found the record.
            const result = await adapter.sendToAsync(target, 'update', { id: fullId, state: { ts, val } }, { timeout: 5000 });
            if (!result?.success || result.error) throw Error('Could not update History for ' + fullId + ': ' + ts);
        }
        // Older versions can acknowledge a write without persisting it.
        const corrected = await read();
        if (revised.some(point => !sameReading(corrected.get(point.ts), point.val))) {
            throw Error('Could not verify updated History for ' + fullId);
        }
    }
    if (unsupported) throw Error(target + ' does not support correcting saved history for ' + unsupported);
    return true;
}

function sameReading(actual, expected) {
    return Number.isFinite(actual) && Math.abs(actual - expected) <= 1e-10 * Math.max(1, Math.abs(expected));
}

async function storeLiveHistory(adapter, target, timestamp, values) {
    if ((await adapter.getForeignStateAsync('system.adapter.' + target + '.alive'))?.val !== true) return;
    const enabled = await adapter.sendToAsync(target, 'getEnabledDPs', {}, { timeout: 5000 });
    if (!enabled || enabled.error || typeof enabled !== 'object' || Array.isArray(enabled)) {
        throw Error('Could not read enabled data points from ' + target);
    }
    const previous = adapter.storedLiveValues ??= new Map();
    const updates = [];
    for (const [id, value] of Object.entries(values)) {
        const fullId = adapter.namespace + '.' + id;
        if (!Number.isFinite(value) || enabled[fullId]?.enabled) {
            previous.delete(fullId);
            continue;
        }
        if (previous.get(fullId) === value) continue;
        updates.push({ id: fullId, state: {
            ts: timestamp, val: value, ack: true, from: 'system.adapter.' + adapter.namespace,
        } });
    }
    if (!updates.length || adapter.stopping) return;
    // Some History versions reject the documented multi-ID array before parsing it.
    const failures = [];
    for (const { id, state } of updates) {
        if (adapter.stopping) return;
        try {
            const result = await adapter.sendToAsync(target, 'storeState', { id, state }, { timeout: 5000 });
            if (!result || result.error || result.success === false || result.successCount === 0) {
                failures.push(id + ': ' + (result?.error || 'no successful write confirmed'));
                continue;
            }
            previous.set(id, state.val);
        } catch (error) {
            failures.push(id + ': ' + error.message);
            // A messaging timeout can affect every remaining state for this target.
            break;
        }
    }
    if (failures.length) throw Error('Could not write live values to ' + target + ': ' + failures[0]);
}

module.exports = { historyKey, changedClosedDays, syncDailyHistory, storeLiveHistory };

'use strict';

const { isDeepStrictEqual } = require('node:util');
const { roomContribution, defaultMaxSkewMs } = require('./meter-overlap');

const hourMs = 3600000;
const dayMs = 24 * hourMs;
const maxGapMs = 180000;
const retainedDays = 400;

function dayFormatter(zone) {
    return new Intl.DateTimeFormat('sv-SE', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' }).format;
}

function localDay(now, zone = 'Europe/Berlin') {
    return dayFormatter(zone)(now);
}

function dayBoundary(from, to, nextDay, dateAt) {
    while (to - from > 1) {
        const middle = Math.floor((from + to) / 2);
        if (dateAt(middle) >= nextDay) to = middle;
        else from = middle;
    }
    return to;
}

// Iterate calendar dates, but find their boundaries in the local zone so 23/25-hour days work.
function retainedCalendarCuts(from, to, today, dateAt) {
    const todayDate = Date.parse(today);
    const firstDate = Date.parse(dateAt(from));
    const firstRetained = todayDate - (retainedDays - 1) * dayMs;
    const cuts = firstDate >= firstRetained ? [from] : [];
    for (let date = Math.max(firstDate + dayMs, firstRetained); date <= todayDate; date += dayMs) {
        const label = new Date(date).toISOString().slice(0, 10);
        cuts.push(dayBoundary(cuts.at(-1) ?? from, to, label, dateAt));
    }
    if (cuts.at(-1) !== to) cuts.push(to);
    return cuts;
}

function isReplay(previous, now) {
    if (Number.isFinite(previous?.lastSampleTs)) return now <= previous.lastSampleTs;
    // Ledgers written by older versions only have per-meter sample timestamps.
    return Object.values(previous?.meters || {}).some(meter => Number.isFinite(meter?.ts) && now <= meter.ts);
}

function exceedsPowerLimit(from, to, watts) {
    const elapsed = Number.isFinite(from.sourceTs) && Number.isFinite(to.sourceTs) && to.sourceTs > from.sourceTs
        ? to.sourceTs - from.sourceTs : to.ts - from.ts;
    const maximumKWh = (watts / 1000) * (elapsed / hourMs);
    // Allow only floating point noise at the configured threshold.
    return to.value - from.value > maximumKWh + 1e-9;
}

function accumulate(previous, devices, now, tariffCt, zone = 'Europe/Berlin', priceSlot = null, priceEnd = null, overlap) {
    if (isReplay(previous, now)) return previous;
    const dateAt = dayFormatter(zone);
    const day = dateAt(now);
    const old = previous || {};
    const days = { ...old.days };
    const deviceDays = { ...old.deviceDays };
    const dailyDevices = new Map();
    const intervalRooms = new Map();
    const hourly = { ...old.hourly };
    const meters = Object.create(null);
    const hour = Math.floor(now / hourMs) * hourMs;
    const boundaries = new Map();
    const calendarCuts = new Map();
    const overlapIntervals = new Map();
    const observedDates = new Set();
    const pricing = { tariffCt, priceSlot, priceEnd };

    function addContribution(totals, energy, cost, priced) {
        totals.kWh += energy;
        totals.costEUR += cost;
        if (priced) totals.pricedKWh += energy;
    }

    function dailyEntry(date) {
        return days[date] = { kWh: 0, costEUR: 0, pricedKWh: 0, ...days[date] };
    }

    dailyEntry(day);
    for (const device of devices) {
        const prior = Object.hasOwn(old.meters || {}, device.id) ? old.meters[device.id] : null;
        const sameMeter = prior && !prior.exclude && !device.exclude && prior.meterId === device.meterId;
        if (!Number.isFinite(device.energyKWh) || device.energyKWh < 0) {
            // Keep the last reading only while the same non-excluded meter remains configured.
            if (sameMeter) meters[device.id] = { ...prior, measurementMissing: true };
            continue;
        }
        const sourceTs = Number.isFinite(device.energyTs) ? device.energyTs : undefined;
        const sample = { value: device.energyKWh, ts: now, day, meterId: device.meterId, exclude: device.exclude,
            sourceTs, room: device.room || '', pricing };
        if (sameMeter && Number.isFinite(prior.ts) && now > prior.ts) {
            const limited = Number.isFinite(device.maxPowerW) && device.maxPowerW > 0;
            const pendingReset = prior.pendingReset;
            const pendingSpike = limited ? prior.pendingSpike : undefined;
            const pending = pendingReset ?? pendingSpike;
            const lastSourceTs = pending?.sourceTs ?? prior.sourceTs;
            if (Number.isFinite(lastSourceTs) && (
                (pending && sourceTs === undefined) || sourceTs < lastSourceTs ||
                (sourceTs === lastSourceTs && (pending || prior.measurementMissing || sample.value !== prior.value))
            )) {
                meters[device.id] = { ...prior, measurementMissing: true };
                continue;
            }
            if (Number.isFinite(sourceTs) && sourceTs === prior.sourceTs) {
                // A cached read neither measures a new interval nor establishes coverage under a new price,
                // unless another meter in the overlap group advances (stable zero-delta interval).
                meters[device.id] = prior;
                if (overlap?.byMember.has(device.id) && !prior.measurementMissing) {
                    if (!overlapIntervals.has(device.id)) overlapIntervals.set(device.id, new Map());
                    overlapIntervals.get(device.id).set('__stable__', {
                        date: day, key: device.aliasKey || device.id, energy: 0, rate: tariffCt,
                        sourceTs, priorSourceTs: prior.sourceTs, stable: true,
                    });
                }
                continue;
            }
            if (sample.value < prior.value) {
                // A lone lower reading may be a transient glitch. Confirm only with a fresh,
                // nondecreasing reading below the old baseline. The unobserved reset adds no energy.
                const baseline = { ...prior };
                delete baseline.pendingSpike;
                meters[device.id] = pendingReset && sample.value >= pendingReset.value
                    ? sample : { ...baseline, pendingReset: { value: sample.value, sourceTs }, measurementMissing: true };
                continue;
            }
            if (limited && pendingSpike && sample.value >= pendingSpike.value &&
                !exceedsPowerLimit(pendingSpike, sample, device.maxPowerW)) {
                // The counter now moves plausibly at its new level. Do not book the jump itself.
                meters[device.id] = sample;
                continue;
            }
            if (limited && exceedsPowerLimit(prior, sample, device.maxPowerW)) {
                const baseline = { ...prior };
                delete baseline.pendingReset;
                meters[device.id] = { ...baseline, pendingSpike: sample, measurementMissing: true };
                continue;
            }
        }
        meters[device.id] = sample;
        if (!sameMeter || !Number.isFinite(prior.ts) || now <= prior.ts) continue;

        const linked = overlap?.byMember.has(device.id) || overlap?.invalid.has(device.id);
        const countTotal = !overlap?.parents.has(device.id) && !overlap?.invalid.has(device.id);
        const delta = device.energyKWh - prior.value;
        const measurementGap = prior.measurementMissing === true || now - prior.ts > maxGapMs;
        const crossesDay = prior.day !== day;
        if (!measurementGap && crossesDay && !boundaries.has(prior.ts)) {
            boundaries.set(prior.ts, dayBoundary(prior.ts, now, day, dateAt));
        }
        if (measurementGap && !calendarCuts.has(prior.ts)) calendarCuts.set(prior.ts, retainedCalendarCuts(prior.ts, now, day, dateAt));
        const midnight = boundaries.get(prior.ts);
        // Older ledgers stored price information only at the top level.
        const baselinePricing = prior.pricing ?? old;
        const sameRate = Number.isFinite(tariffCt) && baselinePricing.tariffCt === tariffCt;
        const contiguous = Number.isFinite(priceSlot) && baselinePricing.priceEnd === priceSlot &&
            priceSlot >= prior.ts && priceSlot <= now;
        const constantRate = sameRate && (baselinePricing.priceSlot === priceSlot || contiguous);
        const cuts = measurementGap ? calendarCuts.get(prior.ts) : [...new Set([prior.ts, now, midnight, contiguous ? priceSlot : null])]
            .filter(cut => Number.isFinite(cut) && cut >= prior.ts && cut <= now).sort((a, b) => a - b);

        for (let index = 1; index < cuts.length; index++) {
            const from = cuts[index - 1];
            const energy = delta * ((cuts[index] - from) / (now - prior.ts));
            // Endpoint prices do not establish coverage for missing samples.
            const rate = measurementGap ? null : constantRate ? tariffCt : contiguous ? (from < priceSlot ? baselinePricing.tariffCt : tariffCt) : null;
            const isPriced = Number.isFinite(rate);
            const cost = isPriced ? energy * rate / 100 : 0;
            const date = measurementGap ? dateAt(from) : crossesDay && from < midnight ? prior.day : day;
            const entry = dailyEntry(date);
            if (countTotal) {
                addContribution(entry, energy, cost, isPriced);
                observedDates.add(date);
                if (Object.hasOwn(entry, 'aggregateObserved')) entry.aggregateObserved = true;
                if ((measurementGap || crossesDay || contiguous && !constantRate) && energy > 0) {
                    entry.estimatedKWh = (entry.estimatedKWh || 0) + energy;
                }
            } else if (!Object.hasOwn(entry, 'aggregateObserved')) {
                // A child's history does not prove that the distinct aggregate measured a zero.
                entry.aggregateObserved = Boolean(observedDates.has(date) ||
                    (old.days?.[date]?.aggregateObserved ?? Object.keys(old.deviceDays?.[date] || {}).length > 0));
            }

            if (!dailyDevices.has(date)) dailyDevices.set(date, new Map(Object.entries(deviceDays[date] || {})));
            const records = dailyDevices.get(date);
            const key = device.aliasKey || device.id;
            const existing = records.get(key);
            // The difference between readings cannot locate the move within that interval.
            // Close it in the previously observed room; the next interval starts in the new room.
            if (!intervalRooms.has(date)) intervalRooms.set(date, new Map());
            intervalRooms.get(date).set(key, prior.room ?? existing?.room ?? sample.room);
            const record = {
                name: device.name || device.id, room: device.room || '',
                kWh: existing?.kWh || 0, pricedKWh: existing?.pricedKWh || 0, costEUR: existing?.costEUR || 0,
            };
            addContribution(record, energy, cost, isPriced);
            if (linked || existing?.attributed) {
                record.attributed = existing?.attributed || {
                    kWh: existing?.kWh || 0, pricedKWh: existing?.pricedKWh || 0, costEUR: existing?.costEUR || 0,
                    observed: Boolean(existing),
                };
                if (!linked) {
                    record.attributed = { ...record.attributed, observed: true };
                    addContribution(record.attributed, energy, cost, isPriced);
                } else {
                    if (!overlapIntervals.has(device.id)) overlapIntervals.set(device.id, new Map());
                    const interval = date + ':' + from + ':' + cuts[index];
                    overlapIntervals.get(device.id).set(interval, { date, key, energy, rate, sourceTs,
                        priorSourceTs: prior.sourceTs });
                }
            }
            records.set(key, record);
        }
        // Do not fill the hourly graph with unobserved loads after an outage.
        if (measurementGap || !countTotal) continue;
        // Allocate the measured delta across hour boundaries without losing energy.
        for (let bucket = Math.floor(prior.ts / hourMs) * hourMs; bucket < now; bucket += hourMs) {
            const duration = Math.min(now, bucket + hourMs) - Math.max(prior.ts, bucket);
            hourly[bucket] = (hourly[bucket] || 0) + delta * (duration / (now - prior.ts));
        }
    }

    // Attribute energy to rooms only when every counter in the tree describes the same interval.
    // Individual raw history and root aggregate consumption are independent of this reconciliation.
    function contribute(segment, energy, incomplete = false, uncertain = false) {
        const record = dailyDevices.get(segment.date).get(segment.key);
        const attribution = { ...record.attributed };
        if (incomplete) attribution.incomplete = true;
        else {
            attribution.observed = true;
            if (uncertain) attribution.uncertain = true;
            const priced = Number.isFinite(segment.rate);
            addContribution(attribution, energy, priced ? energy * segment.rate / 100 : 0, priced);
        }
        record.attributed = attribution;
    }
    for (const id of overlap?.invalid || []) {
        for (const segment of overlapIntervals.get(id)?.values() || []) contribute(segment, 0, true);
    }
    for (const [root, members] of overlap?.groups || []) {
        const slots = new Set([...members].flatMap(id =>
            [...(overlapIntervals.get(id)?.keys() || [])].filter(key => key !== '__stable__')));
        for (const slot of slots) {
            const matched = new Map([...members].map(id => {
                const map = overlapIntervals.get(id);
                return [id, map?.get(slot) || map?.get('__stable__')];
            }));
            const aligned = values => values.every(Number.isFinite) && Math.max(...values) - Math.min(...values) <= defaultMaxSkewMs;
            const readings = [...matched.values()];
            const activeReadings = readings.filter(reading => reading && !reading.stable);
            let complete = !overlap.parents.has(root) && readings.every(Boolean) && activeReadings.length > 0 &&
                aligned(activeReadings.map(reading => reading.sourceTs)) && aligned(activeReadings.map(reading => reading.priorSourceTs));
            const parts = new Map();
            if (complete) {
                for (const [id, reading] of matched) {
                    const direct = (overlap.children.get(id) || []).map(child => matched.get(child));
                    if (direct.some(child => !child || (!child.stable && child.rate !== reading.rate))) {
                        complete = false;
                        break;
                    }
                    const part = reading.energy - direct.reduce((sum, item) => sum + item.energy, 0);
                    if (part < -1e-8) {
                        complete = false;
                        break;
                    }
                    parts.set(id, Math.max(0, part));
                }
            }
            const hasUnconfirmedStable = readings.some(reading => reading?.stable);
            for (const [id, reading] of matched) if (reading && !reading.stable) contribute(reading, parts.get(id), !complete, hasUnconfirmedStable);
        }
    }

    const keys = Object.keys(days).sort();
    while (keys.length > retainedDays) delete days[keys.shift()];
    for (const [date, records] of dailyDevices) {
        for (const [key, room] of intervalRooms.get(date) || []) {
            const record = records.get(key);
            const previous = old.deviceDays?.[date]?.[key];
            if (!previous?.roomParts && (!previous || previous.room === record.room) && room === record.room) continue;
            const parts = new Map(previous?.roomParts || []);
            const priorPart = previous && roomContribution(previous);
            if (!previous?.roomParts && priorPart) {
                parts.set(previous.room || '', { kWh: priorPart.kWh, pricedKWh: priorPart.pricedKWh || 0,
                    costEUR: priorPart.costEUR || 0 });
            }
            const rawParts = new Map(previous?.roomRawParts || []);
            if (previous && !previous.roomRawParts) rawParts.set(previous.room || '', previous.kWh);
            rawParts.set(room, (rawParts.get(room) ?? 0) + (record.kWh - (previous?.kWh || 0)));
            record.roomRawParts = [...rawParts];
            const total = roomContribution(record);
            if (total) {
                const before = parts.get(room) || { kWh: 0, pricedKWh: 0, costEUR: 0 };
                parts.set(room, {
                    kWh: before.kWh + (total.kWh - (priorPart?.kWh || 0)),
                    pricedKWh: before.pricedKWh + ((total.pricedKWh || 0) - (priorPart?.pricedKWh || 0)),
                    costEUR: before.costEUR + ((total.costEUR || 0) - (priorPart?.costEUR || 0)),
                });
            }
            record.roomParts = [...parts];
        }
        deviceDays[date] = Object.fromEntries(records);
    }
    for (const date of Object.keys(deviceDays)) {
        if (!Object.hasOwn(days, date)) delete deviceDays[date];
    }
    for (const key of Object.keys(hourly)) {
        if (Number(key) < hour - 7 * 24 * hourMs) delete hourly[key];
    }
    return { meters, days, tariffCt, day, priceSlot, priceEnd, deviceDays, hourly, lastSampleTs: now };
}

module.exports = accumulate;
module.exports.localDay = localDay;
module.exports.isReplay = isReplay;

// Surface the accumulator's decision without changing the saved ledger or the raw reading.
module.exports.withMeterDiagnostics = function withMeterDiagnostics(devices, ledger) {
    return devices.map(device => {
        if (!device.meterId || device.exclude) return device;
        if (!Number.isFinite(device.energyKWh) || device.energyKWh < 0) {
            return { ...device, energyReadingStatus: 'missing' };
        }
        const baseline = Object.hasOwn(ledger.meters || {}, device.id) ? ledger.meters[device.id] : null;
        if (baseline?.meterId !== device.meterId || !baseline.measurementMissing) return device;
        const energyReadingStatus = baseline.pendingReset ? 'resetPending' : baseline.pendingSpike ? 'spikePending' : 'notAccepted';
        return { ...device, energyReadingStatus };
    });
};

// Keep a cursor-only change in memory. New readings, prices or history still checkpoint,
// throttled during active polling unless forced (e.g. on day change or adapter unload).
module.exports.writeLedger = async function writeLedger(adapter, previous, ledger, options = {}) {
    if (previous) {
        const { lastSampleTs: previousTs, ...savedData } = previous;
        const { lastSampleTs: currentTs, ...nextData } = ledger;
        if (previousTs !== undefined && currentTs >= previousTs && isDeepStrictEqual(savedData, nextData)) return false;
        const minIntervalMs = Number.isFinite(options.minIntervalMs) ? options.minIntervalMs : 0;
        if (!options.force && minIntervalMs > 0 && ledger.day === previous.day &&
            Number.isFinite(currentTs) && Number.isFinite(adapter._lastLedgerWriteTs) &&
            currentTs - adapter._lastLedgerWriteTs < minIntervalMs) {
            return false;
        }
    }
    await adapter.setStateAsync('consumption', JSON.stringify(ledger), true);
    adapter._lastLedgerWriteTs = Number.isFinite(ledger.lastSampleTs) ? ledger.lastSampleTs : Date.now();
    return true;
};

// Missing history is a valid first start; damaged history must never be replaced.
module.exports.parseLedger = function parseLedger(value) {
    if (value == null || value === '' || value === 'null') return null;
    const isRecord = entry => entry !== null && typeof entry === 'object' && !Array.isArray(entry);
    const validTotals = entry => isRecord(entry) && Number.isFinite(entry.kWh) && entry.kWh >= 0 &&
        ['pricedKWh', 'costEUR', 'estimatedKWh'].every(key => !Object.hasOwn(entry, key) || Number.isFinite(entry[key]));
    const validMeter = entry => isRecord(entry) && Number.isFinite(entry.value) && entry.value >= 0 &&
        (!Object.hasOwn(entry, 'sourceTs') || Number.isFinite(entry.sourceTs)) &&
        (!Object.hasOwn(entry, 'pendingReset') || isRecord(entry.pendingReset) &&
            Number.isFinite(entry.pendingReset.value) && entry.pendingReset.value >= 0 && entry.pendingReset.value < entry.value &&
            (!Object.hasOwn(entry.pendingReset, 'sourceTs') || Number.isFinite(entry.pendingReset.sourceTs))) &&
        (!Object.hasOwn(entry, 'pendingSpike') || isRecord(entry.pendingSpike) &&
            Number.isFinite(entry.pendingSpike.value) && entry.pendingSpike.value > entry.value && Number.isFinite(entry.pendingSpike.ts) &&
            (!Object.hasOwn(entry.pendingSpike, 'sourceTs') || Number.isFinite(entry.pendingSpike.sourceTs)));
    try {
        const ledger = typeof value === 'string' && JSON.parse(value);
        if (isRecord(ledger) && isRecord(ledger.days) &&
            ['meters', 'deviceDays', 'hourly', 'priceHistory'].every(key => !Object.hasOwn(ledger, key) || isRecord(ledger[key])) &&
            Object.values(ledger.days).every(entry => validTotals(entry) &&
                (!Object.hasOwn(entry, 'aggregateObserved') || typeof entry.aggregateObserved === 'boolean')) &&
            Object.values(ledger.deviceDays || {}).every(day => isRecord(day) && Object.values(day).every(entry =>
                validTotals(entry) && (!Object.hasOwn(entry, 'attributed') || validTotals(entry.attributed) &&
                    typeof entry.attributed.observed === 'boolean') && (!Object.hasOwn(entry, 'roomParts') ||
                    Array.isArray(entry.roomParts) && entry.roomParts.every(part =>
                        Array.isArray(part) && part.length === 2 && typeof part[0] === 'string' && validTotals(part[1]))) &&
                    (!Object.hasOwn(entry, 'roomRawParts') || Array.isArray(entry.roomRawParts) &&
                        entry.roomRawParts.every(part => Array.isArray(part) && part.length === 2 &&
                            typeof part[0] === 'string' && Number.isFinite(part[1]) && part[1] >= 0)))) &&
            Object.values(ledger.meters || {}).every(validMeter) &&
            Object.values(ledger.hourly || {}).every(entry => Number.isFinite(entry) && entry >= 0) &&
            Object.values(ledger.priceHistory || {}).every(entry => isRecord(entry) && Number.isFinite(entry.end_timestamp))) {
            return ledger;
        }
    } catch {
        // Do not log historical values.
    }
    throw new Error('Invalid consumption history; original state preserved. Restore a valid backup before restarting.');
};

// Older ledgers created zero-valued daily entries before any counter delta was recorded.
module.exports.recordedKWh = function recordedKWh(ledger, day) {
    const total = ledger.days?.[day];
    const kWh = total?.kWh;
    const hasMeasurement = total?.aggregateObserved ?? Object.keys(ledger.deviceDays?.[day] || {}).length > 0;
    return Number.isFinite(kWh) && (kWh > 0 || (kWh === 0 && hasMeasurement)) ? kWh : null;
};

'use strict';

const { isDeepStrictEqual } = require('node:util');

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

function accumulate(previous, devices, now, tariffCt, zone = 'Europe/Berlin', priceSlot = null, priceEnd = null) {
    if (isReplay(previous, now)) return previous;
    const dateAt = dayFormatter(zone);
    const day = dateAt(now);
    const old = previous || {};
    const days = { ...old.days };
    const deviceDays = { ...old.deviceDays };
    const dailyDevices = new Map();
    const hourly = { ...old.hourly };
    const meters = Object.create(null);
    const hour = Math.floor(now / hourMs) * hourMs;
    const boundaries = new Map();
    const calendarCuts = new Map();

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
        const sample = { value: device.energyKWh, ts: now, day, meterId: device.meterId, exclude: device.exclude, sourceTs };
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
            if (limited && Number.isFinite(sourceTs) && sourceTs === prior.sourceTs) {
                // A cached read must not shorten the measured interval for an opted-in meter.
                meters[device.id] = prior;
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

        const delta = device.energyKWh - prior.value;
        const measurementGap = prior.measurementMissing === true || now - prior.ts > maxGapMs;
        const crossesDay = prior.day !== day;
        if (!measurementGap && crossesDay && !boundaries.has(prior.ts)) {
            boundaries.set(prior.ts, dayBoundary(prior.ts, now, day, dateAt));
        }
        if (measurementGap && !calendarCuts.has(prior.ts)) calendarCuts.set(prior.ts, retainedCalendarCuts(prior.ts, now, day, dateAt));
        const midnight = boundaries.get(prior.ts);
        const sameRate = Number.isFinite(tariffCt) && old.tariffCt === tariffCt;
        const contiguous = Number.isFinite(priceSlot) && old.priceEnd === priceSlot &&
            priceSlot >= prior.ts && priceSlot <= now;
        const constantRate = sameRate && (old.priceSlot === priceSlot || contiguous);
        const cuts = measurementGap ? calendarCuts.get(prior.ts) : [...new Set([prior.ts, now, midnight, contiguous ? priceSlot : null])]
            .filter(cut => Number.isFinite(cut) && cut >= prior.ts && cut <= now).sort((a, b) => a - b);

        for (let index = 1; index < cuts.length; index++) {
            const from = cuts[index - 1];
            const energy = delta * ((cuts[index] - from) / (now - prior.ts));
            // Endpoint prices do not establish coverage for missing samples.
            const rate = measurementGap ? null : constantRate ? tariffCt : contiguous ? (from < priceSlot ? old.tariffCt : tariffCt) : null;
            const isPriced = Number.isFinite(rate);
            const cost = isPriced ? energy * rate / 100 : 0;
            const date = measurementGap ? dateAt(from) : crossesDay && from < midnight ? prior.day : day;
            const entry = dailyEntry(date);
            entry.kWh += energy;
            entry.costEUR += cost;
            if (isPriced) entry.pricedKWh += energy;
            if ((measurementGap || crossesDay || contiguous && !constantRate) && energy > 0) {
                entry.estimatedKWh = (entry.estimatedKWh || 0) + energy;
            }

            if (!dailyDevices.has(date)) dailyDevices.set(date, new Map(Object.entries(deviceDays[date] || {})));
            const records = dailyDevices.get(date);
            const key = device.aliasKey || device.id;
            const existing = records.get(key);
            records.set(key, {
                name: device.name || device.id, room: device.room || '',
                kWh: (existing?.kWh || 0) + energy,
                pricedKWh: (existing?.pricedKWh || 0) + (isPriced ? energy : 0),
                costEUR: (existing?.costEUR || 0) + cost,
            });
        }
        // Do not fill the hourly graph with unobserved loads after an outage.
        if (measurementGap) continue;
        // Allocate the measured delta across hour boundaries without losing energy.
        for (let bucket = Math.floor(prior.ts / hourMs) * hourMs; bucket < now; bucket += hourMs) {
            const duration = Math.min(now, bucket + hourMs) - Math.max(prior.ts, bucket);
            hourly[bucket] = (hourly[bucket] || 0) + delta * (duration / (now - prior.ts));
        }
    }

    const keys = Object.keys(days).sort();
    while (keys.length > retainedDays) delete days[keys.shift()];
    for (const [date, records] of dailyDevices) deviceDays[date] = Object.fromEntries(records);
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

// With no meter baselines, an idle poll can only advance the replay cursor.
// Keep that cursor in memory, but do not rewrite the public history for it.
// A saved baseline (even a temporarily unreadable meter) still checkpoints every poll.
module.exports.writeLedger = async function writeLedger(adapter, previous, ledger) {
    if (previous && !Object.keys(previous.meters || {}).length && !Object.keys(ledger.meters || {}).length) {
        const { lastSampleTs: previousTs, ...savedData } = previous;
        const { lastSampleTs: currentTs, ...nextData } = ledger;
        if (previousTs !== undefined && currentTs >= previousTs && isDeepStrictEqual(savedData, nextData)) return;
    }
    await adapter.setStateAsync('consumption', JSON.stringify(ledger), true);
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
            Object.values(ledger.days).every(validTotals) &&
            Object.values(ledger.deviceDays || {}).every(day => isRecord(day) && Object.values(day).every(validTotals)) &&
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
    const kWh = ledger.days?.[day]?.kWh;
    const hasMeasurement = Object.keys(ledger.deviceDays?.[day] || {}).length > 0;
    return Number.isFinite(kWh) && (kWh > 0 || (kWh === 0 && hasMeasurement)) ? kWh : null;
};

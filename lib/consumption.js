'use strict';

const hourMs = 3600000;
const maxGapMs = 180000;
const HOUSE = '@house-meter';
const REST = '@unassigned-house';
// Longer intervals require a separate historical archive migration, rather than silently pruning recovered energy.
const maxRecoveryMs = 398 * 24 * hourMs;

function localDay(now, zone = 'Europe/Berlin') {
    return new Intl.DateTimeFormat('sv-SE', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

function dayBoundary(from, to, currentDay, zone) {
    while (to - from > 1) {
        const middle = Math.floor((from + to) / 2);
        if (localDay(middle, zone) === currentDay) from = middle;
        else to = middle;
    }
    return to;
}

function accumulate(previous, devices, now, tariffCt, zone = 'Europe/Berlin', priceSlot = null, priceEnd = null, mainMeter = null) {
    const day = localDay(now, zone);
    const old = previous || {};
    const days = { ...old.days };
    const deviceDays = { ...old.deviceDays };
    const dailyDevices = new Map();
    const hourly = { ...old.hourly };
    const meters = Object.create(null);
    const hour = Math.floor(now / hourMs) * hourMs;
    const boundaries = new Map();
    const intervals = new Map();
    const houseMode = Boolean(mainMeter?.meterId);
    const totalFromDevices = !houseMode && old.houseAccounting !== true;
    const comparableDevices = devices.filter(device => !device.exclude && device.meterId);
    const fresh = (ts, at) => Number.isFinite(ts) && ts <= at && at - ts <= maxGapMs;

    function dailyEntry(date) {
        return days[date] = { kWh: 0, costEUR: 0, pricedKWh: 0, ...days[date] };
    }
    function midnightCuts(from) {
        if (!boundaries.has(from)) {
            const cuts = [];
            let cursor = from;
            while (localDay(cursor, zone) !== day) {
                cursor = dayBoundary(cursor, now, localDay(cursor, zone), zone);
                cuts.push(cursor);
            }
            boundaries.set(from, cuts);
        }
        return boundaries.get(from);
    }

    dailyEntry(day);
    for (const device of houseMode ? [...devices, { ...mainMeter, id: HOUSE, exclude: false }] : devices) {
        const isHouse = device.id === HOUSE;
        const countTotal = isHouse || totalFromDevices;
        let prior = Object.hasOwn(old.meters || {}, device.id) ? old.meters[device.id] : null;
        const sameMeter = prior && prior.meterId === device.meterId &&
            Number.isFinite(prior.value) && prior.value >= 0 && Number.isFinite(prior.ts);
        const valid = Number.isFinite(device.energyKWh) && device.energyKWh >= 0 &&
            (!Number.isFinite(device.energyTs) || device.energyTs <= now) &&
            (!isHouse || fresh(device.energyTs, now));
        if (sameMeter && !device.exclude && !prior.exclude && Number.isFinite(device.energyTs) && Number.isFinite(prior.readTs) &&
            (device.energyTs < prior.readTs || device.energyTs === prior.readTs && device.energyKWh !== prior.value)) {
            meters[device.id] = { ...prior, gap: true };
            continue;
        }
        if (sameMeter && now <= prior.ts) {
            meters[device.id] = prior;
            continue;
        }
        if (!valid) {
            // Keep the accepted baseline through a temporary unavailable reading, not through exclusion or a new meter.
            if (sameMeter && !device.exclude && !prior.exclude) meters[device.id] = { ...prior, gap: true };
            continue;
        }
        const sample = { value: device.energyKWh, ts: now, day, meterId: device.meterId, exclude: device.exclude,
            ...(Number.isFinite(device.energyTs) && { readTs: device.energyTs }) };
        meters[device.id] = sample;
        if (!sameMeter || device.exclude || prior.exclude || isHouse && old.houseAccounting !== true) continue;

        // A single lower value may be erroneous. A subsequent increasing value below the old baseline
        // confirms a plausible new counter sequence. Equal/repeated values alone do not confirm a reset.
        if (device.energyKWh < prior.value) {
            const candidate = prior.pendingReset;
            if (candidate && now > candidate.ts && device.energyKWh > candidate.value) {
                // Energy before the reset is unknown; only count the difference since the first lower reading.
                prior = { ...candidate, gap: true };
            } else {
                meters[device.id] = {
                    ...prior, gap: true,
                    pendingReset: candidate && device.energyKWh === candidate.value ? candidate : sample,
                };
                continue;
            }
        }
        if (now - prior.ts > maxRecoveryMs) {
            // Do not discard the accepted baseline or pretend the rolling 400-day ledger can retain this interval.
            meters[device.id] = { ...prior, gap: true, recoveryPending: true };
            continue;
        }

        const delta = device.energyKWh - prior.value;
        // An optional per-meter physical limit uses actual reading times where available.
        // Never apply a universal household/device limit or replace the accepted baseline with an outlier.
        const maxPowerW = device.maxPowerW;
        const elapsed = Number.isFinite(prior.readTs) && Number.isFinite(sample.readTs)
            ? sample.readTs - prior.readTs : now - prior.ts;
        if (Number.isFinite(maxPowerW) && maxPowerW > 0 && delta > 0 &&
            (elapsed <= 0 || delta > maxPowerW * (elapsed / hourMs) / 1000 + 1e-9)) {
            meters[device.id] = { ...old.meters[device.id], gap: true, pendingJump: true };
            continue;
        }
        const uncertain = prior.gap === true || now - prior.ts > maxGapMs;
        const crossesDay = localDay(prior.ts, zone) !== day;
        const interval = { from: prior.ts, delta, uncertain, priorRead: prior.readTs, read: sample.readTs, parts: [] };
        intervals.set(device.id, interval);
        const sameRate = Number.isFinite(tariffCt) && old.tariffCt === tariffCt;
        const contiguous = !uncertain && Number.isFinite(priceSlot) && old.priceEnd === priceSlot &&
            priceSlot >= prior.ts && priceSlot <= now;
        const constantRate = !uncertain && sameRate && (old.priceSlot === priceSlot || contiguous);
        const cuts = [...new Set([prior.ts, now, ...midnightCuts(prior.ts), contiguous ? priceSlot : null])]
            .filter(cut => Number.isFinite(cut) && cut >= prior.ts && cut <= now).sort((a, b) => a - b);

        let allocated = 0;
        for (let index = 1; index < cuts.length; index++) {
            const from = cuts[index - 1];
            const energy = index === cuts.length - 1 ? Math.max(0, delta - allocated) : delta * ((cuts[index] - from) / (now - prior.ts));
            allocated += energy;
            const rate = constantRate ? tariffCt : contiguous ? (from < priceSlot ? old.tariffCt : tariffCt) : null;
            const isPriced = Number.isFinite(rate);
            const cost = isPriced ? energy * rate / 100 : 0;
            const date = localDay(from, zone);
            const entry = dailyEntry(date);
            const estimated = (uncertain || crossesDay || contiguous && !constantRate) && energy > 0;
            if (countTotal) {
                entry.kWh += energy;
                entry.costEUR += cost;
                if (isPriced) entry.pricedKWh += energy;
                if (estimated) entry.estimatedKWh = (entry.estimatedKWh || 0) + energy;
                entry.totalMeasured = true;
            }
            if (isHouse) {
                entry.houseKWh = (entry.houseKWh || 0) + energy;
                entry.houseMeasured = true;
                interval.parts.push({ date, energy, rate, estimated });
                continue;
            }

            if (!dailyDevices.has(date)) dailyDevices.set(date, new Map(Object.entries(deviceDays[date] || {})));
            const records = dailyDevices.get(date);
            const key = device.aliasKey || device.id;
            const existing = records.get(key);
            records.set(key, {
                ...existing,
                name: device.name || device.id, room: device.room || '',
                kWh: (existing?.kWh || 0) + energy,
                pricedKWh: (existing?.pricedKWh || 0) + (isPriced ? energy : 0),
                costEUR: (existing?.costEUR || 0) + cost,
                ...(estimated && { estimatedKWh: (existing?.estimatedKWh || 0) + energy }),
            });
        }
        if (countTotal && !uncertain && Math.floor(prior.ts / hourMs) * hourMs === hour) hourly[hour] = (hourly[hour] || 0) + delta;
    }

    // The main meter is the sole source of new aggregate consumption in house mode.
    // Allocate a remainder only for comparable, synchronized counter intervals.
    const house = intervals.get(HOUSE);
    if (houseMode) {
        const readings = comparableDevices.map(device => intervals.get(device.id));
        const matched = house && !house.uncertain && fresh(house.priorRead, house.from) && fresh(house.read, now) &&
            readings.every(item => item && !item.uncertain && item.from === house.from &&
                fresh(item.priorRead, item.from) && fresh(item.read, now) &&
                Math.abs(item.priorRead - house.priorRead) <= 30000 &&
                Math.abs(item.read - house.read) <= 30000);
        const assigned = matched ? readings.reduce((sum, item) => sum + item.delta, 0) : null;
        const remainder = matched && assigned <= house.delta + 1e-9 ? Math.max(0, house.delta - assigned) : null;
        if (house) {
            for (const part of house.parts) {
                const entry = days[part.date];
                if (remainder === null) {
                    entry.houseComparisonIncomplete = true;
                    continue;
                }
                const fraction = house.delta > 0 ? part.energy / house.delta : 0;
                const energy = remainder * fraction;
                const priced = Number.isFinite(part.rate);
                const cost = priced ? energy * part.rate / 100 : 0;
                entry.houseComparedKWh = (entry.houseComparedKWh || 0) + part.energy;
                entry.unassignedKWh = (entry.unassignedKWh || 0) + energy;
                entry.unassignedPricedKWh = (entry.unassignedPricedKWh || 0) + (priced ? energy : 0);
                entry.unassignedCostEUR = (entry.unassignedCostEUR || 0) + cost;
                if (!dailyDevices.has(part.date)) dailyDevices.set(part.date, new Map(Object.entries(deviceDays[part.date] || {})));
                const records = dailyDevices.get(part.date);
                const existing = records.get(REST);
                records.set(REST, {
                    name: 'Unassigned household consumption', room: REST,
                    kWh: (existing?.kWh || 0) + energy,
                    pricedKWh: (existing?.pricedKWh || 0) + (priced ? energy : 0),
                    costEUR: (existing?.costEUR || 0) + cost,
                    estimatedKWh: (existing?.estimatedKWh || 0) + energy,
                });
            }
        } else {
            days[day].houseComparisonIncomplete = true;
        }
    }

    const keys = Object.keys(days).sort();
    while (keys.length > 400) delete days[keys.shift()];
    for (const [date, records] of dailyDevices) deviceDays[date] = Object.fromEntries(records);
    for (const date of Object.keys(deviceDays)) {
        if (!Object.hasOwn(days, date)) delete deviceDays[date];
    }
    for (const key of Object.keys(hourly)) {
        if (Number(key) < hour - 7 * 24 * hourMs) delete hourly[key];
    }
    return { meters, days, tariffCt, day, priceSlot, priceEnd, deviceDays, hourly, houseAccounting: houseMode };
}

module.exports = accumulate;
module.exports.localDay = localDay;

// Older ledgers created zero-valued daily entries before any counter delta was recorded.
module.exports.recordedKWh = function recordedKWh(ledger, day) {
    const kWh = ledger.days?.[day]?.kWh;
    const entry = ledger.days?.[day];
    const hasMeasurement = entry?.totalMeasured === true || (!entry?.houseComparisonIncomplete && Object.keys(ledger.deviceDays?.[day] || {}).length > 0);
    return Number.isFinite(kWh) && (kWh > 0 || (kWh === 0 && hasMeasurement)) ? kWh : null;
};

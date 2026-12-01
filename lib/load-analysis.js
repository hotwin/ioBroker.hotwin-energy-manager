'use strict';

// Bounded, time-weighted aggregates. No raw second-by-second history is retained.
const SLOT = 60000;
const YEARS = 10;
const MAX_GAP = 90000;
const HIST_STEP = 100;
const HIST_MAX = 500;
const KEEP_DAYS = 7;
const clock = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});
function local(ts) {
    const parts = Object.fromEntries(clock.formatToParts(ts).map(part => [part.type, part.value]));
    const day = parts.year + '-' + parts.month + '-' + parts.day;
    const weekday = new Date(day + 'T12:00:00Z').getUTCDay();
    return { day, minute: Number(parts.hour) * 60 + Number(parts.minute),
        slot: Number(parts.hour) * 4 + Math.floor(Number(parts.minute) / 15),
        weekend: weekday === 0 || weekday === 6, winter: Number(parts.month) >= 10 || Number(parts.month) <= 3 };
}
const fresh = (ts, now) => Number.isFinite(ts) && ts <= now && now - ts <= 60000;
const watts = value => Number.isFinite(value) && value >= 0;
function selectPower(config, meter, devices, now) {
    if (config.compareHousePower === true && config.housePowerId) {
        return { key: 'main:' + config.housePowerId, kind: 'main',
            value: watts(meter?.powerW) && fresh(meter?.powerTs, now) ? meter.powerW : null };
    }
    const selected = devices.filter(device => !device.exclude && device.powerId);
    return { key: 'devices:' + JSON.stringify(selected.map(device => device.powerId).sort()), kind: 'devices',
        value: selected.length && selected.every(device => watts(device.powerW) && fresh(device.powerTs, now))
            ? selected.reduce((sum, device) => sum + device.powerW, 0) : null };
}
function add(bucket, key, value, seconds) {
    const previous = bucket[key] || [0, 0];
    bucket[key] = [previous[0] + value * seconds, previous[1] + seconds];
}
function recordLoad(previous, sample, now) {
    const current = previous?.key === sample.key && previous.schema === 2 ? structuredClone(previous) :
        { schema: 2, key: sample.key, kind: sample.kind, last: null, days: {}, years: {} };
    if (current.last && now <= current.last.ts) return current;
    const before = current.last;
    if (before && watts(before.value) && watts(sample.value) && now - before.ts <= MAX_GAP) {
        let start = before.ts;
        while (start < now) {
            const end = Math.min(now, (Math.floor(start / SLOT) + 1) * SLOT);
            const seconds = (end - start) / 1000;
            const key = local(start);
            const day = current.days[key.day] ||= {};
            add(day, key.minute, before.value, seconds);
            const year = current.years[key.day.slice(0, 4)] ||= {
                first: start, seconds: 0, profiles: { all: {}, weekday: {}, weekend: {}, summer: {}, winter: {} }, histogram: {},
            };
            for (const profile of ['all', key.weekend ? 'weekend' : 'weekday', key.winter ? 'winter' : 'summer']) {
                add(year.profiles[profile], key.slot, before.value, seconds);
            }
            const bin = Math.min(HIST_MAX, Math.floor(before.value / HIST_STEP));
            year.histogram[bin] = (year.histogram[bin] || 0) + seconds;
            year.seconds += seconds;
            start = end;
        }
    }
    current.last = { ts: now, value: watts(sample.value) ? sample.value : null };
    const oldest = new Date(Date.parse(local(now).day + 'T00:00:00Z') - (KEEP_DAYS - 1) * 86400000).toISOString().slice(0, 10);
    for (const day of Object.keys(current.days)) if (day < oldest) delete current.days[day];
    const oldestYear = Number(local(now).day.slice(0, 4)) - YEARS + 1;
    for (const year of Object.keys(current.years)) if (Number(year) < oldestYear) delete current.years[year];
    return current;
}
function loadView(data) {
    if (!data) return null;
    const means = (bins, count) => Array.from({ length: count }, (_, index) => {
        const bin = bins?.[index];
        return bin?.[1] > 0 ? Math.round(bin[0] / bin[1]) : null;
    });
    const combined = { first: null, seconds: 0, profiles: { all: {}, weekday: {}, weekend: {}, summer: {}, winter: {} }, histogram: {} };
    for (const year of Object.values(data.years)) {
        combined.first = combined.first === null ? year.first : Math.min(combined.first, year.first);
        combined.seconds += year.seconds;
        for (const [name, bins] of Object.entries(year.profiles)) {
            for (const [slot, [weighted, seconds]] of Object.entries(bins)) {
                if (seconds > 0) add(combined.profiles[name], slot, weighted / seconds, seconds);
            }
        }
        for (const [bin, seconds] of Object.entries(year.histogram)) combined.histogram[bin] = (combined.histogram[bin] || 0) + seconds;
    }
    const view = year => ({
        first: year.first, seconds: year.seconds,
        profiles: Object.fromEntries(Object.entries(year.profiles).map(([name, bins]) => [name, means(bins, 96)])),
        histogram: year.histogram,
    });
    return { kind: data.kind, step: HIST_STEP, overflow: HIST_MAX, ...view(combined),
        days: Object.fromEntries(Object.entries(data.days).map(([day, bins]) => [day, means(bins, 1440)])),
        years: Object.fromEntries(Object.entries(data.years).map(([year, data]) => [year, view(data)])) };
}
// Phase values are independent display-only series; they never enter the consumption ledger totals.
function recordPhases(previous, phases, now) {
    const result = {};
    const oldest = new Date(Date.parse(local(now).day + 'T00:00:00Z') - (KEEP_DAYS - 1) * 86400000).toISOString().slice(0, 10);
    for (const [phase, reading] of Object.entries(phases || {})) {
        const old = previous?.[phase];
        const current = old?.id === reading.id ? structuredClone(old) : { id: reading.id, days: {}, last: null };
        if (current.last && now <= current.last.ts) { result[phase] = current; continue; }
        const value = Number.isFinite(reading.value) && fresh(reading.ts, now) ? reading.value : null;
        const before = current.last;
        if (before && Number.isFinite(before.value) && Number.isFinite(value) && now - before.ts <= MAX_GAP) {
            let start = before.ts;
            while (start < now) {
                const end = Math.min(now, (Math.floor(start / SLOT) + 1) * SLOT);
                const key = local(start);
                add(current.days[key.day] ||= {}, key.minute, before.value, (end - start) / 1000);
                start = end;
            }
        }
        current.last = { ts: now, value };
        for (const day of Object.keys(current.days)) if (day < oldest) delete current.days[day];
        result[phase] = current;
    }
    return result;
}
function phaseView(data) {
    return Object.fromEntries(Object.entries(data || {}).map(([phase, series]) => [phase,
        Object.fromEntries(Object.entries(series.days).map(([day, bins]) => [day,
            Array.from({ length: 1440 }, (_, index) => bins[index]?.[1] > 0 ? Math.round(bins[index][0] / bins[index][1]) : null)]))]));
}
module.exports = { selectPower, recordLoad, loadView, recordPhases, phaseView };

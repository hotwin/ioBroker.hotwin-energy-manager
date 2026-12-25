'use strict';

const { localDay, recordedKWh } = require('./consumption');

function cheapestWindow(prices, now, duration) {
    const intervals = prices.filter(item => Number.isFinite(item.start_timestamp) &&
        Number.isFinite(item.end_timestamp) && item.start_timestamp >= now &&
        item.end_timestamp <= now + 24 * 3600000 && item.end_timestamp > item.start_timestamp &&
        Number.isFinite(item.tariffCt)).sort((a, b) => a.start_timestamp - b.start_timestamp);
    let best = null;
    for (let start = 0; start < intervals.length; start++) {
        const from = intervals[start].start_timestamp;
        const to = from + duration;
        let cursor = from;
        let weighted = 0;
        for (let index = start; index < intervals.length && cursor < to; index++) {
            const item = intervals[index];
            if (item.start_timestamp !== cursor) break;
            const end = Math.min(to, item.end_timestamp);
            weighted += (end - cursor) * item.tariffCt;
            cursor = end;
        }
        if (cursor !== to) continue;
        const rate = weighted / duration;
        if (!best || rate < best.rate) best = { from, to, rate };
    }
    return best;
}

function dayType(day) {
    const weekday = new Date(day + 'T12:00:00Z').getUTCDay();
    return weekday === 0 || weekday === 6 ? 'weekend' : 'weekday';
}

function summarizeComparison(yesterday, kWh, samples, useStdDev = false) {
    if (kWh === null || samples.length < 3) return null;
    const average = samples.reduce((sum, value) => sum + value, 0) / samples.length;
    const difference = kWh - average;
    const variance = samples.reduce((sum, value) => sum + (value - average) ** 2, 0) / samples.length;
    const stdDev = Math.sqrt(variance);
    // Use both a relative and an absolute threshold to suppress small fluctuations.
    const threshold = useStdDev
        ? Math.max(0.5, average * 0.25, 1.5 * stdDev)
        : Math.max(0.5, average * 0.25);
    const trend = difference >= threshold ? 'high' : difference <= -threshold ? 'low' : 'usual';
    return useStdDev
        ? { yesterday, kWh, average, difference, stdDev, trend, days: samples.length }
        : { yesterday, kWh, average, difference, trend, days: samples.length };
}

function topDeviceDrivers(ledger, yesterday, priorDays) {
    const target = ledger.deviceDays?.[yesterday];
    if (!target || typeof target !== 'object') return [];
    const drivers = [];
    for (const [id, entry] of Object.entries(target)) {
        const kWh = entry?.kWh;
        if (!Number.isFinite(kWh) || kWh <= 0) continue;
        const history = priorDays
            .map(day => ledger.deviceDays?.[day]?.[id]?.kWh)
            .filter(value => Number.isFinite(value) && value >= 0);
        if (history.length < 2) continue;
        const average = history.reduce((sum, value) => sum + value, 0) / history.length;
        const difference = kWh - average;
        if (difference >= Math.max(0.2, average * 0.2)) {
            drivers.push({
                id,
                name: entry.name || id,
                room: entry.room || '',
                kWh,
                average,
                difference,
            });
        }
    }
    return drivers.sort((a, b) => b.difference - a.difference).slice(0, 3);
}

function priceOverview(prices, now) {
    const upcoming = prices.filter(item => Number.isFinite(item.start_timestamp) &&
        Number.isFinite(item.end_timestamp) && item.end_timestamp > item.start_timestamp &&
        item.end_timestamp > now && item.start_timestamp < now + 24 * 3600000 &&
        Number.isFinite(item.tariffCt));
    if (!upcoming.length) return null;
    const current = upcoming.find(item => item.start_timestamp <= now && item.end_timestamp > now) || null;
    let durationSum = 0;
    let weightedSum = 0;
    for (const item of upcoming) {
        const span = Math.min(item.end_timestamp, now + 24 * 3600000) - Math.max(item.start_timestamp, now);
        if (span <= 0) continue;
        durationSum += span;
        weightedSum += span * item.tariffCt;
    }
    const average24h = durationSum > 0 ? weightedSum / durationSum : null;
    const currentRate = current ? current.tariffCt : null;
    const belowAverage = currentRate !== null && average24h !== null ? currentRate < average24h : null;
    return { currentRate, average24h, belowAverage };
}

function energyInsights(ledger, prices, now) {
    const date = new Date(localDay(now) + 'T12:00:00Z');
    const dayBefore = () => {
        date.setUTCDate(date.getUTCDate() - 1);
        return date.toISOString().slice(0, 10);
    };
    const readDay = day => recordedKWh(ledger, day);

    const yesterday = dayBefore();
    const kWh = readDay(yesterday);
    const recentDays = Array.from({ length: 28 }, () => dayBefore());
    const sevenDaySamples = recentDays.slice(0, 7).map(readDay).filter(value => value !== null);
    const comparison = summarizeComparison(yesterday, kWh, sevenDaySamples, false);

    const targetType = dayType(yesterday);
    const sameTypeSamples = recentDays
        .filter(day => dayType(day) === targetType)
        .map(readDay)
        .filter(value => value !== null);
    const weekdayComparison = summarizeComparison(yesterday, kWh, sameTypeSamples, true);
    const topConsumers = topDeviceDrivers(ledger, yesterday, recentDays.slice(0, 7));

    const cheapest = prices.filter(item => item.start_timestamp >= now &&
        item.end_timestamp <= now + 24 * 3600000 && Number.isFinite(item.tariffCt))
        .reduce((best, item) => !best || item.tariffCt < best.tariffCt ||
            (item.tariffCt === best.tariffCt && item.start_timestamp < best.start_timestamp) ? item : best, null);
    const twoHours = cheapestWindow(prices, now, 2 * 3600000);
    return {
        comparison,
        weekdayComparison: weekdayComparison && { ...weekdayComparison, dayType: targetType },
        topConsumers,
        cheapestTwoHours: twoHours,
        cheapestWindows: {
            oneHour: cheapestWindow(prices, now, 3600000),
            twoHours,
            threeHours: cheapestWindow(prices, now, 3 * 3600000),
            fourHours: cheapestWindow(prices, now, 4 * 3600000),
        },
        priceSignal: priceOverview(prices, now),
        cheapest: cheapest && { from: cheapest.start_timestamp, to: cheapest.end_timestamp, rate: cheapest.tariffCt },
    };
}

module.exports = energyInsights;

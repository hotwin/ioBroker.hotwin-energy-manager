'use strict';

const { localDay, recordedKWh } = require('./consumption');
const calculateTariff = require('./tariff');

const DAY = 86400000;
const dayOffset = (day, offset) => new Date(Date.parse(day + 'T00:00:00Z') + offset * DAY).toISOString().slice(0, 10);
const countDays = (from, to) => (Date.parse(to) - Date.parse(from)) / DAY + 1;

function dailyRecord(ledger, day) {
    const energy = recordedKWh(ledger, day);
    if (!Number.isFinite(energy) || energy < 0) return null;
    const item = ledger.days[day];
    const priced = Number.isFinite(item.pricedKWh) && item.pricedKWh > 0 ? Math.min(energy, item.pricedKWh) : 0;
    return { day, kWh: energy, pricedKWh: priced, costEUR: priced > 0 && Number.isFinite(item.costEUR) ? item.costEUR : null };
}

function summarize(records) {
    const kWh = records.reduce((sum, item) => sum + item.kWh, 0);
    const priced = records.filter(item => item.costEUR !== null);
    const pricedKWh = priced.reduce((sum, item) => sum + item.pricedKWh, 0);
    return { days: records.length, kWh: records.length ? kWh : null, pricedKWh,
        variableEUR: priced.length ? priced.reduce((sum, item) => sum + item.costEUR, 0) : null,
        coverage: kWh > 0 ? Math.min(1, pricedKWh / kWh) : null };
}

function periodContractTotals(config, from, through, divisor) {
    if (!Array.isArray(config?.tariffHistory) || !config.tariffHistory.length || from > through) return null;
    let fixedTotal = 0;
    let advanceTotal = 0;
    let hasFixed = true;
    let hasAdvance = true;
    const totalDays = countDays(from, through);
    for (let i = 0; i < totalDays; i++) {
        const day = dayOffset(from, i);
        const { contract } = calculateTariff(config, null, day);
        const active = contract.configured && !['inactive', 'future', 'incomplete', 'unsupported'].includes(contract.status);
        if (!active || !Number.isFinite(contract.fixedMonthlyGross)) hasFixed = false;
        else fixedTotal += contract.fixedMonthlyGross / divisor;
        if (!active || !Number.isFinite(contract.advanceMonthly)) hasAdvance = false;
        else advanceTotal += contract.advanceMonthly / divisor;
    }
    return {
        fixedTotal: hasFixed ? fixedTotal : null,
        advanceTotal: hasAdvance ? advanceTotal : null,
    };
}

function costManager(ledger, contract, now, config = null) {
    const today = localDay(now);
    const monthStart = today.slice(0, 7) + '-01';
    const yearStart = today.slice(0, 4) + '-01-01';
    const yearEnd = today.slice(0, 4) + '-12-31';
    const monthDate = new Date(monthStart + 'T00:00:00Z');
    monthDate.setUTCMonth(monthDate.getUTCMonth() + 1);
    const monthEnd = dayOffset(monthDate.toISOString().slice(0, 10), -1);
    const monthDays = countDays(monthStart, monthEnd);
    const yearDays = countDays(yearStart, yearEnd);
    const records = Object.keys(ledger.days || {}).filter(day => /^\d{4}-\d{2}-\d{2}$/.test(day) && day <= today)
        .map(day => dailyRecord(ledger, day)).filter(Boolean);
    const month = summarize(records.filter(item => item.day >= monthStart));
    const year = summarize(records.filter(item => item.day >= yearStart));
    const sample = summarize(records.filter(item => item.day < today && item.day >= dayOffset(today, -30) &&
        (!contract.start || item.day >= contract.start)));
    // Recorded days can be incomplete even when the price coverage is high.
    // Exclude today's partial day and require seven recorded days and 95% price coverage.
    const fixed = contract.configured && !['inactive','future','incomplete','unsupported'].includes(contract.status) &&
        (!contract.start || contract.start <= today) && Number.isFinite(contract.fixedMonthlyGross)
        ? contract.fixedMonthlyGross : null;
    const advance = Number.isFinite(contract.advanceMonthly) ? contract.advanceMonthly : null;
    const dailyEnergy = sample.days >= 7 ? sample.kWh / sample.days : null;
    // Estimate missing prices using the weighted mean price of priced energy.
    const dailyCost = dailyEnergy !== null && sample.coverage >= 0.95 && sample.pricedKWh > 0 && sample.variableEUR !== null
        ? sample.variableEUR / sample.pricedKWh * dailyEnergy : null;
    const historyStarts = Array.isArray(config?.tariffHistory)
        ? config.tariffHistory.map(item => item?.start).filter(s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s)).sort()
        : [];
    const effectiveStart = historyStarts.length ? historyStarts[0] : contract.start;
    const yearFrom = effectiveStart && effectiveStart > yearStart ? effectiveStart : yearStart;
    const yearActiveDays = yearFrom <= yearEnd ? countDays(yearFrom, yearEnd) : 0;
    const yearMonths = 12 * yearActiveDays / yearDays;
    const monthHistory = periodContractTotals(config, monthStart, monthEnd, monthDays);
    const yearHistory = periodContractTotals(config, yearFrom, yearEnd, yearDays / 12);
    const monthFixedTotal = monthHistory ? monthHistory.fixedTotal : fixed;
    const monthAdvanceTotal = monthHistory ? monthHistory.advanceTotal : advance;
    const yearFixedTotal = yearHistory ? yearHistory.fixedTotal : (fixed !== null ? fixed * yearMonths : null);
    const yearAdvanceTotal = yearHistory ? yearHistory.advanceTotal : (advance !== null ? advance * yearMonths : null);
    const monthForecast = dailyCost !== null && monthFixedTotal !== null ? dailyCost * monthDays + monthFixedTotal : null;
    const yearForecast = dailyCost !== null && yearFixedTotal !== null ? dailyCost * yearActiveDays + yearFixedTotal : null;
    return { today: dailyRecord(ledger, today), month, year, sample, monthDays, yearDays, yearActiveDays, fixedMonthly: fixed, advanceMonthly: advance,
        monthForecast, yearForecast, monthEnergyForecast: dailyEnergy === null ? null : dailyEnergy * monthDays,
        annualEnergyForecast: dailyEnergy === null ? null : dailyEnergy * yearActiveDays,
        monthBalance: monthForecast !== null && monthAdvanceTotal !== null ? monthAdvanceTotal - monthForecast : null,
        annualBalance: yearForecast !== null && yearAdvanceTotal !== null ? yearAdvanceTotal - yearForecast : null,
        seven: Array.from({ length: 7 }, (_, index) => {
            const day = dayOffset(today, index - 6);
            return dailyRecord(ledger, day) || { day, kWh: null, pricedKWh: null, costEUR: null };
        }) };
}

module.exports = costManager;

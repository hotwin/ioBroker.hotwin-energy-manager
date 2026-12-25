'use strict';

const surchargeKeys = ['markupCt', 'electricityTaxCt', 'networkCt', 'concessionCt', 'leviesCt'];

function numeric(value) {
    if (typeof value === 'string') {
        const input = value.trim();
        if (!/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(input)) return null;
        value = Number(input.replace(',', '.'));
    }
    return Number.isFinite(value) ? value : null;
}

function isDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(value);
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function resolveTariffConfig(config, day) {
    const history = Array.isArray(config.tariffHistory) ? config.tariffHistory : null;
    if (!history?.length || !isDate(day)) return { effective: config, overlap: false, invalidHistory: false };
    const entries = history.filter(item => item && typeof item === 'object');
    if (entries.length !== history.length) return { effective: config, overlap: false, invalidHistory: true };
    const validRanges = [];
    for (const entry of entries) {
        if (!isDate(entry.start)) return { effective: config, overlap: false, invalidHistory: true };
        if (entry.end != null && entry.end !== '' && (!isDate(entry.end) || entry.end < entry.start)) {
            return { effective: config, overlap: false, invalidHistory: true };
        }
        validRanges.push({ ...entry, endDate: entry.end || '9999-12-31' });
    }
    validRanges.sort((a, b) => a.start.localeCompare(b.start));
    for (let i = 1; i < validRanges.length; i++) {
        if (validRanges[i].start <= validRanges[i - 1].endDate) {
            return { effective: config, overlap: true, invalidHistory: false };
        }
    }
    const match = validRanges.find(entry => entry.start <= day && day <= entry.endDate);
    if (!match) return { effective: config, overlap: false, invalidHistory: false };
    const overrides = Object.fromEntries(Object.entries(match).filter(([key]) =>
        key !== 'start' && key !== 'end' && key !== 'endDate'));
    return { effective: { ...config, ...overrides, contractStart: match.start }, overlap: false, invalidHistory: false };
}

function calculateTariff(config, marketCt, day) {
    const { effective, overlap, invalidHistory } = resolveTariffConfig(config, day);
    const formula = effective.tariffFormula || 'additive';
    const hourly = formula === 'awattarHourly';
    const surcharges = surchargeKeys.map(key => numeric(effective[key]));
    const extraCt = surcharges.every(value => value !== null && value >= 0)
        ? surcharges.reduce((sum, value) => sum + value, 0)
        : null;
    const vatPercent = numeric(effective.vatPercent);
    const vat = vatPercent !== null && vatPercent >= 0 && vatPercent <= 100 ? 1 + vatPercent / 100 : null;
    const start = effective.contractStart || null;
    const configured = effective.tariffConfigured === true;
    const base = numeric(effective.baseMonthly);
    const meter = numeric(effective.meterAnnual);
    const advance = numeric(effective.advanceMonthly);
    const marketMarkup = numeric(effective.marketMarkupPercent);
    const min = numeric(effective.energyMinGrossCt);
    const max = numeric(effective.energyMaxGrossCt);
    const invalidLimit = key => effective[key] != null && effective[key] !== '' && numeric(effective[key]) === null;

    let status = 'available';
    if (!configured) status = 'inactive';
    else if (overlap || invalidHistory) status = 'incomplete';
    else if (!hourly && formula !== 'additive') status = 'unsupported';
    else if (extraCt === null || vat === null || (start && !isDate(start)) ||
        (hourly && (marketMarkup === null || marketMarkup < 0 || marketMarkup > 100 ||
            invalidLimit('energyMinGrossCt') || invalidLimit('energyMaxGrossCt') ||
            (min !== null && max !== null && min > max)))) status = 'incomplete';
    else if (start && day < start) status = 'future';
    else if (!Number.isFinite(marketCt)) status = 'noMarket';

    let tariffCt = null;
    let breakdown = null;
    if (status === 'available') {
        const percentageCt = hourly ? Math.abs(marketCt) * marketMarkup / 100 : 0;
        const energyNet = marketCt + percentageCt;
        let energyGross = energyNet * vat;
        if (hourly) energyGross = Math.min(max ?? Infinity, Math.max(min ?? -Infinity, energyGross));
        tariffCt = energyGross + extraCt * vat;
        if (!Number.isFinite(tariffCt)) {
            tariffCt = null;
            status = 'incomplete';
        } else {
            breakdown = { marketCt, percentageCt, ...Object.fromEntries(surchargeKeys.map((key, index) => [key, surcharges[index]])),
                vatCt: (energyNet + extraCt) * (vat - 1), limitCt: energyGross - energyNet * vat };
        }
    }
    const contract = {
        configured,
        start,
        status,
        ...(overlap && { overlap: true }),
        extraCt,
        ...(breakdown && { breakdown }),
        fixedMonthlyGross: vat !== null && base !== null && base >= 0 && meter !== null && meter >= 0
            ? (base + meter / 12) * vat
            : null,
        advanceMonthly: advance !== null && advance >= 0 ? advance : null,
    };
    return { contract, tariffCt };
}

module.exports = calculateTariff;
module.exports.resolveTariffConfig = resolveTariffConfig;

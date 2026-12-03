'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const costManager = require('../lib/cost-manager');
const now = Date.parse('2026-11-25T18:00:00Z');
const contract = { configured: true, status: 'available', fixedMonthlyGross: 12, advanceMonthly: 100 };
const ledger = { days: Object.fromEntries(Array.from({ length: 7 }, (_, i) => [
    '2026-11-' + (18 + i), { kWh: 10, pricedKWh: 10, costEUR: 3 },
])) };

test('forecasts from completed recorded days, excludes today, separates fixed charges and advances', () => {
    const result = costManager({ days: { ...ledger.days, '2026-11-25': { kWh: 2, pricedKWh: 2, costEUR: 0.6 } } }, contract, now);
    assert.equal(result.month.kWh, 72);
    assert.equal(result.sample.days, 7);
    assert.equal(result.monthForecast, 102);
    assert.equal(result.monthBalance, -2);
    assert.equal(result.yearForecast, 1239);
    assert.equal(result.annualBalance, -39);
    assert.equal(result.seven.length, 7);
});

test('missing data and low tariff coverage do not produce cost estimates', () => {
    const empty = costManager({ days: {} }, contract, now);
    assert.equal(empty.month.kWh, null);
    assert.equal(empty.monthForecast, null);
    assert.equal(empty.seven[0].costEUR, null);
    const incomplete = { days: Object.fromEntries(Object.entries(ledger.days).map(([day, item]) =>
        [day, { ...item, pricedKWh: 5 }])) };
    assert.equal(costManager(incomplete, contract, now).monthForecast, null);
    assert.equal(costManager(ledger, { ...contract, configured: false }, now).yearForecast, null);
});

test('measured zero remains distinct from absent data and negative prices are retained', () => {
    const result = costManager({ days: { '2026-11-24': { kWh: 4, pricedKWh: 4, costEUR: -1 },
        '2026-11-25': { kWh: 0, pricedKWh: 0, costEUR: 0 } }, deviceDays: { '2026-11-25': { meter: { kWh: 0 } } } }, contract, now);
    assert.equal(result.today.kWh, 0);
    assert.equal(result.month.variableEUR, -1);
    assert.equal(result.monthForecast, null);
});

test('partial-year contract restricts sample, but the balance is a full-year run rate', () => {
    const result = costManager(ledger, { ...contract, start: '2026-11-18' }, now);
    assert.equal(result.annualBalance, -39);
    assert.equal(costManager(ledger, { ...contract, start: '2026-11-19' }, now).annualBalance, null);
    assert.equal(costManager(ledger, { ...contract, start: '2026-12-01' }, now).annualBalance, null);
});

test('missing, negative or inactive advances are not treated as actual payments', () => {
    for (const advanceMonthly of [null, undefined, -1, NaN]) {
        const result = costManager(ledger, { ...contract, advanceMonthly }, now);
        assert.equal(result.annualBalance, null);
        assert.equal(result.monthBalance, null);
        assert.equal(result.yearForecast, 1239);
    }
    const zero = costManager(ledger, { ...contract, advanceMonthly: 0 }, now);
    assert.equal(zero.annualBalance, -1239);
    const inactive = costManager(ledger, { ...contract, status: 'inactive' }, now);
    assert.equal(inactive.advanceMonthly, null);
    assert.equal(inactive.annualBalance, null);
});

test('cost forecast estimates unpriced energy at observed average price only above coverage threshold', () => {
    const partial = { days: Object.fromEntries(Object.entries(ledger.days).map(([day, item]) =>
        [day, { ...item, pricedKWh: 9.5, costEUR: 2.85 }])) };
    const result = costManager(partial, contract, now);
    assert.equal(result.sample.coverage, 0.95);
    assert.ok(Math.abs(result.monthForecast - 102) < 1e-9);
    assert.ok(Math.abs(result.sample.variableEUR - 19.95) < 1e-9);
    const below = { days: Object.fromEntries(Object.entries(partial.days).map(([day, item]) =>
        [day, { ...item, pricedKWh: 9.49 }])) };
    assert.equal(costManager(below, contract, now).monthForecast, null);
    const negative = { days: Object.fromEntries(Object.entries(partial.days).map(([day, item]) =>
        [day, { ...item, costEUR: -2.85 }])) };
    assert.ok(Math.abs(costManager(negative, contract, now).monthForecast + 78) < 1e-9);
});

test('inconsistent price coverage cannot produce a forecast', () => {
    for (const fields of [{ pricedKWh: 11 }, { costEUR: null }]) {
        const invalid = { days: Object.fromEntries(Object.entries(ledger.days).map(([day, item]) =>
            [day, { ...item, ...fields }])) };
        const result = costManager(invalid, contract, now);
        assert.equal(result.sample.coverage, 0);
        assert.equal(result.monthForecast, null);
        assert.equal(result.annualBalance, null);
    }
});

test('month and year run rates use real calendar lengths including leap years', () => {
    for (const [year, month, monthDays, yearDays] of [[2027, '02', 28, 365], [2028, '02', 29, 366], [2028, '03', 31, 366]]) {
        const day = Date.parse(year + '-' + month + '-01T12:00:00Z');
        const prior = { days: Object.fromEntries(Array.from({ length: 7 }, (_, i) =>
            [new Date(day - (i + 1) * 86400000).toISOString().slice(0, 10), { kWh: 10, pricedKWh: 10, costEUR: 3 }])) };
        const result = costManager(prior, contract, day);
        assert.equal(result.monthDays, monthDays);
        assert.equal(result.yearDays, yearDays);
        assert.equal(result.monthForecast, 3 * monthDays + 12);
        assert.equal(result.annualBalance, 1200 - (3 * yearDays + 144));
    }
});

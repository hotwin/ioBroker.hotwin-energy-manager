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

test('contract start during the year prorates fixed charges and advances by days', () => {
    const result = costManager(ledger, { ...contract, start: '2026-07-01' }, now);
    assert.equal(result.yearActiveDays, 184);
    assert.ok(Math.abs(result.yearForecast - (184 * 3 + 144 * 184 / 365)) < 1e-9);
    assert.ok(Math.abs(result.annualBalance - (1200 * 184 / 365 - result.yearForecast)) < 1e-9);
    assert.equal(costManager(ledger, contract, now).yearActiveDays, 365);
});

test('days without a price do not lower the cost run rate', () => {
    const days = { ...ledger.days, '2026-11-17': { kWh: 0.4, pricedKWh: 0, costEUR: null } };
    const result = costManager({ days }, contract, now);
    assert.ok(Math.abs(result.monthForecast - (0.3 * (70.4 / 8) * 30 + 12)) < 1e-9);
});

test('missing forecast or advance yields no balance', () => {
    assert.equal(costManager({ days: {} }, contract, now).monthBalance, null);
    const none = costManager(ledger, { ...contract, advanceMonthly: null }, now);
    assert.equal(none.monthBalance, null);
    assert.equal(none.annualBalance, null);
    assert.equal(none.monthForecast, 102);
});

test('month length follows the calendar month', () => {
    const feb = costManager({ days: Object.fromEntries(Array.from({ length: 7 }, (_, i) =>
        ['2027-02-' + String(10 + i).padStart(2, '0'), { kWh: 10, pricedKWh: 10, costEUR: 3 }])) },
    contract, Date.parse('2027-02-20T12:00:00Z'));
    assert.equal(feb.monthDays, 28);
    assert.equal(feb.monthForecast, 3 * 28 + 12);
});

test('mid-year and mid-month tariffHistory prorates fixed charges and advances accurately', () => {
    const config = {
        tariffConfigured: true,
        markupCt: 0, networkCt: 10, electricityTaxCt: 0, concessionCt: 0, leviesCt: 0,
        vatPercent: 0, meterAnnual: 0,
        tariffHistory: [
            { start: '2026-01-01', end: '2026-11-15', baseMonthly: 12, advanceMonthly: 90 },
            { start: '2026-11-16', baseMonthly: 24, advanceMonthly: 120 },
        ],
    };
    const active = { configured: true, start: '2026-11-16', status: 'available', fixedMonthlyGross: 24, advanceMonthly: 120 };
    const result = costManager(ledger, active, now, config);
    // November has 30 days: 15 days at 12 + 15 days at 24 => 18 EUR fixed, 105 EUR advance
    assert.ok(Math.abs(result.monthForecast - (3 * 30 + 18)) < 1e-9);
    assert.ok(Math.abs(result.monthBalance - (105 - result.monthForecast)) < 1e-9);
    // Year 2026 has 365 days: 319 days (Jan 1..Nov 15) at 12/mo + 46 days (Nov 16..Dec 31) at 24/mo
    const expectedYearFixed = (319 * 12 + 46 * 24) * 12 / 365;
    const expectedYearAdvance = (319 * 90 + 46 * 120) * 12 / 365;
    assert.ok(Math.abs(result.yearForecast - (3 * 365 + expectedYearFixed)) < 1e-9);
    assert.ok(Math.abs(result.annualBalance - (expectedYearAdvance - result.yearForecast)) < 1e-9);
});

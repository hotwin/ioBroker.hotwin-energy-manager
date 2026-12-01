'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../admin/dashboard.js'), 'utf8');
const start = source.indexOf('function flowAccounting(');
const context = vm.createContext({ dayKey: ts => new Date(ts).toISOString().slice(0, 10) });
vm.runInContext(source.slice(start, source.indexOf('function renderFlow(', start)), context);
const day = '2026-12-01';
const run = (daily, deviceDays, flags = {}) => context.flowAccounting({
    daily: { [day]: daily }, deviceDays: { [day]: deviceDays }, ...flags,
}, day, day);
test('flow uses confirmed remainder once, not as additional total energy', () => {
    const result = run({ kWh: 15, houseMeasured: true }, { device: { kWh: 11 }, '@unassigned-house': { kWh: 4 } });
    assert.equal(result.total, 15);
    assert.equal(result.devices, 11);
    assert.equal(result.rest, 4);
    assert.equal(result.balance, 0);
    assert.equal(result.incomplete, false);
});
test('unresolved difference is separate from measured remainder', () => {
    const result = run({ kWh: 15, houseMeasured: true, houseComparisonIncomplete: true }, { device: { kWh: 11 } });
    assert.equal(result.total, 15);
    assert.equal(result.rest, null);
    assert.equal(result.balance, 4);
    assert.equal(result.incomplete, true);
});
test('overlapping or lagging readings never generate negative rest', () => {
    const result = run({ kWh: 13.533, houseMeasured: true, houseComparisonIncomplete: true }, { device: { kWh: 13.537 } });
    assert.equal(result.balance, 0);
    assert.equal(result.rest, null);
    assert.equal(result.mismatch, true);
});
test('legacy device-only totals are not treated as house accounting', () => {
    const result = run({ kWh: 15 }, { device: { kWh: 11 } });
    assert.equal(result.active, false);
    assert.equal(result.balance, 0);
    assert.equal(result.rest, null);
});
test('configured current period displays pending rest before first increment', () => {
    const result = run({ kWh: 0, houseComparisonIncomplete: true }, {}, { houseAccounting: true, ts: Date.parse(day + 'T12:00:00Z') });
    assert.equal(result.active, true);
    assert.equal(result.incomplete, true);
    assert.equal(result.rest, null);
    assert.equal(result.total, null);
});

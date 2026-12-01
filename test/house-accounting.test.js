'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const accumulate = require('../lib/consumption');
const { summarizePeriods } = require('../lib/period-totals');
const costManager = require('../lib/cost-manager');
const t = Date.parse('2026-12-01T10:00:00Z');
const read = (energyKWh, energyTs) => [{ id: 'device', meterId: 'device.energy', energyKWh, energyTs }];
const house = (energyKWh, energyTs) => ({ meterId: 'house.energy', energyKWh, energyTs });
const run = (old, value, total, at, devices = read(value, at)) =>
    accumulate(old, devices, at, 38, 'Europe/Berlin', 1, t + 3600000, house(total, at));
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-9, actual + ' != ' + expected);
test('house meter includes remainder exactly once, with separate device allocation and cost', () => {
    const a = run(null, 100, 500, t);
    const b = run(a, 111, 515, t + 30000);
    const day = b.days[b.day];
    close(day.kWh, 15);
    close(day.costEUR, 5.7);
    close(day.unassignedKWh, 4);
    close(day.unassignedCostEUR, 1.52);
    close(b.deviceDays[b.day].device.kWh, 11);
    close(b.deviceDays[b.day]['@unassigned-house'].kWh, 4);
    close(summarizePeriods(b).get('total').periods.currentMonth.energy, 15);
    close(costManager(b, {}, t + 30000).today.kWh, 15);
    const c = run(JSON.parse(JSON.stringify(b)), 112, 517, t + 60000);
    close(c.days[c.day].kWh, 17);
    close(c.days[c.day].unassignedKWh, 5);
});
test('unavailable or excessive device delta does not corrupt house total', () => {
    const a = run(null, 100, 500, t);
    const b = run(a, null, 502, t + 30000);
    close(b.days[b.day].kWh, 2);
    assert.equal(b.days[b.day].unassignedKWh, undefined);
    assert.equal(b.days[b.day].houseComparisonIncomplete, true);
    const c = run(a, 105, 502, t + 30000);
    close(c.days[c.day].kWh, 2);
    assert.equal(c.days[c.day].unassignedKWh, undefined);
});
test('source changes preserve past totals and do not add overlapping increments', () => {
    const a = accumulate(null, read(10,t),t,38);
    const b = accumulate(a,read(11,t+30000),t+30000,38);
    const c = run(b,12,100,t+60000);
    const d = run(c,13,102,t+90000);
    close(d.days[d.day].kWh,3);
    const e = accumulate(d,read(14,t+120000),t+120000,38);
    close(e.days[e.day].kWh,3);
    const f = accumulate(e,read(15,t+150000),t+150000,38);
    close(f.days[f.day].kWh,4);
});
test('main meter outage preserves baseline and does not switch to device totals', () => {
    const a = run(null,100,500,t);
    const b = run(a,101,null,t+30000);
    assert.equal(accumulate.recordedKWh(b,b.day),null);
    const c = run(b,102,504,t+60000);
    close(c.days[c.day].kWh,4);
    assert.equal(c.days[c.day].pricedKWh,0);
    assert.equal(c.days[c.day].houseComparisonIncomplete,true);
});

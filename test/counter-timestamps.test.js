'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const accumulate = require('../lib/consumption');
test('out-of-order counter timestamps retain the last accepted baseline', () => {
    const start = Date.parse('2026-12-01T10:00:00Z');
    const reading = (value, ts) => [{ id: 'one', meterId: 'one.energy', energyKWh: value, energyTs: ts }];
    const a = accumulate(null, reading(10, start), start, 30);
    const b = accumulate(a, reading(100, start - 1000), start + 30000, 30);
    assert.equal(b.days[b.day].kWh, 0);
    assert.equal(b.meters.one.value, 10);
    const c = accumulate(b, reading(100, start), start + 60000, 30);
    assert.equal(c.days[c.day].kWh, 0);
    const d = accumulate(c, reading(11, start + 90000), start + 90000, 30);
    assert.equal(d.days[d.day].kWh, 1);
    assert.equal(d.days[d.day].pricedKWh, 0);
});

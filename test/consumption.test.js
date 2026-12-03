'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const accumulate = require('../lib/consumption');
const t = Date.parse('2026-11-24T12:00:00Z');
const meter = (energyKWh, exclude=false) => [{id:'meter',energyKWh,exclude}];
test('first reading establishes baseline',()=> {
 const a=accumulate(null,meter(100),t,30);
 assert.equal(a.days[a.day].kWh,0);
});
test('meter delta and unchanged tariff produce consumption and cost',()=>{
 const a=accumulate(null,meter(100),t,30);
 const b=accumulate(a,meter(101),t+60000,30);
 assert.equal(b.days[b.day].kWh,1);
 assert.equal(b.days[b.day].costEUR,0.3);
});
for(const [name,value,delay,exclude] of [['reset',99,60000,false],['excluded',101,60000,true]]){
 test(name+' does not add consumption',()=>{
 const a=accumulate(null,meter(100),t,30);
 const b=accumulate(a,meter(value,exclude),t+delay,30);
 assert.equal(b.days[b.day].kWh,0);
 });
}
test('changed tariff records energy without assigning uncertain cost',()=>{
 const a=accumulate(null,meter(100),t,30);
 const b=accumulate(a,meter(101),t+60000,40);
 assert.equal(b.days[b.day].kWh,1);
 assert.equal(b.days[b.day].pricedKWh,0);
});
test('midnight allocates the short measured interval to both days',()=>{
 const midnight=Date.parse('2026-11-24T23:00:00Z');
 const a=accumulate(null,meter(100),midnight-30000,30);
 const b=accumulate(a,meter(101),midnight+30000,30);
 assert.notEqual(a.day,b.day);
 assert.equal(b.days[a.day].kWh,0.5);
 assert.equal(b.days[b.day].kWh,0.5);
 assert.equal(b.days[b.day].estimatedKWh,0.5);
});

test('an equal price in a different slot leaves the interval unpriced', () => {
 const a = accumulate(null, meter(10), t, 30, 'Europe/Berlin', 1);
 const b = accumulate(a, meter(11), t + 60000, 30, 'Europe/Berlin', 2);
 assert.equal(b.days[b.day].kWh, 1);
 assert.equal(b.days[b.day].pricedKWh, 0);
 assert.equal(a.days[a.day].kWh, 0);
});

test('adjacent tariff slots price the estimated consumption on each side of the boundary', () => {
 const a = accumulate(null, meter(10), t - 30000, 20, 'Europe/Berlin', t - 900000, t);
 const b = accumulate(a, meter(11), t + 30000, 40, 'Europe/Berlin', t, t + 900000);
 assert.equal(b.days[b.day].pricedKWh, 1);
 assert.ok(Math.abs(b.days[b.day].costEUR - 0.3) < 1e-12);
 assert.equal(b.days[b.day].estimatedKWh, 1);
});

test('persisted ledger resumes once after a short restart without double counting', () => {
    const a = accumulate(null, meter(100), t, 30);
    const b = accumulate(a, meter(101), t + 30000, 30);
    const restored = JSON.parse(JSON.stringify(b));
    const resumed = accumulate(restored, meter(102), t + 60000, 30);
    assert.equal(resumed.days[resumed.day].kWh, 2);
    const unchanged = accumulate(resumed, meter(102), t + 90000, 30);
    assert.equal(unchanged.days[unchanged.day].kWh, 2);
    const afterLongGap = accumulate(unchanged, meter(105), t + 360000, 30);
    assert.equal(afterLongGap.days[afterLongGap.day].kWh, 5);
    assert.equal(afterLongGap.days[afterLongGap.day].estimatedKWh, 3);
    assert.equal(afterLongGap.days[afterLongGap.day].pricedKWh, 2);
});

test('unavailable readings preserve the accepted baseline', () => {
    let a = accumulate(null, meter(100), t, 30);
    a = accumulate(a, meter(null), t + 30000, 30);
    a = accumulate(JSON.parse(JSON.stringify(a)), meter(102), t + 240000, 30);
    assert.equal(a.days[a.day].kWh, 2);
    assert.equal(a.days[a.day].pricedKWh, 0);
    assert.equal(a.days[a.day].estimatedKWh, 2);
});

test('one low reading is not a reset; increasing lower readings establish a new baseline', () => {
    const a = accumulate(null, meter(100), t, 30);
    const low = accumulate(a, meter(0), t + 30000, 30);
    assert.equal(low.meters.meter.value, 100);
    const recovered = accumulate(low, meter(101), t + 60000, 30);
    assert.equal(recovered.days[recovered.day].kWh, 1);
    const repeated = accumulate(low, meter(0), t + 60000, 30);
    assert.equal(repeated.meters.meter.value, 100);
    const reset = accumulate(repeated, meter(0.5), t + 90000, 30);
    assert.equal(reset.days[reset.day].kWh, 0.5);
    assert.equal(reset.meters.meter.value, 0.5);
});

test('multi-day recovery conserves energy and leaves uncertain prices unassigned', () => {
    const start = Date.parse('2026-11-24T11:00:00Z');
    const a = accumulate(null, meter(10), start, 30);
    const b = accumulate(a, meter(58), start + 48 * 3600000, 30);
    assert.equal(b.days['2026-11-24'].kWh, 12);
    assert.equal(b.days['2026-11-25'].kWh, 24);
    assert.equal(b.days['2026-11-26'].kWh, 12);
    for (const entry of Object.values(b.days)) {
        assert.equal(entry.estimatedKWh, entry.kWh);
        assert.equal(entry.pricedKWh, 0);
    }
});

test('DST transitions allocate by elapsed time instead of a fixed 24-hour day', () => {
    for (const [from, to, day, hours] of [
        ['2026-03-28T23:00:00Z', '2026-03-30T22:00:00Z', '2026-03-29', 23],
        ['2026-10-24T22:00:00Z', '2026-10-26T23:00:00Z', '2026-10-25', 25],
    ]) {
        const start = Date.parse(from);
        const end = Date.parse(to);
        const a = accumulate(null, meter(0), start, 30);
        const b = accumulate(a, meter((end - start) / 3600000), end, 30);
        assert.ok(Math.abs(b.days[day].kWh - hours) < 1e-8);
        assert.equal(b.days[day].pricedKWh, 0);
    }
});

test('out-of-order collection does not replace the accepted baseline', () => {
    const a = accumulate(null, meter(100), t, 30);
    const b = accumulate(a, meter(50), t - 30000, 30);
    assert.equal(b.meters.meter.value, 100);
});

test('a gap beyond the recoverable history retains the accepted baseline', () => {
    const a = accumulate(null, meter(100), t, 30);
    const b = accumulate(a, meter(500), t + 401 * 86400000, 30);
    assert.equal(b.meters.meter.value, 100);
    assert.equal(b.meters.meter.recoveryPending, true);
});

test('future-dated device samples cannot replace the baseline or inflate consumption', () => {
    const reading = (energyKWh, energyTs) => [{ id: 'meter', meterId: 'energy', energyKWh, energyTs }];
    const a = accumulate(null, reading(100, t), t, 30);
    const b = accumulate(a, reading(900, t + 120000), t + 30000, 30);
    assert.equal(b.meters.meter.value, 100);
    assert.equal(b.days[b.day].kWh, 0);
    const c = accumulate(b, reading(102, t + 60000), t + 60000, 30);
    assert.equal(c.days[c.day].kWh, 2);
    assert.equal(c.days[c.day].pricedKWh, 0);
    const d = accumulate(c, reading(102, t + 60000), t + 90000, 30);
    assert.equal(d.days[d.day].kWh, 2);
});
test('future-dated first device sample cannot establish a baseline', () => {
    const a = accumulate(null, [{ id: 'meter', energyKWh: 900, energyTs: t + 1 }], t, 30);
    assert.equal(a.meters.meter, undefined);
});

test('optional power limit rejects positive spikes and recovers the original baseline once', () => {
    const reading = (energyKWh, energyTs) => [{ id: 'meter', meterId: 'energy', energyKWh, energyTs, maxPowerW: 6000 }];
    const a = accumulate(null, reading(100, t), t, 30);
    const spike = accumulate(a, reading(900, t + 60000), t + 60000, 30);
    assert.equal(spike.meters.meter.value, 100);
    assert.equal(spike.meters.meter.pendingJump, true);
    assert.equal(spike.days[spike.day].kWh, 0);
    const b = accumulate(JSON.parse(JSON.stringify(spike)), reading(100.2, t + 180000), t + 180000, 30);
    assert.ok(Math.abs(b.days[b.day].kWh - 0.2) < 1e-9);
    assert.equal(b.days[b.day].pricedKWh, 0);
    assert.equal(b.meters.meter.pendingJump, undefined);
    const c = accumulate(b, reading(100.2, t + 180000), t + 210000, 30);
    assert.equal(c.days[c.day].kWh, b.days[b.day].kWh);
});

test('power limit uses reading timestamps, not repeated polling times', () => {
    const reading = (energyKWh, energyTs) => [{ id: 'meter', meterId: 'energy', energyKWh, energyTs, maxPowerW: 6000 }];
    let a = accumulate(null, reading(100, t), t, 30);
    a = accumulate(a, reading(100, t), t + 30000, 30);
    const b = accumulate(a, reading(100.1, t + 60000), t + 60000, 30);
    assert.ok(Math.abs(b.days[b.day].kWh - 0.1) < 1e-9);
    assert.equal(b.meters.meter.pendingJump, undefined);
});

test('power limit is opt-in and accepts a plausible long-gap delta', () => {
    const reading = (energyKWh, energyTs, maxPowerW) => [{ id: 'meter', meterId: 'energy', energyKWh, energyTs, maxPowerW }];
    const a = accumulate(null, reading(100, t, 6000), t, 30);
    const b = accumulate(a, reading(124, t + 8 * 3600000, 6000), t + 8 * 3600000, 30);
    assert.equal(b.days[b.day].kWh, 24);
    assert.equal(b.days[b.day].pricedKWh, 0);
    const unrestricted = accumulate(a, reading(200, t + 60000, 0), t + 60000, 30);
    assert.equal(unrestricted.days[unrestricted.day].kWh, 100);
});

test('main meter uses its own optional power limit', () => {
    const main = (energyKWh, energyTs) => ({ meterId: 'house', energyKWh, energyTs, maxPowerW: 12000 });
    const run = (previous, value, at) => accumulate(previous, [], at, 30, 'Europe/Berlin', null, null, main(value, at));
    const a = run(null, 100, t);
    const b = run(a, 500, t + 60000);
    assert.equal(b.meters['@house-meter'].value, 100);
    assert.equal(b.meters['@house-meter'].pendingJump, true);
    assert.equal(b.days[b.day].kWh, 0);
    const c = run(b, 100.3, t + 120000);
    assert.ok(Math.abs(c.days[c.day].kWh - 0.3) < 1e-9);
});

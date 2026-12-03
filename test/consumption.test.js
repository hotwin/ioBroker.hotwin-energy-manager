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
for(const [name,value,delay,exclude] of [['reset',99,60000,false],['gap',101,240000,false],['excluded',101,60000,true]]){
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
    assert.equal(afterLongGap.days[afterLongGap.day].kWh, 2);
});

test('hour boundary preserves the full measured delta', () => {
    const a = accumulate(null, meter(100), t - 30000, 30);
    const b = accumulate(a, meter(101), t + 30000, 30);
    assert.equal(b.hourly[t - 3600000], 0.5);
    assert.equal(b.hourly[t], 0.5);
    assert.equal(b.days[b.day].kWh, 1);
});

test('sample exactly at the hour boundary belongs to the preceding interval', () => {
    const a = accumulate(null, meter(100), t - 60000, 30);
    const b = accumulate(a, meter(101), t, 30);
    assert.equal(b.hourly[t - 3600000], 1);
    assert.equal(b.hourly[t], undefined);
});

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
    assert.equal(afterLongGap.days[afterLongGap.day].costEUR, 0.6);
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

test('older and duplicate polls do not replace the meter baseline or tariff', () => {
    const first = accumulate(null, meter(100), t, 30);
    const latest = accumulate(first, meter(101), t + 60000, 30);
    const older = accumulate(latest, meter(100.5), t + 30000, 99);
    assert.equal(older, latest);
    const duplicate = accumulate(older, meter(100.75), t + 60000, 99);
    assert.equal(duplicate, latest);
    const next = accumulate(duplicate, meter(102), t + 90000, 30);
    assert.equal(next.days[next.day].kWh, 2);
    assert.equal(next.days[next.day].pricedKWh, 2);
    assert.equal(next.days[next.day].costEUR, 0.6);
});

test('legacy persisted meter timestamps reject replay after a restart', () => {
    const restored = JSON.parse(JSON.stringify(accumulate(null, meter(100), t, 30)));
    delete restored.lastSampleTs;
    const replay = accumulate(restored, meter(99), t - 1000, 40);
    assert.equal(replay, restored);
    assert.equal(accumulate(replay, meter(101), t + 30000, 30).days[restored.day].kWh, 1);
});

test('a late empty poll cannot clear the last valid meter baseline', () => {
    const a = accumulate(null, meter(100), t, 30);
    const late = accumulate(a, [], t - 1000, 30);
    assert.equal(late, a);
    assert.equal(accumulate(late, meter(101), t + 30000, 30).days[a.day].kWh, 1);
});


test('a long gap across the Berlin spring clock change uses actual elapsed hours', () => {
    const start = Date.parse('2026-03-28T22:00:00Z');
    const end = Date.parse('2026-03-29T23:00:00Z');
    const first = accumulate(null, meter(10), start, 32);
    const recovered = accumulate(JSON.parse(JSON.stringify(first)), meter(35), end, 32);
    assert.deepEqual(Object.values(recovered.days).map(day => day.kWh).sort((a, b) => a - b), [1, 1, 23]);
    for (const [day, hours] of [['2026-03-28', 1], ['2026-03-29', 23], ['2026-03-30', 1]]) {
        assert.equal(recovered.days[day].kWh, hours);
        assert.equal(recovered.days[day].estimatedKWh, hours);
        assert.equal(recovered.days[day].pricedKWh, 0);
        assert.equal(recovered.days[day].costEUR, 0);
        assert.equal(recovered.deviceDays[day].meter.kWh, hours);
    }
    assert.deepEqual(recovered.hourly, {});
    assert.equal(accumulate(recovered, meter(35), end, 32), recovered);
});

test('long gaps do not count a reset or a replacement meter', () => {
    const first = accumulate(null, [{ id: 'm', meterId: 'original', energyKWh: 50 }], t, 32);
    for (const [meterId, energyKWh] of [['original', 2], ['replacement', 100]]) {
        const after = accumulate(first, [{ id: 'm', meterId, energyKWh }], t + 7200000, 32);
        assert.equal(after.days[after.day].kWh, 0);
    }
});

test('a gap older than daily retention only materializes retained dates', () => {
    const dayMs = 86400000;
    const start = Date.parse('2024-01-01T00:00:00.000Z');
    const end = start + 450 * dayMs;
    const first = accumulate(null, meter(0), start, 25, 'UTC');
    const after = accumulate(first, meter(450), end, 25, 'UTC');
    assert.equal(Object.keys(after.days).length, 400);
    assert.equal(Object.values(after.days).reduce((total, day) => total + day.kWh, 0), 399);
    assert.deepEqual(after.hourly, {});
});

test('invalid samples from the same meter preserve its last good reading', () => {
    const first = accumulate(null, meter(10), t, 32);
    const missing = accumulate(first, meter(null), t + 30000, 32);
    const invalid = accumulate(missing, meter(-1), t + 60000, 32);
    const restored = accumulate.parseLedger(JSON.stringify(invalid));
    const next = accumulate(restored, meter(11), t + 90000, 32);
    assert.equal(next.days[next.day].kWh, 1);
    assert.equal(next.days[next.day].estimatedKWh, 1);
    assert.equal(next.days[next.day].pricedKWh, 0);
    assert.deepEqual(next.hourly, {});
});

test('an invalid sample from a changed or excluded meter does not bridge the old baseline', () => {
    const first = accumulate(null, [{ id: 'm', meterId: 'original', energyKWh: 50 }], t, 32);
    for (const [meterId, exclude] of [['replacement', false], ['original', true]]) {
        const missing = accumulate(first, [{ id: 'm', meterId, exclude, energyKWh: null }], t + 30000, 32);
        const next = accumulate(missing, [{ id: 'm', meterId, energyKWh: 52 }], t + 60000, 32);
        assert.equal(next.days[next.day].kWh, 0);
    }
});

test('one low outlier cannot replace the last valid counter or inflate the next delta', () => {
    const first = accumulate(null, meter(100), t, 30);
    const dip = accumulate(first, meter(1), t + 30000, 30);
    assert.equal(dip.meters.meter.value, 100);
    const recovered = accumulate(dip, meter(101), t + 60000, 30);
    assert.equal(recovered.days[recovered.day].kWh, 1);
    assert.equal(recovered.days[recovered.day].pricedKWh, 0);
    assert.equal(recovered.meters.meter.pendingReset, undefined);
});

test('a cached or older source reading cannot confirm a reset; a fresh reading can', () => {
    const reading = (value, energyTs) => [{ id: 'm', meterId: 'original', energyKWh: value, energyTs }];
    const first = accumulate(null, reading(100, t), t, 30);
    const measured = accumulate(first, reading(101, t + 30000), t + 30000, 30);
    const dip = accumulate(measured, reading(2, t + 60000), t + 60000, 30);
    const persisted = accumulate.parseLedger(JSON.stringify(dip));
    const repeated = accumulate(persisted, reading(2, t + 60000), t + 90000, 30);
    assert.equal(repeated.meters.m.value, 101);
    const outOfOrder = accumulate(repeated, reading(100, t + 45000), t + 105000, 30);
    assert.equal(outOfOrder.meters.m.value, 101);
    const confirmed = accumulate(outOfOrder, reading(3, t + 120000), t + 120000, 30);
    assert.equal(confirmed.meters.m.value, 3);
    assert.equal(confirmed.days[confirmed.day].kWh, 1);
    const next = accumulate(confirmed, reading(4, t + 150000), t + 150000, 30);
    assert.equal(next.days[next.day].kWh, 2);
    assert.equal(next.days[next.day].pricedKWh, 2);
});

test('a second falling value postpones confirmation until the new counter is nondecreasing', () => {
    const first = accumulate(null, meter(100), t, 30);
    const low = accumulate(first, meter(9), t + 30000, 30);
    const lower = accumulate(low, meter(3), t + 60000, 30);
    assert.equal(lower.meters.meter.value, 100);
    const confirmed = accumulate(lower, meter(4), t + 90000, 30);
    assert.equal(confirmed.meters.meter.value, 4);
    assert.equal(confirmed.days[confirmed.day].kWh, 0);
});

test('a source sample older than the last good reading cannot roll back the baseline', () => {
    const reading = (value, energyTs) => [{ id: 'm', meterId: 'original', energyKWh: value, energyTs }];
    const first = accumulate(null, reading(100, t), t, 30);
    const old = accumulate(first, reading(101, t - 1000), t + 30000, 30);
    assert.equal(old.meters.m.value, 100);
    assert.equal(old.days[old.day].kWh, 0);
    const next = accumulate(old, reading(101, t + 60000), t + 60000, 30);
    assert.equal(next.days[next.day].kWh, 1);
    assert.equal(next.days[next.day].pricedKWh, 0);
});

test('a configured power ceiling rejects a spike without poisoning later usage', () => {
    const read = (energyKWh, energyTs) => [{ id: 'm', meterId: 'original', energyKWh, energyTs, maxPowerW: 3600 }];
    const first = accumulate(null, read(10, t), t, 30);
    const spike = accumulate(first, read(13, t + 30000), t + 30000, 30);
    assert.equal(spike.meters.m.value, 10);
    assert.equal(spike.days[spike.day].kWh, 0);
    const cached = accumulate(spike, read(13, t + 30000), t + 45000, 30);
    assert.equal(cached.meters.m.value, 10);
    const normal = accumulate(cached, read(10.03, t + 60000), t + 60000, 30);
    assert.ok(Math.abs(normal.days[normal.day].kWh - 0.03) < 1e-10);
    assert.equal(normal.days[normal.day].pricedKWh, 0);
    assert.equal(normal.meters.m.pendingSpike, undefined);
});

test('a persisting high jump establishes a fresh baseline without counting the jump', () => {
    const read = (energyKWh, energyTs) => [{ id: 'm', energyKWh, energyTs, maxPowerW: 3600 }];
    const first = accumulate(null, read(10, t), t, 30);
    const spike = accumulate(first, read(13, t + 30000), t + 30000, 30);
    const resumed = accumulate.parseLedger(JSON.stringify(spike));
    const confirmed = accumulate(resumed, read(13.02, t + 60000), t + 60000, 30);
    assert.equal(confirmed.meters.m.value, 13.02);
    assert.equal(confirmed.days[confirmed.day].kWh, 0);
    const next = accumulate(confirmed, read(13.04, t + 90000), t + 90000, 30);
    assert.ok(Math.abs(next.days[next.day].kWh - 0.02) < 1e-10);
});

test('valid delayed readings and readings without a configured limit are still counted', () => {
    const read = (energyKWh, maxPowerW) => [{ id: 'm', energyKWh, maxPowerW }];
    const first = accumulate(null, read(10, 3600), t, 30);
    const later = accumulate(first, read(12, 3600), t + 7200000, 30);
    assert.equal(later.days[later.day].kWh, 2);
    assert.equal(later.days[later.day].pricedKWh, 0);
    const uncapped = accumulate(first, read(14, undefined), t + 30000, 30);
    assert.equal(uncapped.days[uncapped.day].kWh, 4);
});

test('a lower reading replaces a pending high spike with reset confirmation', () => {
    const read = (energyKWh, energyTs) => [{ id: 'm', energyKWh, energyTs, maxPowerW: 3600 }];
    const first = accumulate(null, read(10, t), t, 30);
    const spike = accumulate(first, read(13, t + 30000), t + 30000, 30);
    const low = accumulate(spike, read(2, t + 60000), t + 60000, 30);
    assert.equal(low.meters.m.pendingSpike, undefined);
    assert.equal(low.meters.m.pendingReset.value, 2);
    const reset = accumulate(low, read(2.01, t + 90000), t + 90000, 30);
    assert.equal(reset.meters.m.value, 2.01);
    assert.equal(reset.days[reset.day].kWh, 0);
});

test('a configured limit uses source time rather than time since a cached poll', () => {
    const read = (energyKWh, energyTs) => [{ id: 'm', energyKWh, energyTs, maxPowerW: 3600 }];
    const first = accumulate(null, read(10, t), t, 30);
    const cached = accumulate(first, read(10, t), t + 29999, 30);
    const next = accumulate(cached, read(10.03, t + 30000), t + 30000, 30);
    assert.ok(Math.abs(next.days[next.day].kWh - 0.03) < 1e-10);
    assert.equal(next.meters.m.pendingSpike, undefined);
});

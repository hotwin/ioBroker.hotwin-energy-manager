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

test('idle polling preserves a full ledger while skipping consumption state writes', async () => {
    const saved = [];
    const adapter = { setStateAsync: async (id, value, ack) => {
        assert.equal(id, 'consumption');
        assert.equal(ack, true);
        saved.push(value);
    } };
    const tz = 'Europe/Berlin';
    const pollTime = Date.parse('2026-11-24T11:00:00Z');
    const days = {}, deviceDays = {};
    for (let index = 1; index < 400; index++) {
        const date = accumulate.localDay(pollTime - index * 86400000, tz);
        days[date] = { kWh: 16, costEUR: 4.8, pricedKWh: 16 };
        deviceDays[date] = Object.fromEntries(Array.from({ length: 20 }, (_, socket) =>
            ['meter:' + socket, { name: 'Socket ' + socket, room: 'Room ' + socket % 4, kWh: 0.8, pricedKWh: 0.8, costEUR: 0.24 }]));
    }
    const nextPoll = (previous, time) => ({
        ...accumulate(previous, [], time, 30, tz), priceHistory: previous.priceHistory || {},
    });
    let current = null;
    let originalBytes = 0;
    for (let scan = 0; scan < 40; scan++) {
        const next = nextPoll(current ?? { days, deviceDays }, pollTime + scan * 30000);
        originalBytes += Buffer.byteLength(JSON.stringify(next));
        await accumulate.writeLedger(adapter, current, next);
        current = next;
    }
    assert.equal(saved.length, 1);
    assert.ok(originalBytes > 25000000);
    assert.deepEqual(accumulate.parseLedger(saved[0]).deviceDays, current.deviceDays);
    assert.equal(current.lastSampleTs, pollTime + 39 * 30000);

    const restored = accumulate.parseLedger(saved[0]);
    const first = accumulate(restored, meter(10), pollTime + 40 * 30000, 30, tz);
    await accumulate.writeLedger(adapter, restored, first);
    assert.equal(accumulate.recordedKWh(first, first.day), null);
    const second = accumulate(accumulate.parseLedger(saved.at(-1)), meter(10.5), pollTime + 41 * 30000, 30, tz);
    await accumulate.writeLedger(adapter, first, second);
    assert.equal(accumulate.recordedKWh(second, second.day), 0.5);
    assert.equal(saved.length, 3);
});

test('idle writes persist price changes, a new day, and removal of the last meter', async () => {
    const saved = [];
    const adapter = { setStateAsync: async (_id, value) => saved.push(accumulate.parseLedger(value)) };
    const midnight = Date.parse('2026-11-24T23:00:00Z');
    let current = null;
    async function poll(devices, now, priceHistory) {
        const next = { ...accumulate(current, devices, now, 30), priceHistory };
        await accumulate.writeLedger(adapter, current, next);
        current = next;
    }
    const prices = { [t]: { end_timestamp: t + 3600000, marketprice: 5 } };
    await poll([], midnight - 90000, {});
    await poll([], midnight - 60000, prices);
    await poll([], midnight - 30000, { ...prices });
    await poll([], midnight, prices);
    await poll(meter(10), midnight + 30000, prices);
    await poll(meter(10), midnight + 60000, prices);
    await poll([], midnight + 90000, prices);
    await poll([], midnight + 120000, prices);
    assert.deepEqual(saved.map(item => item.lastSampleTs),
        [-90000, -60000, 0, 30000, 60000, 90000].map(offset => midnight + offset));
    assert.deepEqual(saved[1].priceHistory, prices);
    assert.notEqual(saved[1].day, saved[2].day);
    assert.equal(saved[4].meters.meter.ts, midnight + 60000);
    assert.deepEqual(saved[5].meters, {});
    const next = accumulate(saved[5], meter(20), midnight + 150000, 30);
    assert.equal(next.meters.meter.value, 20);
    assert.equal(accumulate.recordedKWh(next, next.day), 0);
});

test('dashboard diagnostics distinguish missing, stale, reset and spike readings without changing accounting', () => {
    const reading = (value, ts, extra = {}) => ({
        id: 'socket', meterId: 'meter.0.socket.energy', energyKWh: value, energyTs: ts, maxPowerW: 3600, ...extra,
    });
    const base = accumulate(null, [reading(40, t)], t, 30);
    function verify(previous, device, now, status, expectedEnergy) {
        const ledger = accumulate(previous, [device], now, 30);
        const serialized = JSON.stringify(ledger);
        const [view] = accumulate.withMeterDiagnostics([device], ledger);
        assert.equal(view.energyReadingStatus, status);
        assert.equal(view.energyKWh, device.energyKWh);
        assert.equal(JSON.stringify(ledger), serialized);
        assert.equal(ledger.days[ledger.day].kWh, expectedEnergy);
        return ledger;
    }
    const missing = verify(base, reading(null, t + 30000), t + 30000, 'missing', 0);
    verify(missing, reading(40, t), t + 60000, 'notAccepted', 0);
    verify(null, reading(-1, t), t, 'missing', 0);
    const reset = verify(base, reading(1, t + 30000), t + 30000, 'resetPending', 0);
    verify(reset, reading(1, t + 30000), t + 60000, 'resetPending', 0);
    verify(reset, reading(1.015625, t + 60000), t + 60000, undefined, 0);
    const spike = verify(base, reading(44, t + 30000), t + 30000, 'spikePending', 0);
    verify(spike, reading(40.03125, t + 60000), t + 60000, undefined, 0.03125);
    verify(base, reading(0, t + 30000, { meterId: 'different-meter' }), t + 30000, undefined, 0);
    verify(base, reading(null, t + 30000, { exclude: true }), t + 30000, undefined, 0);
    verify(base, reading(null, t + 30000, { meterId: undefined }), t + 30000, undefined, 0);
});

test('room moves preserve already booked energy and costs, including nested meters', () => {
    const { meterOverlap, roomContributions } = require('../lib/meter-overlap');
    const t = Date.parse('2026-12-11T08:00:00Z');
    const tariff = 50;
    const devices = [
        { id: 'parent', aliasKey: 'parent', powerId: 'p', meterId: 'pe', room: 'Büro', energyKWh: 10 },
        { id: 'child', aliasKey: 'child', powerId: 'c', meterId: 'ce', room: 'Büro', energyKWh: 2 },
    ];
    const links = [{ upstreamId: 'p', downstreamId: 'c' }];
    function read(previous, offset, parent, child, room = 'Büro') {
        const sample = devices.map((device, i) => ({ ...device, room: i === 1 ? room : device.room,
            energyKWh: i === 1 ? child : parent, energyTs: t + offset }));
        return accumulate(previous, sample, t + offset, tariff, 'Europe/Berlin', null, null, meterOverlap(sample, links));
    }
    let ledger = read(null, 0, 10, 2);
    ledger = read(ledger, 30_000, 11, 2.5);
    // Verify older ledgers (no previous-room field) still keep the recorded room.
    delete ledger.meters.child.room;
    const before = ledger.deviceDays[ledger.day].child;
    ledger = read(ledger, 60_000, 12, 3, 'Wohnzimmer');
    assert.equal(before.room, 'Büro');
    assert.equal(before.kWh, .5);
    ledger = read(ledger, 90_000, 13, 3.5, 'Wohnzimmer');
    const day = ledger.deviceDays[ledger.day];
    assert.deepEqual(roomContributions(day.child), [
        ['Büro', { kWh: 1, pricedKWh: 1, costEUR: .5 }],
        ['Wohnzimmer', { kWh: .5, pricedKWh: .5, costEUR: .25 }],
    ]);
    assert.equal(day.child.kWh, 1.5);
    assert.deepEqual(day.child.roomRawParts, [['Büro', 1], ['Wohnzimmer', .5]]);
    assert.equal(roomContributions(day.parent)[0][1].kWh, 1.5);
    assert.equal(ledger.days[ledger.day].kWh, 3);
    assert.equal(ledger.days[ledger.day].costEUR, 1.5);
    const { summarizePeriods } = require('../lib/period-totals');
    const { historyKey } = require('../lib/daily-history');
    const byPeriod = summarizePeriods(ledger, { day: [ledger.day, '2026-12-12'] });
    assert.equal(byPeriod.get('rooms.' + historyKey('Büro')).periods.day.energy, 2.5);
    assert.equal(byPeriod.get('rooms.' + historyKey('Büro')).periods.day.cost, 1.25);
    assert.equal(byPeriod.get('rooms.' + historyKey('Wohnzimmer')).periods.day.energy, .5);
    assert.equal(byPeriod.get('rooms.' + historyKey('Wohnzimmer')).periods.day.cost, .25);

    assert.deepEqual(accumulate.parseLedger(JSON.stringify(ledger)).deviceDays[ledger.day].child.roomParts, day.child.roomParts);
});

test('cached readings spanning a tariff boundary use the original meter baseline after restart', () => {
    const boundary = Date.parse('2026-12-15T13:00:00Z');
    const read = (energyKWh, sourceOffset) => [{ id: 'm', meterId: 'native', energyKWh, energyTs: boundary + sourceOffset }];
    const sample = (previous, offset, energyKWh, sourceOffset) => {
        const priceSlot = boundary - (offset < 0 ? 3600000 : 0);
        return accumulate(previous, read(energyKWh, sourceOffset), boundary + offset, offset < 0 ? 20 : 70,
            'Europe/Berlin', priceSlot, priceSlot + 3600000);
    };
    const first = sample(null, -30000, 10, -30000);
    const cached = sample(sample(first, 0, 10, -30000), 30000, 10, -30000);
    const resumed = accumulate.parseLedger(JSON.stringify(cached));
    const next = sample(resumed, 60000, 10.1, 60000);
    const day = next.days[next.day];
    assert.ok(Math.abs(day.kWh - 0.1) < 1e-10);
    assert.ok(Math.abs(day.pricedKWh - 0.1) < 1e-10);
    assert.ok(Math.abs(day.costEUR - 0.1 * (20 + 2 * 70) / 300) < 1e-10);
    assert.ok(Math.abs(next.hourly[boundary - 3600000] - 0.1 / 3) < 1e-10);
    assert.ok(Math.abs(next.hourly[boundary] - 0.2 / 3) < 1e-10);
});

test('cached readings during a gap do not make unobserved energy look fully priced', () => {
    const t = Date.parse('2026-12-15T13:00:00Z');
    const read = (energyKWh, offset) => [{ id: 'm', meterId: 'native', energyKWh, energyTs: t + offset }];
    let ledger = accumulate(null, read(10, 0), t, 30);
    for (let offset = 30000; offset < 240000; offset += 30000) {
        ledger = accumulate(ledger, read(10, 0), t + offset, 30);
    }
    ledger = accumulate(ledger, read(10.1, 240000), t + 240000, 30);
    const day = ledger.days[ledger.day];
    assert.ok(Math.abs(day.kWh - 0.1) < 1e-10);
    assert.ok(Math.abs(day.estimatedKWh - 0.1) < 1e-10);
    assert.equal(day.pricedKWh, 0);
    assert.equal(day.costEUR, 0);
    assert.deepEqual(ledger.hourly, {});
});

test('cached active meters skip cursor-only writes and still persist fresh readings, rates, and replacements', async () => {
    const t = Date.parse('2026-12-15T13:00:00Z');
    const read = (energyTs, meterId = 'native') => [{ id: 'm', meterId, energyKWh: 10, energyTs }];
    const written = [];
    const adapter = { setStateAsync: async (id, value, ack) => {
        assert.equal(id, 'consumption');
        assert.equal(ack, true);
        written.push(accumulate.parseLedger(value));
    } };
    const first = accumulate(null, read(t), t, 30);
    await accumulate.writeLedger(adapter, null, first);
    const cached = accumulate(first, read(t), t + 30000, 30);
    await accumulate.writeLedger(adapter, first, cached);
    assert.equal(written.length, 1);
    assert.equal(cached.lastSampleTs, t + 30000);
    const refreshed = accumulate(cached, read(t + 60000), t + 60000, 30);
    await accumulate.writeLedger(adapter, cached, refreshed);
    assert.equal(written.length, 2);
    assert.equal(written[1].meters.m.sourceTs, t + 60000);
    const repriced = accumulate(refreshed, read(t + 60000), t + 90000, 40);
    await accumulate.writeLedger(adapter, refreshed, repriced);
    assert.equal(written.length, 3);
    assert.equal(written[2].tariffCt, 40);
    const replacement = accumulate(repriced, read(t + 120000, 'replacement'), t + 120000, 40);
    await accumulate.writeLedger(adapter, repriced, replacement);
    assert.equal(written.length, 4);
    assert.equal(written[3].meters.m.meterId, 'replacement');
    const afterRestart = accumulate(written[3], read(t + 150000, 'replacement'), t + 150000, 40);
    assert.equal(afterRestart.days[afterRestart.day].kWh, 0);
});

test('writeLedger throttles active consumption writes and flushes on day change or force', async () => {
    const t = Date.parse('2026-12-15T22:55:00Z'); // 23:55 Berlin
    const read = (energyKWh, ts) => [{ id: 'm', meterId: 'native', energyKWh, energyTs: ts }];
    const written = [];
    const adapter = { setStateAsync: async (id, value) => { written.push(accumulate.parseLedger(value)); } };

    const first = accumulate(null, read(10, t), t, 30);
    assert.equal(await accumulate.writeLedger(adapter, null, first, { minIntervalMs: 300000 }), true);
    assert.equal(written.length, 1);

    const activeWithinWindow = accumulate(first, read(10.5, t + 60000), t + 60000, 30);
    assert.equal(await accumulate.writeLedger(adapter, first, activeWithinWindow, { minIntervalMs: 300000 }), false);
    assert.equal(written.length, 1);

    const forcedFlush = await accumulate.writeLedger(adapter, first, activeWithinWindow, { force: true });
    assert.equal(forcedFlush, true);
    assert.equal(written.length, 2);

    const nextDay = accumulate(activeWithinWindow, read(11.0, t + 360000), t + 360000, 30); // 00:01 Berlin next day
    assert.equal(await accumulate.writeLedger(adapter, activeWithinWindow, nextDay, { minIntervalMs: 300000 }), true);
    assert.equal(written.length, 3);
});

test('EnergyManager.poll throttles consumption writes (300000 ms) and flushes on day change and unload', async () => {
    const corePath = require.resolve('@iobroker/adapter-core');
    const mainPath = require.resolve('../main');
    const originalCore = require.cache[corePath];
    const originalMain = require.cache[mainPath];
    const { EventEmitter } = require('node:events');

    class FakeAdapter extends EventEmitter {
        constructor(opts) {
            super();
            this.name = opts.name;
            this.namespace = opts.name + '.0';
            this.config = {
                autoShelly: false, autoTuya: false, autoZigbee: false,
                marketPriceSource: 'state', marketPriceStateId: '',
                storageInstance: '', sources: [{ id: 'm1', powerId: 'test.0.p', energyId: 'test.0.e' }],
            };
            this.log = { info() {}, warn() {}, error() {}, debug() {} };
        }
        setTimeout() { return null; }
        clearTimeout() {}
    }

    require.cache[corePath] = { id: corePath, filename: corePath, loaded: true, exports: { Adapter: FakeAdapter } };
    delete require.cache[mainPath];

    let currentNow = Date.parse('2026-12-15T22:55:00Z'); // 23:55 Berlin
    let meterEnergy = 10;
    const RealDateNow = Date.now;
    Date.now = () => currentNow;

    try {
        const createAdapter = require('../main');
        const manager = createAdapter({});
        const consumptionWrites = [];
        const warnings = [];
        manager.log = { info() {}, warn: msg => warnings.push(msg), error: msg => warnings.push(msg), debug() {} };
        manager.historyObjects = new Map();
        manager.config = {
            autoShelly: false, autoTuya: false, autoZigbee: false,
            marketPriceSource: 'state', marketPriceStateId: '',
            storageInstance: '', sources: [{ id: 'm1', powerId: 'test.0.p', energyId: 'test.0.e' }],
        };
        manager.measurements.read = async id => (id === 'test.0.p'
            ? { val: 500, ts: currentNow, ack: true }
            : { val: meterEnergy, ts: currentNow, ack: true });
        manager.getForeignStateAsync = async id => (id === 'test.0.p'
            ? { val: 500, ts: currentNow, ack: true }
            : { val: meterEnergy, ts: currentNow, ack: true });
        manager.getForeignObjectAsync = async id => (id === 'test.0.p'
            ? { _id: id, type: 'state', common: { name: 'Power', type: 'number', unit: 'W' } }
            : { _id: id, type: 'state', common: { name: 'Energy', type: 'number', unit: 'kWh' } });
        manager.getForeignObjectsAsync = async () => ({});
        manager.getObjectViewAsync = async () => ({ rows: [] });
        manager.setObjectNotExistsAsync = async () => {};
        manager.extendObjectAsync = async () => {};
        manager.subscribeForeignStatesAsync = async () => {};
        manager.subscribeForeignObjectsAsync = async () => {};
        manager.unsubscribeForeignStatesAsync = async () => {};
        manager.unsubscribeForeignObjectsAsync = async () => {};
        manager.getEnumAsync = async () => ({ result: [] });
        manager.getStateAsync = async () => null;
        manager.getStatesAsync = async () => ({});
        manager.setStateChangedAsync = async () => {};
        manager.setStateAsync = async (id, val) => {
            if (id === 'consumption') consumptionWrites.push(accumulate.parseLedger(val));
        };

        await manager.poll();
        assert.deepEqual(warnings, []);
        assert.equal(consumptionWrites.length, 1);

        // 1 minute later (within 300000 ms): ledger updates in memory, DB write is throttled
        currentNow += 60_000;
        meterEnergy = 10.5;
        manager.measurements.update('test.0.e', { val: meterEnergy, ts: currentNow, ack: true });
        await manager.poll();
        assert.equal(consumptionWrites.length, 1);
        assert.equal(manager.ledger.days['2026-12-15'].kWh, 0.5);

        // Day change (00:01 Berlin, 2 minutes after previous write): forced flush on new day
        currentNow = Date.parse('2026-12-15T23:01:00Z');
        meterEnergy = 10.75;
        manager.measurements.update('test.0.e', { val: meterEnergy, ts: currentNow, ack: true });
        await manager.poll();
        assert.equal(consumptionWrites.length, 2);

        // Another active update within 300000 ms on the new day, followed by controlled unload
        currentNow += 60_000;
        meterEnergy = 11.0;
        manager.measurements.update('test.0.e', { val: meterEnergy, ts: currentNow, ack: true });
        await manager.poll();
        assert.equal(consumptionWrites.length, 2);

        await manager.unloadAdapter();
        assert.equal(consumptionWrites.length, 3);
        assert.ok(Math.abs(consumptionWrites[2].days['2026-12-16'].kWh - 0.3) < 1e-10);
    } finally {
        Date.now = RealDateNow;
        if (originalCore) require.cache[corePath] = originalCore;
        else delete require.cache[corePath];
        if (originalMain) require.cache[mainPath] = originalMain;
        else delete require.cache[mainPath];
    }
});

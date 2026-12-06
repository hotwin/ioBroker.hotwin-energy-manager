'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { meterOverlap, measuredPower } = require('../lib/meter-overlap');

const now = 100000;
const socket = (id, powerW, room = id) => ({
    id, powerId: id + '.power', meterId: id + '.energy', powerW, powerTs: now, room, name: id,
});
const row = (upstream, downstream) => ({ upstreamId: upstream + '.power', downstreamId: downstream + '.power' });
const measure = (devices, config) => measuredPower(devices, meterOverlap(devices, config), now);

test('really nested outlets subtract only their direct children and keep the raw values', () => {
    const devices = [socket('a', 300), socket('b', 200), socket('c', 100)];
    const measured = measure(devices, [row('a', 'b'), row('b', 'c')]);
    assert.equal(measured.totalPower, 300);
    assert.deepEqual(measured.devices.map(device => device.contributionW), [100, 100, 100]);
    assert.deepEqual(measured.devices.map(device => device.powerW), [300, 200, 100]);
    assert.deepEqual([...measured.rooms.values()].map(room => room.powerW), [100, 100, 100]);
    assert.equal(measure(devices, []).totalPower, 600);
});

test('one parent can have multiple children, but a cycle or two parents is not silently counted', () => {
    const devices = [socket('a', 400), socket('b', 100), socket('c', 200), socket('d', 30)];
    assert.deepEqual(measure(devices, [row('a', 'b'), row('a', 'c')]).devices.map(device => device.contributionW),
        [100, 100, 200, undefined]);
    for (const rows of [[row('a', 'b'), row('b', 'c'), row('c', 'a')], [row('a', 'b'), row('c', 'b')]]) {
        const measured = measure(devices, rows);
        assert.equal(measured.totalPower, 30);
        assert.deepEqual(measured.devices.map(device => device.overlapStatus), ['invalid', 'invalid', 'invalid', undefined]);
    }
});

test('missing, stale or inconsistent grouped readings never substitute or add downstream power to the total', () => {
    const devices = [socket('a', 300), socket('b', 200), socket('c', 100)];
    const rows = [row('a', 'b'), row('b', 'c')];
    const missing = measure([devices[0], devices[2]], rows);
    assert.equal(missing.totalPower, 300);
    assert.deepEqual(missing.devices.map(device => device.contributionW), [null, null]);
    for (const patch of [{ powerTs: now - 31000 }, { powerW: 400 }]) {
        const measured = measure([devices[0], { ...devices[1], ...patch }, devices[2]], rows);
        assert.equal(measured.totalPower, 300);
        assert.deepEqual(measured.devices.map(device => device.contributionW), [null, null, null]);
        assert.ok([...measured.rooms.values()].every(room => room.powerW === null && room.overlapIncomplete));
    }
    const rootMissing = measure(devices.slice(1), rows);
    assert.equal(rootMissing.totalPower, null);
    assert.equal(rootMissing.rooms.get('b').powerW, null);
    const childExcluded = measure([devices[0], { ...devices[1], exclude: true }], [rows[0]]);
    assert.equal(childExcluded.totalPower, 300);
    assert.equal(childExcluded.rooms.get('a').powerW, 300);
});

test('historic power, energy and costs count one root while each device and room retains its proper share', () => {
    const accumulate = require('../lib/consumption');
    const { summarizePeriods } = require('../lib/period-totals');
    const t0 = Date.parse('2026-12-05T12:05:00Z');
    const rows = [row('a', 'b'), row('b', 'c')];
    const poll = (previous, index, energy, settings = rows) => {
        const ts = t0 + index * 30000;
        const devices = energy.map((value, i) => ({ ...socket('abc'[i], (3 - i) * 100), energyKWh: value, energyTs: ts }));
        return accumulate(previous, devices, ts, 30, 'Europe/Berlin', null, null, meterOverlap(devices, settings));
    };
    const baseline = poll(null, 0, [40, 30, 20], []);
    const legacy = poll(baseline, 1, [41, 31, 21], []);
    const legacyJSON = JSON.stringify(legacy);
    const first = poll(legacy, 2, [44, 33, 22]);
    assert.equal(JSON.stringify(legacy), legacyJSON);
    assert.equal(first.days[first.day].kWh, 6);
    assert.deepEqual(Object.values(first.hourly), [6]);
    assert.deepEqual(Object.values(first.deviceDays[first.day]).map(entry => [entry.kWh, entry.attributed.kWh]),
        [[4, 2], [3, 2], [2, 2]]);
    const restarted = accumulate.parseLedger(JSON.stringify(first));
    const second = poll(restarted, 3, [47, 35, 23]);
    const summaries = summarizePeriods(second, { chosen: [second.day, second.day + '~'] });
    const [total, ...groups] = [...summaries].map(([id, value]) => [id, value.periods.chosen]);
    assert.equal(total[1].energy, 9);
    assert.ok(Math.abs(total[1].cost - 2.7) < 1e-10);
    const rooms = groups.filter(([id]) => id.startsWith('rooms.'));
    const devices = groups.filter(([id]) => id.startsWith('devices.'));
    assert.deepEqual(rooms.map(([, p]) => p.energy), [3, 3, 3]);
    assert.ok(rooms.every(([, p]) => Math.abs(p.cost - 0.9) < 1e-10));
    assert.deepEqual(devices.map(([, p]) => p.energy), [7, 5, 3]);

    const removed = poll(second, 4, [48, 36, 24], []);
    assert.deepEqual(Object.values(removed.deviceDays[removed.day]).map(entry => entry.attributed.kWh), [4, 4, 4]);
    assert.equal(removed.days[removed.day].kWh, 12);
});

test('root outages and timing mismatches do not invent aggregate zeros or room attribution', () => {
    const accumulate = require('../lib/consumption');
    const t0 = Date.parse('2026-12-05T12:05:00Z');
    const rows = [row('a', 'b')];
    const poll = (prev, index, a, b, offset = 0) => {
        const ts = t0 + index * 40000;
        const devices = [
            { ...socket('a', 300), energyKWh: a, energyTs: ts },
            { ...socket('b', 200), energyKWh: b, energyTs: ts - offset },
        ];
        return accumulate(prev, devices, ts, 30, 'Europe/Berlin', null, null, meterOverlap(devices, rows));
    };
    const baseline = poll(null, 0, 40, 30);
    const outage = poll(baseline, 1, null, 31);
    assert.equal(accumulate.recordedKWh(outage, outage.day), null);
    assert.equal(outage.deviceDays[outage.day].b.kWh, 1);
    assert.equal(outage.deviceDays[outage.day].b.attributed.observed, false);
    assert.equal(outage.deviceDays[outage.day].b.attributed.incomplete, true);
    const later = poll(accumulate.parseLedger(JSON.stringify(outage)), 2, 44, 32);
    assert.equal(accumulate.recordedKWh(later, later.day), 4);
    assert.equal(later.days[later.day].pricedKWh, 0);
    assert.ok(Object.values(later.deviceDays[later.day]).every(entry => !entry.attributed.observed));
    const skew = poll(baseline, 1, 42, 30.5, 31000);
    assert.equal(accumulate.recordedKWh(skew, skew.day), 2);
    assert.ok(Object.values(skew.deviceDays[skew.day]).every(entry => !entry.attributed.observed));
    const zero = poll(baseline, 1, 40, 30);
    assert.equal(accumulate.recordedKWh(zero, zero.day), 0);
    assert.ok(Object.values(zero.deviceDays[zero.day]).every(entry => entry.attributed.observed));
});

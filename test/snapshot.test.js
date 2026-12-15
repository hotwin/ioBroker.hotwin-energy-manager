'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const SnapshotPublisher = require('../lib/snapshot');
const dayMs = 86400000;
const begin = Date.parse('2026-12-04T16:00:00Z');

function dashboard() {
    // Execute the bundled dashboard's actual pure merge and frame-routing code.
    const source = readFileSync(require.resolve('../admin/dashboard.js'), 'utf8');
    const reader = source.slice(source.indexOf('let lastSnapshotReceivedAt ='), source.indexOf('function selectInstance()'));
    return runInNewContext(`
        let snapshot = null;
        let displayStatus = 'waiting';
        function render() {}
        let receivedAppearance;
        function readInstanceAppearance(value) { receivedAppearance = value; }
        ${reader}
        ({ accept, acceptLive, current: () => snapshot, appearance: () => receivedAppearance });
    `);
}

function fixture() {
    const daily = {}, deviceDays = {}, hourly = {};
    for (let index = 0; index < 400; index++) {
        const date = new Date(begin - index * dayMs).toISOString().slice(0, 10);
        daily[date] = { kWh: 16, costEUR: 4.8, pricedKWh: 16 };
        deviceDays[date] = Object.fromEntries(Array.from({ length: 20 }, (_, socket) =>
            ['meter:' + socket, { name: 'Socket ' + socket, room: 'Room ' + socket % 4, kWh: 0.8, pricedKWh: 0.8, costEUR: 0.24 }]));
        for (let h = 0; h < 24; h++) hourly[begin - index * dayMs - h * 3600000] = 0.665;
    }
    const priceHistory = Array.from({ length: 7 * 96 }, (_, slot) => ({
        start_timestamp: begin - (slot + 1) * 900000, end_timestamp: begin - slot * 900000,
        marketprice: 100.12, marketCt: 10.012, tariffCt: 29.31,
    }));
    return { ts: begin, daily, deviceDays, hourly, priceHistory, totalPower: 23, devices: [{ id: 'socket', powerW: 23 }] };
}

function recorder(compact) {
    const frames = [];
    return { frames, config: { compactDashboardUpdates: compact },
        async setStateAsync(id, val, ack) { assert.equal(ack, true); frames.push({ id, val }); } };
}

function sample(base, offset) {
    const date = '2026-12-04';
    return {
        ...base,
        ts: begin + offset * 30000,
        daily: { ...base.daily, [date]: { kWh: 16 + offset / 1000, costEUR: 4.8, pricedKWh: 16 } },
        hourly: { ...base.hourly, [begin]: 0.665 + offset / 1000 },
        deviceDays: { ...base.deviceDays, [date]: { ...base.deviceDays[date],
            'meter:0': { ...base.deviceDays[date]['meter:0'], kWh: 0.8 + offset / 1000 } } },
        totalPower: 23 + offset,
    };
}

test('standard dashboards and scripts still receive the original complete snapshot on every poll', async () => {
    const input = fixture();
    const publisher = new SnapshotPublisher();
    const adapter = recorder(undefined);
    for (const offset of [0, 1, 2]) {
        const snapshot = sample(input, offset);
        await publisher.write(adapter, snapshot);
        assert.equal(adapter.frames[offset].id, 'snapshot');
        assert.equal(adapter.frames[offset].val, JSON.stringify(snapshot));
    }
});

test('compact mode writes less data with actively changing meters and still renders every complete frame', async t => {
    const input = fixture();
    const publisher = new SnapshotPublisher();
    const adapter = recorder(true);
    const client = dashboard();
    input.appearance = { design: 'web20', mode: 'dark', tile: '#F8FBFF', accent: '#AA2244' };
    let originalBytes = 0;
    for (let offset = 0; offset < 20; offset++) {
        const snapshot = sample(input, offset);
        originalBytes += Buffer.byteLength(JSON.stringify(snapshot));
        await publisher.write(adapter, snapshot);
        const frame = adapter.frames[offset];
        if (frame.id === 'snapshot') client.accept(frame);
        else client.acceptLive(frame);
        assert.deepEqual(JSON.parse(JSON.stringify(client.current())), snapshot);
        assert.deepEqual(JSON.parse(JSON.stringify(client.appearance())), input.appearance);
    }
    const bytes = adapter.frames.reduce((sum, frame) => sum + Buffer.byteLength(frame.val), 0);
    t.diagnostic(`Active fixture snapshot bytes: ${bytes} compact vs ${originalBytes} standard`);
    assert.ok(bytes < originalBytes * 0.25, `expected a sizable reduction: ${bytes}/${originalBytes}`);
    assert.equal(adapter.frames.filter(frame => frame.id === 'snapshot').length, 2);
    assert.equal(adapter.frames.length, 20);
});

test('dashboard recovers from missing or reordered frames, and history expiry and mode changes', async () => {
    const input = fixture();
    const publisher = new SnapshotPublisher();
    const adapter = recorder(true);
    const client = dashboard();
    const changed = sample(input, 3);
    const retired = '2025-11-01';
    input.daily[retired] = { kWh: 1 };
    delete changed.daily[retired];
    await publisher.write(adapter, input);
    await publisher.write(adapter, sample(input, 1));
    await publisher.write(adapter, changed);
    client.acceptLive(adapter.frames[2]);
    assert.equal(client.current(), null);
    client.accept(adapter.frames[0]);
    assert.equal(client.current().ts, changed.ts);
    assert.equal(client.current().daily[retired], undefined);
    client.acceptLive(adapter.frames[1]);
    assert.equal(client.current().ts, changed.ts);
    client.acceptLive({ val: '{"baseTs":1,"live":{"ts":999},"delta":{}}' });
    assert.equal(client.current().ts, changed.ts);

    const afterRestart = sample(input, 4);
    await new SnapshotPublisher().write(adapter, afterRestart);
    assert.equal(adapter.frames.at(-1).id, 'snapshot');
    client.accept(adapter.frames.at(-1));
    client.acceptLive(adapter.frames[2]);
    assert.equal(client.current().ts, afterRestart.ts);
    adapter.config.compactDashboardUpdates = false;
    await publisher.write(adapter, sample(input, 5));
    assert.equal(adapter.frames.at(-1).id, 'snapshot');
    client.accept(adapter.frames.at(-1));
    assert.equal(client.current().ts, begin + 150000);
});

test('retry only uses a full snapshot as a base after its database write succeeds', async () => {
    const input = fixture();
    const publisher = new SnapshotPublisher();
    const adapter = recorder(true);
    const write = adapter.setStateAsync.bind(adapter);
    adapter.setStateAsync = async () => { throw Error('write failed'); };
    await assert.rejects(() => publisher.write(adapter, input), /write failed/);
    adapter.setStateAsync = write;
    await publisher.write(adapter, sample(input, 1));
    assert.equal(adapter.frames[0].id, 'snapshot');
});

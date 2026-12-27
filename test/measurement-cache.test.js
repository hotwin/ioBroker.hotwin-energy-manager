'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const MeasurementCache = require('../lib/measurement-cache');

test('subscribed measurement events supersede initial reads and stale subscriptions are removed', async () => {
    const id = 'shelly.0.meter.Power';
    const unsubscribed = [];
    let scans = 0;
    let reads = 0;
    const cache = new MeasurementCache({
        async subscribeForeignStatesAsync() {},
        async subscribeForeignObjectsAsync() {},
        async unsubscribeForeignStatesAsync(ids) { unsubscribed.push(...ids); },
        async getForeignStateAsync() {
            reads++;
            cache.update(id, { val: 20 });
            return { val: 10 };
        },
        async getForeignObjectsAsync() { return ++scans; },
    });
    assert.equal(await cache.getForeignObjectsAsync('shelly.*', 'state'), 1);
    cache.invalidate('unrelated.0.value');
    assert.equal(await cache.getForeignObjectsAsync('shelly.*', 'state'), 1);
    cache.invalidate('shelly.0.new.Power');
    assert.equal(await cache.getForeignObjectsAsync('shelly.*', 'state'), 2);
    assert.deepEqual(await cache.getForeignStateAsync(id), { val: 20 });
    assert.equal(cache.getStateMeta(id)?.lastReadAt, undefined);
    assert.equal(typeof cache.getStateMeta(id)?.lastEventAt, 'number');
    cache.update(id, { val: 30 });
    assert.deepEqual(await cache.getForeignStateAsync(id), { val: 30 });
    assert.equal(reads, 1);
    await cache.finish();
    assert.deepEqual(unsubscribed, []);
    cache.requested.clear();
    await cache.finish();
    assert.deepEqual(unsubscribed, [id]);
});


test('object monitoring follows configured scopes and cleans up old alias subscriptions', async () => {
    const calls = [];
    const underlying = 'mqtt.1.hidden.energy';
    const cache = new MeasurementCache({
        async subscribeForeignObjectsAsync(pattern) { calls.push(['subscribe', pattern]); },
        async unsubscribeForeignObjectsAsync(patterns) { calls.push(['unsubscribe', patterns]); },
        async getForeignObjectsAsync(pattern) { calls.push(['list', pattern]); return {}; },
        async getForeignObjectAsync(id) { calls.push(['read', id]); return { id }; },
    });
    await cache.getForeignObjectsAsync('enum.*', 'enum');
    await cache.getForeignObjectsAsync('zigbee.0.socket.*', 'state');
    await cache.getForeignObjectAsync('zigbee.0.socket.energy');
    await cache.getForeignObjectAsync(underlying);
    await cache.finish();
    assert.deepEqual(calls, [
        ['subscribe', 'enum.*'], ['list', 'enum.*'],
        ['subscribe', 'zigbee.0.socket.*'], ['list', 'zigbee.0.socket.*'],
        ['read', 'zigbee.0.socket.energy'],
        ['subscribe', underlying], ['read', underlying],
    ]);
    calls.length = 0;
    cache.begin();
    await cache.getForeignObjectsAsync('enum.*', 'enum');
    await cache.finish();
    assert.deepEqual(calls, [['unsubscribe', ['zigbee.0.socket.*', underlying]]]);
});

test('relevant enum and channel changes discover newly configured sources on the next scan', async () => {
    const readDevices = require('../lib/sources');
    const enumId = 'enum.functions.strommessung';
    const source = 'mqtt.0.socket';
    const oldEnergy = source + '.energy';
    const aliasEnergy = 'alias.0.socket2.energy';
    const aliasTarget = 'mqtt.1.hidden.energy';
    const enumObject = { common: { members: [source] } };
    const state = { type: 'state', common: { type: 'number', unit: 'Wh' } };
    const objects = new Map([[enumId, enumObject]]);
    const active = new Set();
    const cache = new MeasurementCache({
        config: { autoShelly: false },
        async subscribeForeignObjectsAsync(pattern) { active.add(pattern); },
        async unsubscribeForeignObjectsAsync(patterns) { for (const p of patterns) active.delete(p); },
        async getForeignObjectsAsync(pattern) {
            return Object.fromEntries([...objects].filter(([id]) => id.startsWith(pattern.slice(0, -1))));
        },
        async getForeignObjectAsync(id) { return objects.get(id); },
        async getForeignStateAsync() { return { val: 1500 }; },
        async subscribeForeignStatesAsync() {},
        async unsubscribeForeignStatesAsync() {},
    });
    async function scan() {
        cache.begin();
        const devices = await readDevices(cache);
        await cache.finish();
        return devices.map(device => device.meterId);
    }
    assert.deepEqual(await scan(), []);
    objects.set(oldEnergy, state);
    cache.invalidate(oldEnergy);
    assert.deepEqual(await scan(), [oldEnergy]);
    objects.set(aliasEnergy, { ...state, common: { ...state.common, alias: { id: aliasTarget } } });
    objects.set(aliasTarget, state);
    enumObject.common.members = [aliasEnergy];
    cache.invalidate(enumId);
    assert.deepEqual(await scan(), [aliasEnergy]);
    assert.deepEqual([...active].sort(), ['alias.0.socket2', aliasEnergy, 'enum.*', aliasTarget].sort());
    objects.delete(aliasTarget);
    cache.invalidate(aliasTarget);
    assert.deepEqual(await scan(), []);
    assert.equal(active.has('*'), false);
});

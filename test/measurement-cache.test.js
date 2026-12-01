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
        async subscribeForeignObjectsAsync() {},
        async unsubscribeForeignObjectsAsync() {},
        async subscribeForeignStatesAsync() {},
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
    cache.update(id, { val: 30 });
    assert.deepEqual(await cache.getForeignStateAsync(id), { val: 30 });
    assert.equal(reads, 1);
    await cache.finish();
    assert.deepEqual(unsubscribed, []);
    cache.begin();
    await cache.finish();
    assert.deepEqual(unsubscribed, [id]);
});

test('object subscriptions follow discovery patterns and exact metadata IDs', async () => {
    const subscribed = [];
    const unsubscribed = [];
    const events = [];
    const cache = new MeasurementCache({
        async subscribeForeignObjectsAsync(pattern) { subscribed.push(pattern); events.push('sub:' + pattern); },
        async unsubscribeForeignObjectsAsync(pattern) { unsubscribed.push(pattern); },
        async getForeignObjectsAsync(pattern) { events.push('scan:' + pattern); return {}; },
        async getForeignObjectAsync(id) { events.push('read:' + id); return { _id: id }; },
    });
    cache.begin();
    await Promise.all([
        cache.getForeignObjectsAsync('enum.*', 'enum'),
        cache.getForeignObjectsAsync('shelly.*', 'state'),
        cache.getForeignObjectsAsync('zigbee2mqtt.0.socket.*', 'state'),
        cache.getForeignObjectAsync('alias.0.room.meter'),
        cache.getForeignObjectAsync('alias.0.room.meter'),
    ]);
    await cache.finish();
    assert.deepEqual(subscribed.sort(), ['alias.0.room.meter', 'enum.*', 'shelly.*', 'zigbee2mqtt.0.socket.*']);
    assert.ok(events.indexOf('sub:alias.0.room.meter') < events.indexOf('read:alias.0.room.meter'));
    cache.invalidate('unrelated.0.value');
    await cache.getForeignObjectsAsync('enum.*', 'enum');
    assert.equal(events.filter(item => item === 'scan:enum.*').length, 1);
    cache.invalidate('enum.functions.strommessung');
    await cache.getForeignObjectsAsync('enum.*', 'enum');
    assert.equal(events.filter(item => item === 'scan:enum.*').length, 2);
    cache.begin();
    await cache.getForeignObjectsAsync('enum.*', 'enum');
    await cache.finish();
    assert.deepEqual(unsubscribed.sort(), ['alias.0.room.meter', 'shelly.*', 'zigbee2mqtt.0.socket.*']);
    await cache.getForeignObjectAsync('alias.0.room.meter');
    assert.equal(events.filter(item => item === 'read:alias.0.room.meter').length, 2);
});

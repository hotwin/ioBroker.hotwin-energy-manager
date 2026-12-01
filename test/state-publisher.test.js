'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { publishChanged, due } = require('../lib/state-publisher');

test('unchanged numeric states avoid database calls but are periodically reconciled', async () => {
    const writes = [];
    const adapter = { async setStateChangedAsync(...args) { writes.push(args); } };
    assert.equal(await publishChanged(adapter, 'power', 123, 1000), true);
    assert.equal(await publishChanged(adapter, 'power', 123, 31000), false);
    assert.equal(await publishChanged(adapter, 'power', 124, 61000), true);
    assert.equal(await publishChanged(adapter, 'power', 124, 661000), true);
    assert.equal(await publishChanged(adapter, 'power', null, 662000), true);
    assert.equal(await publishChanged(adapter, 'power', null, 663000), false);
    assert.deepEqual(writes, [['power',123,true],['power',124,true],['power',124,true],['power',null,true]]);
});
test('failed writes are retried and new adapter instances have independent caches', async () => {
    let count = 0;
    const adapter = { async setStateChangedAsync() { if (++count === 1) throw Error('offline'); } };
    await assert.rejects(publishChanged(adapter, 'state', 1, 1000), /offline/);
    assert.equal(await publishChanged(adapter, 'state', 1, 2000), true);
    assert.equal(await publishChanged(adapter, 'state', 1, 3000), false);
    assert.equal(count, 2);
    assert.equal(await publishChanged({ async setStateChangedAsync() {} }, 'state', 1, 3000), true);
});
test('publication windows trigger at startup, minute boundary, day change and clock rollback', () => {
    const last = { ts: 60001, day: '2026-12-01' };
    assert.equal(due(null, 60000, 60000, last.day), true);
    assert.equal(due(last, 90000, 60000, last.day), false);
    assert.equal(due(last, 120000, 60000, last.day), true);
    assert.equal(due(last, 90000, 60000, '2026-12-02'), true);
    assert.equal(due(last, 50000, 60000, last.day), true);
});

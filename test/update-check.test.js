'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { newerStable, checkUpdate } = require('../lib/update-check');

test('only newer stable releases trigger update notices', () => {
    for (const [installed, latest, expected] of [
        ['0.6.2-dev.7', '0.6.1', false],
        ['0.6.2-dev.7', '0.6.2', true],
        ['0.6.2', '0.6.2', false],
        ['0.6.2', '0.6.10', true],
        ['0.6.10', '0.6.2', false],
        ['0.6.2', '0.7.0-beta.1', false],
        ['bad', '0.6.3', false],
        ['0.6.2', null, false],
    ]) assert.equal(newerStable(installed, latest), expected);
});
test('failed or unknown checks never produce a false update notice', async () => {
    assert.equal(await checkUpdate('0.6.2-dev.7', null, async () => '0.6.1'), null);
    assert.equal(await checkUpdate('0.6.2-dev.7', null, async () => { throw Error('offline'); }), null);
    assert.deepEqual(await checkUpdate('0.6.2-dev.7', null, async () => '0.6.2'), { available: true, latest: '0.6.2' });
});

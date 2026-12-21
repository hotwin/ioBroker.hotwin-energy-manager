'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { changedClosedDays, syncDailyHistory, storeLiveHistory } = require('../lib/daily-history');

test('writes each live state in the single-ID format accepted by History', async () => {
    const attempts = [];
    let rejectCost = true;
    const adapter = {
        namespace: 'hotwin-energy-manager.0',
        async getForeignStateAsync() { return { val: true }; },
        async sendToAsync(target, command, message) {
            assert.equal(target, 'history.0');
            if (command === 'getEnabledDPs') return {};
            assert.equal(command, 'storeState');
            if (!message.id || !message.state) return { error: 'Invalid call' };
            attempts.push(message.id);
            return message.id.endsWith('.todayCost') && rejectCost
                ? { error: 'Test rejection' } : { success: true, successCount: 1 };
        },
    };
    const values = { totalPower: 50, todayCost: 0 };
    await assert.rejects(storeLiveHistory(adapter, 'history.0', 1, values), /todayCost: Test rejection/);
    rejectCost = false;
    await storeLiveHistory(adapter, 'history.0', 2, values);
    await storeLiveHistory(adapter, 'history.0', 3, values);
    assert.deepEqual(attempts, ['totalPower', 'todayCost', 'todayCost'].map(id => adapter.namespace + '.' + id));
});

test('detects only newly closed and recalculated dates, not regular current-day ticks', () => {
    const earlier = { kWh: 1 };
    const recent = { kWh: 2 };
    const old = { day: '2026-03-25', days: { '2026-03-23': earlier, '2026-03-24': recent, '2026-03-25': {} } };
    assert.deepEqual(changedClosedDays(old, { ...old, days: { ...old.days, '2026-03-25': { kWh: 3 } } }), []);
    assert.deepEqual(changedClosedDays(old, { ...old, day: '2026-03-26', days: {
        ...old.days, '2026-03-23': { kWh: 4 }, '2026-03-26': {},
    } }), ['2026-03-23', '2026-03-25']);
    assert.deepEqual(changedClosedDays(null, old), ['2026-03-23', '2026-03-24']);
});

const ts = Date.parse('2026-03-24T12:00:00Z');
const ledger = { day: '2026-03-25', days: { '2026-03-24': { kWh: 3, pricedKWh: 1, costEUR: 0.4 } } };
function historyFixture({ supports = true, persist = true, duplicate = false } = {}) {
    const namespace = 'hotwin-energy-manager.0';
    const id = namespace + '.daily.total.energy';
    const rows = new Map([[id, new Map([[ts, 1]])]]);
    const writes = [];
    const adapter = {
        namespace,
        async getForeignStateAsync() { return { val: true }; },
        async setObjectNotExistsAsync() {},
        async sendToAsync(target, command, message) {
            assert.equal(target, 'history.0');
            if (command === 'features') return { supportedFeatures: supports ? ['update'] : [] };
            const records = rows.get(message.id) ?? new Map();
            rows.set(message.id, records);
            if (command === 'getHistory') {
                // Some history engines use strictly exclusive start/end bounds.
                const result = [...records].filter(([time]) => time > message.options.start && time < message.options.end)
                    .map(([time, val]) => ({ ts: time, val }));
                if (duplicate && message.id === id) result.push(result[0]);
                return { result };
            }
            writes.push([command, message.id, message.state]);
            if (command === 'storeState') {
                for (const point of message.state) {
                    assert.ok(!records.has(point.ts), 'storeState must never duplicate a stored point');
                    records.set(point.ts, point.val);
                }
                return { success: true, successCount: message.state.length };
            }
            assert.equal(command, 'update');
            assert.ok(records.has(message.state.ts));
            if (persist) records.set(message.state.ts, message.state.val);
            return { success: true };
        },
    };
    return { rows, writes, adapter, id };
}

test('revises existing history in place, inserts only missing values, and does not rewrite on retry', async () => {
    const { rows, writes, adapter, id } = historyFixture();
    await syncDailyHistory(adapter, ledger, 'history.0');
    assert.deepEqual(writes.map(([command]) => command), ['update', 'storeState']);
    assert.deepEqual(writes[0], ['update', id, { ts, val: 3 }]);
    assert.deepEqual([...rows.get(id)], [[ts, 3]]);
    await syncDailyHistory(adapter, ledger, 'history.0');
    assert.equal(writes.length, 2);
});

test('rejects apparent success without readback and retries without inserting a duplicate', async () => {
    const { writes, adapter } = historyFixture({ persist: false });
    await assert.rejects(syncDailyHistory(adapter, ledger, 'history.0'), /Could not verify/);
    await assert.rejects(syncDailyHistory(adapter, ledger, 'history.0'), /Could not verify/);
    assert.deepEqual(writes.map(([command]) => command), ['update', 'update']);
});

test('does not blindly write if corrections are unsupported or matching timestamps not unique', async () => {
    for (const [options, err] of [
        [{ supports: false }, /does not support correcting/],
        [{ duplicate: true }, /Duplicate History timestamp/],
    ]) {
        const { writes, adapter } = historyFixture(options);
        await assert.rejects(syncDailyHistory(adapter, ledger, 'history.0'), err);
        assert.ok(!writes.some(([, id]) => id.endsWith('.energy')));
        assert.equal(writes.length, options.supports === false ? 1 : 0);
    }
});

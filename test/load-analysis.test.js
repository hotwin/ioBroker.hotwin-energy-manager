'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { recordLoad, loadView, selectPower, recordPhases, phaseView } = require('../lib/load-analysis');
const { monthlyTotalEnergy } = require('../lib/period-totals');
const t = Date.parse('2026-12-01T10:14:45Z');
const sample = value => ({ key: 'main:test', kind: 'main', value });
test('time weighted load splits minutes and quarter-hour profiles and never counts missing intervals', () => {
    let a = recordLoad(null, sample(1000), t);
    a = recordLoad(a, sample(2000), t + 30000);
    a = recordLoad(a, sample(null), t + 60000);
    a = recordLoad(a, sample(1000), t + 90000);
    a = recordLoad(a, sample(1000), t + 210000);
    const view = loadView(a);
    assert.equal(view.seconds, 30);
    assert.equal(view.days['2026-12-01'][674], 1000);
    assert.equal(view.days['2026-12-01'][675], 1000);
    assert.equal(view.profiles.weekday[44], 1000);
    assert.equal(view.profiles.winter[44], 1000);
    assert.equal(view.profiles.summer[44], null);
    assert.equal(view.histogram[10], 30);
});
test('source changes start a new load series without mixing house and devices', () => {
    const a = recordLoad(null, sample(1000), t);
    const b = recordLoad(a, sample(1200), t + 30000);
    const c = recordLoad(b, { key: 'devices:test', kind: 'devices', value: 30 }, t + 60000);
    assert.equal(loadView(c).seconds, 0);
    assert.equal(c.kind, 'devices');
    assert.equal(loadView(b).seconds, 30);
});
test('power selection rejects stale or incomplete measurements', () => {
    const config = { compareHousePower: true, housePowerId: 'meter' };
    assert.equal(selectPower(config, { powerW: 900, powerTs: t - 5000 }, [], t).value, 900);
    assert.equal(selectPower(config, { powerW: 900, powerTs: t - 61000 }, [], t).value, null);
    assert.equal(selectPower({}, null, [{ powerId: 'one', powerW: 5, powerTs: t }, { powerId: 'two', powerW: null }], t).value, null);
});
test('monthly archive returns total rather than sum of overlapping groups', () => {
    const archive = new Map([['2026-11', JSON.stringify([['total', { periods: { totals: { energy: 100, measuredDays: 30 } } }], ['devices.one', { periods: { totals: { energy: 70 } } }]])]]);
    assert.deepEqual(monthlyTotalEnergy({ monthlyArchive: archive }, t), { '2026-11': { kWh: 100, measuredDays: 30 } });
});

test('retains the current calendar year and nine previous years only', () => {
    let a = recordLoad(null, sample(500), Date.parse('2016-12-01T10:00:00Z'));
    a = recordLoad(a, sample(500), Date.parse('2016-12-01T10:00:30Z'));
    a = recordLoad(a, sample(1000), t);
    a = recordLoad(a, sample(1000), t + 30000);
    const view = loadView(a);
    assert.deepEqual(Object.keys(view.years), ['2026']);
    assert.equal(view.seconds, 30);
    assert.equal(Object.keys(view.days).length, 1);
});

test('phase minute averages are separate from totals, preserve negative power and omit gaps', () => {
    const readings = at => ({ L1: { id: 'one', value: 100, ts: at }, L2: { id: 'two', value: -50, ts: at }, L3: { id: 'three', value: 400, ts: at - 120000 } });
    const first = recordPhases(null, readings(t), t);
    const second = recordPhases(first, readings(t + 30000), t + 30000);
    const view = phaseView(second);
    assert.equal(view.L1['2026-12-01'][674], 100);
    assert.equal(view.L2['2026-12-01'][675], -50);
    assert.deepEqual(view.L3, {});
    const changed = recordPhases(second, { L1: { id: 'new', value: 200, ts: t + 60000 } }, t + 60000);
    assert.deepEqual(phaseView(changed), { L1: {} });
});

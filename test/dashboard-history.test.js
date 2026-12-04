'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const accumulate = require('../lib/consumption');

test('restores daily consumption without inventing hourly readings across a gap', () => {
    const start = Date.parse('2026-11-24T09:59:00Z');
    const day = '2026-11-24';
    const meter = (id, energyKWh, exclude = false) => ({
        id, name: id, aliasKey: 'meter:' + id, room: 'Kitchen', meterId: id + '.energy', energyKWh, exclude,
    });
    const old = { days: { [day]: { kWh: 3, pricedKWh: 0, costEUR: 0 } } };
    const first = accumulate(old, [meter('washer', 10), meter('dryer', 20), meter('excluded', 2, true)], start, 30);
    assert.equal(first.days[day].kWh, 3);
    assert.equal(Object.keys(first.hourly).length, 0);
    const second = accumulate(first,
        [meter('washer', 10.5), meter('dryer', 20.25), meter('excluded', 3, true)], start + 30000, 30);
    assert.equal(second.days[day].kWh, 3.75);
    assert.equal(second.deviceDays[day]['meter:washer'].kWh, 0.5);
    assert.equal(second.deviceDays[day]['meter:dryer'].kWh, 0.25);
    assert.equal(Object.hasOwn(second.deviceDays[day], 'meter:excluded'), false);
    assert.equal(second.hourly[Date.parse('2026-11-24T09:00:00Z')], 0.75);
    const third = accumulate(second, [meter('washer', 11), meter('dryer', 20.25)], start + 90000, 30);
    assert.equal(third.days[day].kWh, 4.25);
    assert.equal(third.hourly[Date.parse('2026-11-24T09:00:00Z')], 1);
    assert.equal(third.hourly[Date.parse('2026-11-24T10:00:00Z')], 0.25);
    const gap = accumulate(third, [meter('washer', 12)], start + 360000, 30);
    assert.equal(gap.days[day].kWh, 5.25);
    assert.equal(gap.days[day].estimatedKWh, 1);
    assert.equal(gap.days[day].pricedKWh, 1.25);
    assert.deepEqual(gap.hourly, third.hourly);
});

test('distinguishes a measured zero from an empty daily entry', () => {
    const ledger = {
        days: { first: { kWh: 0 }, second: { kWh: 0 }, third: { kWh: 4 } },
        deviceDays: { second: { meter: { kWh: 0 } } },
    };
    assert.equal(accumulate.recordedKWh(ledger, 'first'), null);
    assert.equal(accumulate.recordedKWh(ledger, 'second'), 0);
    assert.equal(accumulate.recordedKWh(ledger, 'third'), 4);
    assert.equal(accumulate.recordedKWh(ledger, 'fourth'), null);
});

test('validates existing consumption data without treating damaged data as a fresh start', () => {
    const legacy = { days: { '2026-11-24': { kWh: 3 } } };
    assert.deepEqual(accumulate.parseLedger(JSON.stringify(legacy)), legacy);
    const current = accumulate(legacy, [], Date.parse('2026-11-24T10:00:00Z'), 30);
    assert.deepEqual(accumulate.parseLedger(JSON.stringify(current)), JSON.parse(JSON.stringify(current)));
    for (const empty of [null, undefined, '', 'null']) assert.equal(accumulate.parseLedger(empty), null);
    for (const corrupt of ['{', '[]', '{}', 'false', '{"days":[]}', '{"days":{"day":null}}',
        '{"days":{"day":{"kWh":"3"}}}', '{"days":{},"deviceDays":{"day":null}}',
        '{"days":{},"hourly":{"hour":null}}', '{"days":{},"priceHistory":{"slot":null}}']) {
        assert.throws(() => accumulate.parseLedger(corrupt), /original state preserved/);
    }
});

test('device table substitutes the warning for rejected readings but still shows measured zero', () => {
    const { readFileSync } = require('node:fs');
    const { runInNewContext } = require('node:vm');
    const ui = readFileSync(require.resolve('../admin/dashboard.js'), 'utf8');
    const start = ui.indexOf('function deviceEnergyReading');
    const end = ui.indexOf('function renderDevices', start);
    const renderReading = runInNewContext(ui.slice(start, end) + '; deviceEnergyReading', {
        words: { deviceMeterStatus: { spikePending: 'Zählersprung: Bestätigung steht aus' } },
        format: (value, unit) => Number.isFinite(value) ? `${value} ${unit}` : '–',
    });
    assert.equal(renderReading({ energyKWh: 9999, energyReadingStatus: 'spikePending' }), 'Zählersprung: Bestätigung steht aus');
    assert.equal(renderReading({ energyKWh: 0 }), '0 kWh');
    assert.equal(renderReading({ energyKWh: null }), '–');
    assert.equal(renderReading({ energyKWh: 0, energyReadingStatus: '__proto__' }), '0 kWh');
});

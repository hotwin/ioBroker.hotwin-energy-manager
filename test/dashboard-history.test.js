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

function deviceEnergyCell(language = 'de') {
    const { readFileSync } = require('node:fs');
    const { runInNewContext } = require('node:vm');
    const ui = readFileSync(require.resolve('../admin/dashboard.js'), 'utf8');
    const start = ui.indexOf('function formatMeterConsumption');
    const end = ui.indexOf('function renderDevices', start);
    return runInNewContext(ui.slice(start, end) + '; deviceEnergyReading', {
        language,
        words: {
            deviceMeterStatus: { spikePending: 'Zählersprung: Bestätigung steht aus' },
            cumulativeDeviceMeter: 'Zählerstand gesamt',
            deviceRoomShare: 'Raumanteil heute',
            overlapUnavailable: 'Messwerte noch nicht aufteilbar',
        },
        format: (value, unit) => Number.isFinite(value) ? `${value} ${unit}` : '–',
        trackDisclosure(detail, _scope, _id, fallback) { detail.open = fallback; },
        node(tag, value) {
            return { tag, value, dataset: {}, children: [], append(...children) { this.children.push(...children); } };
        },
    });
}

test('device table shows today only and keeps cumulative readings and diagnostics separate', () => {
    const render = deviceEnergyCell();
    const aquarium = { id: 'a', aliasKey: 'meter:a', energyKWh: 2986.18 };
    const [main, details] = render(aquarium, { 'meter:a': { kWh: 0.125 } }).children;
    assert.equal(main.value, '0,13 kWh');
    assert.equal(details.tag, 'details');
    assert.equal(details.open, false);
    assert.equal(details.children[0].value, 'Zählerstand gesamt');
    assert.equal(details.children[1].value, '2986.18 kWh');
    assert.equal(render(aquarium, {}, new Set(['meter:a'])).children[1].open, true);
    assert.equal(render(aquarium, {}).children[0].value, '–');
    assert.equal(render(aquarium, { 'meter:a': { kWh: 0 } }).children[0].value, '0,00 kWh');
    const oldSnapshot = { id: 'a', energyKWh: 2986.18, energyReadingStatus: '__proto__' };
    assert.equal(render(oldSnapshot, { a: { kWh: 0.25 } }).children[0].value, '0,25 kWh');
    const [last, diagnostic] = render({ ...aquarium, energyKWh: 9999, energyReadingStatus: 'spikePending' },
        { 'meter:a': { kWh: 0.125 } }).children;
    assert.equal(last.value, '0,13 kWh');
    assert.equal(diagnostic.value, 'Zählersprung: Bestätigung steht aus');
    assert.equal(diagnostic.tag, 'div');
});

test('large lifetime totals do not enter recorded consumption or nested meter costs', () => {
    const { meterOverlap } = require('../lib/meter-overlap');
    const { summarizePeriods } = require('../lib/period-totals');
    const start = Date.parse('2026-12-07T06:00:00Z');
    const devices = [
        { id: 'a', aliasKey: 'meter:a', name: 'Hauptsteckdose Aquarium', room: 'Wohnzimmer', meterId: 'a.energy', powerId: 'a.power' },
        { id: 'b', aliasKey: 'meter:b', name: 'Heizstab', room: 'Wohnzimmer', meterId: 'b.energy', powerId: 'b.power' },
    ];
    const links = [{ upstreamId: 'a.energy', downstreamId: 'b.energy' }];
    const poll = (previous, ts, values) => {
        const samples = devices.map((device, index) => ({ ...device, energyKWh: values[index], energyTs: ts }));
        return accumulate(previous, samples, ts, 32, 'Europe/Berlin', null, null, meterOverlap(samples, links));
    };
    const baseline = poll(null, start, [2986.055, 2000]);
    assert.equal(accumulate.recordedKWh(baseline, baseline.day), null);
    const updated = poll(baseline, start + 30000, [2986.18, 2000.0625]);
    const day = updated.deviceDays[updated.day];
    assert.equal(updated.days[updated.day].kWh, 0.125);
    assert.equal(updated.days[updated.day].costEUR, 0.04);
    assert.equal(day['meter:a'].kWh, 0.125);
    assert.equal(day['meter:b'].kWh, 0.0625);
    assert.equal(day['meter:a'].attributed.kWh, 0.0625);
    const [total, room] = [...summarizePeriods(updated)].filter(([id]) => id === 'total' || id.startsWith('rooms.'));
    assert.equal(total[1].periods.currentMonth.energy, 0.125);
    assert.equal(room[1].periods.currentMonth.energy, 0.125);
    assert.equal(room[1].periods.currentMonth.cost, 0.04);
    const cell = deviceEnergyCell()(devices[0], day);
    assert.equal(cell.children[0].value, '0,13 kWh');
    assert.equal(cell.children[1].value, 'Raumanteil heute: 0,06 kWh');
});

test('incomplete room allocation is not presented as zero consumption', () => {
    const render = deviceEnergyCell();
    const aquarium = { id: 'a', aliasKey: 'meter:a', energyKWh: 2987.95 };
    const getShare = (observed, incomplete, kWh) => render(aquarium, {
        'meter:a': { kWh: 0.665, attributed: { observed, incomplete, kWh } },
    }).children;
    for (const observed of [true, false]) {
        const [raw, share] = getShare(observed, true, 0);
        assert.equal(raw.value, '0,67 kWh');
        assert.equal(share.value, 'Raumanteil heute: Messwerte noch nicht aufteilbar');
    }
    assert.equal(getShare(true, true, 0.13)[1].value,
        'Raumanteil heute: 0,13 kWh · Messwerte noch nicht aufteilbar');
    assert.equal(getShare(true, false, 0)[1].value, 'Raumanteil heute: 0,00 kWh');
});

test('meter display uses two decimals without hiding positive sub-centi-kWh consumption', () => {
    const device = { id: 'a', energyKWh: 2986.18 };
    for (const [language, small, rounded, zero] of [
        ['de', '< 0,01 kWh', '0,67 kWh', '0,00 kWh'],
        ['en', '< 0.01 kWh', '0.67 kWh', '0.00 kWh'],
    ]) {
        const render = deviceEnergyCell(language);
        const record = Object.freeze({ kWh: 0.008, attributed: Object.freeze({ observed: true, kWh: 0.001 }) });
        const [raw, share, counter] = render(device, { a: record }).children;
        assert.equal(raw.value, small);
        assert.equal(share.value, 'Raumanteil heute: ' + small);
        assert.equal(counter.children[1].value, '2986.18 kWh');
        assert.equal(render(device, { a: { kWh: 0.665 } }).children[0].value, rounded);
        assert.equal(render(device, { a: { kWh: 0 } }).children[0].value, zero);
        assert.equal(render(device, {}).children[0].value, '–');
    }
});

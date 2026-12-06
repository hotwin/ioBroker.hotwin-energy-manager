'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { candidatePowerStates, mergeDetectedMeters, selectedMeter } = require('../lib/meter-catalog');
const { prefillMeterLinks, meterLinkChoices, meterOverlap } = require('../lib/meter-overlap');

test('discovery recognizes actual Tuya and Zigbee power layouts without guessing units or duplicate channels', () => {
    const state = (name, unit = 'W', write = false) => ({ type: 'state', common: { name, type: 'number', unit, write } });
    const objects = {
        'tuya.0.one.19': state('cur_power'),
        'tuya.0.one.18': state('cur_current', 'mA'),
        'tuya.0.two.19': state('cur_power', 'raw'),
        'tuya.0.three.19': state('cur_power', 'W', true),
        'zigbee2mqtt.0.a.load_power': state('Load power'),
        'zigbee2mqtt.0.a.energy': state('Energy', 'kWh'),
        'zigbee2mqtt.0.b.power': state('Power'),
        'zigbee2mqtt.0.b.load_power': state('Load power'),
        'zigbee.0.c.power': state('Power', 'kW'),
        'zigbee.0.d.max_power': state('Maximum power'),
    };
    assert.deepEqual([...candidatePowerStates('tuya', objects).values()], ['tuya.0.one.19']);
    assert.deepEqual([...candidatePowerStates('zigbee', objects).values()],
        ['zigbee2mqtt.0.a.load_power', 'zigbee.0.c.power']);
});

test('device list prefills labels and room and preserves existing links and ID choices', () => {
    const devices = [
        { id: 'shell', name: 'Terrarium', room: 'Wohnzimmer', powerId: 'wattsA', meterId: 'energyA' },
        { id: 'zig', name: 'Heizstab', powerId: 'wattsB', meterId: 'energyB' },
        { id: 'third', name: 'Sonstiges', powerId: 'wattsC' },
        { id: 'ignored', name: 'Ignored', powerId: 'ignoredW', exclude: true },
    ];
    const saved = [{ downstreamId: 'energyB', upstreamId: 'wattsA' }, { downstreamId: 'gone', upstreamId: 'wattsA' }];
    const rows = prefillMeterLinks(devices, saved);
    assert.deepEqual(rows[0], { ...saved[0], detectedName: 'Heizstab', room: '', powerState: 'wattsB', energyState: 'energyB' });
    assert.deepEqual(rows[1], saved[1]);
    assert.deepEqual(rows[2], { downstreamId: 'wattsA', upstreamId: '', detectedName: 'Terrarium',
        room: 'Wohnzimmer', powerState: 'wattsA', energyState: 'energyA' });
    assert.equal(rows[3].downstreamId, 'wattsC');
    assert.equal(rows.length, 4);
    assert.deepEqual(meterOverlap(devices, rows).parents, meterOverlap(devices, saved).parents);
    assert.deepEqual(meterLinkChoices(devices, saved).map(row => row.label),
        ['gone', 'Heizstab', 'Sonstiges', 'Terrarium (Wohnzimmer)']);
});

test('selection defaults off, keeps existing choices and validates device metadata each time', async () => {
    const powerId = 'zigbee2mqtt.0.plug.load_power';
    const energyId = 'zigbee2mqtt.0.plug.energy';
    const tuya = { brand: 'tuya', powerId: 'tuya.0.plug.19', name: 'Tuya' };
    const zigbee = { brand: 'zigbee', powerId, energyId, name: 'Heater' };
    const absent = { brand: 'tuya', powerId: 'tuya.0.offline.19', enabled: true };
    const rows = mergeDetectedMeters([zigbee, tuya], [{ ...zigbee, enabled: true }, absent]);
    assert.deepEqual(rows, [{ ...tuya, enabled: false }, { ...zigbee, enabled: true }, absent]);
    const object = (unit, write = false) => ({ type: 'state', common: { unit, type: 'number', write } });
    let count = 0;
    const objects = { [powerId]: object('W'), [energyId]: object('kWh') };
    const adapter = { getForeignObjectsAsync: async pattern => {
        count++;
        assert.equal(pattern, 'zigbee2mqtt.0.plug.*');
        return objects;
    } };
    assert.equal(await selectedMeter(adapter, rows[0]), null);
    assert.equal(await selectedMeter(adapter, { enabled: true, brand: 'zigbee', powerId: 'custom.0.foo.bar' }), null);
    assert.equal(count, 0);
    assert.deepEqual(await selectedMeter(adapter, rows[1]), { powerId, energyId });
    objects[energyId] = object('kWh', true);
    assert.deepEqual(await selectedMeter(adapter, rows[1]), { powerId, energyId: null });
    objects['zigbee2mqtt.0.plug.power'] = object('W');
    assert.equal(await selectedMeter(adapter, rows[1]), null);
});

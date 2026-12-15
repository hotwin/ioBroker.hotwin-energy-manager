'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const readDevices = require('../lib/sources');

test('Strommessung accepts states and channels across vendors and groups room assignment', async () => {
    const state = unit => ({ type: 'state', common: { type: 'number', unit } });
    const objects = {
        'enum.functions.meter': { common: { name: { de: 'Strommessung' }, members: ['zigbee.0.socket', 'mqtt.0.socket.total'] } },
        'enum.rooms.office': { common: { name: 'Office', members: ['zigbee.0.socket.power'] } },
        'zigbee.0.socket': { type: 'device', common: { name: 'Socket' } },
        'zigbee.0.socket.power': state('kW'),
        'zigbee.0.socket.total': state('Wh'),
        'zigbee.0.socket.today': state('kWh'),
        'zigbee.0.socket.temperature': state('°C'),
        'mqtt.0.socket.total': state('kWh'),
        'shelly.0.device.Power': state('W'),
    };
    const adapter = {
        config: { autoShelly: false },
        getForeignObjectAsync: async id => objects[id],
        getForeignObjectsAsync: async (pattern, type) => Object.fromEntries(
            Object.entries(objects).filter(([id, object]) => id.startsWith(pattern.slice(0, -1)) && (type === 'enum' || object.type === type)),
        ),
        getForeignStateAsync: async id => ({ val: id.endsWith('.total') ? 1500 : 1.25, ts: 10 }),
    };
    const devices = await readDevices(adapter);
    assert.equal(devices.length, 2);
    assert.equal(devices[0].energyKWh, 1500);
    assert.equal(devices[0].energyTs, 10);
    assert.equal(devices[1].powerW, 1250);
    assert.equal(devices[1].energyKWh, 1.5);
    assert.equal(devices[1].room, 'Office');
});

test('manual exclusion takes precedence over the Shelly fallback', async () => {
    const id = 'shelly.0.socket.Power';
    const power = { type: 'state', common: { type: 'number', unit: 'W' } };
    const devices = await readDevices({
        config: { sources: [{ powerId: id, exclude: true }] },
        getForeignObjectsAsync: async pattern => pattern === 'shelly.*' ? { [id]: power } : {},
        getForeignObjectAsync: async stateId => stateId === id ? power : null,
        getForeignStateAsync: async () => ({ val: 25 }),
    });
    assert.equal(devices.length, 1);
    assert.equal(devices[0].powerW, 25);
    assert.equal(devices[0].exclude, true);
});

test('keeps live power and aliases distinct for identically named channels in one room', async () => {
    const first = 'shelly.0.washer.relay0';
    const second = 'shelly.0.dryer.relay0';
    const measurement = unit => ({ type: 'state', common: { type: 'number', unit } });
    const objects = {
        'enum.functions.meter': { type: 'enum', common: { name: 'Strommessung', members: [first, second] } },
        'enum.rooms.utility': { type: 'enum', common: { name: 'Utility', members: [first, second] } },
        'shelly.0.washer': { type: 'device', common: { name: 'Washer' } },
        'shelly.0.dryer': { type: 'device', common: { name: 'Dryer' } },
        [first]: { type: 'channel', common: { name: 'Channel Relay0' } },
        [second]: { type: 'channel', common: { name: 'Channel Relay0' } },
        [first + '.MaxPower']: measurement('W'),
        [first + '.Power']: measurement('W'),
        [second + '.MaxPower']: measurement('W'),
        [second + '.Power']: measurement('kW'),
    };
    const values = { [first + '.Power']: 247, [second + '.Power']: 1.25 };
    const config = { autoShelly: true, deviceAliases: { ['meter:' + first + '.Power']: 'Laundry' } };
    const discover = () => readDevices({
        config: JSON.parse(JSON.stringify(config)),
        getForeignObjectAsync: async id => objects[id],
        getForeignObjectsAsync: async (pattern, type) => Object.fromEntries(
            Object.entries(objects).filter(([id, item]) => id.startsWith(pattern.slice(0, -1)) && item.type === type),
        ),
        getForeignStateAsync: async id => ({ val: values[id] ?? 2500 }),
    });
    for (let discovery = 0; discovery < 2; discovery++) {
        const devices = await discover();
        const washer = devices.find(device => device.id === first);
        const dryer = devices.find(device => device.id === second);
        assert.equal(devices.length, 2);
        assert.equal(washer.name, 'Laundry');
        assert.equal(washer.room, dryer.room);
        assert.equal(washer.originalName, 'Washer / Channel Relay0');
        assert.equal(washer.powerId, first + '.Power');
        assert.equal(washer.powerUnit, 'W');
        assert.equal(washer.powerW, 247);
        assert.equal(dryer.name, 'Dryer / Channel Relay0');
        assert.equal(dryer.powerUnit, 'kW');
        assert.equal(dryer.powerW, 1250);
    }
});

test('reports the main meter reading separately from power and diagnoses a missing or invalid reading', async () => {
    const objects = { power: { type: 'state', common: { unit: 'kW' } },
        energy: { type: 'state', common: { unit: 'Wh' } } };
    const states = { power: { val: 2.89, ts: 30 }, energy: { val: 15000, ts: 25 } };
    const adapter = {
        config: { housePowerId: 'power' },
        getForeignObjectAsync: async id => objects[id],
        getForeignStateAsync: async id => states[id],
    };
    assert.deepEqual(await readDevices.readHouseMeter(adapter), {
        powerW: 2890, powerTs: 30, energyStatus: 'unconfigured',
    });
    adapter.config.houseEnergyId = 'wrongId';
    assert.equal((await readDevices.readHouseMeter(adapter)).energyStatus, 'missing');
    adapter.config.houseEnergyId = 'energy';
    assert.equal((await readDevices.readHouseMeter(adapter)).energyKWh, 15);
    states.energy.q = 1;
    assert.equal((await readDevices.readHouseMeter(adapter)).energyStatus, 'unavailable');
    objects.energy.common.unit = 'W';
    assert.equal((await readDevices.readHouseMeter(adapter)).energyStatus, 'unit');
});

test('only compares fresh, distinct main and submeter power readings', async () => {
    const now = 100000;
    const meter = { powerW: 2890, powerTs: now - 5000 };
    const device = { powerId: 'device', powerW: 2570, powerTs: now - 10000 };
    const adapter = {
        config: { housePowerId: 'main' },
        getForeignObjectAsync: async id => ({ type: 'state', common: id.startsWith('alias.')
            ? { alias: { id: { read: id === 'alias.main' ? 'main' : 'device' } } } : {} }),
    };
    const difference = (...devices) => readDevices.unassignedPower(adapter, meter, devices, now);
    assert.deepEqual(await difference(device, { ...device, exclude: true }), {
        unassignedW: 320, unassignedUntil: now + 50000,
    });
    for (const changed of [
        { powerTs: now - 60000 }, { powerTs: now - 35001 }, { powerTs: now + 1 },
        { powerW: null }, { powerW: 3000 }, { powerW: -1 }, { powerId: 'alias.main' },
    ]) {
        assert.equal(await difference({ ...device, ...changed }), null);
    }
    assert.equal(await difference(device, { ...device, powerId: 'alias.device' }), null);
    assert.equal(await difference({ ...device, exclude: true }), null);
});

test('alias chains cannot count a main meter or another selected meter twice', async () => {
    const state = (alias) => ({ type: 'state', common: { type: 'number', unit: 'W', ...(alias && { alias: { id: alias } }) } });
    const objects = {
        'meter.0.main.power': state(),
        'meter.0.device.power': state(),
        'alias.0.main.power': state({ read: 'meter.0.main.power' }),
        'alias.0.device.power': state({ read: 'alias.0.second.power' }),
        'alias.0.second.power': state('meter.0.device.power'),
        'alias.0.loop.power': state('alias.0.loop.power'),
    };
    const ids = ['alias.0.main.power', 'alias.0.device.power', 'meter.0.device.power', 'alias.0.loop.power'];
    const devices = await readDevices({
        config: { autoShelly: false, housePowerId: 'meter.0.main.power', sources: ids.map(powerId => ({ powerId })) },
        getForeignObjectsAsync: async () => ({}),
        getForeignObjectAsync: async id => objects[id],
        getForeignStateAsync: async () => ({ val: 50 }),
    });
    assert.deepEqual(devices.map(device => device.powerId), ['alias.0.device.power']);
});

test('manual meter limits are optional and normalized without affecting other sources', async () => {
    const sources = ['2400', '', 0, -1, true, 'not a number', undefined]
        .map((maxPowerW, index) => ({ energyId: 'meter.0.socket' + index + '.total', unit: 'Wh', maxPowerW }));
    const devices = await readDevices({
        config: { autoShelly: false, sources },
        getForeignObjectsAsync: async () => ({}),
        getForeignObjectAsync: async () => ({ type: 'state', common: { type: 'number', unit: 'Wh' } }),
        getForeignStateAsync: async () => ({ val: 1500, ts: 10 }),
    });
    assert.equal(devices.length, sources.length);
    assert.equal(devices[0].maxPowerW, 2400);
    for (const device of devices.slice(1)) assert.equal(device.maxPowerW, undefined);
});

function shellyStrip() {
    const device = 'shelly.0.pstrip4';
    const relays = Array.from({ length: 4 }, (_, index) => device + '.Relay' + index);
    const members = [...relays];
    const objects = {
        [device]: { type: 'device', common: { name: 'Power Strip 4 Gen4' } },
        'enum.functions.meter': { type: 'enum', common: { name: 'Strommessung', members } },
    };
    const measurements = {};
    let ts = Date.parse('2026-11-24T12:00:00Z');
    const state = (unit, role, target) => ({
        type: 'state', common: { type: 'number', unit, role, ...(target && { alias: { id: { read: target } } }) },
    });
    for (const [index, relay] of relays.entries()) {
        objects[relay] = { type: 'channel', common: { name: 'Relay' + index } };
        objects[relay + '.Power'] = state('W', 'value.power');
        objects[relay + '.Energy'] = state('Wh', 'value.energy');
        objects[relay + '.ReturnedEnergy'] = state('Wh', 'value.energy');
        measurements[relay + '.Power'] = [0, 50.4, 8.7, 2.2][index];
        measurements[relay + '.Energy'] = 31507 + 1000 * index;
        measurements[relay + '.ReturnedEnergy'] = 0;
    }
    const aliases = 'alias.0.strip0';
    objects[aliases + '.power'] = state('W', 'value.power', relays[0] + '.Power');
    objects[aliases + '.total'] = state('Wh', 'value.energy', relays[0] + '.Energy');
    objects['alias.0.export.total'] = state('Wh', 'value.energy', relays[2] + '.ReturnedEnergy');
    const adapter = {
        config: {},
        getForeignObjectAsync: async id => objects[id],
        getForeignObjectsAsync: async (pattern, type) => Object.fromEntries(
            Object.entries(objects).filter(([id, object]) => id.startsWith(pattern.slice(0, -1)) && object.type === type),
        ),
        getForeignStateAsync: async id => ({ val: measurements[objects[id]?.common?.alias?.id.read ?? id], ts }),
    };
    return {
        device, relays, aliases, members, objects, adapter, read: () => readDevices(adapter),
        get ts() { return ts; },
        advance() {
            ts += 60000;
            for (const [index, relay] of relays.entries()) {
                measurements[relay + '.Energy'] += index;
                measurements[relay + '.ReturnedEnergy'] += 500;
            }
        },
    };
}

test('Shelly strip counts four independent import meters without counting a physical alias twice', async () => {
    const strip = shellyStrip();
    const [first, second, third, fourth] = strip.relays;
    strip.members.push(strip.aliases, second + '.ReturnedEnergy', 'alias.0.export.total');
    const accumulate = require('../lib/consumption');
    const measurements = await strip.read();
    assert.equal(measurements.length, 4);
    assert.deepEqual(measurements.map(meter => meter.meterId).sort(),
        [strip.aliases + '.total', second + '.Energy', third + '.Energy', fourth + '.Energy'].sort());
    assert.equal(measurements.find(meter => meter.id === strip.aliases).powerW, 0);
    assert.ok(!measurements.some(meter => meter.id === first));

    const baseline = accumulate(null, measurements, strip.ts, 30);
    strip.advance();
    const ledger = accumulate(baseline, await strip.read(), strip.ts, 30);
    assert.ok(Math.abs(ledger.days[ledger.day].kWh - 0.006) < 1e-10);
    for (const [offset, relay] of strip.relays.slice(1).entries()) {
        assert.ok(Math.abs(ledger.deviceDays[ledger.day]['meter:' + relay + '.Power'].kWh - (offset + 1) / 1000) < 1e-10);
    }
});

test('missing Shelly import meter does not treat returned energy or an alias of it as consumption', async () => {
    const strip = shellyStrip();
    const relay = strip.relays[2];
    delete strip.objects[relay + '.Energy'];
    strip.members.length = 0;
    assert.equal((await strip.read()).find(meter => meter.id === relay).meterId, undefined);
    strip.members.push(strip.device, 'alias.0.export.total');
    strip.adapter.config.autoShelly = true;
    const discovered = await strip.read();
    assert.equal(discovered.length, 4);
    assert.equal(discovered.find(meter => meter.id === relay).powerW, 8.7);
    assert.equal(discovered.find(meter => meter.id === relay).meterId, undefined);

    strip.adapter.config.sources = [{ energyId: 'alias.0.export.total' }];
    const manual = (await strip.read()).find(meter => meter.source === 'manual');
    assert.equal(manual.meterId, 'alias.0.export.total');
});

test('power-only manual Shelly mapping retains its native import counter and manual identity', async () => {
    const strip = shellyStrip();
    const relay = strip.relays[1];
    const powerId = relay + '.Power';
    const energyId = relay + '.Energy';
    const key = 'meter:' + powerId;
    strip.adapter.config = {
        deviceAliases: { [key]: 'Washer' }, sources: [{ powerId, name: 'Manual', room: 'Utility' }],
    };
    const devices = await strip.read();
    const device = devices.find(item => item.source === 'manual');
    assert.equal(devices.length, 4);
    assert.deepEqual([device.id, device.aliasKey, device.name, device.room], [powerId, key, 'Washer', 'Utility']);
    assert.equal(device.powerW, 50.4);
    assert.equal(device.meterId, energyId);
    assert.equal(device.energyKWh, 32.507);
    assert.equal(devices.filter(item => item.meterId === energyId).length, 1);

    const accumulate = require('../lib/consumption');
    const old = accumulate(null, [], strip.ts, 30);
    old.days[old.day].kWh = 2;
    old.deviceDays[old.day] = { [key]: { kWh: 2, pricedKWh: 0, costEUR: 0 } };
    strip.advance();
    const baseline = accumulate(old, [device], strip.ts, 30);
    assert.equal(baseline.days[baseline.day].kWh, 2);
    assert.equal(baseline.deviceDays[baseline.day][key].kWh, 2);
    strip.advance();
    const subsequent = (await strip.read()).find(item => item.id === powerId);
    const ledger = accumulate(baseline, [subsequent], strip.ts, 30);
    assert.ok(Math.abs(ledger.days[ledger.day].kWh - 2.002) < 1e-10);
    assert.ok(Math.abs(ledger.deviceDays[ledger.day][key].kWh - 2.002) < 1e-10);
});

test('manual Shelly power alias inherits only its physical sibling without changing its ID', async () => {
    const strip = shellyStrip();
    const powerId = strip.aliases + '.power';
    const energyId = strip.relays[0] + '.Energy';
    strip.members.push(strip.aliases);
    strip.adapter.config.sources = [{ powerId }];
    const devices = await strip.read();
    const device = devices.find(item => item.id === powerId);
    assert.equal(devices.length, 4);
    assert.equal(device.aliasKey, 'meter:' + powerId);
    assert.equal(device.powerW, 0);
    assert.equal(device.meterId, energyId);
    assert.equal(devices.filter(item => [energyId, strip.aliases + '.total'].includes(item.meterId)).length, 1);

    strip.objects[powerId].common.alias.read = 'val * 2';
    assert.equal((await strip.read()).find(item => item.id === powerId).meterId, undefined);
});

test('inference never uses an excluded, manually claimed, non-native, or main meter counter', async () => {
    const probe = async (label, setup) => {
        const strip = shellyStrip();
        const powerId = strip.relays[0] + '.Power';
        const energyId = strip.relays[0] + '.Energy';
        const manualEnergy = strip.aliases + '.total';
        strip.adapter.config.sources = [{ powerId }];
        setup({ strip, powerId, energyId, manualEnergy });
        const devices = await strip.read();
        const device = devices.find(item => item.id === powerId);
        assert.ok(device, label);
        assert.equal(device.meterId, undefined, label);
        return devices;
    };
    const excluded = await probe('excluded power', ({ strip }) => { strip.adapter.config.sources[0].exclude = true; });
    assert.equal(excluded.find(item => item.exclude).energyKWh, null);
    await probe('house energy alias', ({ strip, manualEnergy }) => { strip.adapter.config.houseEnergyId = manualEnergy; });
    const switchedOff = shellyStrip();
    switchedOff.adapter.config.autoShelly = false;
    switchedOff.adapter.config.sources = [{ powerId: switchedOff.relays[0] + '.Power' }];
    assert.deepEqual(await switchedOff.read(), []);
    await probe('missing import counter', ({ strip, energyId }) => { delete strip.objects[energyId]; });
    await probe('unreadable import counter', ({ strip, energyId }) => { strip.objects[energyId].common.read = false; });
    await probe('alias to export counter', ({ strip, energyId }) => {
        strip.objects[energyId].common.alias = { id: { read: strip.relays[0] + '.ReturnedEnergy' } };
    });
    const manual = await probe('explicit later energy selection', ({ strip, manualEnergy }) => {
        strip.adapter.config.sources.push({ energyId: manualEnergy });
    });
    assert.equal(manual.find(item => item.id === 'alias.0.strip0.total').powerId, undefined);
    const manualExcluded = await probe('explicit later energy exclusion', ({ strip, manualEnergy }) => {
        strip.adapter.config.sources.push({ energyId: manualEnergy, exclude: true });
    });
    assert.equal(manualExcluded.find(item => item.id === 'alias.0.strip0.total').exclude, true);
    await probe('conflicting later power alias', ({ strip }) => {
        strip.adapter.config.sources.push({ powerId: strip.aliases + '.power', exclude: true });
    });
});

test('explicit manual cross-channel and energy-only selections do not receive inferred states', async () => {
    const strip = shellyStrip();
    const [first, second, third] = strip.relays;
    strip.adapter.config.sources = [{ powerId: first + '.Power', energyId: second + '.Energy' },
        { energyId: third + '.Energy' }];
    const devices = await strip.read();
    assert.equal(devices.find(item => item.id === first + '.Power').meterId, second + '.Energy');
    assert.equal(devices.find(item => item.id === third + '.Energy').powerId, undefined);
});

test('Tuya and Zigbee switches independently hide assigned devices of those brands', async () => {
    const state = (name, unit) => ({ type: 'state', common: { name, type: 'number', unit, read: true, write: false } });
    const tuya = 'tuya.0.switch.19';
    const zigbee = 'zigbee2mqtt.0.outlet.load_power';
    const zigbeeEnergy = 'zigbee2mqtt.0.outlet.energy';
    const manual = 'manual.0.meter.power';
    const objects = {
        [tuya]: state('cur_power', 'W'),
        [zigbee]: state('Load power', 'W'),
        [zigbeeEnergy]: state('Energy', 'kWh'),
        [manual]: state('Power', 'W'),
        'zigbee.0.unwanted.max_power': state('Rated power', 'W'),
    };
    const queries = [];
    const adapter = {
        config: { autoShelly: false, sources: [{ powerId: manual }] },
        getForeignObjectAsync: async id => objects[id],
        getForeignObjectsAsync: async (pattern, type) => {
            queries.push(pattern);
            return Object.fromEntries(Object.entries(objects).filter(([id, value]) =>
                id.startsWith(pattern.slice(0, -1)) && value.type === type));
        },
        getForeignStateAsync: async id => ({ val: id === zigbeeEnergy ? 12 : 37 }),
    };
    const powerIds = devices => devices.map(d => d.powerId).sort();
    assert.deepEqual(powerIds(await readDevices(adapter)), [manual]);
    assert.deepEqual(queries, ['enum.*']);
    adapter.config.autoTuya = true;
    assert.deepEqual(powerIds(await readDevices(adapter)), [manual, tuya]);
    adapter.config.autoZigbee = true;
    const all = await readDevices(adapter);
    assert.deepEqual(powerIds(all), [manual, tuya, zigbee]);
    assert.equal(all.find(d => d.powerId === zigbee).energyKWh, 12);
    const alias = 'alias.0.room.heater';
    objects[alias] = { type: 'state', common: { type: 'number', unit: 'W', alias: { id: zigbee } } };
    objects['enum.functions.strommessung'] = { type: 'enum', common: { name: 'Strommessung', members: [tuya, zigbee, alias] } };
    adapter.config.sources.push({ powerId: alias });
    adapter.config.detectedMeterSelections = [{ enabled: true, brand: 'zigbee', powerId: zigbee }];
    adapter.config.autoTuya = false;
    adapter.config.autoZigbee = false;
    assert.deepEqual(powerIds(await readDevices(adapter)), [manual]);
    assert.deepEqual(objects['enum.functions.strommessung'].common.members, [tuya, zigbee, alias]);
    adapter.config.autoZigbee = true;
    assert.deepEqual(powerIds(await readDevices(adapter)), [alias, manual]);
});

test('a configured Energy Manager room overrides automatic room without changing enum metadata', async () => {
    const powerId = 'testmeter.0.plug.power';
    const objects = {
        [powerId]: { type: 'state', common: { name: 'Meter', unit: 'W', type: 'number' } },
        'enum.rooms.living': { type: 'enum', common: { name: 'Wohnzimmer', members: [powerId] } },
    };
    const adapter = {
        config: { autoShelly: false, sources: [{ powerId }], meterDeviceNames: [{ meterId: powerId, room: 'Büro' }] },
        getForeignObjectAsync: async id => objects[id],
        getForeignObjectsAsync: async () => ({ 'enum.rooms.living': objects['enum.rooms.living'] }),
        getForeignStateAsync: async () => ({ val: 50 }),
    };
    assert.equal((await readDevices(adapter))[0].room, 'Büro');
    adapter.config.meterDeviceNames[0].room = '';
    assert.equal((await readDevices(adapter))[0].room, 'Wohnzimmer');
    assert.deepEqual(objects['enum.rooms.living'].common.members, [powerId]);
});

test('inclusion status uses active measurement identities but leaves explicit catalog picks editable', async () => {
    const ids = {
        auto: 'shelly.0.bureau.Power',
        manual: 'shelly.0.kitchen.Power',
        excluded: 'shelly.0.excluded.Power',
        alias: 'alias.0.kitchen.power',
        picked: 'zigbee2mqtt.0.heater.load_power',
        namedEnum: 'zigbee.0.cellar.power',
        unpicked: 'zigbee2mqtt.0.filter.load_power',
    };
    const objects = Object.fromEntries(Object.values(ids).map(id => [id, {
        type: 'state', common: { type: 'number', unit: 'W', write: false },
    }]));
    objects[ids.alias].common.alias = { id: ids.manual };
    objects['enum.functions.strommessung'] = { type: 'enum', common: { members: [ids.namedEnum] } };
    const adapter = {
        config: {
            sources: [{ powerId: ids.alias }, { powerId: ids.excluded, exclude: true }],
            detectedMeterSelections: [{ powerId: ids.picked, enabled: true, brand: 'zigbee' }],
        },
        getForeignObjectAsync: async id => objects[id],
        getForeignObjectsAsync: async (pattern, type) => Object.fromEntries(Object.entries(objects)
            .filter(([id, object]) => id.startsWith(pattern.slice(0, -1)) && object.type === type)),
        getForeignStateAsync: async () => ({ val: 25 }),
    };
    const included = new Set();
    const devices = await readDevices(adapter, included);
    assert.deepEqual(included, new Set([ids.auto, ids.alias, ids.manual, ids.namedEnum]));
    assert.equal(devices.filter(device => [ids.alias, ids.manual].includes(device.powerId)).length, 1);
    assert.ok(devices.some(device => device.powerId === ids.picked && !device.exclude));
    assert.ok(devices.some(device => device.powerId === ids.excluded && device.exclude));
    adapter.config.autoZigbee = true;
    const automatic = new Set();
    await readDevices(adapter, automatic);
    assert.ok(automatic.has(ids.picked));
    assert.ok(automatic.has(ids.unpicked));
});

test('room and name changes are visible alongside overrides without changing meter identity', async () => {
    const device = 'zigbee2mqtt.0.lamp';
    const powerId = device + '.load_power';
    const energyId = device + '.energy';
    const aliasKey = 'meter:' + powerId;
    const objects = {
        'enum.functions.energymeasurement': { type: 'enum', common: { members: [device] } },
        'enum.rooms.child': { type: 'enum', common: { name: 'Kinderzimmer', members: [device] } },
        'enum.rooms.living': { type: 'enum', common: { name: 'Wohnzimmer', members: [powerId] } },
        [device]: { type: 'device', common: { name: 'Deckenlampe' } },
        [powerId]: { type: 'state', common: { type: 'number', unit: 'W' } },
        [energyId]: { type: 'state', common: { type: 'number', unit: 'kWh' } },
    };
    const adapter = {
        config: { autoShelly: false, meterDeviceNames: [{ meterId: energyId, room: 'Kinderzimmer' }],
            deviceAliases: { [aliasKey]: 'Büro Licht' } },
        getForeignObjectAsync: async id => objects[id],
        getForeignObjectsAsync: async (pattern, type) => Object.fromEntries(Object.entries(objects)
            .filter(([id, object]) => id.startsWith(pattern.slice(0, -1)) && object.type === type)),
        getForeignStateAsync: async id => ({ val: id === powerId ? 13 : 11, ts: 10 }),
    };
    const identities = [];
    const [before] = await readDevices(adapter, undefined, identities);
    assert.deepEqual(identities, [{ name: 'Büro Licht', room: 'Kinderzimmer',
        defaultName: 'Deckenlampe', defaultRoom: 'Wohnzimmer', aliasKey, powerId, energyId }]);

    adapter.config.meterDeviceNames = [];
    adapter.config.deviceAliases = {};
    const [after] = await readDevices(adapter);
    assert.deepEqual(after, { ...before, name: 'Deckenlampe', room: 'Wohnzimmer' });

    objects[device].common.name = 'Neue Lampe';
    objects['enum.rooms.living'].common.name = 'Esszimmer';
    const [changed] = await readDevices(adapter);
    assert.deepEqual(changed, { ...after, name: 'Neue Lampe', originalName: 'Neue Lampe', technicalName: 'Neue Lampe', room: 'Esszimmer' });
});

test('Discovergy discovery uses only total import and pairs an import alias without double counting', async () => {
    const base = 'discovergy.0.demo';
    const powerId = base + '.Power_Consumption';
    const energyId = base + '.energy';
    const aliasedEnergy = 'alias.0.room.meter.CONSUMPTION';
    const disguisedExport = 'alias.0.room.meter.POWER';
    const state = (unit, role = 'value.power.consumption') => ({ type: 'state', common: { type: 'number', unit, role } });
    const objects = {
        'enum.functions.strommessung': { type: 'enum', common: { members: [base, aliasedEnergy, disguisedExport] } },
        'enum.rooms.hall': { type: 'enum', common: { name: 'Flur', members: ['alias.0.room.meter'] } },
        [base]: { type: 'device', common: { name: 'Discovergy' } },
        'alias.0.room.meter': { type: 'channel', common: { name: 'Stromzähler' } },
        [base + '.Power_Delivery']: state('W'),
        [base + '.Power_T1_Consumption']: state('W'),
        [base + '.Power_T1_Delivery']: state('W'),
        [powerId]: state('W'),
        [base + '.energyOut']: state('kWh', 'value.power.delivery'),
        [energyId]: state('kWh'),
        [aliasedEnergy]: { type: 'state', common: { ...state('kWh').common, alias: { id: energyId } } },
        [disguisedExport]: { type: 'state', common: { ...state('W').common, alias: { id: base + '.Power_Delivery' } } },
    };
    const values = { [powerId]: 350, [aliasedEnergy]: 50, [energyId]: 50 };
    const adapter = {
        config: { autoShelly: false },
        getForeignObjectAsync: async id => objects[id],
        getForeignObjectsAsync: async (pattern, type) => Object.fromEntries(Object.entries(objects)
            .filter(([id, object]) => id.startsWith(pattern.slice(0, -1)) && object.type === type).reverse()),
        getForeignStateAsync: async id => {
            assert.ok(Object.hasOwn(values, id), 'Unexpected state read: ' + id);
            return { val: values[id], ts: 10 };
        },
    };
    const meters = await readDevices(adapter);
    assert.equal(meters.length, 1);
    assert.deepEqual([meters[0].powerId, meters[0].powerW, meters[0].meterId, meters[0].energyKWh, meters[0].room],
        [powerId, 350, aliasedEnergy, 50, 'Flur']);

    adapter.config.houseEnergyId = energyId;
    assert.deepEqual(await readDevices(adapter), []);
    objects['enum.functions.strommessung'].common.members = [base];
    adapter.config.houseEnergyId = aliasedEnergy;
    assert.deepEqual(await readDevices(adapter), []);

    adapter.config.houseEnergyId = '';
    objects['enum.functions.strommessung'].common.members = [base + '.Power_Delivery', base + '.energyOut'];
    assert.deepEqual(await readDevices(adapter), []);
});

test('enum-selected Shelly power alias keeps the native energy counter without duplicate meters', async () => {
    const powerId = 'shelly.0.balcony.Relay0.Power';
    const energyId = 'shelly.0.balcony.Relay0.Energy';
    const aliasPower = 'alias.0.balcony.ELECTRIC_POWER';
    const aliasEnergy = 'alias.0.balcony.ENERGY';
    const otherEnergy = 'alias.0.explicit.ENERGY';
    const measurement = (unit, alias) => ({ type: 'state', common: { type: 'number', unit,
        read: true, write: false, ...(alias && { alias }) } });
    async function discovered({ explicitId, config = {}, transformed = false } = {}) {
        const objects = {
            'enum.functions.strommessung': { common: { members: [aliasPower, ...(explicitId ? [explicitId] : [])] } },
            'enum.rooms.balcony': { common: { name: 'Balcony', members: [aliasPower] } },
            [powerId]: measurement('W'),
            [energyId]: measurement('Wh'),
            [aliasPower]: measurement('W', { id: powerId, ...(transformed && { read: 'val * 2' }) }),
            [aliasEnergy]: measurement('kWh', { id: energyId, read: 'val / 1000' }),
            [otherEnergy]: measurement('kWh', { id: energyId, read: 'val / 1000' }),
        };
        const readings = { [powerId]: 12, [aliasPower]: 12, [energyId]: 1000, [aliasEnergy]: 1, [otherEnergy]: 1 };
        return readDevices({
            config,
            getForeignObjectsAsync: async pattern => Object.fromEntries(
                Object.entries(objects).filter(([id]) => id.startsWith(pattern.slice(0, -1))),
            ),
            getForeignObjectAsync: async id => objects[id],
            getForeignStateAsync: async id => ({ val: readings[id], ts: 10 }),
        });
    }
    const devices = await discovered();
    assert.equal(devices.length, 1);
    assert.deepEqual(devices.map(({ powerId, meterId, room, powerW, energyKWh }) =>
        [powerId, meterId, room, powerW, energyKWh]), [[aliasPower, energyId, 'Balcony', 12, 1]]);
    const namedEnergy = await discovered({ explicitId: aliasEnergy });
    assert.equal(namedEnergy.length, 1);
    assert.equal(namedEnergy[0].meterId, aliasEnergy);
    assert.equal(namedEnergy[0].energyKWh, 1);
    const separatelySelected = await discovered({ explicitId: otherEnergy });
    assert.equal(separatelySelected.find(device => device.powerId === aliasPower).energyKWh, null);
    assert.deepEqual(separatelySelected.filter(device => device.energyKWh !== null).map(device => device.meterId), [otherEnergy]);
    const manual = await discovered({ config: { sources: [{ energyId: otherEnergy, unit: 'kWh' }] } });
    assert.equal(manual.find(device => device.powerId === aliasPower).energyKWh, null);
    assert.deepEqual(manual.filter(device => device.energyKWh !== null).map(device => device.meterId), [otherEnergy]);
    for (const config of [{ transformed: true }, { config: { houseEnergyId: energyId } }]) {
        const excluded = await discovered(config);
        assert.equal(excluded.length, 1);
        assert.equal(excluded[0].energyKWh, null);
    }
});

test('nested room categories are presentation metadata only and ambiguous names do not guess a floor', async () => {
    const id = 'alias.0.office.meter.watts';
    const objects = {
        [id]: {type:'state',common:{unit:'W',type:'number'}},
        'enum.functions.strommessung': {type:'enum',common:{members:[id]}},
        'enum.rooms.eg': {type:'enum',common:{name:'Erdgeschoss',members:[]}},
        'enum.rooms.eg.office': {type:'enum',common:{name:'Büro',members:[id]}},
    };
    const adapter = {
        config: {autoShelly:false},
        getForeignObjectAsync: async key => objects[key],
        getForeignObjectsAsync: async (pattern,type) => Object.fromEntries(Object.entries(objects)
            .filter(([key,obj]) => key.startsWith(pattern.slice(0,-1)) && obj.type === type)),
        getForeignStateAsync: async () => ({val:90,ts:123}),
    };
    const [nested] = await readDevices(adapter);
    assert.deepEqual(nested.roomGroup,{id:'enum.rooms.eg',name:'Erdgeschoss'});
    assert.equal(nested.room,'Büro');
    assert.equal(nested.powerW,90);
    objects['enum.rooms.og'] = {type:'enum',common:{name:'1. Obergeschoss',members:[]}};
    objects['enum.rooms.og.office'] = {type:'enum',common:{name:'Büro',members:[]}};
    const [ambiguous] = await readDevices(adapter);
    assert.equal(ambiguous.roomGroup,undefined);
    assert.equal(ambiguous.room,nested.room);
    assert.equal(ambiguous.powerW,nested.powerW);
});

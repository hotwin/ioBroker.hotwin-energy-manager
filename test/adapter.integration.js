'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');
const os = require('node:os');
const { execFile } = require('node:child_process');
const { mkdtemp, readFile, rm, stat } = require('node:fs/promises');
const { promisify } = require('node:util');
const { once } = require('node:events');
const { mock } = require('node:test');
const { setTimeout: wait } = require('node:timers/promises');
const { tests } = require('@iobroker/testing');
const { marketFeed } = require('../lib/prices');
const { localDay } = require('../lib/consumption');

tests.integration(path.join(__dirname, '..'), {
    controllerVersion: '7.2.5',
    defineAdditionalTests({ suite, it }) {
        suite('Energy Manager', getHarness => {
            it('publishes a live snapshot from the Strommessung enum', async function () {
                this.timeout(20000);
                const harness = getHarness();
                // Isolate enum discovery from the manufacturer's opt-in defaults.
                const power = 'testmeter.0.test.power';
                const energy = 'testmeter.0.test.energy';
                const mainPower = 'smartmeter.0.main.power';
                const mainEnergy = 'smartmeter.0.main.energy';
                await harness.changeAdapterConfig('hotwin-energy-manager', { native: {
                    housePowerId: mainPower, houseEnergyId: mainEnergy, compareHousePower: true,
                } });
                for (const [id, unit, value] of [
                    [power, 'W', 1325], [energy, 'kWh', 42], [mainPower, 'kW', 2.89], [mainEnergy, 'Wh', 15000],
                ]) {
                    await harness.objects.setObjectAsync(id, {
                        type: 'state', common: { name: id, type: 'number', role: 'value', unit, read: true, write: false }, native: {},
                    });
                    await harness.states.setStateAsync(id, { val: value, ack: true });
                }
                await harness.objects.setObjectAsync('enum.functions.strommessung', {
                    type: 'enum', common: { name: 'Strommessung', members: ['testmeter.0.test'] }, native: {},
                });
                const date = new Date(localDay(Date.now()) + 'T12:00:00Z');
                const days = Object.fromEntries([6, 2, 2, 2].map(kWh => {
                    date.setUTCDate(date.getUTCDate() - 1);
                    return [date.toISOString().slice(0, 10), { kWh }];
                }));
                await harness.states.setStateAsync('hotwin-energy-manager.0.consumption', {
                    val: JSON.stringify({ days }), ack: true,
                });
                await harness.startAdapterAndWait(true);
                const state = await harness.states.getStateAsync('hotwin-energy-manager.0.snapshot');
                const snapshot = JSON.parse(state.val);
                assert.equal(state.ack, true);
                assert.equal(snapshot.totalPower, 1325);
                assert.equal(snapshot.devices[0].energyKWh, 42);
                assert.equal(snapshot.devices[0].source, 'enum');
                assert.equal(snapshot.houseMeter.energyKWh, 15);
                assert.equal(snapshot.houseMeter.unassignedW, 1565);
                assert.deepEqual(snapshot.insights.comparison, {
                    yesterday: Object.keys(days)[0], kWh: 6, average: 2, difference: 4, trend: 'high', days: 3,
                });
                await harness.stopAdapter();
                assert.equal((await harness.states.getStateAsync('hotwin-energy-manager.0.info.connection')).val, false);
            });
        });
        suite('Legacy migration', getHarness => {
            it('previews, protects and imports real controller data without changing the source', async function () {
                this.timeout(240000);
                const { objects, states } = getHarness();
                const oldId = 'system.adapter.energy-manager.3';
                const newId = 'system.adapter.hotwin-energy-manager.0';
                const oldHistory = 'energy-manager.3.consumption';
                const newHistory = 'hotwin-energy-manager.0.consumption';
                const legacy = {
                    type: 'instance',
                    common: { name: 'energy-manager', enabled: false },
                    native: { tariffConfigured: true, markupCt: 0.35, deviceAliases: { meter: 'Kitchen' }, sources: [] },
                };
                const schema = {
                    type: 'state',
                    common: { name: 'Consumption', type: 'string', role: 'json', read: true, write: false },
                    native: {},
                };
                const historical = {
                    days: { '2026-11-20': { kWh: 15, costEUR: 3, pricedKWh: 15 } },
                    meters: { meter: { value: 22 } },
                    hourly: { 18000: 10 },
                    deviceDays: { '2026-11-20': { meter: { kWh: 15 } } },
                    priceHistory: {},
                };
                const existing = { days: { '2026-11-21': { kWh: 2 } }, meters: {} };
                await objects.setObjectAsync(oldId, legacy);
                const target = await objects.getObjectAsync(newId);
                target.common.enabled = false;
                target.native.markupCt = 0.8;
                await objects.setObjectAsync(newId, target);
                for (const [id, ledger] of [[oldHistory, historical], [newHistory, existing]]) {
                    await objects.setObjectAsync(id, schema);
                    await states.setStateAsync(id, { val: JSON.stringify(ledger), ack: true });
                }
                // The test harness runs the controller databases without a host daemon.
                const hostId = 'system.host.' + os.hostname();
                await objects.setObjectAsync(hostId, { type: 'host', common: { name: os.hostname() }, native: {} });
                await states.setStateAsync(hostId + '.alive', { val: true, ack: true });
                const oldBefore = await objects.getObjectAsync(oldId);
                const oldStateBefore = await states.getStateAsync(oldHistory);
                const directory = await mkdtemp(path.join(os.tmpdir(), 'energy-migration-'));
                const backup = path.join(directory, 'original.json');
                const testHost = path.join(os.tmpdir(), 'test-iobroker.hotwin-energy-manager');
                const cli = path.join('node_modules', 'iobroker.hotwin-energy-manager', 'lib', 'migrate-legacy.js');
                const execute = promisify(execFile);
                const run = async (...args) => {
                    try {
                        return JSON.parse((await execute(process.execPath,
                            [cli, '--from', '3', '--to', '0', ...args], { cwd: testHost, timeout: 30000 })).stdout);
                    } catch (error) {
                        if (error.stderr) error.message += '\n' + error.stderr;
                        throw error;
                    }
                };

                try {
                    const preview = await run();
                    assert.deepEqual(preview.conflictingSettings, ['markupCt']);
                    assert.equal(preview.historyConflict, true);
                    assert.equal(preview.sourceHistoryDays, 1);
                    await states.setStateAsync(newId + '.alive', { val: true, ack: true });
                    await assert.rejects(run('--apply', '--backup', backup, '--overwrite'), /Stop and disable both instances/);
                    await states.setStateAsync(newId + '.alive', { val: false, ack: true });
                    await assert.rejects(run('--apply', '--backup', backup), /explicitly confirm replacement/);
                    await assert.rejects(stat(backup), { code: 'ENOENT' });
                    assert.equal((await states.getStateAsync(newHistory)).val, JSON.stringify(existing));
                    assert.equal((await objects.getObjectAsync(newId)).native.markupCt, 0.8);

                    const applied = await run('--apply', '--backup', backup, '--overwrite');
                    assert.equal(applied.applied, true);
                    if (process.platform !== 'win32') {
                        assert.equal((await stat(backup)).mode & 0o777, 0o600);
                    }
                    const saved = JSON.parse(await readFile(backup, 'utf8'));
                    assert.equal(saved.target.instance.native.markupCt, 0.8);
                    assert.deepEqual(saved.target.ledger, existing);
                    const updated = await objects.getObjectAsync(newId);
                    assert.deepEqual(updated.acl, target.acl);
                    assert.equal(updated.native.markupCt, 0.35);
                    assert.equal(updated.native.tariffConfigured, true);
                    assert.deepEqual(updated.native.deviceAliases, { meter: 'Kitchen' });
                    const copied = await states.getStateAsync(newHistory);
                    assert.equal(copied.ack, true);
                    assert.deepEqual(JSON.parse(copied.val), { ...historical, meters: {} });
                    assert.deepEqual(await objects.getObjectAsync(oldId), oldBefore);
                    assert.deepEqual(await states.getStateAsync(oldHistory), oldStateBefore);
                    const retry = await run('--apply', '--backup', backup);
                    assert.deepEqual(retry.changedSettings, []);
                    assert.equal(retry.copyHistory, false);

                    await states.delState(newHistory);
                    await objects.delObjectAsync(newHistory);
                    const fresh = await run('--apply', '--backup', path.join(directory, 'fresh.json'));
                    assert.equal(fresh.applied, true);
                    assert.equal(fresh.historyConflict, false);
                    assert.equal((await objects.getObjectAsync(newHistory)).common.role, 'json');

                    await states.setStateAsync(oldHistory, { val: 'invalid', ack: true });
                    await assert.rejects(run(), /Unexpected consumption history format/);
                } finally {
                    await rm(directory, { force: true, recursive: true });
                }
            });
        });
        suite('Compact mode', getHarness => {
            it('loads saved contracts and reports local and market status independently across restarts', async function () {
                this.timeout(45000);
                const harness = getHarness();
                const { states } = harness;
                const createAdapter = require(path.join(os.tmpdir(), 'test-iobroker.hotwin-energy-manager',
                    'node_modules', 'iobroker.hotwin-energy-manager'));
                const instance = 'hotwin-energy-manager.0';
                async function waitForConnection() {
                    const end = Date.now() + 12000;
                    while (Date.now() < end) {
                        if ((await states.getStateAsync(instance + '.info.connection'))?.val === true) return;
                        await wait(100);
                    }
                    assert.fail('Compact adapter did not publish its connected state');
                }
                const { native: original } = await harness.getAdapterConfig();
                for (let run = 0; run < 2; run++) {
                    if (run === 1) {
                        await harness.changeAdapterConfig('hotwin-energy-manager', { native: {
                            provider: 'aWATTar', tariffName: 'HOURLY', tariffConfigured: true,
                            networkCt: 9.25, electricityTaxCt: 0, concessionCt: 0, leviesCt: 0,
                            markupCt: 0.3, vatPercent: 19, tariffFormula: 'awattarHourly', marketMarkupPercent: 3,
                        } });
                    }
                    const now = Date.now();
                    let marketAvailable = run === 1;
                    const market = mock.method(globalThis, 'fetch', async () => {
                        if (!marketAvailable) return new Response(null, { status: 503 });
                        return Response.json({ data: [{
                            start_timestamp: now - 3600000,
                            end_timestamp: now + 3600000,
                            marketprice: 100,
                        }] });
                    });
                    const adapter = createAdapter({ compact: true, compactInstance: 0 });
                    try {
                        await waitForConnection();
                        const availability = await states.getStateAsync(instance + '.info.awattarAvailable');
                        assert.equal(availability.val, marketAvailable);
                        assert.equal(availability.ack, true);
                        assert.equal((await harness.objects.getObjectAsync(instance + '.info.awattarAvailable')).common.role,
                            'indicator');
                        assert.equal((await states.getStateAsync('system.adapter.' + instance + '.compactMode')).val, true);
                        const result = await states.getStateAsync(instance + '.snapshot');
                        const snapshot = JSON.parse(result.val);
                        assert.ok(Number.isFinite(snapshot.ts));
                        assert.equal(snapshot.contract.configured, run === 1);
                        if (run === 1) {
                            const { native: saved } = await harness.getAdapterConfig();
                            assert.equal(saved.tariffName, 'HOURLY');
                            assert.equal(saved.networkCt, 9.25);
                            assert.deepEqual(saved.sources, original.sources);
                            assert.equal(snapshot.contract.extraCt, 9.55);
                            assert.equal(snapshot.marketCt, 10);
                            assert.deepEqual(snapshot.currentPrice, {
                                start_timestamp: now - 3600000, end_timestamp: now + 3600000,
                            });
                            assert.equal(snapshot.tariffCt, snapshot.prices[0].tariffCt);
                            const expected = (10 + 10 * 0.03 + 9.55) * 1.19;
                            assert.ok(Math.abs(snapshot.tariffCt - expected) < 1e-10);

                            marketAvailable = false;
                            for (const nextDelay of [60_000, 120_000, 240_000, 480_000, 900_000, 900_000]) {
                                adapter.nextPricePoll = 0;
                                const start = Date.now();
                                await adapter.refreshPrices(marketFeed('awattar', Date.now()));
                                assert.ok(adapter.nextPricePoll >= start + nextDelay);
                                assert.ok(adapter.nextPricePoll <= Date.now() + nextDelay);
                            }
                            await adapter.collect();
                            assert.equal((await states.getStateAsync(instance + '.info.awattarAvailable')).val, true);
                            assert.equal(market.mock.callCount(), 7);
                            marketAvailable = true;
                            adapter.nextPricePoll = 0;
                            await adapter.refreshPrices(marketFeed('awattar', Date.now()));
                            assert.equal(adapter.priceRetryDelay, 60_000);
                        }
                    } finally {
                        market.mock.restore();
                        const exit = once(adapter, 'exit');
                        await adapter.stop();
                        await exit;
                    }
                    assert.equal((await states.getStateAsync(instance + '.info.connection')).val, false);
                    assert.equal((await states.getStateAsync(instance + '.info.awattarAvailable')).val, false);
                }
            });
        });
        // Each suite owns its adapter process: the testing harness only starts it once.
        suite('Detected meter selection', getHarness => {
            it('lists and enables Tuya and Zigbee without an enum or manual data points', async function () {
                this.timeout(65000);
                const harness = getHarness();
                const instance = 'hotwin-energy-manager.0';
                const fixture = [
                    ['tuya.0.fixture.19', 'W', 25, 'cur_power'],
                    ['zigbee2mqtt.0.fixture.load_power', 'W', 150, 'Load power'],
                    ['zigbee2mqtt.0.fixture.energy', 'kWh', 32, 'Energy'],
                    ['tuya.0.other.19', 'W', 220, 'cur_power'],
                ];
                const selection = [
                    { brand: 'tuya', powerId: fixture[0][0], enabled: true },
                    { brand: 'zigbee', powerId: fixture[1][0], enabled: true },
                ];
                await harness.changeAdapterConfig('hotwin-energy-manager', { native: {
                    marketPriceSource: 'state', storageInstance: '', autoShelly: false, autoTuya: null, autoZigbee: null,
                    housePowerId: '', houseEnergyId: '',
                    sources: [], meterOverlaps: [], detectedMeterSelections: selection,
                } });
                for (const [id, unit, value, name] of fixture) {
                    await harness.objects.setObjectAsync(id, { type: 'state',
                        common: { name, type: 'number', role: 'value', unit, read: true, write: false }, native: {},
                    });
                    await harness.states.setStateAsync(id, { val: value, ack: true });
                }
                await harness.enableSendTo();
                const snapshot = async () => JSON.parse((await harness.states.getStateAsync(instance + '.snapshot')).val);
                let stopped = false;
                try {
                    await harness.startAdapterAndWait(true);
                    const draft = await new Promise(resolve => {
                        harness.sendTo(instance, 'prefillMeterLinks', { rows: [], selections: selection }, resolve);
                    });
                    const rows = draft.native.detectedMeterSelections;
                    assert.equal(rows.length, 3);
                    assert.equal(rows.find(row => row.powerId === fixture[3][0]).enabled, false);
                    assert.equal(rows.find(row => row.brand === 'zigbee').energyId, fixture[2][0]);
                    assert.deepEqual((await harness.getAdapterConfig()).native.detectedMeterSelections, selection);
                    const measured = await snapshot();
                    assert.equal(measured.totalPower, 175);
                    assert.equal(measured.devices.find(device => device.powerId === fixture[1][0]).energyKWh, 32);
                    assert.equal(measured.devices.some(device => device.powerId === fixture[0][0]), true);
                } finally {
                    await harness.stopAdapter();
                }
            });
        });
        suite('Manufacturer visibility', getHarness => {
            it('hides manufacturer meters even if they are in Strommessung', async function () {
                this.timeout(35000);
                const harness = getHarness();
                const ids = ['shelly.0.fixture.Power', 'tuya.0.fixture.19', 'zigbee2mqtt.0.fixture.load_power',
                    'testmeter.0.fixture.power'];
                const enumId = 'enum.functions.strommessung';
                await harness.changeAdapterConfig('hotwin-energy-manager', { native: {
                    marketPriceSource: 'state', storageInstance: '', autoShelly: false, autoTuya: false, autoZigbee: false,
                    housePowerId: '', houseEnergyId: '', sources: [], meterOverlaps: [], detectedMeterSelections: [],
                } });
                for (const id of ids) {
                    await harness.objects.setObjectAsync(id, { type: 'state',
                        common: { name: id, type: 'number', role: 'value.power', unit: 'W', read: true, write: false },
                        native: {},
                    });
                    await harness.states.setStateAsync(id, { val: 50, ack: true });
                }
                await harness.objects.setObjectAsync(enumId, {
                    type: 'enum', common: { name: 'Strommessung', members: ids }, native: {},
                });
                let stopped = false;
                try {
                    await harness.startAdapterAndWait(true);
                    const stored = await harness.states.getStateAsync('hotwin-energy-manager.0.snapshot');
                    const snapshot = JSON.parse(stored.val);
                    assert.deepEqual(snapshot.devices.map(device => device.powerId), [ids[3]]);
                    assert.equal(snapshot.totalPower, 50);
                    assert.deepEqual((await harness.objects.getObjectAsync(enumId)).common.members, ids);
                } finally {
                    await harness.stopAdapter();
                }
            });
        });
        suite('Linked meter outlets', getHarness => {
            it('counts a three-outlet chain once and keeps raw device and allocated room history', async function () {
                this.timeout(85000);
                const harness = getHarness();
                const { objects, states } = harness;
                const instance = 'hotwin-energy-manager.0';
                const fixture = Array.from({ length: 3 }, (_, i) => ({
                    name: 'Outlet ' + (i + 1), room: 'Fixture ' + (i + 1),
                    powerId: 'fixture.0.outlet' + i + '.Power', energyId: 'fixture.0.outlet' + i + '.Energy',
                }));
                const links = fixture.slice(1).map((child, i) => ({
                    upstreamId: fixture[i].powerId, downstreamId: child.powerId,
                }));
                const read = suffix => states.getStateAsync(instance + '.' + suffix);
                await harness.changeAdapterConfig('hotwin-energy-manager', { native: {
                    marketPriceSource: 'state', storageInstance: '', compactDashboardUpdates: false,
                    autoShelly: false, housePowerId: '', houseEnergyId: '', sources: fixture, meterOverlaps: links,
                } });
                for (const [i, source] of fixture.entries()) {
                    for (const [id, unit, value] of [
                        [source.powerId, 'W', (3 - i) * 100], [source.energyId, 'kWh', 30 - i * 10],
                    ]) {
                        await objects.setObjectAsync(id, { type: 'state', common: {
                            name: id, type: 'number', role: 'value', unit, read: true, write: false,
                        }, native: {} });
                        await states.setStateAsync(id, { val: value, ack: true });
                    }
                }
                await states.setStateAsync(instance + '.consumption', { val: null, ack: true });
                let stopped = false;
                try {
                    await harness.startAdapterAndWait(true);
                    assert.deepEqual((await harness.getAdapterConfig()).native.meterOverlaps, links);
                    await harness.enableSendTo();
                    const query = (command, payload) => new Promise(resolve => {
                        harness.sendTo(instance, command, payload, resolve);
                    });
                    const choices = await query('listLinkableMeters', {});
                    assert.deepEqual(choices.map(choice => choice.label),
                        ['Outlet 1 (Fixture 1)', 'Outlet 2 (Fixture 2)', 'Outlet 3 (Fixture 3)']);
                    const draft = await query('prefillMeterLinks', { rows: links });
                    assert.equal(draft.native.meterOverlaps.length, 2);
                    assert.equal(draft.native.meterOverlaps[0].upstreamId, fixture[0].powerId);
                    assert.equal(draft.native.meterOverlaps[0].room, 'Fixture 2');
                    assert.deepEqual((await harness.getAdapterConfig()).native.meterOverlaps, links);
                    const first = JSON.parse((await read('snapshot')).val);
                    assert.equal(first.totalPower, 300);
                    assert.deepEqual(first.devices.map(device => device.powerW), [300, 200, 100]);
                    assert.deepEqual(first.devices.map(device => device.contributionW), [100, 100, 100]);
                    assert.deepEqual(first.rooms.map(room => room.powerW), [100, 100, 100]);
                    for (const [i, source] of fixture.entries()) {
                        await states.setStateAsync(source.energyId, { val: 30 - i * 10 + (3 - i) / 8, ack: true });
                        await states.setStateAsync(source.powerId, { val: (3 - i) * 100, ack: true });
                    }
                    const deadline = Date.now() + 45000;
                    let live;
                    while (Date.now() < deadline) {
                        live = JSON.parse((await read('snapshot')).val);
                        const day = live.days ? live.days[live.day] : null;
                        if (day?.kWh > 0 || live.devices?.[0]?.energyKWh === 30.375) break;
                        await wait(100);
                    }
                } finally {
                    await harness.stopAdapter();
                }
                const ledger = JSON.parse((await read('consumption')).val);
                assert.equal(ledger.days[ledger.day].kWh, 0.375);
                assert.deepEqual(Object.values(ledger.deviceDays[ledger.day]).map(device => device.kWh),
                    [0.375, 0.25, 0.125]);
                assert.deepEqual(Object.values(ledger.deviceDays[ledger.day]).map(device => device.attributed.kWh),
                    [0.125, 0.125, 0.125]);
            });
        });
        suite('Dashboard updates', getHarness => {
            it('writes a compact dashboard frame after real controller meter updates', async function () {
                this.timeout(85000);
                const harness = getHarness();
                const { objects, states } = harness;
                const instance = 'hotwin-energy-manager.0';
                const powerId = 'shelly.0.fixture.Relay0.Power';
                const energyId = 'shelly.0.fixture.Relay0.Energy';
                const readState = id => states.getStateAsync(instance + '.' + id);
                await harness.changeAdapterConfig('hotwin-energy-manager', { native: {
                    compactDashboardUpdates: true, marketPriceSource: 'state', storageInstance: '',
                    housePowerId: '', houseEnergyId: '', autoShelly: true, sources: [{ powerId }],
                } });
                await objects.setObjectAsync('enum.functions.strommessung', {
                    type: 'enum', common: { name: 'Strommessung', members: [] }, native: {},
                });
                for (const [id, unit, value] of [[powerId, 'W', 10], [energyId, 'Wh', 42000]]) {
                    await objects.setObjectAsync(id, {
                        type: 'state', common: { name: id, type: 'number', role: 'value', unit, read: true, write: false }, native: {},
                    });
                    await states.setStateAsync(id, { val: value, ack: true });
                }
                await states.setStateAsync(instance + '.consumption', { val: null, ack: true });
                await states.setStateAsync(instance + '.snapshotLive', { val: null, ack: true });
                async function until(predicate, message) {
                    const deadline = Date.now() + 45000;
                    while (Date.now() < deadline) {
                        if (await predicate()) return;
                        await wait(100);
                    }
                    assert.fail(message);
                }
                let stopped = false;
                try {
                    await harness.startAdapterAndWait(true);
                    const baseState = await readState('snapshot');
                    const base = JSON.parse(baseState.val);
                    assert.equal(base.totalPower, 10);
                    assert.equal(base.devices.length, 1);
                    assert.equal(base.devices[0].source, 'manual');
                    assert.equal(base.devices[0].id, powerId);
                    assert.equal(base.devices[0].meterId, energyId);
                    assert.equal(base.devices[0].energyKWh, 42);
                    assert.equal((await readState('snapshotLive'))?.val, null);

                    await states.setStateAsync(powerId, { val: 25, ack: true });
                    await states.setStateAsync(energyId, { val: 42125, ack: true });
                    await until(async () => {
                        const value = (await readState('snapshotLive'))?.val;
                        return typeof value === 'string' && JSON.parse(value).live.totalPower === 25 &&
                            (await readState('totalPower'))?.val === 25;
                    }, 'Second poll did not publish the updated meter values');

                    const liveState = await readState('snapshotLive');
                    const frame = JSON.parse(liveState.val);
                    assert.equal(liveState.ack, true);
                    assert.equal(frame.baseTs, base.ts);
                    assert.ok(frame.live.ts > frame.baseTs);
                    assert.equal(frame.live.totalPower, 25);
                    assert.equal(frame.live.devices[0].energyKWh, 42.125);
                    const total = days => Object.values(days).reduce((sum, day) => sum + day.kWh, 0);
                    assert.ok(Math.abs(total(frame.delta.daily.replace) - 0.125) < 1e-10);
                    assert.equal((await readState('snapshot')).val, baseState.val);
                    assert.equal((await readState('totalPower')).val, 25);
                    await harness.stopAdapter();
                    stopped = true;
                    assert.ok(Math.abs(total(JSON.parse((await readState('consumption')).val).days) - 0.125) < 1e-10);
                } finally {
                    if (!stopped) await harness.stopAdapter();
                }
            });
        });
    },
});

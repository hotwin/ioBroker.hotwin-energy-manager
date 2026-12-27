'use strict';

const { meterBrandDisabled, automaticMeterStates, selectedMeter } = require('./meter-catalog');
const { effectiveReadingTimestamp, defaultMaxAgeMs, defaultMaxSkewMs } = require('./meter-overlap');

const powerUnits = { W: 1, kW: 1000 };
const nonMeasurement = /limit|threshold|rated|nominal|maximum|minimum|maxpower|minpower|overpower|setpoint|alarm|capacity|forecast|target|apparent|reactive|aggregate|group|rated|powerfactor/i;
const energyUnits = { Wh: 0.001, kWh: 1 };
const isReturnedEnergy = id => /^returnedenergy$/i.test(id?.split('.').at(-1).replace(/[_ -]/g, ''));
const parent = id => id.slice(0, id.lastIndexOf('.'));
const contains = (member, id) => id === member || id.startsWith(member + '.');
const label = name => typeof name === 'string' ? name : name?.de || name?.en;
const isEnergyEnum = (id, object) => {
    const name = object.common?.name;
    const aliases = [id.split('.').at(-1), ...(typeof name === 'object' && name ? Object.values(name) : [name])];
    return aliases.some(value => /^(strommessung|energiemessung|stromverbrauch|energymeasurement|powermetering)$/
        .test(String(value).toLowerCase().replace(/[^a-z]/g, '')));
};

function measured(state, unit, units) {
    if (!Number.isFinite(state?.val) || state.q || !Object.hasOwn(units, unit)) return null;
    const value = state.val * units[unit];
    return Number.isFinite(value) ? value : null;
}

async function readMeterState(adapter, id, units) {
    if (!id) return { value: null, status: 'unconfigured' };
    const [object, state] = await Promise.all([
        adapter.getForeignObjectAsync(id),
        adapter.getForeignStateAsync(id),
    ]);
    if (object?.type !== 'state') return { value: null, status: 'missing' };
    if (!Object.hasOwn(units, object.common?.unit)) return { value: null, status: 'unit' };
    const value = measured(state, object.common.unit, units);
    const meta = typeof adapter.getStateMeta === 'function' ? adapter.getStateMeta(id) : null;
    // Cache reads do not confirm device communication; only state timestamps or live events do.
    const commTs = value !== null ? Math.max(state?.ts || 0, meta?.lastEventAt || 0) || null : null;
    return { value, status: value === null ? 'unavailable' : 'available', ts: state?.ts ?? null,
        lc: state?.lc ?? null, commTs };
}

async function readHouseMeter(adapter) {
    const { housePowerId, houseEnergyId } = adapter.config;
    if (!housePowerId && !houseEnergyId) return null;
    const [power, energy] = await Promise.all([
        readMeterState(adapter, housePowerId, powerUnits),
        readMeterState(adapter, houseEnergyId, energyUnits),
    ]);
    return {
        ...(housePowerId && { powerW: power.value, powerTs: power.ts ?? null, powerLc: power.lc ?? null, powerCommTs: power.commTs ?? null }),
        ...(houseEnergyId && { energyKWh: energy.value }),
        energyStatus: energy.status,
    };
}

// Resolve aliases to the underlying readable state; cycles and broken links are invalid.
async function resolveStateId(getObject, id, { requireUntransformed = false } = {}) {
    const visited = new Set();
    while (id && !visited.has(id)) {
        visited.add(id);
        const object = await getObject(id);
        if (object?.type !== 'state') return null;
        if (requireUntransformed && object.common?.alias?.read) return null;
        const alias = object.common?.alias?.id;
        if (!alias) return id;
        id = typeof alias === 'string' ? alias : alias.read;
    }
    return null;
}

async function unassignedPower(adapter, meter, devices, now) {
    const powerMeasurements = devices.filter(device => !device.exclude && device.powerId);
    if (!powerMeasurements.length || !Number.isFinite(meter.powerW)) return null;
    const checks = [meter, ...powerMeasurements].map(item => effectiveReadingTimestamp(item, now, defaultMaxAgeMs));
    if (checks.some(check => !check.ok)) return null;
    const timestamps = checks.map(check => check.ts);
    if (Math.max(...timestamps) - Math.min(...timestamps) > defaultMaxSkewMs) return null;
    const values = [meter.powerW, ...powerMeasurements.map(device => device.powerW)];
    if (values.some(value => !Number.isFinite(value) || value < 0)) return null;

    const ids = await Promise.all([adapter.config.housePowerId, ...powerMeasurements.map(device => device.powerId)]
        .map(id => resolveStateId(key => adapter.getForeignObjectAsync(key), id)));
    if (ids.includes(null) || new Set(ids).size !== ids.length) return null;
    const rest = meter.powerW - powerMeasurements.reduce((sum, device) => sum + device.powerW, 0);
    return rest >= 0 ? { unassignedW: rest, unassignedUntil: Math.min(...timestamps) + defaultMaxAgeMs } : null;
}

async function readDevices(adapter, includedPowerIds, identities) {
    const houseIds = new Set([adapter.config.housePowerId, adapter.config.houseEnergyId].filter(Boolean));
    const enums = Object.entries(await adapter.getForeignObjectsAsync('enum.*', 'enum') || {});
    const members = new Set(enums.filter(([id, object]) => isEnergyEnum(id, object))
        .flatMap(([, object]) => object.common?.members || []));
    const groups = new Map();
    const objects = new Map();
    const getObject = async id => {
        if (!objects.has(id)) objects.set(id, await adapter.getForeignObjectAsync(id));
        return objects.get(id);
    };

    const houseTargets = (await Promise.all([...houseIds].map(id => resolveStateId(getObject, id)))).filter(Boolean);
    const houseDiscovergy = new Set(houseTargets
        .filter(id => /^discovergy\.\d+\.[^.]+\.(?:Power_Consumption|energy)$/.test(id)).map(parent));

    async function add(id, object, source) {
        if (houseIds.has(id)) return;
        const unit = object?.common?.unit;
        if (object?.common?.type !== 'number' || !unit) return;
        const kind = Object.hasOwn(powerUnits, unit) ? 'power' : 'energy';
        if (kind === 'energy' && (!Object.hasOwn(energyUnits, unit) ||
            /price|cost|forecast|today|yesterday|daily|monthly|weekly|currentday/i.test(id))) return;
        // Export counters are not consumption, even if explicitly added to the discovery enum
        // or exposed through an alias with a generic name. Manual source mappings remain deliberate.
        const target = object.common.alias?.id ? await resolveStateId(getObject, id) : id;
        if (kind === 'energy' && (isReturnedEnergy(id) || isReturnedEnergy(target))) return;

        // Discovergy's delivery states can also be labelled "consumption" by the source adapter.
        // Match the native state ID, including behind aliases, rather than trusting that role.
        const discovergy = /^(discovergy\.\d+\.[^.]+)\.([^.]*)$/.exec(target || '');
        if (discovergy && (houseDiscovergy.has(discovergy[1]) ||
            discovergy[2] !== (kind === 'power' ? 'Power_Consumption' : 'energy'))) return;
        const leaf = id.split('.').at(-1);
        if (kind === 'power' && (object.common.write === true || nonMeasurement.test(leaf) ||
            nonMeasurement.test(object.common.role || ''))) return;
        const preferred = members.has(id) ? 3 : kind === 'power' &&
            (/^(?:power|apower|activepower|realpower|instantaneouspower|currentpower|loadpower)$/i.test(leaf.replace(/[_ -]/g, '')) ||
                object.common.role === 'value.power') ? 2 : 1;
        const base = discovergy?.[1] || parent(id);
        const group = groups.get(base) || { id: base, source };
        if (!group[kind] || preferred > group[kind].priority) {
            group[kind] = { id, unit, priority: preferred, source, ...(discovergy && { target }) };
        }
        groups.set(base, group);
    }

    for (const member of [...members].sort()) {
        if (member.startsWith('hotwin-energy-manager.') || member.startsWith('energy-manager.') ||
            member.startsWith('system.')) continue;
        const object = await getObject(member);
        if (object?.type === 'state') {
            await add(member, object, 'enum');
        } else {
            const children = await adapter.getForeignObjectsAsync(member + '.*', 'state');
            for (const id of Object.keys(children || {}).sort()) await add(id, children[id], 'enum');
        }
    }
    if (adapter.config.autoShelly !== false) {
        const shelly = await adapter.getForeignObjectsAsync('shelly.*', 'state') || {};
        for (const id of Object.keys(shelly).sort()) {
            if (/\.(Power|Energy)$/.test(id) && (id.endsWith('.Power') || shelly[parent(id) + '.Power'])) {
                await add(id, shelly[id], 'shelly');
            }
        }
    }

    const automatic = new Set();
    for (const [option, brand] of [['autoTuya', 'tuya'], ['autoZigbee', 'zigbee']]) {
        if (adapter.config[option] !== true) continue;
        for (const { powerId, energyId } of await automaticMeterStates(adapter, brand)) {
            if (houseIds.has(powerId)) continue;
            const power = await getObject(powerId);
            const energy = energyId ? await getObject(energyId) : null;
            await add(powerId, power, brand);
            if (energy) await add(energyId, energy, brand);
            automatic.add(powerId);
        }
    }

    const detected = Array.isArray(adapter.config.detectedMeterSelections) ? adapter.config.detectedMeterSelections : [];
    const selected = new Set(automatic);
    for (const row of detected) {
        if (row?.enabled !== true || selected.has(row.powerId) || houseIds.has(row.powerId)) continue;
        selected.add(row.powerId);
        const meter = await selectedMeter(adapter, row);
        if (!meter) continue;
        const power = await getObject(meter.powerId);
        const energy = meter.energyId ? await getObject(meter.energyId) : null;
        await add(meter.powerId, power, 'catalog');
        if (energy) await add(meter.energyId, energy, 'catalog');
    }

    // Manual selections take precedence over discovered groups, including alias targets.
    // Physical overlap between distinct meters still requires explicit configuration.
    const used = new Set([...houseIds, ...houseTargets]);
    const devices = [];
    const nameRows = Array.isArray(adapter.config.meterDeviceNames) ? adapter.config.meterDeviceNames : [];
    const configuredNames = new Map(nameRows.filter(row => typeof row?.meterId === 'string' && typeof row.name === 'string')
        .map(row => [row.meterId, row.name.trim().slice(0, 120)]));
    const configuredRooms = new Map(nameRows.filter(row => typeof row?.meterId === 'string' &&
        typeof row.room === 'string' && row.room.trim()).map(row => [row.meterId, row.room.trim().slice(0,120)]));
    async function append(group) {
        const ids = [group.power?.id, group.energy?.id].filter(Boolean);
        if (!ids.length || ids.some(id => used.has(id))) return;
        const targets = await Promise.all(ids.map(id => resolveStateId(getObject, id)));
        if (targets.includes(null) || new Set(targets).size !== targets.length ||
            targets.some(id => used.has(id))) return;
        if ([...ids, ...targets].some(id => meterBrandDisabled(adapter.config, id))) return;
        [...ids, ...targets].forEach(id => used.add(id));
        if (group.power && !group.exclude && group.power.source !== 'catalog') {
            includedPowerIds?.add(group.power.id);
            includedPowerIds?.add(targets[0]);
        }
        const read = meter => meter ? adapter.getForeignStateAsync(meter.id) : null;
        const [power, energy] = await Promise.all([read(group.power), read(group.energy)]);
        const powerMeta = group.power && typeof adapter.getStateMeta === 'function' ? adapter.getStateMeta(group.power.id) : null;
        const energyMeta = group.energy && typeof adapter.getStateMeta === 'function' ? adapter.getStateMeta(group.energy.id) : null;
        let reachable = null;
        let reachTs = null;
        const reachBase = group.power?.id ? parent(group.power.id) : group.energy?.id ? parent(group.energy.id) : null;
        if (reachBase && !group.exclude) {
            const lookupReach = typeof adapter.findCachedObject === 'function'
                ? id => Promise.resolve(adapter.findCachedObject(id))
                : getObject;
            for (const suffix of ['reachable', 'online', 'available', 'connected', 'UNREACH']) {
                const candidate = reachBase + '.' + suffix;
                const obj = await lookupReach(candidate);
                if (obj?.type === 'state') {
                    const st = await adapter.getForeignStateAsync(candidate);
                    if (st && typeof st.val === 'boolean') {
                        reachable = suffix === 'UNREACH' ? !st.val : st.val;
                        reachTs = Number.isFinite(st.ts) ? st.ts : null;
                        break;
                    }
                }
            }
        }
        const matchingIds = group.inferredEnergy ? [group.power.id] :
            [...new Set([...ids, group.power?.target, group.energy?.target].filter(Boolean))];
        const matching = prefix => enums.filter(([id, object]) => id.startsWith(prefix) &&
            object.common?.members?.some(member => matchingIds.some(id => contains(member, id))));
        // A room assigned to the exact measurement wins over an older inherited room.
        // On a tie use the power measurement first, then the stable enumeration ID.
        const rankedRooms = [];
        for (const [id, entry] of matching('enum.rooms.')) {
            for (const member of entry.common.members) {
                for (const [index, measurement] of matchingIds.entries()) {
                    if (contains(member, measurement)) rankedRooms.push({
                        id, member, index, room: label(entry.common.name),
                    });
                }
            }
        }
        rankedRooms.sort((a, b) => b.member.length - a.member.length || a.index - b.index ||
            a.id.localeCompare(b.id));
        const defaultRoom = group.room || rankedRooms.find(candidate => candidate.room)?.room || '';
        const discovergyAlias = [group.power, group.energy].find(meter => meter?.target && meter.id !== meter.target);
        const channelId = group.source === 'manual' ? parent(group.id) :
            discovergyAlias ? parent(discovergyAlias.id) : group.id;
        const object = await getObject(channelId);
        const channelName = label(object?.common?.name);
        let deviceName;
        for (let id = parent(channelId); id.split('.').length > 2; id = parent(id)) {
            const ancestor = await getObject(id);
            if (!ancestor || ancestor.type !== 'device' && ancestor.type !== 'channel') continue;
            deviceName = label(ancestor.common?.name);
            if (deviceName && !/^(?:channel|relay|switch|meter)(?:\s*(?:channel|relay|switch|meter))*[\s_#-]*\d*$/i.test(deviceName)) break;
            deviceName = undefined;
        }
        const technicalName = [...new Set([deviceName, channelName].filter(Boolean))].join(' / ') || group.id;
        const originalName = group.name || technicalName;
        const aliasKey = 'meter:' + (group.power?.id || group.energy?.id);
        const alias = configuredNames.get(group.power?.id) ?? configuredNames.get(group.energy?.id) ??
            adapter.config.deviceAliases?.[aliasKey];
        const maxPowerW = typeof group.maxPowerW === 'number' || typeof group.maxPowerW === 'string'
            ? Number(group.maxPowerW) : NaN;
        const name = typeof alias === 'string' && alias.trim() ? alias : originalName;
        const room = configuredRooms.get(group.power?.id) || configuredRooms.get(group.energy?.id) || defaultRoom;
        if (identities && !group.exclude) identities.push({
            name, room, defaultName: originalName, defaultRoom, aliasKey,
            powerId: group.power?.id, energyId: group.energy?.id,
        });
        const powerVal = measured(power, group.power?.unit, powerUnits);
        const energyVal = measured(energy, group.energy?.unit, energyUnits);
        // Only live state events or confirmed reachability count as device communication, never cache reads.
        const powerCommTs = powerVal !== null && reachable !== false
            ? Math.max(power?.ts || 0, powerMeta?.lastEventAt || 0, reachTs || 0) || null
            : null;
        const energyCommTs = energyVal !== null && reachable !== false
            ? Math.max(energy?.ts || 0, energyMeta?.lastEventAt || 0, reachTs || 0) || null
            : null;
        devices.push({
            id: group.id,
            name,
            originalName,
            technicalName,
            aliasKey,
            powerId: group.power?.id,
            powerUnit: group.power?.unit,
            room,
            functions: matching('enum.functions.').map(([id, item]) => label(item.common.name) || id),
            exclude: Boolean(group.exclude),
            source: group.source,
            powerTs: power?.ts ?? null,
            powerLc: power?.lc ?? null,
            powerCommTs,
            powerW: powerVal,
            energyKWh: energyVal,
            energyTs: energy?.ts ?? null,
            energyLc: energy?.lc ?? null,
            energyCommTs,
            ...(reachable !== null && { reachable }),
            ...(group.energy && Number.isFinite(maxPowerW) && maxPowerW > 0 && { maxPowerW }),
            ts: Math.max(power?.ts || 0, energy?.ts || 0) || null,
            meterId: group.energy?.id,
        });
    }

    const sources = Array.isArray(adapter.config.sources) ? adapter.config.sources : [];
    let manualClaims;
    let explicitDiscoveryEnergy;
    async function inferShellyEnergy(power, manual) {
        if (adapter.config.autoShelly === false || !power || !Object.hasOwn(powerUnits, power.unit)) return;
        const target = await resolveStateId(getObject, power.id, { requireUntransformed: true });
        if (!target || !/^shelly\.\d+\..+\.Power$/.test(target) || used.has(target)) return;
        const channel = parent(target);
        const discovered = groups.get(channel);
        const energyId = channel + '.Energy';
        // Inherit only the adapter's native import counter, never a generic enum sibling.
        if (discovered?.power?.id !== target || discovered.energy?.id !== energyId || used.has(energyId)) return;
        const energy = await getObject(energyId);
        if (energy?.type !== 'state' || energy.common?.alias?.id || energy.common?.read === false ||
            energy.common?.write === true || energy.common?.unit !== discovered.energy.unit) return;

        if (!manualClaims) {
            const ids = sources.flatMap(source => [source?.powerId, source?.energyId])
                .filter(id => typeof id === 'string' && id);
            const targets = await Promise.all(ids.map(id => resolveStateId(getObject, id)));
            manualClaims = new Map();
            for (const id of targets) if (id) manualClaims.set(id, (manualClaims.get(id) || 0) + 1);
        }
        // Explicit mappings and exclusions win, even when they occur later or use an alias.
        if (manualClaims.has(energyId)) return;
        if (manual) return manualClaims.get(target) === 1 ? discovered.energy : undefined;
        if (target === power.id || manualClaims.has(target)) return;
        // An explicitly selected counter wins, even through an alias in another channel.
        if (!explicitDiscoveryEnergy) {
            const ids = [...groups.values()].flatMap(group => group.energy?.source === 'enum' ? [group.energy.id] : []);
            explicitDiscoveryEnergy = new Set((await Promise.all(ids.map(id => resolveStateId(getObject, id)))).filter(Boolean));
        }
        if (!explicitDiscoveryEnergy.has(energyId)) return discovered.energy;
    }

    for (const source of sources) {
        if (!source || houseIds.has(source.powerId) || houseIds.has(source.energyId)) continue;
        const power = source.powerId && { id: source.powerId,
            unit: (await getObject(source.powerId))?.common?.unit };
        const explicitEnergy = source.energyId && { id: source.energyId,
            unit: Object.hasOwn(energyUnits, source.unit) ? source.unit : (await getObject(source.energyId))?.common?.unit };
        const inferredEnergy = !source.exclude && !explicitEnergy ? await inferShellyEnergy(power, true) : undefined;
        await append({ ...source, id: source.powerId || source.energyId, power,
            energy: explicitEnergy || inferredEnergy, inferredEnergy: Boolean(inferredEnergy), source: 'manual' });
    }
    for (const group of groups.values()) {
        const inferredEnergy = group.power?.source === 'enum' && !group.energy
            ? await inferShellyEnergy(group.power, false) : undefined;
        await append(inferredEnergy ? { ...group, energy: inferredEnergy, inferredEnergy: true } : group);
    }
    return devices;
}

module.exports = readDevices;
module.exports.readHouseMeter = readHouseMeter;
module.exports.unassignedPower = unassignedPower;

module.exports.readSolar = async function readSolar(adapter) {
    const { solarPowerId, feedInPowerId, batterySocId } = adapter.config;
    if (!solarPowerId && !feedInPowerId && !batterySocId) return null;
    const [solar, feedIn, battery] = await Promise.all([
        readMeterState(adapter, solarPowerId, powerUnits),
        readMeterState(adapter, feedInPowerId, powerUnits),
        readMeterState(adapter, batterySocId, { '%': 1 }),
    ]);
    const soc = battery.value;
    return { solarW: solar.value, feedInW: feedIn.value, batterySoc: soc !== null && soc >= 0 && soc <= 100 ? soc : null };
};

'use strict';

const powerNames = {
    shelly: /^(power)$/,
    tuya: /^(curpower|activepower|realpower|power)$/,
    zigbee: /^(loadpower|activepower|instantaneouspower|power)$/,
};
const patterns = {
    shelly: ['shelly.*'],
    tuya: ['tuya.*'],
    zigbee: ['zigbee2mqtt.*', 'zigbee.*'],
};
const nameOf = value => typeof value === 'string' ? value : value?.de || value?.en || '';

/** Switches govern Energy Manager's own view, regardless of how the meter was assigned. */
function meterBrandDisabled(config, id) {
    if (typeof id !== 'string') return false;
    if (/^shelly\.\d+\./.test(id)) return config.autoShelly === false;
    if (/^tuya\.\d+\./.test(id)) return config.autoTuya === false;
    if (/^zigbee(?:2mqtt)?\.\d+\./.test(id)) return config.autoZigbee === false;
    return false;
}

function candidatePowerStates(brand, objects) {
    const matched = new Map();
    const seen = new Set();
    for (const [id, object] of Object.entries(objects)) {
        const common = object.common || {};
        if (object.type !== 'state' || common.type !== 'number' || common.write !== false || common.read === false ||
            !['W', 'kW'].includes(common.unit) || common.alias?.id) continue;
        const parts = id.split('.');
        const leaf = parts.pop();
        if (parts.length < 3 || !patterns[brand]?.some(pattern => id.startsWith(pattern.slice(0, -1)))) continue;
        const generic = [leaf, nameOf(common.name)].map(value => value.toLowerCase().replace(/[_ -]/g, ''));
        if (!(brand === 'tuya' ? generic : generic.slice(0, 1)).some(name => powerNames[brand]?.test(name))) continue;
        const channel = parts.join('.');
        if (seen.has(channel)) {
            // Different live power fields for one channel: don't guess which is primary.
            matched.delete(channel);
            continue;
        }
        seen.add(channel);
        matched.set(channel, id);
    }
    return matched;
}

function nativeEnergyState(brand, channel, objects) {
    const id = brand === 'zigbee' ? channel + '.energy' : brand === 'shelly' ? channel + '.Energy' : '';
    const object = objects[id];
    const energy = object?.common;
    return object?.type === 'state' && energy?.type === 'number' && energy.write === false &&
        energy.read !== false && !energy.alias?.id && ['Wh', 'kWh'].includes(energy.unit) ? id : null;
}

async function automaticMeterStates(adapter, brand) {
    if (!['tuya', 'zigbee'].includes(brand)) return [];
    const objects = Object.assign({}, ...await Promise.all(patterns[brand]
        .map(pattern => adapter.getForeignObjectsAsync(pattern, 'state'))));
    return [...candidatePowerStates(brand, objects)].sort(([a], [b]) => a.localeCompare(b))
        .map(([channel, powerId]) => ({
            powerId, energyId: nativeEnergyState(brand, channel, objects),
        }));
}

async function detectedMeters(adapter, brand, devices) {
    if (!Object.hasOwn(patterns, brand)) return [];
    const [lookups, roomObjects] = await Promise.all([
        Promise.all(patterns[brand].map(pattern => adapter.getForeignObjectsAsync(pattern, 'state'))),
        adapter.getForeignObjectsAsync('enum.rooms.*', 'enum'),
    ]);
    const objects = Object.assign({}, ...lookups);
    const candidates = candidatePowerStates(brand, objects);
    const active = new Map(devices.filter(device => !device.exclude && device.powerId)
        .map(device => [device.powerId, device]));
    return Promise.all([...candidates].slice(0, 250).map(async ([channel, id]) => {
        const meter = active.get(id);
        const object = meter ? null : await adapter.getForeignObjectAsync(channel);
        const nativeName = nameOf(object?.common?.name);
        const label = meter?.name || nativeName || channel.split('.').at(-1);
        const room = meter?.room || nameOf(Object.values(roomObjects || {}).find(item =>
            item.common?.members?.some(member => id === member || id.startsWith(member + '.')))?.common?.name);
        const energy = meter?.meterId || nativeEnergyState(brand, channel, objects);
        return { powerId: id, energyId: energy || '', brand, name: label, room, alreadyActive: Boolean(meter) };
    }));
}

const catalogUnavailableMessages = {
    en: 'Device list currently unavailable.',
    de: 'Geräteliste gerade nicht verfügbar.',
    es: 'La lista de dispositivos no está disponible en este momento.',
    fr: 'La liste des appareils est actuellement indisponible.',
    it: 'Elenco dispositivi attualmente non disponibile.',
    nl: 'Apparatenlijst momenteel niet beschikbaar.',
    pl: 'Lista urządzeń jest obecnie niedostępna.',
    pt: 'A lista de dispositivos está indisponível no momento.',
    ru: 'Список устройств сейчас недоступен.',
    uk: 'Список пристроїв наразі недоступний.',
    'zh-cn': '设备列表当前不可用。',
};

function formatCatalogUnavailable(language) {
    const normalized = String(language || '').toLowerCase();
    const key = Object.hasOwn(catalogUnavailableMessages, normalized) ? normalized : normalized.split(/[-_]/)[0];
    return catalogUnavailableMessages[key] || catalogUnavailableMessages.en;
}

function formatMeterCatalog(rows, fallback) {
    const lines = rows.map(({ powerId, energyId, name, room, alreadyActive }) =>
        (alreadyActive ? '✓ ' : '○ ') + (room ? `${name} (${room})` : name) + '\n    ' +
        [powerId, energyId].filter(Boolean).join(' · '));
    return { text: lines.sort((a, b) => a.localeCompare(b)).join('\n') ||
        (fallback === 'de' ? 'Keine eindeutigen Strommesspunkte gefunden.' : 'No unambiguous electricity meters found.'),
    style: { whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', maxHeight: 240, overflowY: 'auto' } };
}

function mergeDetectedMeters(candidates, previous) {
    const old = new Map((Array.isArray(previous) ? previous : [])
        .filter(row => typeof row?.powerId === 'string').map(row => [row.powerId, row]));
    const rows = candidates.map(candidate => {
        const existing = old.get(candidate.powerId);
        old.delete(candidate.powerId);
        return { ...candidate, enabled: existing?.enabled === true };
    }).sort((a, b) => a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name) || a.powerId.localeCompare(b.powerId));
    // Temporarily unavailable devices retain the user's choice and identity.
    return [...rows, ...old.values()];
}

async function selectedMeter(adapter, row) {
    if (row?.enabled !== true || typeof row.powerId !== 'string' || row.powerId.includes('*') ||
        !Object.hasOwn(patterns, row.brand) ||
        !patterns[row.brand].some(pattern => row.powerId.startsWith(pattern.slice(0, -1))) ||
        row.powerId.split('.').length < 4) return null;
    const channel = row.powerId.slice(0, row.powerId.lastIndexOf('.'));
    const objects = await adapter.getForeignObjectsAsync(channel + '.*', 'state') || {};
    const valid = candidatePowerStates(row.brand, objects);
    if (valid.get(channel) !== row.powerId) return null;
    return { powerId: row.powerId, energyId: nativeEnergyState(row.brand, channel, objects) };
}

module.exports = { meterBrandDisabled, automaticMeterStates, candidatePowerStates, detectedMeters, formatMeterCatalog, formatCatalogUnavailable, mergeDetectedMeters, selectedMeter };

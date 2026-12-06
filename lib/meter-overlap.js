'use strict';

const maxAgeMs = 60000;
const maxSkewMs = 30000;
const epsilon = 1e-8;

/** Get one choice per active device, plus any existing state IDs needed to display old links. */
function meterLinkChoices(devices, config) {
    const saved = new Set((Array.isArray(config) ? config : [])
        .flatMap(row => [row?.upstreamId, row?.downstreamId]).filter(id => typeof id === 'string' && id));
    const active = devices.filter(device => !device.exclude && (device.powerId || device.meterId));
    const occurrences = new Map();
    const counts = new Map();
    const display = device => device.room ? `${device.name} (${device.room})` : device.name;
    for (const device of active) {
        const name = display(device);
        counts.set(name, (counts.get(name) || 0) + 1);
        for (const id of new Set([device.powerId, device.meterId].filter(Boolean))) {
            occurrences.set(id, (occurrences.get(id) || 0) + 1);
        }
    }
    const choices = new Map();
    for (const device of active) {
        const ids = [...new Set([device.powerId, device.meterId].filter(id => occurrences.get(id) === 1))];
        if (!ids.length) continue;
        const name = display(device);
        const label = counts.get(name) > 1 ? `${name} · ${device.technicalName || device.id}` : name;
        const preferred = ids.find(id => saved.has(id)) || ids[0];
        for (const id of ids) {
            if (id === preferred || saved.has(id)) choices.set(id, label);
        }
    }
    // Preserve rows if a device disappears, without silently rebinding a link to a different device.
    for (const id of saved) if (!choices.has(id)) choices.set(id, id);
    return [...choices].map(([value, label]) => ({ value, label }))
        .sort((a, b) => a.label.localeCompare(b.label) || a.value.localeCompare(b.value));
}

/** Fill an editable Admin draft. Existing meter links are never inferred or replaced. */
function prefillMeterLinks(devices, rows) {
    const active = devices.filter(device => !device.exclude && (device.powerId || device.meterId));
    const owners = new Map();
    for (const device of active) {
        for (const id of new Set([device.powerId, device.meterId].filter(Boolean))) {
            owners.set(id, owners.has(id) ? null : device);
        }
    }
    const represented = new Set();
    const details = device => ({
        detectedName: device.name,
        room: device.room || '',
        powerState: device.powerId || '',
        energyState: device.meterId || '',
    });
    const output = (Array.isArray(rows) ? rows : []).filter(row => typeof row?.downstreamId === 'string' && row.downstreamId)
        .map(row => {
            const device = owners.get(row.downstreamId);
            if (!device) return row;
            represented.add(device);
            return { ...row, ...details(device) };
        });
    for (const device of active) {
        if (represented.has(device)) continue;
        const id = [device.powerId, device.meterId].find(id => owners.get(id) === device);
        if (id) output.push({ downstreamId: id, upstreamId: '', ...details(device) });
    }
    return output;
}

/** Resolve explicit downstream → upstream mappings against active meter states. */
function meterOverlap(devices, config) {
    const parents = new Map();
    const children = new Map();
    const byId = new Map();
    const byState = new Map();
    const invalid = new Set();
    const groups = new Map();
    const byMember = new Map();
    const result = { parents, children, byId, invalid, groups, byMember };
    if (!Array.isArray(config) || !config.length) return result;
    const excludedStates = new Set();
    for (const device of devices) {
        if (device.exclude) {
            for (const id of [device.powerId, device.meterId]) if (id) excludedStates.add(id);
            continue;
        }
        byId.set(device.id, device);
        for (const state of new Set([device.powerId, device.meterId].filter(Boolean))) {
            byState.set(state, byState.has(state) ? null : device.id);
        }
    }

    const edges = new Map();
    const absentChildren = new Set();
    for (const row of config) {
        const { downstreamId, upstreamId } = row || {};
        if (typeof downstreamId !== 'string' || !downstreamId ||
            typeof upstreamId !== 'string' || !upstreamId) continue;
        if (excludedStates.has(downstreamId)) continue;
        const child = byState.get(downstreamId);
        const parent = byState.get(upstreamId);
        if (!child) {
            if (parent) absentChildren.add(parent);
            continue;
        }
        if (!edges.has(child)) edges.set(child, new Set());
        edges.get(child).add(parent || null);
    }

    // Reject a cycle or multiple parents as a whole; never apply only part of a bad chain.
    const adjacency = new Map();
    const connect = (a, b) => {
        if (!adjacency.has(a)) adjacency.set(a, new Set());
        if (b) adjacency.get(a).add(b);
    };
    for (const [child, candidates] of edges) {
        for (const parent of candidates) {
            connect(child, parent);
            if (parent) connect(parent, child);
        }
        if (candidates.size > 1 || candidates.has(child)) invalid.add(child);
        if (!candidates.has(null) && candidates.size === 1) parents.set(child, candidates.values().next().value);
        else if (candidates.has(null)) parents.set(child, null);
    }
    const visited = new Set();
    for (const first of parents.keys()) {
        const path = new Set();
        for (let id = first; id && !visited.has(id); id = parents.get(id)) {
            if (path.has(id)) {
                invalid.add(id);
                break;
            }
            path.add(id);
        }
        for (const id of path) visited.add(id);
    }
    const invalidQueue = [...invalid];
    for (let i = 0; i < invalidQueue.length; i++) {
        for (const id of adjacency.get(invalidQueue[i]) || []) {
            if (invalid.has(id)) continue;
            invalid.add(id);
            invalidQueue.push(id);
        }
    }
    for (const [child, parent] of parents) {
        if (invalid.has(child)) parents.delete(child);
        else if (parent) {
            if (!children.has(parent)) children.set(parent, []);
            children.get(parent).push(child);
        }
    }
    for (const id of absentChildren) {
        if (!invalid.has(id)) {
            if (!children.has(id)) children.set(id, []);
            children.get(id).push(null);
        }
    }
    for (const id of new Set([...parents.keys(), ...children.keys()])) {
        if (byMember.has(id)) continue;
        let root = id;
        const path = [];
        while (parents.get(root)) {
            if (byMember.has(root)) {
                root = byMember.get(root);
                break;
            }
            path.push(root);
            root = parents.get(root);
        }
        if (!groups.has(root)) groups.set(root, new Set([root]));
        for (const member of [root, ...path]) {
            groups.get(root).add(member);
            byMember.set(member, root);
        }
    }
    return result;
}

function usablePower(device, now) {
    return Number.isFinite(device?.powerW) && device.powerW >= 0 &&
        Number.isFinite(device.powerTs) && device.powerTs > now - maxAgeMs && device.powerTs <= now;
}

function measuredPower(devices, overlap, now) {
    const { parents, children, byId, invalid, groups, byMember } = overlap;
    const rooms = new Map();
    const net = new Map();
    let totalPower = null;
    for (const [root, members] of groups) {
        if (!parents.has(root) && usablePower(byId.get(root), now)) {
            totalPower = (totalPower || 0) + byId.get(root).powerW;
        }
        const readings = [...members].map(id => byId.get(id));
        if (parents.has(root) || !readings.every(item => usablePower(item, now)) ||
            Math.max(...readings.map(item => item.powerTs)) - Math.min(...readings.map(item => item.powerTs)) > maxSkewMs) continue;
        const parts = new Map();
        for (const device of readings) {
            const direct = (children.get(device.id) || []).map(id => byId.get(id));
            if (direct.some(item => !item)) break;
            const remaining = device.powerW - direct.reduce((sum, item) => sum + item.powerW, 0);
            if (remaining < -epsilon) break;
            parts.set(device.id, Math.max(0, remaining));
        }
        if (parts.size === members.size) for (const [id, value] of parts) net.set(id, value);
    }
    const measured = devices.map(device => {
        const room = rooms.get(device.room) || { name: device.room, devices: 0, powerW: null };
        rooms.set(device.room, room);
        room.devices++;
        if (device.exclude) return device;
        const id = device.id;
        const parentId = parents.get(id);
        if (!byMember.has(id) && !invalid.has(id)) {
            if (Number.isFinite(device.powerW)) {
                totalPower = (totalPower || 0) + device.powerW;
                room.powerW = (room.powerW || 0) + device.powerW;
            }
            return device;
        }
        const contributionW = net.get(id) ?? null;
        if (contributionW !== null) room.powerW = (room.powerW || 0) + contributionW;
        else room.overlapIncomplete = true;
        return { ...device, overlapStatus: invalid.has(id) ? 'invalid' : contributionW === null ? 'unavailable' : 'active',
            contributionW, ...(parentId && { upstreamName: byId.get(parentId)?.name }) };
    });
    return { devices: measured, rooms, totalPower };
}

function roomContribution(record) {
    return record.attributed?.observed === false ? null : record.attributed || record;
}

module.exports = { prefillMeterLinks, meterLinkChoices, meterOverlap, measuredPower, roomContribution };

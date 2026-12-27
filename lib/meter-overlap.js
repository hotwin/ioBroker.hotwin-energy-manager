'use strict';

const defaultMaxAgeMs = 15 * 60000;
const defaultStableMaxAgeMs = 48 * 3600000;
const defaultMaxSkewMs = 15 * 60000;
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

/** Refresh only explicitly configured connections. Device discovery never creates rows. */
function prefillMeterLinks(devices, rows) {
    const owners = new Map();
    for (const device of devices) {
        if (device.exclude) continue;
        for (const id of new Set([device.powerId, device.meterId].filter(Boolean))) {
            owners.set(id, owners.has(id) ? null : device);
        }
    }
    return (Array.isArray(rows) ? rows : []).filter(row => typeof row?.downstreamId === 'string' && row.downstreamId &&
        typeof row.upstreamId === 'string' && row.upstreamId).map(row => {
        const device = owners.get(row.downstreamId);
        return device ? { ...row, detectedName: device.name, room: device.room || '',
            powerState: device.powerId || '', energyState: device.meterId || '' } : row;
    });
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

function latestTimestamp(...values) {
    const valid = values.filter(Number.isFinite);
    return valid.length ? Math.max(...valid) : null;
}

function effectiveReadingTimestamp(device, now, maxAgeMs, stableMaxAgeMs = defaultStableMaxAgeMs) {
    if (!device || device.reachable === false) return { ok: false, uncertain: false, reason: 'unreachable', ts: null };
    if (!Number.isFinite(device.powerW) || device.powerW < 0) return { ok: false, uncertain: false, reason: 'missing', ts: null };
    const sampleTs = Number.isFinite(device.powerTs) ? device.powerTs : null;
    const commTs = Number.isFinite(device.powerCommTs) ? device.powerCommTs : null;
    const lastSeen = latestTimestamp(sampleTs, commTs);
    if (sampleTs === null || sampleTs > now) return { ok: false, uncertain: false, reason: 'missing', ts: null };
    if (sampleTs > now - maxAgeMs) {
        return { ok: true, uncertain: false, reason: null, ts: sampleTs, lastSeen };
    }
    if (lastSeen !== null && lastSeen > now - stableMaxAgeMs) {
        // Older measurement retained via confirmed communication/stability: usable only as uncertain.
        const alignedTs = commTs !== null && commTs <= now && commTs > sampleTs ? commTs : sampleTs;
        return { ok: true, uncertain: true, reason: 'stale', ts: alignedTs, lastSeen };
    }
    return { ok: false, uncertain: false, reason: 'stale', ts: sampleTs };
}

function usablePower(device, now, options = {}) {
    const maxAgeMs = Number.isFinite(options.maxAgeMs) ? options.maxAgeMs : defaultMaxAgeMs;
    const stableMaxAgeMs = Number.isFinite(options.stableMaxAgeMs) ? options.stableMaxAgeMs : defaultStableMaxAgeMs;
    return effectiveReadingTimestamp(device, now, maxAgeMs, stableMaxAgeMs).ok;
}

function measuredPower(devices, overlap, now, options = {}) {
    const maxAgeMs = Number.isFinite(options.maxAgeMs) ? options.maxAgeMs : defaultMaxAgeMs;
    const stableMaxAgeMs = Number.isFinite(options.stableMaxAgeMs) ? options.stableMaxAgeMs : defaultStableMaxAgeMs;
    const maxSkewMs = Number.isFinite(options.maxSkewMs) ? options.maxSkewMs : defaultMaxSkewMs;
    const { parents, children, byId, invalid, groups, byMember } = overlap;
    const rooms = new Map();
    const net = new Map();
    const groupIssues = new Map();
    const groupUncertain = new Set();
    let totalPower = null;
    for (const [root, members] of groups) {
        const rootDevice = byId.get(root);
        const rootCheck = effectiveReadingTimestamp(rootDevice, now, maxAgeMs, stableMaxAgeMs);
        if (!parents.has(root) && rootCheck.ok) {
            totalPower = (totalPower || 0) + rootDevice.powerW;
        }
        const readings = [...members].map(id => byId.get(id));
        const checks = readings.map(item => effectiveReadingTimestamp(item, now, maxAgeMs, stableMaxAgeMs));
        if (parents.has(root)) continue;
        const failed = checks.find(check => !check.ok);
        if (failed) {
            for (const id of members) groupIssues.set(id, failed.reason);
            continue;
        }
        const timestamps = checks.map(check => check.ts);
        if (Math.max(...timestamps) - Math.min(...timestamps) > maxSkewMs) {
            for (const id of members) groupIssues.set(id, 'skew');
            continue;
        }
        const parts = new Map();
        let excess = false;
        for (const device of readings) {
            const direct = (children.get(device.id) || []).map(id => byId.get(id));
            if (direct.some(item => !item)) {
                for (const id of members) groupIssues.set(id, 'missing');
                break;
            }
            const remaining = device.powerW - direct.reduce((sum, item) => sum + item.powerW, 0);
            if (remaining < -epsilon) {
                excess = true;
                break;
            }
            parts.set(device.id, Math.max(0, remaining));
        }
        if (excess) {
            for (const id of members) groupIssues.set(id, 'excess');
            continue;
        }
        if (parts.size === members.size) {
            const uncertainCheck = checks.find(check => check.uncertain);
            if (uncertainCheck) {
                for (const id of members) {
                    groupUncertain.add(id);
                    groupIssues.set(id, uncertainCheck.reason);
                }
            }
            for (const [id, value] of parts) net.set(id, value);
        }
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
        const uncertain = contributionW !== null && groupUncertain.has(id);
        const overlapStatus = invalid.has(id) ? 'invalid' : contributionW === null ? 'unavailable' : uncertain ? 'uncertain' : 'active';
        const overlapReason = invalid.has(id) ? 'invalid' : (contributionW === null || uncertain) ? (groupIssues.get(id) || 'unavailable') : null;
        if (contributionW !== null) room.powerW = (room.powerW || 0) + contributionW;
        if (contributionW === null || uncertain) {
            room.overlapIncomplete = true;
            if (uncertain) room.overlapUncertain = true;
            if (!room.overlapReason) room.overlapReason = overlapReason;
        }
        const lastSuccessfulTs = latestTimestamp(device.powerTs, device.powerCommTs);
        return { ...device, overlapStatus,
            ...(uncertain && { overlapUncertain: true }),
            ...(overlapReason && { overlapReason }),
            ...(lastSuccessfulTs !== null && { lastSuccessfulTs }),
            contributionW, ...(parentId && { upstreamName: byId.get(parentId)?.name }) };
    });
    return { devices: measured, rooms, totalPower };
}

function roomContribution(record) {
    return record.attributed?.observed === false ? null : record.attributed || record;
}

function roomContributions(record) {
    if (Array.isArray(record.roomParts)) return record.roomParts;
    const part = roomContribution(record);
    return typeof record.room === 'string' && part ? [[record.room, part]] : [];
}

module.exports = {
    prefillMeterLinks,
    meterLinkChoices,
    meterOverlap,
    measuredPower,
    usablePower,
    effectiveReadingTimestamp,
    roomContribution,
    roomContributions,
    defaultMaxAgeMs,
    defaultStableMaxAgeMs,
    defaultMaxSkewMs,
};

'use strict';

// Own read-only states only. Reconcile periodically so a manual database edit is not cached forever.
// Cache successful writes, not attempted writes. A restart starts with an empty cache.
const RECHECK_MS = 10 * 60000;
const MAX_ENTRIES = 20000;
async function publishChanged(adapter, id, value, now = Date.now()) {
    const cache = adapter.publishedValues ??= new Map();
    const previous = cache.get(id);
    if (previous && Object.is(previous.value, value) && now >= previous.ts && now - previous.ts < RECHECK_MS) return false;
    await adapter.setStateChangedAsync(id, value, true);
    cache.delete(id);
    cache.set(id, { value, ts: now });
    if (cache.size > MAX_ENTRIES) cache.delete(cache.keys().next().value);
    return true;
}

function due(last, now, interval, day) {
    return !last || last.day !== day || now < last.ts || Math.floor(now / interval) !== Math.floor(last.ts / interval);
}

module.exports = { publishChanged, due };

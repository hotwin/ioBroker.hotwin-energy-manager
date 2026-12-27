'use strict';

class MeasurementCache {
    constructor(adapter) {
        this.adapter = adapter;
        this.objects = new Map();
        this.lists = new Map();
        this.states = new Map();
        this.stateMeta = new Map();
        this.initialReads = new Map();
        this.requested = new Set();
        this.objectSubscriptions = new Map();
        this.requestedObjectScopes = new Set();
        this.requestedObjectPrefixes = new Set();
    }

    begin() {
        this.requested.clear();
        this.requestedObjectScopes.clear();
        this.requestedObjectPrefixes.clear();
    }

    get config() {
        return this.adapter.config;
    }

    invalidate(id) {
        const relevant = this.objects.has(id) || [...this.lists.keys()].some(pattern =>
            id.startsWith(pattern.slice(0, -1)));
        if (!relevant) return;
        this.objects.clear();
        this.lists.clear();
    }

    update(id, state) {
        if (this.states.has(id)) {
            this.states.set(id, state);
            const existing = this.stateMeta.get(id) || {};
            this.stateMeta.set(id, { ...existing, lastEventAt: Date.now() });
        }
    }

    getStateMeta(id) {
        return this.stateMeta.get(id) || null;
    }

    findCachedObject(id) {
        if (typeof id !== 'string' || !id) return null;
        if (this.objects.has(id)) {
            const cached = this.objects.get(id);
            return cached && typeof cached.then === 'function' ? null : cached;
        }
        for (const [pattern, list] of this.lists) {
            if (!id.startsWith(pattern.slice(0, -1)) || !list || typeof list.then === 'function') continue;
            if (Object.hasOwn(list, id)) return list[id];
        }
        return null;
    }

    watchObjects(scope) {
        this.requestedObjectScopes.add(scope);
        if (!this.objectSubscriptions.has(scope)) {
            const subscription = this.adapter.subscribeForeignObjectsAsync(scope).catch(error => {
                this.objectSubscriptions.delete(scope);
                throw error;
            });
            this.objectSubscriptions.set(scope, subscription);
        }
        return this.objectSubscriptions.get(scope);
    }

    cachedObject(cache, key, scope, read) {
        const watching = this.watchObjects(scope);
        if (cache.has(key)) {
            const existing = cache.get(key);
            return watching.then(() => existing);
        }
        // Subscribe first so a new source cannot be missed between reading and watching.
        const pending = watching.then(read).catch(error => {
            if (cache.get(key) === pending) cache.delete(key);
            throw error;
        });
        cache.set(key, pending);
        return pending;
    }

    getForeignObjectAsync(id) {
        if (typeof id !== 'string' || !id || id.includes('*')) return Promise.resolve(null);
        const prefix = [...this.requestedObjectPrefixes].find(candidate => id.startsWith(candidate));
        const scope = prefix ? prefix + '*' : id;
        return this.cachedObject(this.objects, id, scope, () => this.adapter.getForeignObjectAsync(id));
    }

    getForeignObjectsAsync(pattern, type) {
        if (!/^[^*]+[.]\*$/.test(pattern)) return Promise.resolve({});
        this.requestedObjectPrefixes.add(pattern.slice(0, -1));
        return this.cachedObject(this.lists, pattern, pattern, () => this.adapter.getForeignObjectsAsync(pattern, type));
    }

    getForeignStateAsync(id) {
        this.requested.add(id);
        if (this.initialReads.has(id)) return this.initialReads.get(id);
        if (this.states.has(id)) return Promise.resolve(this.states.get(id));
        const pending = this.subscribeAndRead(id).finally(() => this.initialReads.delete(id));
        this.initialReads.set(id, pending);
        return pending;
    }

    async subscribeAndRead(id) {
        this.states.set(id, undefined);
        try {
            await this.adapter.subscribeForeignStatesAsync(id);
            const state = await this.adapter.getForeignStateAsync(id);
            if (this.states.get(id) === undefined) {
                this.states.set(id, state ?? null);
            }
            return this.states.get(id);
        } catch (error) {
            this.states.delete(id);
            this.stateMeta.delete(id);
            await this.adapter.unsubscribeForeignStatesAsync(id).catch(() => {});
            throw error;
        }
    }

    async finish() {
        const obsoleteObjects = [...this.objectSubscriptions.keys()].filter(scope => !this.requestedObjectScopes.has(scope));
        if (obsoleteObjects.length) {
            await this.adapter.unsubscribeForeignObjectsAsync(obsoleteObjects);
            for (const scope of obsoleteObjects) this.objectSubscriptions.delete(scope);
            // A cached exact entry may have relied on one of the removed prefixes.
            this.objects.clear();
            this.lists.clear();
        }
        const obsolete = [...this.states.keys()].filter(id => !this.requested.has(id));
        if (obsolete.length) {
            await this.adapter.unsubscribeForeignStatesAsync(obsolete);
            for (const id of obsolete) {
                this.states.delete(id);
                this.stateMeta.delete(id);
            }
        }
    }
}

module.exports = MeasurementCache;

'use strict';

class MeasurementCache {
    constructor(adapter) {
        this.adapter = adapter;
        this.objects = new Map();
        this.lists = new Map();
        this.states = new Map();
        this.initialReads = new Map();
        this.requested = new Set();
        this.objectSubscriptions = new Map();
        this.requestedObjects = new Set();
    }

    get config() {
        return this.adapter.config;
    }

    invalidate(id) {
        const relevant = this.objects.has(id) || this.objectSubscriptions.has(id) ||
            [...this.objectSubscriptions.keys()].some(pattern => pattern.endsWith('*') && id.startsWith(pattern.slice(0, -1)));
        if (!relevant) return;
        this.objects.clear();
        this.lists.clear();
    }

    update(id, state) {
        if (this.states.has(id)) this.states.set(id, state);
    }

    // Subscribe before reading so changes during discovery invalidate the cached result.
    watchObject(pattern) {
        this.requestedObjects.add(pattern);
        if (!this.objectSubscriptions.has(pattern)) {
            const pending = this.adapter.subscribeForeignObjectsAsync(pattern).catch(error => {
                this.objectSubscriptions.delete(pattern);
                throw error;
            });
            this.objectSubscriptions.set(pattern, pending);
        }
        return this.objectSubscriptions.get(pattern);
    }

    async getForeignObjectAsync(id) {
        await this.watchObject(id);
        if (!this.objects.has(id)) this.objects.set(id, this.adapter.getForeignObjectAsync(id));
        return this.objects.get(id).catch(error => {
            this.objects.delete(id);
            throw error;
        });
    }

    async getForeignObjectsAsync(pattern, type) {
        await this.watchObject(pattern);
        if (!this.lists.has(pattern)) this.lists.set(pattern, this.adapter.getForeignObjectsAsync(pattern, type));
        return this.lists.get(pattern).catch(error => {
            this.lists.delete(pattern);
            throw error;
        });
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
            if (this.states.get(id) === undefined) this.states.set(id, state ?? null);
            return this.states.get(id);
        } catch (error) {
            this.states.delete(id);
            await this.adapter.unsubscribeForeignStatesAsync(id).catch(() => {});
            throw error;
        }
    }

    begin() {
        this.requested.clear();
        this.requestedObjects.clear();
    }

    async finish() {
        const obsolete = [...this.states.keys()].filter(id => !this.requested.has(id));
        if (obsolete.length) {
            await this.adapter.unsubscribeForeignStatesAsync(obsolete);
            for (const id of obsolete) this.states.delete(id);
        }
        for (const pattern of this.objectSubscriptions.keys()) {
            if (this.requestedObjects.has(pattern)) continue;
            await this.adapter.unsubscribeForeignObjectsAsync(pattern);
            this.objectSubscriptions.delete(pattern);
            this.objects.delete(pattern);
            this.lists.delete(pattern);
        }
    }
}

module.exports = MeasurementCache;

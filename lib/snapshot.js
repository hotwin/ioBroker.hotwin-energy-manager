'use strict';

const { isDeepStrictEqual } = require('node:util');

const fullInterval = 5 * 60 * 1000;
const historyKeys = ['daily', 'deviceDays', 'hourly'];

function changes(base, current) {
    return {
        replace: Object.fromEntries(Object.entries(current)
            .filter(([key, value]) => !Object.hasOwn(base, key) || !isDeepStrictEqual(base[key], value))),
        remove: Object.keys(base).filter(key => !Object.hasOwn(current, key)),
    };
}

class SnapshotPublisher {
    async write(adapter, snapshot) {
        const compact = adapter.config.compactDashboardUpdates === true;
        if (!compact || !this.base || snapshot.ts - this.base.ts >= fullInterval) {
            await adapter.setStateAsync('snapshot', JSON.stringify(snapshot), true);
            this.base = compact ? snapshot : null;
            return;
        }
        const { daily, deviceDays, hourly, ...live } = snapshot;
        const history = { daily, deviceDays, hourly };
        const delta = Object.fromEntries(historyKeys.map(key => [key, changes(this.base[key], history[key])]));
        await adapter.setStateAsync('snapshotLive', JSON.stringify({ baseTs: this.base.ts, live, delta }), true);
    }
}

module.exports = SnapshotPublisher;

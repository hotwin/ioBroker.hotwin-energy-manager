'use strict';

const pollDelay = 30_000;
const roomChangeDelay = 1_000;

class PollSchedule {
    constructor(adapter, run, now = Date.now) {
        this.adapter = adapter;
        this.run = run;
        this.now = now;
        this.timer = null;
        this.deadline = 0;
        this.urgent = false;
        this.stopped = false;
    }

    objectChanged(id) {
        if (this.stopped || typeof id !== 'string' || !id.startsWith('enum.rooms.')) return;
        if (this.timer === null) this.urgent = true; // An active poll must finish first.
        else this.schedule(roomChangeDelay);
    }

    finished() {
        this.schedule(this.urgent ? roomChangeDelay : pollDelay);
        this.urgent = false;
    }

    schedule(delay) {
        if (this.stopped) return;
        const deadline = this.now() + delay;
        if (this.timer !== null) {
            if (this.deadline <= deadline) return; // Coalesce events without postponing a pending poll.
            this.adapter.clearTimeout(this.timer);
        }
        this.deadline = deadline;
        this.timer = this.adapter.setTimeout(() => {
            this.timer = null;
            if (!this.stopped) this.run();
        }, delay);
    }

    stop() {
        this.stopped = true;
        if (this.timer !== null) this.adapter.clearTimeout(this.timer);
        this.timer = null;
    }
}

module.exports = PollSchedule;

'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const PollSchedule = require('../lib/poll-schedule');

test('only room changes advance the next poll; bursts and active polls are coalesced', () => {
    let now = 0, calls = 0, sequence = 0;
    const timers = new Map();
    const clock = {
        setTimeout(run, delay) {
            timers.set(++sequence, { run, at: now + delay });
            return sequence;
        },
        clearTimeout(id) { timers.delete(id); },
    };
    const next = () => [...timers.values()].map(({ at }) => at);
    function tick(time) {
        now = time;
        for (const [id, timer] of timers) {
            if (timer.at <= now) {
                timers.delete(id);
                timer.run();
            }
        }
    }
    const schedule = new PollSchedule(clock, () => { calls++; }, () => now);
    schedule.finished();
    assert.deepEqual(next(), [30_000]);
    schedule.objectChanged('enum.functions.strommessung');
    schedule.objectChanged('shelly.0.meter.Power');
    assert.deepEqual(next(), [30_000]);
    tick(200);
    schedule.objectChanged('enum.rooms.old');
    tick(300);
    schedule.objectChanged('enum.rooms.new');
    assert.deepEqual(next(), [1200]);
    tick(1200);
    assert.equal(calls, 1);
    schedule.objectChanged('enum.rooms.other');
    schedule.objectChanged('enum.rooms.old');
    assert.deepEqual(next(), []);
    schedule.finished();
    assert.deepEqual(next(), [2200]);
    tick(2200);
    schedule.finished();
    assert.equal(calls, 2);
    assert.deepEqual(next(), [32_200]);
    schedule.stop();
    schedule.objectChanged('enum.rooms.new');
    schedule.finished();
    assert.deepEqual(next(), []);
});

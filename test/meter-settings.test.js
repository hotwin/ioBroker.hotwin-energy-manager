'use strict';

const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { test } = require('node:test');
const { runInNewContext } = require('node:vm');

test('standalone settings keep the pending outlet link visible when a later cycle is rejected', () => {
    const source = readFileSync(require.resolve('../admin/meter-settings.js'), 'utf8');
    const selects = new Map();
    function element(tag) {
        return {
            tag, children: [], events: {}, value: '',
            append(...items) { this.children.push(...items); },
            replaceChildren() { this.children = []; },
            querySelectorAll() { return []; },
            setAttribute(key, value) { if (tag === 'select' && key === 'aria-label') selects.set(value, this); },
            addEventListener(event, listener) { this.events[event] = listener; },
        };
    }
    const elements = new Map(['body', 'tabs', 'status', 'save', 'refresh', 'instance', 'filter'].map(id => [id, element(id)]));
    const draft = { meterOverlaps: [{ downstreamId: 'C', upstreamId: 'A' }] };
    runInNewContext(source.slice(source.indexOf('const dataOf'), source.indexOf('async function load')) + '\nrender();', {
        scope: ['meterOverlaps'], $: id => elements.get(id), document: { createElement: element },
        brands: [], busy: false, ready: true, instance: '0', draft, original: { meterOverlaps: [] },
        tab: 'links', choices: ['A', 'B', 'C'].map(value => ({ value, label: value })), tr: (_, english) => english,
    });
    const field = selects.get('Plugged into: A');
    field.value = 'B';
    field.events.change();
    assert.equal(draft.meterOverlaps.find(row => row.downstreamId === 'A')?.upstreamId, 'B');
    field.value = 'C';
    field.events.change();
    assert.equal(elements.get('status').textContent, 'This would create a circular link.');
    assert.equal(field.value, 'B');
    assert.equal(draft.meterOverlaps.find(row => row.downstreamId === 'A')?.upstreamId, 'B');
});

'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../admin/dashboard.js'), 'utf8');
const markup = fs.readFileSync(path.join(__dirname, '../admin/tab.html'), 'utf8');
const start = source.indexOf('function renderPriceHistory(now) {');
const fn = source.slice(start, source.indexOf('\nfunction ', start + 10));
const now = Date.parse('2026-12-01T14:00:00Z');

function chart(width, height, points, ratio = 2, open = true) {
    const calls = [];
    const ctx = Object.fromEntries(['setTransform','clearRect','beginPath','moveTo','lineTo','stroke','fillText'].map(name =>
        [name, (...args) => calls.push([name, ...args])]));
    ctx.measureText = text => ({ width: text.length * 7 });
    const canvas = { width: 900, height: 220, clientWidth: width, clientHeight: height,
        setAttribute() {}, getContext: () => ctx };
    const status = {};
    const elements = {priceChart: canvas, priceHistoryStatus: status, overview: {hidden: false}, designMore: {open}, priceHistoryPanel: {hidden: false, dataset: {viewMode: 'normal'}}};
    const context = vm.createContext({
        el: id => elements[id],
        snapshot: { priceHistory: points }, hourMs: 3600000, language: 'de',
        words: { priceHistory: 'Verlauf', priceChartLegend: 'Legende', chartsNoData: 'Keine Daten' },
        chartColor: () => '#555', format: (value, unit, digits) => value.toFixed(digits),
        window: { devicePixelRatio: ratio },
    });
    vm.runInContext(fn, context);
    context.renderPriceHistory(now);
    return { canvas, status, calls };
}

const sample = { start_timestamp: now - 3600000, end_timestamp: now, marketprice: 150, tariffCt: 32 };
test('price chart draws in CSS coordinates at the real size and high-DPI resolution', () => {
    for (const [width, height] of [[320,280],[1400,380],[900,210]]) {
        const { canvas, calls } = chart(width,height,[sample]);
        assert.equal(canvas.width,width*2);
        assert.equal(canvas.height,height*2);
        assert.deepEqual(calls[0],['setTransform',2,0,0,2,0,0]);
        assert.deepEqual(calls[1],['clearRect',0,0,width,height]);
        const ticks = calls.filter(call => call[0] === 'fillText' && /[0-9]{2}:[0-9]{2}/.test(call[1]));
        assert.equal(ticks.length,width<400?3:width<750?4:5);
    }
    assert.ok(markup.includes('height: clamp(280px, 30vw, 380px)'));
    assert.ok(markup.includes('height: clamp(210px, 22vw, 260px)'));
    assert.ok(!markup.includes('max-height: 150px'));
});
test('hidden chart defers drawing and absent prices do not become zero', () => {
    assert.equal(chart(0,0,[sample]).calls.length,0);
    const empty = chart(900,340,[{...sample,marketprice:null,tariffCt:null}]);
    assert.equal(empty.canvas.hidden,true);
    assert.equal(empty.status.textContent,'Keine Daten');
    assert.equal(empty.calls.length,0);
});

test('closed overview disclosure does not render price history', () => {
    assert.equal(chart(900, 340, [sample], 2, false).calls.length, 0);
});

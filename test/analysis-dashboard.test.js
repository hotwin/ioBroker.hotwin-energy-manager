'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../admin/dashboard.js'), 'utf8');
const markup = fs.readFileSync(path.join(__dirname, '../admin/tab.html'), 'utf8');
const context = vm.createContext({});
vm.runInContext(source.slice(source.indexOf('function analysisSeries('), source.indexOf('function analysisPlot(')), context);
test('analysis keeps a ten-year window and never sums archived totals twice', () => {
    const result = context.analysisSeries({
        daily: { '2026-12-01': { kWh: 21 }, '2026-11-30': { kWh: 8 } },
        analysisMonthly: { '2026-12': { kWh: 21 }, '2026-11': { kWh: 899.21 }, '2016-01': { kWh: 1000 }, '2017-01': { kWh: 100 } },
    }, '2026-12-01', '2026-12', 2026);
    assert.equal(result.today, 21);
    assert.equal(result.previous, 899.21);
    assert.equal(result.days[0], 21);
    assert.equal(result.days[1], null);
    assert.equal(result.monthly[10], 899.21);
    assert.equal(result.years.length, 10);
    assert.equal(result.years[0].year, 2017);
    assert.equal(result.years[9].kWh, 920.21);
});
test('duration curve is weighted by measured time and excludes gaps', () => {
    const data = context.analysisDistribution({ histogram: { 0: 30, 5: 60, 10: 10 } }, 100);
    assert.equal(data.histogram[5].y, 60);
    assert.equal(data.duration[0].y, 1000);
    assert.equal(data.duration[1].x, 10);
    assert.equal(data.duration.at(-1).x, 100);
    assert.equal(data.duration.at(-1).y, 0);
    assert.equal(context.analysisDistribution({}, 100).duration.length, 0);
});
test('switchable consumption chart, three phases and separate analysis page exist', () => {
    assert.ok(markup.includes('id="analysis" data-page'));
    for (const id of ['analysisProfileChart','analysisSelectedChart','analysisHistogramChart','analysisDurationChart','analysisModes','analysisLineTotal','analysisLineL1','analysisLineL2','analysisLineL3']) {
        assert.ok(markup.includes('id="' + id + '"'));
    }
});

test('all four display modes share one chart and use independent phase series', () => {
    for (const mode of ['live', 'month', 'year', 'decade']) assert.ok(markup.includes('data-mode="' + mode + '"'));
    assert.equal((markup.match(/id="analysisSelectedChart"/g) || []).length, 1);
    assert.ok(!markup.includes('id="analysisMonthBars"'));
    assert.ok(source.includes('data.phaseAnalysis[phase]?.[dates.value]'));
    assert.ok(source.includes('const min = Math.min(0, ...finite.map(point => point.y))'));
});

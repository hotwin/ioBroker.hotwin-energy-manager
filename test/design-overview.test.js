'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../admin/dashboard.js'), 'utf8');
const markup = fs.readFileSync(path.join(__dirname, '../admin/tab.html'), 'utf8');
const context = vm.createContext({});
vm.runInContext(source.slice(source.indexOf('function normalizeLayout('), source.indexOf('function designKpi(')), context);
test('design uses fresh existing data and never invents missing phases or remainder', () => {
    const now = 1000000, day = '2026-12-02';
    const result = context.designValues({ts: now, houseMeter:{powerW: 900, powerTs:now, unassignedW: 100, unassignedUntil: now+1000}, totalPower:800, phasePower:{L1:{value:300,ts:now},L2:{value:400,ts:now-200000}}, deviceDays:{[day]:{a:{name:'A',kWh:3,pricedKWh:3,costEUR:0.9},'@unassigned-house':{kWh:5,pricedKWh:5,costEUR:2}}}}, now, day);
    assert.equal(result.house,900);
    assert.equal(result.rest,100);
    assert.equal(result.phases[0].watts,300);
    assert.equal(result.phases[1].watts,null);
    assert.equal(result.phases[2].watts,null);
    assert.equal(result.top.length,1);
    assert.equal(result.top[0].costEUR,0.9);
    assert.equal(context.designValues({ts:now-300000,totalPower:20},now,day).devices,null);
});
test('design overview preserves existing detail panels and includes responsive layout', () => {
    for (const id of ['designKpis','designFlow','designPowerChart','designPhaseRows','designTopRows','designBalanceTabs','meterSummary','flowPanel','analysisPanel','navigation']) assert.ok(markup.includes('id="' + id + '"'));
    assert.ok(markup.includes('@media (max-width: 850px)'));
});

test('design icons are local inline vectors and use no external image sources', () => {
    const context = vm.createContext({document: {createElementNS(namespace, tag) { return {namespace, tag, attrs:{}, children:[], setAttribute(key,value){this.attrs[key]=value;}, append(child){this.children.push(child);}}; }}});
    vm.runInContext(source.slice(source.indexOf('function designIcon('), source.indexOf('function translate()')), context);
    for (const key of ['home','plug','bolt','coins','tag','calendar','pulse','trophy']) {
        const icon = context.designIcon(key);
        assert.equal(icon.tag, 'svg');
        assert.equal(icon.attrs['aria-hidden'], 'true');
        assert.equal(icon.children[0].tag, 'path');
        assert.ok(icon.children[0].attrs.d.length > 10);
    }
    assert.ok(markup.includes('data-design-icon="trophy"'));
});

test('layout selection defaults to classic and device icons are conservative', () => {
    assert.equal(context.normalizeLayout('modern'), 'modern');
    assert.equal(context.normalizeLayout('invalid'), 'classic');
    assert.equal(context.deviceIconName({name:'Waschmaschine'}), 'washer');
    assert.equal(context.deviceIconName({name:'Fernseher'}), 'tv');
    assert.equal(context.deviceIconName({name:'Unbekannt'}), 'plug');
    assert.ok(markup.includes('id="layoutChoice"'));
    assert.ok(markup.includes('id="modernStyles" media="not all"'));
    assert.ok(source.includes("dataset.layout !== 'modern'"));
});
test('load indicators use recorded minutes and do not fill data gaps', () => {
    const sparse = Array(1440).fill(null);
    sparse[0] = 100; sparse[1] = 500;
    const result = context.loadIndicators(sparse);
    assert.equal(result.count, 2);
    assert.equal(result.base, null);
    assert.equal(result.peak, 500);
    assert.equal(result.mean, 300);
    const night = Array(300).fill(200); night[50] = 100;
    assert.equal(context.loadIndicators(night).base, 200);
    assert.equal(context.loadIndicators([]).peak, null);
});

test('switching layout enables only modern styles and preserves the classic details', () => {
    const elements = { modernStyles: {}, layoutChoice: {}, designMeterDetails: {open:true}, designMore: {open:true} };
    const root = {dataset:{layout:'classic'}};
    const storage = new Map();
    const ctx = vm.createContext({document:{documentElement:root},el:id=>elements[id],localStorage:{setItem:(k,v)=>storage.set(k,v)}});
    vm.runInContext(source.slice(source.indexOf('function normalizeLayout('),source.indexOf('function deviceIconName(')),ctx);
    ctx.setDashboardLayout('modern',true);
    assert.equal(root.dataset.layout,'modern');
    assert.equal(elements.modernStyles.media,'all');
    assert.equal(elements.designMore.open,false);
    assert.equal(storage.get('hotwin-energy-manager.layout'),'modern');
    ctx.setDashboardLayout('classic',true);
    assert.equal(elements.modernStyles.media,'not all');
    assert.equal(elements.designMeterDetails.open,true);
    assert.equal(elements.designMore.open,true);
    assert.equal(elements.layoutChoice.value,'classic');
});

test('device cost ranking excludes unpriced and unassigned energy, retains zero and negative prices and limits to five', () => {
    const now = 1000000, day = '2026-12-02';
    const records = {
        a: {kWh: 1, pricedKWh: 1, costEUR: 3},
        b: {kWh: 10, pricedKWh: 2, costEUR: 2},
        c: {kWh: 2, pricedKWh: 2, costEUR: 0},
        d: {kWh: 1, pricedKWh: 1, costEUR: -1},
        e: {kWh: 1, pricedKWh: 1, costEUR: -2},
        f: {kWh: 1, pricedKWh: 1, costEUR: -3},
        missing: {kWh: 99, pricedKWh: 0, costEUR: 0},
        '@unassigned-house': {kWh: 100, pricedKWh: 100, costEUR: 100},
    };
    const result = context.designValues({ts: now, deviceDays: {[day]: records}}, now, day);
    assert.equal(Array.from(result.top, item => item.id).join(','), 'a,b,c,d,e');
    assert.equal(result.top[1].kWh, 10);
    assert.equal(result.top[2].costEUR, 0);
});

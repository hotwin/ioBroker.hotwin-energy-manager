'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../admin/dashboard.js'), 'utf8');
const markup = fs.readFileSync(path.join(__dirname, '../admin/tab.html'), 'utf8');

function renderer(lang) {
    const elements = new Map();
    function make() {
        return {
            children: [], dataset: {}, hidden: false, textContent: '',
            append(...items) { this.children.push(...items); },
            replaceChildren(...items) { this.children = items; },
            setAttribute(key, value) { this[key] = value; },
            removeAttribute(key) { delete this[key]; },
        };
    }
    function getElementById(id) {
        assert.ok(markup.includes('id="' + id + '"'), id);
        if (!elements.has(id)) elements.set(id, make());
        return elements.get(id);
    }
    const context = vm.createContext({
        document: { createElement: make, getElementById },
        location: { search: '', pathname: '/tab.html', hash: '' }, URLSearchParams,
    });
    const section = (start, end) => source.slice(source.indexOf(start), source.indexOf(end, source.indexOf(start)));
    vm.runInContext(
        source.slice(0, source.indexOf('function updateStatus()')) +
        section('function selectPage()', 'function translate()') +
        section('function cards(', 'function rows(') +
        section('function insightDate(', 'function renderSummary(') +
        '\nlanguage = ' + JSON.stringify(lang) + '; words = translations[language];',
        context,
    );
    const nav = getElementById('navigation');
    nav.children = ['overview','devices','rooms','statistics','analysis','prices','costs','contract','updates'].map(page => ({
        ...make(), hash: '#' + page,
    }));
    return { render: context.renderInsights, get: getElementById, apply: context.applyDashboardView,
        select: hash => { context.location.hash = hash; context.selectPage(); } };
}

const now = Date.parse('2026-12-01T12:00:00Z');
const comparison = { yesterday: '2026-11-30', kWh: 12.87, average: 16.03, days: 5, trend: 'usual' };
const cheapest = { from: Date.parse('2026-12-02T02:00:00Z'), to: Date.parse('2026-12-02T03:00:00Z'), rate: 38.12 };

test('German and English render four cards, correct bars and available future prices', () => {
    for (const lang of ['de', 'en']) {
        const { render, get } = renderer(lang);
        render({ comparison, cheapest, cheapestTwoHours: { ...cheapest, to: cheapest.to + 3600000, rate: 38.24 } }, now);
        const cards = get('insightsCards').children;
        assert.equal(cards.length, 4);
        assert.equal(cards[0].children[1].textContent, lang === 'de' ? '12,87 kWh' : '12.87 kWh');
        assert.equal(cards[2].children[1].textContent, lang === 'de' ? '38,12 ct/kWh' : '38.12 ct/kWh');
        assert.equal(get('insightsBarRows').children[0].children[1].value, 12.87);
        assert.equal(get('insightsBarRows').children[0].children[1].max, 16.03);
        assert.ok(get('insightsDeviation').textContent.includes('19'));
    }
});

test('missing comparison and expired prices are not displayed as zero', () => {
    const { render, get } = renderer('de');
    render({ comparison: null, cheapest: { ...cheapest, from: now - 1 }, cheapestTwoHours: null }, now);
    assert.ok(get('insightsCards').children.every(card => card.children[1].textContent === '–'));
    assert.equal(get('insightsBars').hidden, true);
    assert.equal(get('insightsDeviation').textContent, '');
    render({ comparison: { ...comparison, average: 0 }, cheapest }, now);
    assert.equal(get('insightsDeviation').textContent, '');
    assert.equal(get('insightsBars').hidden, false);
    render(null, now);
    assert.equal(get('energyInsights').hidden, true);
});

test('instance preferences apply to all views while individual overrides win', () => {
    const { render, get, apply } = renderer('de');
    const data = { comparison, cheapest, cheapestTwoHours: null };
    apply({ defaultMode: 'compact', panels: { meterSummary: 'hidden', roomCards: 'normal', energyInsights: 'inherit' } });
    render(data, now);
    assert.equal(get('meterSummary').dataset.viewMode, 'hidden');
    assert.equal(get('meterSummary').hidden, false);
    assert.equal(get('roomCards').dataset.viewMode, 'normal');
    assert.equal(get('contractForm').dataset.viewMode, 'compact');
    assert.equal(get('energyInsights').dataset.mode, 'compact');
    assert.equal(get('insightsBars').hidden, true);
    apply({ panels: { energyInsights: 'hidden' } });
    render(data, now);
    assert.equal(get('energyInsights').hidden, true);
    apply(null);
    render(data, now);
    assert.equal(get('energyInsights').hidden, false);
    assert.equal(get('insightsBars').hidden, false);
    assert.equal(get('meterSummary').dataset.viewMode, 'normal');
    assert.ok(!markup.includes('id="insightsMode"'));
});

test('contract form keeps all existing named fields after grouping', () => {
    const form = markup.slice(markup.indexOf('<form class="surface" id="contractForm"'), markup.indexOf('</form>', markup.indexOf('<form class="surface" id="contractForm"')));
    assert.deepEqual([...form.matchAll(/name="([^"]+)"/g)].map(match => match[1]).sort(), ["advanceMonthly","baseMonthly","concessionCt","contractStart","electricityTaxCt","energyMaxGrossCt","energyMinGrossCt","leviesCt","marketMarkupPercent","markupCt","meterAnnual","networkCt","provider","tariffConfigured","tariffFormula","tariffName","vatPercent"]);
});

test('navigation hides only fully disabled pages and restores them on configuration changes', () => {
    const { get, apply, select } = renderer('de');
    const nav = get('navigation');
    const link = page => nav.children.find(item => item.hash === '#' + page);
    apply({ panels: { contractCards: 'hidden', contractForm: 'hidden', updatesPanel: 'hidden', roomCards: 'compact' } });
    select('#contract');
    assert.equal(link('contract').hidden, true);
    assert.equal(link('updates').hidden, true);
    assert.equal(link('rooms').hidden, false);
    assert.equal(get('contract').hidden, true);
    assert.equal(get('overview').hidden, false);
    assert.equal(link('overview')['aria-current'], 'page');
    apply({ panels: { contractCards: 'hidden', contractForm: 'normal' } });
    select('#contract');
    assert.equal(link('contract').hidden, false);
    assert.equal(get('contract').hidden, false);
    assert.equal(link('contract')['aria-current'], 'page');
    apply({ panels: { contractCards: 'hidden', contractForm: 'hidden' } });
    select('#contract');
    assert.equal(link('contract')['aria-current'], undefined);
});

test('all pages hidden displays recovery guidance without revealing disabled panels', () => {
    const { get, apply, select } = renderer('en');
    const panelMap = {"overview":["meterSummary","deviceSummaryPanel","priceSummaryPanel","solarSection","energyInsights","flowPanel","hourPanel","weekCostPanel","priceHistoryPanel"],"devices":["deviceGroups"],"rooms":["roomCards"],"statistics":["statisticsPanel"],"analysis":["analysisPanel"],"prices":["priceTablePanel"],"costs":["costCards","costProjectionPanel","costSevenPanel","energySevenPanel","budgetPanel","deviceComparisonPanel","paybackPanel","exportPanel"],"contract":["contractCards","contractForm"],"updates":["updatesPanel"]};
    apply({ panels: Object.fromEntries(Object.values(panelMap).flat().map(id => [id, 'hidden'])) });
    select('#overview');
    assert.equal(get('navigation').hidden, true);
    assert.equal(get('dashboardEmpty').hidden, false);
    for (const page of Object.keys(panelMap)) assert.equal(get(page).hidden, true);
    apply({ panels: { ...Object.fromEntries(Object.values(panelMap).flat().map(id => [id, 'hidden'])), roomCards: 'normal' } });
    select('#overview');
    assert.equal(get('navigation').hidden, false);
    assert.equal(get('dashboardEmpty').hidden, true);
    assert.equal(get('rooms').hidden, false);
    assert.equal(get('overview').hidden, true);
});

test('main meter overview separates total metrics from the remainder and retains compact display', () => {
    for (const id of ['houseRemainder','houseRemainderMetrics','houseAllocationStatus','houseCoverage','houseCoverageBar','houseCoverageLabel','houseAccountingNote']) {
        assert.ok(markup.includes('id="' + id + '"'), id);
    }
    assert.ok(markup.includes('#meterSummary[data-accounting="true"] { flex: 1 1 100%; }'));
    assert.ok(markup.includes('#meterSummary[data-view-mode="compact"] #meterMetrics .tile-value'));
    assert.ok(source.includes("renderSummary('houseRemainderMetrics'"));
    assert.ok(source.includes("format(freshPower ? meter.unassignedW : null, 'W')"));
    assert.ok(source.includes("el('houseCoverage').hidden = !accounting || share === null"));
});

test('updates navigation is only visible for a confirmed update and respects hidden settings', () => {
    const { get, apply, select } = renderer('de');
    const link = get('navigation').children.find(item => item.hash === '#updates');
    apply(null);
    select('#updates');
    assert.equal(link.hidden, true);
    assert.equal(get('overview').hidden, false);
    apply(null, { available: true, latest: '0.6.3' });
    select('#updates');
    assert.equal(link.hidden, false);
    assert.equal(link.textContent, 'Update verfügbar');
    assert.equal(get('updates').hidden, false);
    apply({ panels: { updatesPanel: 'hidden' } }, { available: true, latest: '0.6.3' });
    select('#updates');
    assert.equal(link.hidden, true);
    apply(null, null);
    select('#updates');
    assert.equal(link.hidden, true);
    assert.equal(get('overview').hidden, false);
});

test('detail selectors keep the current permitted panel and fall back when hidden', () => {
    const context = vm.createContext({});
    vm.runInContext(source.slice(source.indexOf('function choosePanel('), source.indexOf('function selectDetailPanel(')), context);
    const options = [['a', 'A'], ['b', 'B'], ['c', 'C']];
    assert.equal(context.choosePanel(options, 'b', {}).active, 'b');
    assert.equal(context.choosePanel(options, 'b', { b: 'hidden' }).active, 'a');
    assert.equal(context.choosePanel(options, 'a', { a: 'hidden', b: 'hidden', c: 'hidden' }).active, '');
    assert.equal(context.choosePanel(options, 'c', { c: 'compact' }).active, 'c');
    assert.ok(markup.includes('id="overviewChartChoice"'));
    assert.ok(markup.includes('id="costDetailChoice"'));
    assert.ok(source.includes("window.addEventListener('hashchange', render)"));
});

test('detail navigation uses accessible tab buttons instead of dropdown menus', () => {
    for (const id of ['overviewChartChoice','costDetailChoice','analysisAdvancedMode']) {
        assert.ok(markup.includes('id="' + id + '" class="detail-tabs" role="tablist"'));
        assert.ok(!markup.includes('<select id="' + id + '"'));
    }
    assert.ok(source.includes("button.setAttribute('aria-selected', String(selected))"));
    assert.ok(source.includes("panel.setAttribute('role', 'tabpanel')"));
    assert.ok(source.includes("event.key === 'ArrowRight'"));
});

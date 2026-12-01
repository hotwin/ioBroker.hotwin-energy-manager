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
            setAttribute() {},
        };
    }
    function getElementById(id) {
        assert.ok(markup.includes('id="' + id + '"'), id);
        if (!elements.has(id)) elements.set(id, make());
        return elements.get(id);
    }
    const context = vm.createContext({
        document: { createElement: make, getElementById },
        location: { search: '', pathname: '/tab.html' }, URLSearchParams,
    });
    const section = (start, end) => source.slice(source.indexOf(start), source.indexOf(end, source.indexOf(start)));
    vm.runInContext(
        source.slice(0, source.indexOf('function updateStatus()')) +
        section('function cards(', 'function rows(') +
        section('function insightDate(', 'function renderSummary(') +
        '\nlanguage = ' + JSON.stringify(lang) + '; words = translations[language];',
        context,
    );
    return { render: context.renderInsights, get: getElementById, apply: context.applyDashboardView };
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

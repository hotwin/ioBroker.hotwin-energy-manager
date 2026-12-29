'use strict';

const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const assert = require('node:assert/strict');
const test = require('node:test');

function dashboardNav() {
    const source = readFileSync(require.resolve('../admin/dashboard.js'), 'utf8');
    const translations = source.slice(source.indexOf('const translations'), source.indexOf('const el'));
    const groups = source.slice(source.indexOf('const dashboardGroups'), source.indexOf('const hourMs'));
    const functions = source.slice(source.indexOf('function selectPage'), source.indexOf('function cards'));
    const ids = ['overview', 'devices', 'rooms', 'statistics', 'prices', 'costs', 'contract', 'updates',
        'navigation', 'subnavigation', 'versionLink', 'period', 'flowPeriod', 'dashboardLanguage', 'languageDe', 'languageEn'];
    const node = (tag, textContent) => ({
        tag, textContent, dataset: {}, attributes: {}, children: [], hidden: false, value: '',
        get hash() { return this.href; },
        setAttribute(name, value) { this.attributes[name] = value; },
        removeAttribute(name) { delete this.attributes[name]; },
        replaceChildren(...children) { this.children = children; },
    });
    const elements = new Map(ids.map(id => [id, node('div')]));
    const location = { hash: '' };
    const vm = runInNewContext(`
        ${translations}
        ${groups}
        let language = 'de', words, snapshot;
        ${functions}
        ({translate, selectPage, version: version => {snapshot = {version};}, language: value => {language = value;}})
    `, { location, node, el: id => elements.get(id), render() {},
        document: { documentElement: {}, querySelectorAll: () => [] }, Option: function Option() {} });
    return { ...vm, location, elements, ids };
}

test('dashboard groups existing pages into four primary destinations in both languages', () => {
    const nav = dashboardNav();
    for (const [locale, expected] of [['de', ['Übersicht', 'Verbrauch', 'Geräte & Räume', 'Preise & Kosten']],
        ['en', ['Overview', 'Consumption', 'Devices & rooms', 'Prices & costs']]]) {
        nav.language(locale);
        nav.translate();
        assert.equal(nav.elements.get('languageDe').attributes['aria-pressed'], String(locale === 'de'));
        assert.equal(nav.elements.get('languageEn').attributes['aria-pressed'], String(locale === 'en'));
        assert.equal(nav.elements.get('dashboardLanguage').attributes['aria-label'], locale === 'de' ? 'Anzeigesprache' : 'Display language');
        const tabs = nav.elements.get('navigation').children;
        assert.deepEqual(tabs.map(link => link.href), ['#overview', '#statistics', '#devices', '#prices']);
        assert.deepEqual(tabs.map(link => link.textContent), expected);
    }
});

test('dashboard preserves deep links, highlights their parent, and reveals only relevant subpages', () => {
    const nav = dashboardNav();
    nav.translate();
    const sub = nav.elements.get('subnavigation');
    const primary = nav.elements.get('navigation');
    const version = nav.elements.get('versionLink');
    assert.equal(version.hidden, true);
    for (const [route, group, children] of [
        ['rooms', '#devices', ['#devices', '#rooms']],
        ['devices', '#devices', ['#devices', '#rooms']],
        ['costs', '#prices', ['#prices', '#costs', '#contract']],
        ['contract', '#prices', ['#prices', '#costs', '#contract']],
        ['prices', '#prices', ['#prices', '#costs', '#contract']],
        ['statistics', '#statistics', []],
        ['overview', '#overview', []],
        ['updates', undefined, []],
    ]) {
        nav.location.hash = '#' + route;
        nav.selectPage();
        assert.deepEqual(nav.ids.slice(0, 8).filter(id => !nav.elements.get(id).hidden), [route]);
        assert.equal(primary.children.find(link => link.attributes['aria-current'])?.href, group);
        assert.equal(sub.hidden, children.length === 0);
        if (children.length) {
            assert.deepEqual(sub.children.filter(link => !link.hidden).map(link => link.href), children);
            assert.equal(sub.children.find(link => link.attributes['aria-current'] === 'page')?.href, '#' + route);
        }
    }
    assert.equal(version.hidden, false);
    assert.equal(version.attributes['aria-current'], 'page');
    nav.location.hash = '#unknown';
    nav.version('0.6.2-overlap.17');
    nav.selectPage();
    assert.equal(nav.elements.get('overview').hidden, false);
    assert.equal(version.hidden, false);
    assert.equal(version.attributes['aria-current'], undefined);
});

test('dashboard prefers an explicit language and defaults safely', () => {
    const source = readFileSync(require.resolve('../admin/dashboard.js'), 'utf8');
    const resolve = runInNewContext(source.slice(source.indexOf('function resolveDashboardLanguage'), source.indexOf('const initialHtmlLanguage')) +
        '; resolveDashboardLanguage');
    assert.equal(resolve('en', 'de-DE', 'de', 'de-DE'), 'en');
    assert.equal(resolve('', 'de-AT', 'en', 'en-US'), 'de');
    assert.equal(resolve(null, undefined, 'de', 'en-US'), 'de');
    assert.equal(resolve(null, undefined, undefined, 'de_AT'), 'de');
    assert.equal(resolve(null, undefined, undefined, 'de-CH'), 'de');
    assert.equal(resolve(null, undefined, 'unknown', undefined), 'en');
    assert.equal(resolve(null, undefined, undefined, undefined), 'en');
});

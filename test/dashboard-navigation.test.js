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
        'navigation', 'subnavigation', 'versionLink', 'prototypeDashboard', 'period', 'flowPeriod', 'dashboardLanguage', 'languageDe', 'languageEn'];
    const node = (tag, textContent) => ({
        tag, textContent, dataset: {}, attributes: {}, children: [], hidden: false, value: '',
        get hash() { return this.href; },
        setAttribute(name, value) { this.attributes[name] = value; },
        removeAttribute(name) { delete this.attributes[name]; },
        classList: { add() {} },
        append(...children) { this.children.push(...children); },
        prepend(...children) { this.children.unshift(...children); },
        replaceChildren(...children) { this.children = children; },
    });
    const elements = new Map(ids.map(id => [id, node('div')]));
    const location = { hash: '' };
    const documentElement = { dataset: {} };
    const vm = runInNewContext(`
        ${translations}
        ${groups}
        let language = 'de', words, snapshot;
        ${functions}
        ({translate, selectPage, version: version => {snapshot = {version};}, language: value => {language = value;}})
    `, { location, node, el: id => elements.get(id), render() {}, applyWebPresentation() {},
        document: { createElementNS: (namespaceURI, tag) => ({ ...node(tag), namespaceURI }), documentElement, querySelectorAll: () => [] }, Option: function Option() {} });
    return { ...vm, location, elements, ids, documentElement };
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
    const resolve = runInNewContext(source.slice(source.indexOf('function resolveDashboardLanguage'), source.indexOf('let language =')) +
        '; resolveDashboardLanguage');
    assert.equal(resolve('en', 'de-DE', 'de-DE'), 'en');
    assert.equal(resolve('', 'de-AT', 'en-US'), 'de');
    assert.equal(resolve(null, undefined, 'de-CH'), 'de');
    assert.equal(resolve(null, undefined, undefined), 'en');
});

test('Web 2.0 accent text remains readable on custom light and dark tiles', () => {
    const source = readFileSync(require.resolve('../admin/dashboard.js'), 'utf8');
    const functions = source.slice(source.indexOf('function colorLuminance'), source.indexOf('const webView ='));
    const { colorLuminance, readableAccent } = runInNewContext(functions + '; ({ colorLuminance, readableAccent })');
    for (const [accent, tile] of [['#0864e9','#f8fbff'],['#aaaaff','#ffffff'],['#330911','#000000'],['#777777','#777777']]) {
        const color = colorLuminance(readableAccent(accent,tile));
        const surface = colorLuminance(tile);
        assert.ok((Math.max(color,surface)+0.05)/(Math.min(color,surface)+0.05) >= 4.5);
    }
});

test('legacy mode has the original single-level dashboard navigation', () => {
    const nav = dashboardNav();
    nav.documentElement.dataset.style = 'legacy';
    nav.location.hash = '#rooms';
    nav.version('0.6.2-beta.3');
    nav.translate();
    const links = nav.elements.get('navigation').children;
    assert.deepEqual(links.map(link => link.href),
        ['#overview', '#devices', '#rooms', '#statistics', '#prices', '#costs', '#contract', '#updates']);
    assert.equal(links.find(link => link.attributes['aria-current'] === 'page')?.href, '#rooms');
    assert.equal(nav.elements.get('subnavigation').hidden, true);
    assert.equal(nav.elements.get('versionLink').hidden, true);
    nav.documentElement.dataset.style = 'classic';
    nav.translate();
    assert.equal(nav.elements.get('navigation').children.length, 4);
    assert.equal(nav.elements.get('rooms').hidden, false);
    assert.equal(nav.elements.get('subnavigation').hidden, false);
});

test('room group total does not report unknown or partial readings as complete consumption', () => {
    const source = readFileSync(require.resolve('../admin/dashboard.js'), 'utf8');
    const sumRoomPower = runInNewContext(source.slice(source.indexOf('function sumRoomPower'), source.indexOf('function renderRoomGroups')) + '; sumRoomPower');
    for (const [rooms, expected] of [
        [[{powerW: 120}, {powerW: 95}, {powerW: 20}], {value: 235, partial: false}],
        [[{powerW: null}], {value: null, partial: false}],
        [[{powerW: 0}, {powerW: null}], {value: 0, partial: true}],
        [[{powerW: 50, overlapIncomplete: true}], {value: 50, partial: true}],
    ]) assert.deepEqual(JSON.parse(JSON.stringify(sumRoomPower(rooms))), expected);
});

test('the first dashboard is a separate single-page layout; switching back keeps the route', () => {
    const nav = dashboardNav();
    nav.location.hash = '#rooms';
    nav.documentElement.dataset.style = 'prototype';
    nav.translate();
    assert.equal(nav.elements.get('prototypeDashboard').hidden, false);
    assert.ok(nav.ids.slice(0, 8).every(id => nav.elements.get(id).hidden));
    nav.documentElement.dataset.style = 'web20';
    nav.translate();
    assert.equal(nav.elements.get('prototypeDashboard').hidden, true);
    assert.equal(nav.elements.get('rooms').hidden, false);
});

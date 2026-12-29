'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { runInNewContext } = require('node:vm');
const assert = require('node:assert/strict');
const test = require('node:test');

const supportedLanguages = ['en', 'de', 'es', 'fr', 'it', 'nl', 'pl', 'pt', 'ru', 'uk', 'zh-cn'];
const requiredOverlapKeys = [
    'overlapUnavailable',
    'overlapUpstream',
    'overlapIndividual',
    'overlapContribution',
    'overlapStale',
    'lastSuccessfulMeasurement',
    'overlapMeasurement',
    'measurementIncomplete',
    'deviceUnreachable',
];

test('all 11 admin i18n translation files contain complete, non-empty keys', () => {
    const base = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'admin', 'i18n', 'en', 'translations.json'), 'utf8'));
    const baseKeys = Object.keys(base).sort();
    for (const key of requiredOverlapKeys) assert.ok(baseKeys.includes(key), `missing ${key} in en`);

    for (const lang of supportedLanguages) {
        const file = path.join(__dirname, '..', 'admin', 'i18n', lang, 'translations.json');
        const json = JSON.parse(fs.readFileSync(file, 'utf8'));
        assert.deepEqual(Object.keys(json).sort(), baseKeys, `key mismatch in ${lang}`);
        for (const key of baseKeys) {
            assert.equal(typeof json[key], 'string', `${lang}.${key} must be a string`);
            assert.ok(json[key].trim().length > 0, `${lang}.${key} must not be empty`);
            if (key !== 'YYYY-MM-DD') assert.notEqual(json[key], key, `${lang}.${key} must not expose raw technical key`);
        }
    }
});

test('io-package.json provides all 11 languages for title, desc, news, and instanceObjects', () => {
    const io = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'io-package.json'), 'utf8'));
    for (const lang of supportedLanguages) {
        assert.ok(io.common.titleLang?.[lang]?.trim(), `titleLang missing ${lang}`);
        assert.ok(io.common.desc?.[lang]?.trim(), `desc missing ${lang}`);
        for (const [ver, entry] of Object.entries(io.common.news || {})) {
            assert.ok(entry?.[lang]?.trim(), `news[${ver}] missing ${lang}`);
        }
        for (const inst of io.instanceObjects || []) {
            if (typeof inst.common?.name === 'object' && inst.common.name !== null) {
                assert.ok(inst.common.name[lang]?.trim(), `instanceObject[${inst._id}] missing ${lang}`);
            }
        }
    }
});

test('dashboard supports all 11 ioBroker languages, falls back to English, and switches cleanly', () => {
    const source = fs.readFileSync(require.resolve('../www/dashboard.js'), 'utf8');
    const block = source.slice(source.indexOf('const translations'), source.indexOf('const el'));
    const resolver = source.slice(source.indexOf('function resolveDashboardLanguage'), source.indexOf('const initialHtmlLanguage'));
    const vm = runInNewContext(`${block}\n${resolver}\n({ translations, resolveWords, resolveDashboardLanguage })`);

    assert.equal(vm.resolveDashboardLanguage(null, 'fr', 'en-US'), 'fr');
    assert.equal(vm.resolveDashboardLanguage(null, 'zh_CN', 'en-US'), 'zh-cn');
    assert.equal(vm.resolveDashboardLanguage(null, 'xx-unknown', undefined), 'en');

    const englishKeys = Object.keys(vm.translations.en);
    for (const lang of supportedLanguages) {
        const directKeys = Object.keys(vm.translations[lang] || {});
        const missing = englishKeys.filter(k => !directKeys.includes(k));
        assert.deepEqual(missing, [], `${lang} is missing direct dashboard keys`);
        const words = vm.resolveWords(lang);
        for (const key of englishKeys) {
            assert.notEqual(words[key], undefined, `${lang}.${key} fell back to undefined`);
            if (/[A-Z]/.test(key)) assert.notEqual(words[key], key, `${lang}.${key} exposed raw key`);
        }
        for (const key of requiredOverlapKeys) {
            assert.ok(typeof words[key] === 'string' && words[key].trim().length > 0, `${lang}.${key} missing`);
        }
    }
});

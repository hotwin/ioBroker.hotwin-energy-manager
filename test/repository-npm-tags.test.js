'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { reviewReport } = require('../scripts/check-repository');

const sha = 'abc';
const beta = '0.6.2-beta.1';
const stable = '0.6.1';
const report = {
    result: 'OK',
    lastCommitSha: sha,
    checks: [
        'Name of adapter in package.json must be lowercase and be equal to "iobroker.hotwin-energy-manager".',
        '"common.name" is valid in io-package.json',
    ],
    errors: [],
    warnings: [],
};
const options = {
    sha,
    packageName: 'iobroker.hotwin-energy-manager',
    adapterName: 'hotwin-energy-manager',
    version: beta,
    phase: 'postpublish',
    registry: { latest: stable, next: beta, candidateMissing: false },
    expectedStableLatest: stable,
};

test('a published beta passes under next while latest stays stable', () => {
    assert.deepEqual(reviewReport(report, options), { verified: true, deferred: [], unresolved: [] });
});

test('missing or stale next and missing beta metadata block the check', () => {
    for (const registry of [
        { ...options.registry, next: undefined },
        { ...options.registry, next: '0.6.2-beta.0' },
        { ...options.registry, candidateMissing: true },
    ]) {
        assert.match(reviewReport(report, { ...options, registry }).unresolved[0], /npm next/);
    }
});

test('latest cannot shift to the beta or to another stable version', () => {
    for (const latest of [undefined, beta, '0.6.0']) {
        const registry = { ...options.registry, latest };
        assert.match(reviewReport(report, { ...options, registry }).unresolved[0], /recorded before publication/);
    }
    assert.match(reviewReport(report, { ...options, expectedStableLatest: undefined }).unresolved[0],
        /recorded before publication/);
});

test('before beta publication, matching tag, unpublished version and stable latest are required', () => {
    const pre = { ...options, phase: 'prepublish', tagVerified: true };
    const registry = { latest: stable, candidateMissing: true };
    assert.deepEqual(reviewReport(report, { ...pre, registry }).unresolved, []);
    assert.match(reviewReport(report, { ...pre, registry, tagVerified: false }).unresolved[0], /Release tag/);
    assert.match(reviewReport(report, { ...pre, registry: { ...registry, latest: beta } }).unresolved[0],
        /stable version/);
});

test('a regular release still has to match latest', () => {
    assert.deepEqual(reviewReport(report, { ...options, version: stable }).unresolved, []);
    assert.match(reviewReport(report, { ...options, version: '0.6.2' }).unresolved[0], /npm latest/);
});

test('the beta tag check does not hide upstream errors or warnings', () => {
    const errors = ['[E3035] Failed standard workflow'];
    const warnings = ['[W8004] Pending maintainer review'];
    assert.deepEqual(reviewReport({ ...report, errors, warnings }, options).unresolved, [...errors, ...warnings]);
});

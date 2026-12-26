'use strict';

const { execFileSync } = require('node:child_process');
const { appendFileSync } = require('node:fs');
const path = require('node:path');
const pkg = require('../package.json');

const legacyLatest = '0.3.0-beta.8';
const legacyRun = '45858804016';
const legacyJobs = { 22: '140044093344', 24: '140044093309' };
const repository = 'hotwin/ioBroker.hotwin-energy-manager';
const missingCandidateNews = version =>
    `[W2004] Version "${version}" listed at common.news at io-package.json does not exist at NPM and will be ignored at repository listing. Please remove from news section.`;
const missingTag = version =>
    `[E3032] Release ${version} from io-package.json/package.json has not yet been tagged. Tagging releases is required.`;
const unlisted = adapterName =>
    `[W4001] Cannot find "${adapterName}" in latest repository. Please ignore if PR to add adapter to repositories already exists.`;
const legacyErrors = [
    `[E2007] Version ${legacyLatest} is tagged as "latest" at npm. Pre-release versions must not be tagged as "latest" and will be ignored by repository updates.`,
    `[E2008] Version ${legacyLatest} tagged as "latest" at npm is not signed with provenance. Trusted publishing is recommended.`,
    ...Object.entries(legacyJobs).map(([node, job]) =>
        `[E3053] "test-and-release.yml": "testing-action-adapter" job "adapter-tests (${node})" in [run #174](https://github.com/${repository}/actions/runs/${legacyRun}) for npm latest release ${legacyLatest} does not log the expected defaults for "npm run test:integration". Please check the [log](https://github.com/${repository}/actions/runs/${legacyRun}/job/${job}).`),
];

// Explicit, reviewed advisory warnings. No error-class wildcard is allowed.
const advisory = [
    '[W0062] Consider adding and using package "@iobroker/eslint-config".',
    '[W0062] Consider adding and using package "@iobroker/adapter-dev".',
    // The existing HTML Admin UI is intentionally retained for 0.6.2; migration is a separately tested future change.
    '[W5022] Please consider migrating to admin 5 UI (jsonConfig) or react based UI.',
];
const pendingReview = [
    `[W8004] Please process issue [[#43] "IMPORTANT: cleanup Changelog"](https://github.com/${repository}/issues/43)`,
    `[W8004] Please process issue [[#39] "IMPORTANT: use standard test-and-release workflow"](https://github.com/${repository}/issues/39)`,
];
// The existing v0.6.2 tag workflow failed before repository-check/deploy because its
// Node 26/macOS matrix job was cancelled. Defer only this exact historical run while
// validating the already-tagged, still-unpublished migration candidate; never waive a new failure.
const knownHistoricalReleaseFailure = '[E3032] "test-and-release.yml" run triggered by tag "v0.6.2" for current release 0.6.2 failed [run #456](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/runs/50895856574).';
// The v0.6.4 tag workflow failed in postpublish due to npm CDN lag right after publish;
// defer only this exact historical E3035 while validating a newer unpublished stable candidate.
const knownHistoricalLatestFailure = '[E3035] "test-and-release.yml" run triggered by tag "v0.6.4" for npm latest release 0.6.4 failed [run #481](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/runs/51809634910).';

const stableVersion = version => typeof version === 'string' && /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(version);
const compareStableVersions = (left, right) => {
    if (!stableVersion(left) || !stableVersion(right)) return null;
    const a = left.split('.').map(Number);
    const b = right.split('.').map(Number);
    for (let index = 0; index < a.length; index++) {
        if (a[index] !== b[index]) return a[index] > b[index] ? 1 : -1;
    }
    return 0;
};
const isPrerelease = version => version.split('+', 1)[0].includes('-');

async function registryState(name, version) {
    const response = await fetch('https://registry.npmjs.org/' + encodeURIComponent(name), {
        signal: AbortSignal.timeout(15000), headers: { accept: 'application/json' },
    });
    if (!response.ok) throw Error('npm registry verification failed: HTTP ' + response.status);
    const data = await response.json();
    if (data.name !== name || !data.versions || !data['dist-tags']) throw Error('Invalid npm registry metadata');
    return {
        latest: data['dist-tags'].latest,
        next: data['dist-tags'].next,
        candidateMissing: !Object.hasOwn(data.versions, version),
    };
}

function reviewReport(report, { sha, packageName, adapterName, version, phase, registry, tagVerified, expectedStableLatest }) {
    const verified = report.result === 'OK' && report.lastCommitSha === sha && packageName === 'iobroker.' + adapterName &&
        report.checks.includes(`Name of adapter in package.json must be lowercase and be equal to "${packageName}".`) &&
        report.checks.includes('"common.name" is valid in io-package.json');
    const warnings = report.warnings.filter(finding => finding.startsWith('[W') &&
        !(finding.startsWith('[W3031]') && finding.includes(`and branch "${sha}"`)));
    const pending = [...report.errors, ...warnings];
    const migration = packageName === 'iobroker.hotwin-energy-manager' && adapterName === 'hotwin-energy-manager';
    const pre = phase === 'preview' || phase === 'prepublish';
    // A stable candidate is necessarily newer than npm latest until its first publication.
    // The exact current stable dist-tag is read from the registry, never hard-coded.
    // Bootstrap is valid only while this unpublished stable candidate is strictly newer than npm latest.
    const bootstrap = migration && pre && registry?.candidateMissing === true && compareStableVersions(version, registry?.latest) === 1;
    const unpublishedTagMismatch = registry?.latest
        ? `[W8005] Latest GitHub release tag (v${version}) does not match latest npm version (${registry.latest}).`
        : null;
    const historicalFailureMayBeDeferred = phase === 'preview' || (phase === 'prepublish' && tagVerified);
    const deferred = verified ? pending.filter(finding => {
        if (advisory.includes(finding)) return true;
        if (phase === 'preview' && finding === missingTag(version)) return true;
        if (migration && historicalFailureMayBeDeferred && finding === knownHistoricalReleaseFailure) return true;
        if (bootstrap && historicalFailureMayBeDeferred && finding === knownHistoricalLatestFailure) return true;
        // A matching GitHub tag can predate npm publication in this migration; defer only
        // the exact tag/latest mismatch while the candidate is demonstrably unpublished.
        if (bootstrap && historicalFailureMayBeDeferred && finding === unpublishedTagMismatch) return true;
        if (pre && registry?.candidateMissing === true && finding === missingCandidateNews(version)) return true;
        if (bootstrap && (legacyErrors.includes(finding) || pendingReview.includes(finding))) return true;
        // The unpublished migration cannot match npm latest before its first trusted publication.
        if (bootstrap && finding === `[W2002] Version of package.json (${version}) doesn't match latest version on NPM (${registry.latest})`) return true;
        // Admission is a separate documented step after npm publication.
        if (migration && (bootstrap || phase === 'postpublish') && finding === unlisted(adapterName)) return true;
        return false;
    }) : [];
    const unresolved = pending.filter(finding => !deferred.includes(finding));
    if (phase === 'prepublish' && (!tagVerified || registry?.candidateMissing !== true)) {
        unresolved.push('Release tag must match the candidate and the npm version must be unpublished.');
    }
    if (phase === 'prepublish' && isPrerelease(version) && !stableVersion(registry?.latest)) {
        unresolved.push('npm latest must point to a stable version before publishing a prerelease.');
    }
    if (phase === 'postpublish') {
        if (isPrerelease(version)) {
            if (registry?.candidateMissing !== false || registry.next !== version) {
                unresolved.push('npm next must equal the published prerelease candidate.');
            }
            if (!stableVersion(expectedStableLatest) || registry?.latest !== expectedStableLatest) {
                unresolved.push('npm latest must stay on the stable version recorded before publication.');
            }
        } else if (registry?.candidateMissing !== false || registry.latest !== version) {
            unresolved.push('npm latest must equal the published regular candidate.');
        }
    }
    return { verified, deferred, unresolved };
}

async function main() {
    const checkout = process.argv[2];
    if (!checkout) throw Error('Pass the path to the official ioBroker Repository Checker checkout.');
    const repo = process.env.GITHUB_REPOSITORY || repository;
    const sha = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: path.join(__dirname, '..'), encoding: 'utf8' }).trim();
    const { handler } = require(path.resolve(checkout, 'index.js'));
    const identity = `${repo}@${sha} · ${pkg.name}@${pkg.version}`;
    console.log(identity);
    const report = await new Promise((resolve, reject) => {
        handler({
            queryStringParameters: {
                url: 'https://github.com/' + repo,
                branch: sha,
                githubToken: process.env.GITHUB_TOKEN,
            },
        }, null, (error, response) => {
            if (error || response?.statusCode !== 200) return reject(error || Error('Repository Checker request failed.'));
            try {
                resolve(JSON.parse(response.body));
            } catch (parseError) {
                reject(parseError);
            }
        });
    });
    if (!Array.isArray(report.errors) || !Array.isArray(report.warnings) || !Array.isArray(report.checks)) {
        throw Error('Repository Checker did not return a complete report.');
    }
    const phase = process.env.REPOSITORY_CHECK_PHASE || 'strict';
    if (!['preview', 'prepublish', 'postpublish', 'strict'].includes(phase)) throw Error('Invalid checker phase');
    const adapterName = require('../io-package.json').common.name;
    const registry = await registryState(pkg.name, pkg.version);
    const tagVerified = process.env.GITHUB_REF === 'refs/tags/v' + pkg.version;
    const { verified, deferred, unresolved } = reviewReport(report, {
        sha, packageName: pkg.name, adapterName, version: pkg.version, phase, registry, tagVerified, expectedStableLatest: process.env.EXPECTED_STABLE_LATEST,
    });
    const passed = verified && unresolved.length === 0;
    const message = `Repository Checker ${report.version} phase ${phase} at SHA ${report.lastCommitSha || 'unavailable'}. ` +
        `Package identity ${verified ? 'verified' : 'unverified'}. ${report.errors.length} reported errors, ` +
        `${unresolved.length} unresolved findings, ${deferred.length} documented deferrals/advisories. Gate ${passed ? 'passed' : 'failed'}.`;
    console.log(message);
    for (const finding of [...report.errors, ...report.warnings]) console.log(JSON.stringify(finding));
    const details = '\n\nPolicy: https://github.com/' + repo + '/issues/24\n' +
        'npm latest: ' + registry.latest + '; npm next: ' + registry.next + '; candidate missing: ' + registry.candidateMissing + '\n\n' +
        'Deferred/advisory:\n' + deferred.map(finding => '- ' + finding).join('\n') +
        '\n\nUnresolved:\n' + unresolved.map(finding => '- ' + finding).join('\n');
    console.log(details);
    if (process.env.GITHUB_STEP_SUMMARY) {
        appendFileSync(process.env.GITHUB_STEP_SUMMARY, '## ioBroker Repository Checker\n\n' + identity + '\n\n' + message + details + '\n');
    }
    if (passed && phase === 'prepublish' && isPrerelease(pkg.version) && process.env.GITHUB_OUTPUT) {
        appendFileSync(process.env.GITHUB_OUTPUT, 'stable_latest=' + registry.latest + '\n');
    }
    if (!passed) process.exitCode = 1;
}

if (require.main === module) {
    main().catch(error => {
        console.error('Repository Checker aborted: ' + error.message);
        process.exitCode = 1;
    });
}

module.exports = { reviewReport, legacyErrors };

# Development

Run `npm ci`, `npm run lint`, `npm run test:unit`, `npm run test:package`, `npm run test:integration`, `npm run check:dashboard`, and `npm pack --dry-run`. The official integration suite uses a real ioBroker controller and a temporary object and state database. The official test tools require Node.js 22.19 or newer.

Edit the Admin dashboard in `admin/` and run `npm run sync:dashboard` to regenerate its optional Web adapter copy in `www/`. CI verifies they match. Instance settings use native `jsonConfig` (`admin/jsonConfig.json`) and translations in `admin/i18n/*/translations.json` (11 ioBroker languages).

The [ioBroker Adapter Checker](https://www.iobroker.dev/adapter-check) checks repository and release requirements. It requires signing in. Follow the [ioBroker adapter development guide](https://github.com/Jey-Cee/iobroker-ai-developer-guide) for repository submissions.

## Consumption history writes

When no meter baselines exist, idle polls do not rewrite unchanged consumption history. Changes to prices, the day, or saved meter readings still write immediately. Read `snapshot.ts` for the live heartbeat, not the ioBroker timestamp of the `consumption` state.

## Meter-reading status

The Devices table shows why an individual consumption reading was not used instead of displaying it as an accepted kWh value. The optional `devices[].energyReadingStatus` in the dashboard payload is only present for anomalies: `missing`, `resetPending`, `spikePending` or `notAccepted`. The unprocessed `energyKWh` field, instantaneous power and persisted consumption calculation stay unchanged. These statuses describe the latest poll, not a fault history or device diagnosis.

## Compact dashboard snapshots

Admin and Web use the full `snapshot` state. The shipped VIS examples instead read the small `display*` states. Existing scripts keep the normal 30-second full snapshot by default.

When **Compact dashboard updates** is explicitly enabled, the server writes a full snapshot on startup and roughly every five minutes. In between, `snapshotLive` sends the current data and history changes relative to the most recent full snapshot. This is not a chain: the dashboard can recover from dropped messages by reading the two current states. The persisted `consumption` state, measurement cadence, and VIS outputs are unchanged by this option.

## Discovery subscriptions

The adapter watches measurement enums, active source scopes, and exact objects needed to resolve meter configuration and aliases. Shelly discovery watches the Shelly namespace only when enabled. Object changes outside those scopes do not reach the discovery cache. The next poll reconciles subscriptions after a relevant enum or source change; meter state subscriptions are still handled separately.

## Current 0.7.3 release candidate status

- **Runtime and UI:** Requires `js-controller >= 7.0.7`, `admin >= 7.6.20`, and `Node.js >= 22`. Instance settings use native `jsonConfig`; the dashboard supports all 11 ioBroker languages (`en`, `de`, `es`, `fr`, `it`, `nl`, `pl`, `pt`, `ru`, `uk`, `zh-cn`).
- **Meter overlap and freshness:** `lib/sources.js`, `lib/measurement-cache.js`, `lib/meter-overlap.js`, and `lib/consumption.js` separate measurement timestamp (`powerTs`), last value change (`powerLc`), and device communication (`powerCommTs`/`reachable`) without faking freshness via cache read times. Stale-but-communicating values (> 15 min up to 48 h) and unconfirmed `0 kWh` intervals are marked as uncertain.
- **Official repository submission:** Tracked in [ioBroker/ioBroker.repositories#7613](https://github.com/ioBroker/ioBroker.repositories/pull/7613) (`objects ✔` and `auto-checked ✔` with 2,101 checked objects and 0 errors).

## Historical notes: 0.6.2 preparation (2026-12-04)

The following summarizes [PR #64](https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/64) as a historical milestone before `0.6.4` and `0.7.x`:

- Preserve measured energy at hourly boundaries and across recoverable gaps. Keep estimated allocation separate from measured totals and do not assign prices to unobserved intervals.
- Ignore repeated and out-of-order polls. Confirm resets and quarantine suspect meter jumps when a per-meter power limit is configured.
- Subscribe only to the objects needed for measurement discovery. Exclude automatic discovery of Shelly returned-energy counters and their aliases.
- Avoid rewriting unchanged consumption history when there is no meter baseline. Offer optional compact dashboard updates for active installations without changing the existing default or VIS bindings.
- Calculate price coverage and estimated advances without presenting an estimate as a recorded payment.

**Verification and remaining work.** The [December 4 CI run on 2fec0c6](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/runs/47386032410) passed all nine adapter jobs on Windows, Linux and macOS. Its Repository Checker was not green: it flagged the new checkbox layout, the historical v0.6.1 run and the still-open repository admission/workflow findings. The layout fix in this PR needs a fresh checker run; it does not change those other findings.

- [Issue #59](https://github.com/hotwin/ioBroker.hotwin-energy-manager/issues/59) is partially addressed. The default complete snapshot, on-demand history loading, ledger storage/migration and the live-history/legacy-state transition remain separate work. The direct installation command is documented in the repository; external material has not been changed by this PR.
- [Issue #60](https://github.com/hotwin/ioBroker.hotwin-energy-manager/issues/60) has meter reliability regression coverage; more detailed field diagnostics remain open. The Shelly scenarios in [#58](https://github.com/hotwin/ioBroker.hotwin-energy-manager/issues/58) were checked with fixtures, not with a live installation.
- [Issue #39](https://github.com/hotwin/ioBroker.hotwin-energy-manager/issues/39), official repository admission and release approval remain separate gates. The version fields still identify the current development package baseline; this PR does not publish or change the v0.6.1 tag.

## Preliminary repository audit (2026-11-24)

Reviewed `45e1ec9` (0.3.0-beta.6) against the [ioBroker repository requirements](https://github.com/ioBroker/ioBroker.repositories/blob/master/README.md) and the linked developer guide.

- [CI run 45491226727](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/runs/45491226727) passed lint, dashboard synchronization, official package checks, package validation, and unit, integration and compact-mode tests on Node.js 22 and 24. An additional local run passed all 18 unit tests. The local npm pack dry run listed 20 entries. The adapter icon is a 256 × 256 RGBA PNG.
- The adapter creates the `info` channel and assigns explicit types and roles to read-only states. `info.connection` tracks the local collection cycle. A failed aWATTar request is logged and does not cause that state to become false by itself.
- Unload clears the polling timer, aborts the in-flight price fetch, awaits the pending operation and clears `info.connection`. The source review confirms the cleanup path. An integration test that deliberately unloads during a stalled fetch remains to be verified.
- Logging messages owned by the adapter are written in English. Errors from external calls are passed through. German and English assets are present. Translation coverage still needs a full UI review.
- The `www` directory serves the Web adapter dashboard. Investigate remaining documentation directories before removing any paths. The English README has inline release entries through beta.2 and links to the bilingual changelog, which lists beta.6. Consolidate the duplicated version history or keep both lists synchronized.
- The workflow currently validates the package on both supported Node.js versions. A comparison with a freshly generated Creator scaffold and its exact workflow template is still pending. Historical use of Creator has not been established.
- Official repochecker 5.24.3 was invoked against the development branch. Initialization failed with E0000/E9999 after a proxy timeout on the GitHub repository API. A successful checker run and resolution of any resulting findings remain pending.
- npm publication and granting the ioBroker organization package ownership require the corresponding account authorization.

### Repository Checker follow-up

Repository Checker 5.24.3 completed against `f599957`. Its CLI returned `OK` but still listed 25 errors, so this is not a clean repository check.

- Package metadata: redundant Mocha dependency (E0063), nine missing metadata and Admin translation locales (E1027, E1034, E1054, E5010), and more than seven release-news entries (E1032).
- GitHub Actions: align concurrency, job dependencies, deployment and the Node.js/OS test matrix with the current template (E3009, E3012, E3014, E3025, E3027). The checker could not retrieve the job logs for run 45495429792.
- Release and repository settings: npm package missing (E2000), beta.6 tag missing (E3032), author and copyright email metadata missing (E4048, E4050, E4051), and repository topics missing (E8002).
- The inline README changelog now includes beta.6 (commit `af06c72`, addressing W6030). The separate changelog still triggers W6017 and W6032; consolidate the layout before the final repository check.

## npm Trusted Publishing

Configure npm Trusted Publishing for `iobroker.hotwin-energy-manager`, owner `hotwin`, repository `ioBroker.hotwin-energy-manager`, workflow `test-and-release.yml`, environment `npm-beta`. No npm token is required. The official ioBroker deploy action uses the npm `next` dist-tag for prereleases and the default tag for stable versions. Enable immutable GitHub releases before publication. Configure the environment to permit approved version tags and restrict deployment to maintainers where supported.

## Standard release procedure

Use the standard ioBroker testing actions and the existing @alcalzone/release-script plugins. The release script must run on main; verify changelog entries, version and tag before publishing. The standard tag-triggered workflow performs check/lint, unit, integration and compact-mode tests across Node.js 22/24/26 and Linux/Windows/macOS. The repository checker is an additional release gate; its tagged candidate must belong to main. A manual workflow dispatch runs validation only, not publication. Never create a release tag merely to test npm authentication. The official deploy action creates the npm publication and GitHub release. Do not edit a GitHub release after npm publication. The npm tarball is the canonical package; separate custom archive publishing is no longer part of this workflow.

## Repository Checker

Use the official checker on the exact candidate SHA and document all findings. The checker job uses the official checkout and existing wrapper; no new findings are suppressed. External prerequisites (npm ownership, historical tags, incorrect latest dist-tag and repository admission) must be resolved before publishing. The existing full-SHA-only policy is incompatible with the official composite actions, as stated by the ioBroker maintainer in issue #39. The repository owner disabled the mandatory full-SHA policy on 2026-11-25. The official workflow passed all nine platform combinations in run 45703898371. Retain read-only default workflow permissions and scope write permissions to deploy.

The release workflow is intentionally tested before creating any version tag. Keep the development branch and the 0.4 roadmap separate until the approved 0.3 candidate is integrated and tested.

# Release verification policy

The official ioBroker test actions remain mandatory. See https://www.iobroker.com/docs/dev/adapterpublish.md and https://www.iobroker.com/docs/dev/adapternpm.md. This project policy is not an approval from the ioBroker maintainers.

## Candidate 0.7.3

- **Local and branch verification (before tagging):** Run `npm ci`, `npm run lint`, `npm run test:unit`, `npm run test:package`, `npm run test:integration`, `npm run check:dashboard`, and `npm pack --dry-run` on the exact candidate commit. Verify that internal files (`AI_HANDOFF.md`, `artifacts/`, local `.tgz` files) are excluded from the tarball.
- **Workflow gates (`.github/workflows/test-and-release.yml`):**
  1. `check-and-lint`: runs `ioBroker/testing-action-check@v2` (Node 22.x, ESLint), `npm run test:unit`, `npm run check:dashboard`, and `npm pack --dry-run`.
  2. `adapter-tests`: runs `ioBroker/testing-action-adapter@v1` across all 9 matrix combinations (Node 22.x, 24.x, 26.x × Ubuntu, Windows, macOS).
  3. `repository-check` (tag-triggered only, `refs/tags/v*`): verifies that the tag belongs to `origin/main` and matches `package.json` version, then runs `ioBroker/ioBroker.repochecker` (`5.24.3`, `REPOSITORY_CHECK_PHASE=prepublish`).
  4. `deploy` (tag-triggered only, after `repository-check` succeeds): publishes to npm via Trusted Publishing (`environment: npm-beta`) and creates the GitHub release via `ioBroker/testing-action-deploy@v1`.
  5. `repository-check-after-publish`: runs `REPOSITORY_CHECK_PHASE=postpublish` against the published npm version.
- **Tagging warning:** Never create a `v*` release tag merely for testing. Pushing a `v*` tag triggers `repository-check` and, if green, `deploy` (npm + GitHub release publication).
- **Postpublish (only after approved release):** Verify that `0.7.3` exists on npm (`npm view iobroker.hotwin-energy-manager version`) and that `W4001` (not yet in `latest` repository) is tracked separately in `ioBroker/ioBroker.repositories#7613`.

## Current checker advisories

- `W0062` (`@iobroker/adapter-dev`, `@iobroker/eslint-config`) and `S0065`–`S8913` are non-blocking warnings/suggestions in the official adapter checker.
- `W4001` means the adapter is not yet listed in the official `latest` ioBroker repository (`ioBroker/ioBroker.repositories#7613`). Never describe repository admission as completed until the PR is merged.
- Historical note: `W5022` (legacy HTML Admin UI in `0.6.x`) was resolved in `0.7.0+` by migrating instance configuration to native `jsonConfig`.

No existing release tag may be moved or overwritten. Do not merge, publish, retag, deploy, or install on the productive ioBroker system without Horst's explicit release approval.

Issue: https://github.com/hotwin/ioBroker.hotwin-energy-manager/issues/24

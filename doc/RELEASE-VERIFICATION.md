# Release verification policy

The official ioBroker test actions remain mandatory. See https://www.iobroker.com/docs/dev/adapterpublish.md and https://www.iobroker.com/docs/dev/adapternpm.md. This project policy is not an approval from the ioBroker maintainers.

## Candidate 0.6.2

- **Preview:** Verify the exact source SHA and package identity. A missing npm candidate and the not-yet-published release news entry are expected before publication. Preview does not authorize tagging, merging, publishing, or installation.
- **Prepublish:** Require the exact `v0.6.2` tag to identify the candidate commit, ancestry from `main`, all mandatory platform tests, and an unpublished npm candidate. The migration bootstrap is allowed only for this adapter when the stable candidate is strictly newer than the live npm `latest` and the candidate version is absent from the registry. The exact historical failed tag run #456 and the exact GitHub-tag/npm-latest mismatch may be deferred only in preview or in prepublish after the tag is verified. The exact candidate-vs-npm W2002 mismatch, missing candidate news entry, legacy migration findings, and #39/#43 review warnings are deferred only under the verified bootstrap conditions. Unknown errors, changed historical run IDs, identity mismatches, registry failures, and a candidate that is not newer than npm latest remain blocking.
- **Postpublish:** Verify the candidate exists in npm and that stable `latest` equals the candidate version. For this release that means `0.6.2`. The W4001 repository-catalog finding is treated as a separate admission step, not as proof that the adapter is already listed. A failed post-check remains a failed release verification.
- **Strict:** Do not apply migration, historical-run, or admission deferrals. The checker still reports explicit advisory items separately.

## Explicitly accepted follow-up

- W5022 is an advisory for this release: the existing HTML Admin UI remains unchanged in 0.6.2. Any jsonConfig/React migration belongs to a separately tested later release (planned 0.7.0).
- W0062 development-tooling recommendations are follow-up items; lint, unit, package, dashboard, and integration tests remain required.
- W4001 means the adapter is not yet in the latest ioBroker repository. npm publication and repository admission are separate steps. Never describe repository admission as completed until verified.

No existing release tag may be moved or overwritten. Do not merge, publish, retag, deploy, or install on the productive ioBroker system without Horst's explicit release approval.

Issue: https://github.com/hotwin/ioBroker.hotwin-energy-manager/issues/24

# ioBroker Energy Manager

[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?logo=github)](https://github.com/hotwin/ioBroker.hotwin-energy-manager)
[![npm latest](https://img.shields.io/npm/v/iobroker.hotwin-energy-manager?label=npm%20latest)](https://www.npmjs.com/package/iobroker.hotwin-energy-manager)
[![Downloads](https://img.shields.io/npm/dm/iobroker.hotwin-energy-manager?label=downloads)](https://www.npmjs.com/package/iobroker.hotwin-energy-manager)
[![Test and Release (main)](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/workflows/test-and-release.yml/badge.svg?branch=main)](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/workflows/test-and-release.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](https://github.com/hotwin/ioBroker.hotwin-energy-manager/blob/main/LICENSE)
[![GitHub issues](https://img.shields.io/github/issues/hotwin/ioBroker.hotwin-energy-manager)](https://github.com/hotwin/ioBroker.hotwin-energy-manager/issues)

**Responsible: [Böttcher Services](http://boettcher-services.duckdns.org/)** · [hotwin@gmx.net](mailto:hotwin@gmx.net)

Local electricity monitoring, tariff and cost analysis, and solar and battery readings for ioBroker.

**Release status:** See the npm version badge and GitHub releases for publication status. Official ioBroker repository admission is a separate step.

[Deutsch](doc/de/README.md) · [English setup guide](doc/en/README.md) · [Development](DEVELOPMENT.md) · [Changelog](#changelog)

**Official wiki:** [Böttcher Services – Documentation portal](https://boettcher-services.duckdns.org/wiki/) · [Hotwin Energy Manager user guide (German)](https://boettcher-services.duckdns.org/wiki/hotwin-energy-manager/)

## Features

### Energy monitoring
- Vendor-independent measurement discovery through ioBroker function enums, manual mappings and optional Shelly discovery.
- Live power, cumulative energy, independent main-meter readings, room assignments and editable device aliases.
- Expandable room/device cards, energy flow from monitored total to rooms and devices, hourly and daily consumption charts, and up to 400 daily records.
- Separate collection and market feed status, meter diagnostics and optional unassigned power when readings are valid and non-overlapping.

### Historical data and storage
- Numeric room and device history states; optional configured History, InfluxDB or SQL instance for daily totals and live measurements.
- Period comparisons for current and previous weeks, months and years, monthly archives and device comparisons using measured days.

### Costs and consumption analysis
- Recorded variable costs and priced-energy coverage, including per-device costs; unpriced energy stays unvalued.
- Monthly and annual run-rate forecasts, fixed charges, advance-payment comparisons, budget warnings, seven-day history and device rankings.
- Alternative energy-rate comparison, daily CSV export and simple investment payback from user-entered cost and annual net savings.

### Electricity prices and contracts
- [aWATTar Germany](https://www.awattar.de/), [aWATTar Austria](https://www.awattar.at/), [Energy-Charts](https://api.energy-charts.info/) bidding zones (DE-LU, AT, CH, FR, NL, BE, PL, CZ, DK1, DK2) and custom ioBroker JSON price feeds.
- Current spot and gross rates with validity intervals, feed diagnostics, tariff breakdown, cheapest available interval and contiguous two-hour window.
- Configurable net tariff components, VAT, percentage surcharge, optional energy price limits and separate fixed charges.

### Solar, battery and visualization
- Optional live PV generation, grid feed-in and battery state of charge from mapped states; monitoring only.
- Responsive Admin and optional Web dashboard in all 11 supported ioBroker languages (`en`, `de`, `es`, `fr`, `it`, `nl`, `pl`, `pt`, `ru`, `uk`, `zh-cn`), automatic light/dark theme and native `jsonConfig` configuration tabs, including optional storage settings.
- Read-only states for scripts and Blockly, plus importable VIS Classic and VIS 2 widgets.
- Optional legacy-instance migration with preview and backup.

## Screenshots

Historical UI captures of the **0.6.0-beta.8** development build on 26 November 2026 (retained as visual examples; not `0.7.3` captures). Personal labels are redacted. Forecasts remain empty until sufficient recorded data is available. Since `0.7.0`/`0.7.3`, instance settings use native `jsonConfig`, the dashboard supports all 11 ioBroker languages, and meter-overlap diagnostics include separated timestamps and uncertainty markers.

### Overview and energy flow

![Overview and energy flow](doc/screenshots/0.6.0-beta.8/overview-light.png)

### Devices grouped by room

![Devices grouped by room](doc/screenshots/0.6.0-beta.8/devices.png)

### Room overview

![Room overview](doc/screenshots/0.6.0-beta.8/rooms.png)

### Consumption statistics

![Consumption statistics](doc/screenshots/0.6.0-beta.8/consumption.png)

### Cost manager and forecasts

![Cost manager and forecasts](doc/screenshots/0.6.0-beta.8/costs.png)

### Electricity price intervals

![Electricity price intervals](doc/screenshots/0.6.0-beta.8/prices.png)

### Contract and tariff settings

![Contract and tariff settings](doc/screenshots/0.6.0-beta.8/contract.png)

### Dark mode

![Dark mode](doc/screenshots/0.6.0-beta.8/overview-dark.png)

### Version and updates

![Version and updates](doc/screenshots/0.6.0-beta.8/updates.png)

[Full gallery, including forecast details](doc/screenshots/0.6.0-beta.8/README.md)

## Installation

Requires Node.js 22+, ioBroker Admin 7.6.20+ and js-controller 7.0.7+. Measurement states must be supplied by installed device adapters.

Until the adapter is listed in an official ioBroker repository, install the published npm package from the ioBroker host:

```sh
iob url iobroker.hotwin-energy-manager
```

Once listed, install it from **Adapters** in ioBroker Admin.

**Migration warning:** the previous adapter ID was energy-manager. The new ID is hotwin-energy-manager. Existing settings and history remain in the old namespace; this version supports an [opt-in import](doc/en/README.md#import-from-a-legacy-instance). Keep the old instance and back up its data.

## Setup and data accuracy

Add measurement states, channels or devices to the Strommessung or Energy measurement function enum. Automatic discovery ignores `ReturnedEnergy` counters and aliases of those counters; they record exported energy, not consumption. Explicit manual energy mappings and exclusions take precedence. With Shelly auto-discovery enabled, a manual power-only selection can retain the native import-energy counter of the same relay, unless that counter is already selected elsewhere or assigned to the house meter. Assign rooms, configure manual sources and exclusions as needed, and enter verified contract components. Open Energy Manager in the Admin sidebar. The optional Web dashboard is available at /hotwin-energy-manager/index.html with integrated socket and WebSockets.

### Nested outlets and submeters

Under **Meters → Linked meters**, select the exact power or energy state displayed for each of the two devices. Enter one row per direct connection: for A → B → C, enter A/B and B/C, **not** A/C. Both meters must remain in Energy Manager. For 300 W at A, 200 W at B, and 100 W at C, the device views keep all three original readings and show 100 W each as their contribution. The overall total is 300 W. Separate, unrelated outlets are still added normally. The configuration is empty by default.

Individual device history and variable cost remain gross readings. Overall kWh and variable cost count the upstream reading once; room history and energy-flow charts use the residual shares where matching intervals and synchronized readings allow. Missing or inconsistent readings do not get replaced by invented values; an unavailable upstream meter is not substituted with a partially known set of children. Circles and multiple upstream assignments invalidate the affected group. New calculations apply to subsequent measurement intervals; previously recorded results are not recalculated, including earlier readings on the day the setting changes.

Consumption is calculated from cumulative meter differences after recording begins. Resets, long gaps and midnight boundaries reset the baseline. Intervals spanning a price or tariff change are recorded without cost valuation. Exclude overlapping meters to avoid double counting. Market prices may differ from your supplier's index.

## Limitations and data coverage

Forecasts need at least seven recorded days and 95% priced-energy coverage. They assume similar usage, prices and current fixed charges, and are not bills or guarantees. The alternative tariff comparison covers priced energy only; alternative fixed charges are excluded. Budget and comparison inputs are browser-local. PV and battery values require configured states; no automated hardware control is provided. See the [cost guide](doc/en/cost-manager.md).

## Development and roadmap

See [DEVELOPMENT.md](DEVELOPMENT.md) for development and release procedures.

- [Main branch integration / Developer Portal](https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/12)
- [Official Latest admission preparation](https://github.com/hotwin/ioBroker.hotwin-energy-manager/issues/10)
- [Safe migration of legacy data](https://github.com/hotwin/ioBroker.hotwin-energy-manager/issues/11)

Report bugs and suggestions via [GitHub Issues](https://github.com/hotwin/ioBroker.hotwin-energy-manager/issues) or the [ioBroker forum](https://forum.iobroker.net/topic/85923/test-adapter-energy-manager/4).

## VIS Classic and VIS 2

Import the [VIS Classic](doc/vis/energy-manager-vis-classic.json) or [VIS 2](doc/vis/energy-manager-vis-2.json) widget templates. In either editor, bind a basic value widget to an object ID such as `hotwin-energy-manager.0.todayEnergy`. The numeric states `totalPower`, `todayEnergy`, `todayCost`, `currentMarketPrice`, `currentGrossPrice` and `houseMeterEnergy` are read-only. Missing readings are empty. Add the desired unit in the widget settings.

## Changelog

### 0.7.3

- Reliable meter overlap splitting with separated timestamps (`powerTs`, `powerLc`, `powerCommTs`) and uncertainty markers for stale or unconfirmed `0 kWh` intervals.
- Complete translations in all 11 supported ioBroker languages (`en`, `de`, `es`, `fr`, `it`, `nl`, `pl`, `pt`, `ru`, `uk`, `zh-cn`) across `io-package.json` (`instanceObjects`), `admin/i18n`, and the web/admin dashboard.
- Consolidates the `0.7.2` `jsonConfig` and `js-controller >= 7.0.7` updates cleanly for `common.news`.

### 0.7.2

- Clean up `common.news` for npm release publication after `0.7.1` pre-release tag validation.

### 0.7.1

- Require `js-controller >= 7.0.7` in `io-package.json`, remove legacy HTML admin settings in favor of `jsonConfig`, and polish the topbar and light-theme quick-access layout.

### 0.7.0

- Add a native JSONConfig Admin interface that follows the ioBroker Admin light/dark theme alongside the modern Energy Manager dashboard.
- Add local energy insights without external AI: weekday vs. weekend comparison, top consumer driver detection (`topConsumers`), 1h/2h/3h/4h cheapest price windows, and `priceSignal`.
- Add a clickable full-size Energy Flow view (`#flow`) with gradient Sankey ribbons and per-device colors.
- Reduce database load with on-demand `getSnapshot` (`sendTo`) and throttled `consumption` ledger writes (flushed on day change and adapter unload).
- Support dated `tariffHistory` periods for mid-year contract, base charge, and advance changes, including overlap detection and an Admin configuration table.
- Update `@iobroker/testing` to `^6.3.4` and complete all 11 Admin translation locales.

### 0.6.4

- Consolidate all verified `0.6.2`/`0.6.3` fixes (consumption calculation, meter assignment, tariff boundaries, history reconciliation) with a clean `common.news` history for the official ioBroker Repository Checker.

### 0.6.3

- Include all verified `0.6.2` fixes, updated transitive runtime dependencies (`axios`, `cross-spawn`), and a downloadable GitHub release archive.

### 0.6.2-beta.3

- Reconcile corrected closed-day totals in compatible history backends without inserting duplicate records.
- Include the first exact timestamp when reading InfluxDB history, so a one-day repair reads and updates the existing point.
- Limit historical work to new or changed closed days and retry unconfirmed writes safely.

### 0.6.2-beta.2

Private test package; not published to npm.

- Keep native Shelly energy counters when an approved read-only power alias represents the same meter.
- Preserve the last actual reading and its tariff across cached polls and restarts. Do not assign a cost to unobserved gaps.
- Skip redundant consumption history writes when only the in-memory polling timestamp changes.
- Keep the latest valid outlet selection visible when a proposed connection would create a cycle.
- Load the existing HTML instance settings from its own schema, rather than advertising a second Admin configuration format.
- Run the development Repository Checker separately from the standard ioBroker test jobs.

### 0.6.2-beta.1

Beta candidate for 0.6.2. This test branch is not an npm release.

- Reorganize the Admin and Web dashboards and the instance settings; fix room card layout on narrow screens.
- Switch the dashboard between German and English without leaving the selected page.
- Prefer specific ioBroker room assignments and show where custom names or rooms differ, with a reset to the default.
- Refresh promptly after room changes and keep recorded room energy and costs in their original rooms.
- Use Discovergy import totals for automatic consumption, even when export or tariff counters are listed under electricity metering.
- Detect Shelly, Tuya and Zigbee2MQTT meters independently and identify meters already included in the calculation.
- Keep nested meters visible without counting their energy and costs twice in totals.
- Separate daily energy from lifetime counter readings. Show positive values below 0.01 kWh without rounding the underlying calculation, and do not display unallocated room energy as zero.
- Preserve measured energy across hour boundaries and repeated polls, and correct cost forecasts and advance balances.

### 0.6.1

- Consolidate the energy monitoring, cost, tariff, solar and battery dashboard features developed for 0.6.0.
- Add selectable History, InfluxDB and SQL storage, numeric device and room history, period comparisons and monthly archives.
- Subscribe to measurements, avoid duplicate alias measurements and redundant display writes, and preserve consumption across short day and tariff boundaries.

### 0.6.1-beta.8 (development)

- Preserves measured consumption across day and tariff boundaries.

### 0.6.1-beta.7 (development)

- Subscribes to measurements and reloads object lists when they change.

### 0.6.1-beta.6 (development)

- Fixes live writes to History.

### 0.6.1-beta.5 (development)

- Monthly archive and device comparison with usage per measured day.

### 0.6.1-beta.4 (development)

- Energy, variable costs and measured days for current and previous weeks, months and years.

### 0.6.1-beta.3 (development)

- Selectable storage instance for daily totals and live measurements.

### 0.6.1-beta.2 (development)

- Archives existing and future completed daily totals in history.0.

### 0.6.1-beta.1 (development)

- Numeric history states for devices and rooms.

### 0.6.0 (unreleased)

- Add a cost dashboard with device-level costs and price coverage, budget warnings, tariff comparisons, CSV export and an investment payback calculator.
- Select aWATTar DE/AT, supported Energy-Charts bidding zones or a custom ioBroker price feed. Inspect interval coverage, the gross tariff breakdown and the cheapest two-hour window.
- Show configured solar power, grid feed-in and battery charge in the dashboard.
- Add consumption columns, responsive device cards, consistent instance settings and importable VIS Classic and VIS 2 widgets.

### 0.6.0-beta.9 (development)

- Add numeric display states for VIS Classic and VIS 2.

### 0.6.0-beta.8 (development)

- Estimate simple payback from an investment and user-entered annual net savings.

### 0.6.0-beta.7 (development)

- Add aWATTar Austria and selectable public Energy-Charts bidding zones. Energy-Charts market data from Bundesnetzagentur / SMARD via Fraunhofer ISE, licensed CC BY 4.0. [Energy-Charts](https://api.energy-charts.info/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

### 0.6.0-beta.6 (development)

- Show market feed diagnostics and explain the active gross tariff with an itemized breakdown.

### 0.6.0-beta.5 (development)

- Select aWATTar Germany or a custom day-ahead market feed from an ioBroker JSON state. The state accepts an array or an object with a data array. Each interval uses start_timestamp and end_timestamp in Unix milliseconds and marketprice in EUR/MWh. Supply non-overlapping intervals and select a feed that matches your contract and bidding zone.

### 0.6.0-beta.4 (development)

- Apply consistent section headings and responsive field widths across all four instance settings tabs.

### 0.6.0-beta.3 (development)

- Group the native electricity tariff settings into contract, net price components and VAT.

### 0.6.0-beta.2 (development)

- Show recorded variable costs and price coverage by device. Expose consumption comparison and cheap tariff windows as read-only JSON in the energyInsights state.

### 0.6.0-beta.1 (development)

- Show the cheapest contiguous two-hour gross-price window and optionally display live solar generation, grid feed-in and battery charge from configured states.

### 0.4.0-beta.4 (development)

- Show device groups as responsive room cards with device counts and measured room power.

### 0.4.0-beta.3 (development)

- Show an explicit budget warning if forecast monthly costs exceed the target, and explain when there is insufficient data for a forecast.

### 0.4.0-beta.2 (development)

- Show recorded hourly or daily consumption as vertical columns, with gaps for unmeasured hours and the original cost totals.
- Label the spot price and gross energy rate with colored legend markers and show Berlin time on the price chart.

### 0.4.0-beta.1 (development)

- Add the Costs page with recorded variable costs, monthly and annual run-rate estimates, advance comparisons, budget, alternative energy rate, device energy ranking and daily CSV. Forecasts require sufficient recorded history and disclose price coverage. Budget and comparison inputs are browser-local.

### 0.3.0-beta.14 (development)

- Move the German guide and supporting documentation to the ioBroker documentation layout.

- Refresh dashboard design with automatic light/dark selection, theme-aware charts and a streamlined header with automatic instance selection. Organize native instance configuration into four tabs.

- Prepare official ioBroker test actions, cross-platform test matrix and Dependabot.
- Add GitHub button, project links and responsibility footer to Admin and Web dashboards, plus GitHub badges in both README files.
- Migration CLI sets its exit status instead of forcibly terminating the process (Repository Checker E5050).
- Prepare npm publication via Trusted Publishing (OIDC) and update repository links to the new name.
- The contract form explicitly distinguishes empty optional energy price limits from a real zero-price limit. Regression test for field report #23.
- The current spot and gross contract prices display their shared validity window. Expired values are hidden until a matching snapshot arrives.
- A more compact overview adds meter diagnostics, optional unassigned power, and custom device names with separate technical details. Missing consumption readings no longer appear as zero kilowatt-hours.
- The official ioBroker Repository Checker validates the exact release commit and must pass before npm publication.
- The release gate confirms the checked package name and records narrowly scoped exceptions for initial admission.
- Use the official ioBroker test-and-release workflow and Trusted Publishing; published GitHub releases remain unchanged.
- Adapter metadata keeps seven version summaries. Meter settings specify widths for all Admin screen sizes.
- Instance settings, adapter metadata and release summaries are available in nine additional languages.
- The adapter test matrix now includes Node.js 26.

### 0.3.0-beta.13 – 2026-11-25

- Local data collection and current aWATTar price availability have separate status states. Retry delays increase to up to 15 minutes after API failures.

### 0.3.0-beta.12 – 2026-11-25

- Devices appear in expandable groups by room. Quick access links to the Energy Manager web dashboard.

### 0.3.0-beta.11 – 2026-11-25

- The overview groups the main electricity meter, monitored devices, and electricity prices into three panels. The note about overlapping measurement points moved to Devices.

### 0.3.0-beta.10 – 2026-11-25

- Select the house meter's reading and current power independently in the instance settings to display them in the overview.

### 0.3.0-beta.9 – 2026-11-25

- Local consumption insights compare yesterday with recorded prior days and highlight the cheapest available tariff interval in the next 24 hours.
- Opt-in import of settings, tariff, device aliases and consumption history with preview and backup.

### 0.3.0-beta.8 – 2026-11-24

- Rename the adapter ID to `hotwin-energy-manager` to resolve the npm package name conflict.
- Configure the official ioBroker release script for version synchronization, changelog entries, and Git tags.

[Older changelog](CHANGELOG_OLD.md) · [Full bilingual release history](doc/RELEASE-HISTORY.md)

## License

Copyright (c) 2026 hotwin <hotwin@gmx.net>. MIT. See [LICENSE](LICENSE).

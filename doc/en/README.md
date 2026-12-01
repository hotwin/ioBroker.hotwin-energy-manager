# Energy Manager setup

**Official wiki:** [Böttcher Services – Documentation portal](https://boettcher-services.duckdns.org/wiki/) · [Hotwin Energy Manager user guide (German)](https://boettcher-services.duckdns.org/wiki/hotwin-energy-manager/)

The adapter ID is now `hotwin-energy-manager`. ioBroker creates a new instance for it. Existing settings and consumption history stay with the old instance.

## Installation

Until the adapter is listed in an official ioBroker repository, install the published npm package from the ioBroker host:

```sh
iob url iobroker.hotwin-energy-manager
```

Once listed, install it from **Adapters** in ioBroker Admin.

## Configuration

1. In ioBroker Admin, create a function enum called **Strommessung** or **Energy measurement**.
2. Add supported numeric measurement states, their channel, or their device. Use **W** or **kW** for live power and cumulative **Wh** or **kWh** to record consumption. Group a meter’s power and energy states under the same channel where possible.
3. Assign the devices to rooms through ioBroker room enums. Manually configured room names override the assignment. Existing Shelly meter discovery can be disabled in the instance settings.
4. Enable the Energy Manager instance and open its tab in Admin. An optional copy of the dashboard is served from `/hotwin-energy-manager/index.html` by the Web adapter. Use its integrated socket with WebSockets enabled.
5. Enter net contract components and VAT in the instance settings. Verify the components before enabling the calculated gross rate.

The adapter records energy from cumulative meter differences. Counter resets and gaps longer than three minutes establish a new baseline. Short intervals crossing midnight or an adjacent known tariff boundary are apportioned by elapsed time; estimated allocations are marked in the daily ledger. It does not reconstruct history predating installation or estimate consumption from live power. If the price slot or tariff changes between samples, the energy is counted and its cost remains unassigned. Statistics display recorded variable cost and priced energy. Monthly fixed charges and the advance are shown separately under Electricity contract. aWATTar prices are a market reference for Germany, so verify that they match the index used by your provider.

The adapter rejects duplicate readable state IDs, including aliases of the configured main meter and aliases of previously selected sources. Distinct physical meters may still overlap; explicitly exclude overlapping sub-meters or main meters in the manually configured sources to avoid double counting. Devices with ambiguous state layouts can be assigned manually. The adapter keeps up to 400 daily records in ioBroker.

Select separate main-meter states for power (W or kW) and a cumulative reading (Wh or kWh). The overview distinguishes an unconfigured meter reading from an invalid one. Enable “Show unassigned power” only when all included power meters are downstream of the main meter and do not overlap. The difference requires valid power readings no more than 60 seconds old and no more than 30 seconds apart, with no duplicate states (including ioBroker aliases).

`info.connection` indicates whether the last local collection cycle succeeded. `info.awattarAvailable` indicates whether an aWATTar spot price is available for the current interval. During an API outage, a cached price can remain available until its interval ends. Failed requests are retried after a delay of between one and 15 minutes.

### Import from a legacy instance

Starting with the beta.9 development version, the optional host command copies settings, tariff details, device aliases and recorded consumption from an installed `energy-manager` instance to an installed `hotwin-energy-manager` instance. It copies daily, hourly, device and price history when present. The renamed instance starts with a fresh meter baseline.

1. Disable both instances in ioBroker Admin and wait for them to stop. Keep the old instance installed. Use the ioBroker host account and run from the installation directory (usually `/opt/iobroker`). On a multihost system, run the migration only on the target instance's host. Keep both instances disabled and avoid concurrent configuration edits during migration.
2. Run the preview. Replace `0` on either side with the actual instance number. The output shows the fields that would change, the history on each side and any target data that would be replaced.

   ```bash
   node node_modules/iobroker.hotwin-energy-manager/lib/migrate-legacy.js --from 0 --to 0
   ```

3. Create an ioBroker backup with `iobroker backup`. To apply, run the following command. Choose a new backup filename in a private directory. The command writes a private snapshot of both instances before changing the target.

   ```bash
   node node_modules/iobroker.hotwin-energy-manager/lib/migrate-legacy.js --from 0 --to 0 --apply --backup ./energy-migration-backup.json
   ```

   If the preview reports a conflict, add `--overwrite` only if you want to replace the listed target settings and, when flagged, the target's entire history. Histories are copied as a whole. The command never changes the legacy instance or its data.

4. After a successful import, enable the new instance and check the contract, aliases and statistics in Admin. Keep the old instance and both backups until you have verified the result.

If the command reports a partial failure, leave both instances disabled and run the preview again. An already copied setting or ledger is skipped on retry. Keep the original backup and use a new backup filename for each apply. You can recover the previous installation state from the ioBroker backup. If a killed process left `iobroker-data/.hotwin-energy-manager-migration.lock` behind, remove that file only after verifying that no migration is running.

## Shelly: missing live readings

If a discovered Shelly reports 0 W or an outdated switch state despite an active load, first check its original Shelly adapter states and MQTT settings in the device web interface. For Gen2+ devices, the Shelly adapter documentation requires all RPC options, including generic status updates. Its internal MQTT broker uses port 1882 by default. Compare power, switch status and increasing energy counter values on the device and in ioBroker. See the [Shelly adapter MQTT documentation](https://github.com/iobroker-community-adapters/ioBroker.shelly/blob/master/docs/en/protocol-mqtt.md).


### Main-meter total accounting

When the unassigned-power comparison is enabled and a cumulative main-meter energy state is configured, new total energy is based on the main meter's increments, including unassigned consumption. Included devices must be downstream of that meter; a grid import meter is not a household consumption meter when solar self-consumption exists. Existing historical totals are retained. Remainder allocation requires comparable counter increments and is marked incomplete when readings are missing or incompatible. Costs are recorded only for known tariff intervals. Switching the total source establishes a new baseline.


### Consumption analysis

The additional dashboard tab covers at most ten calendar years including the current year. Daily curves use time-weighted minute averages for the last seven days; long-term profiles use 15-minute slots and power distributions use 100 W bins. Missing readings are not filled with zero. Monthly and annual consumption use available total archives. Historical power curves predating activation are not automatically imported. Changing the measurement source starts a new load analysis. The tab can be compacted or hidden in dashboard settings.


### Lower database load

Numeric live states keep the normal measurement cycle. Enable live logging for the required numeric states in ioBroker Admin using History, InfluxDB or SQL. Automatic extra live storeState logging is removed; daily backfill remains. The compatible dashboard snapshot and period states refresh once per minute; monthly archives refresh every five minutes and at startup or a day change. Unchanged own states are not checked every measurement. The full ledger remains in its existing state for now to preserve migration and backup compatibility.

The advanced analysis uses a single selector for load profile, histogram, load duration curve and seven-day power heatmap. The heatmap uses available minute averages, not estimated kWh. Collapsible diagnostics use existing data to show reading age, pending counter checks, ledger size and daily storage status.

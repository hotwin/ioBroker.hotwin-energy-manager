# Dashboard designs

This guide describes the **private `0.6.2-beta.3.design.4` preview**. It is not part of npm 0.6.1 or the separate 0.6.2 maintenance line.

Choose **Instances → Energy Manager → Dashboard design** for instance defaults. Saving instance configuration can restart the adapter. Use **Appearance** in the dashboard to override the design on the current browser without restarting the adapter. **Use instance defaults** removes those appearance and layout overrides. The advanced **Compact dashboard updates** option controls database traffic, not the dashboard layout.

The choices are ordered from oldest to newest:

1. **First dashboard (Nov 2026):** the 24 November prototype layout, with live readings instead of a JSON import.
2. **Old dashboard (0.6.1):** the direct, single-level navigation from 0.6.1 on top of current data handling.
3. **Current dashboard:** the existing grouped navigation and default layout.
4. **Web 2.0:** line icons, optional sidebar, separate tile/accent colors, and an optional compact presentation.

Light, dark and automatic background modes are independent of the design. In Web 2.0, use **Cards** or **List** on Overview and Rooms. An expanded room spans the grid row and keeps its device list underneath. The compact prices page still shows the current gross tariff when the price table is collapsed. Hourly consumption and the seven-day cost panel appear in separate rows. The browser remembers which panels, rooms and device groups are open or closed after reload.

Room groups use existing ioBroker parent room categories when available. They do not create floors, reassign devices or guess groups for ambiguous names. The old per-section **Hidden** controls are not restored in this preview. Collapsing does not affect measurement, calculation or storage.

See the [maintenance release status](../../RELEASE-0.6.2.md) and [German design guide](../de/DASHBOARD-DESIGNS.md).

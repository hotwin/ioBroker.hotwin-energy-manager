# Web 2.0 appearance preview

This is an opt-in preview. The current dashboard remains the default. The first dashboard recreates the November 24 prototype (3398110) using current live data in place of its original JSON import. Old dashboard restores the direct navigation of the 0.6.1 release, using the same updated data and calculations. Web 2.0 is a third design. Light/dark is independent of the selected design.
Set an instance-wide default in **Instances → Energy Manager → Dashboard design**.
Use **Appearance** in the dashboard for an override in just that browser, or select **Use instance defaults** to remove the override.

Select the background independently from the tiles. The tile and accent colors have separate pickers, hexadecimal values and reset buttons.
Room icons are visual only; they do not categorize devices or affect calculations. Web 2.0 can use top or side navigation and a compact layout with collapsible details. Rooms can show a grid or a list and group by real parent room categories when available. Ambiguous duplicate room names are not assigned to a guessed group.
The overview also switches between cards and a list. Disclosure states are remembered per ioBroker instance in the current browser and do not write to the adapter or change calculations.

Build the standalone form from the same dashboard markup and script:
```sh
node preview/build-web20-demo.cjs /tmp/energy-manager-web20-demo.html
```
Open it in a browser. The demo uses built-in fixtures and has no ioBroker connection. Preferences use a different key from the actual dashboard.

Local verification: unit and package suites, ESLint, Admin/Web dashboard synchronization, Chromium at 320/393/768/1366 px, instance settings save, invalid hex rejection, theme switching and persistence.

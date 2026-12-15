/* global __dirname, process */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const rooms = [
    ['Badezimmer', 8.8], ['Balkon', 0], ['Büro', 238.1], ['Flur hinten', 0],
    ['Flur vorne', 50.4], ['Gäste-WC', 103.8], ['Kinderzimmer', 2.8], ['Küche', 127.9],
    ['Schlafzimmer', 6.8], ['Wohnzimmer', 237.3], ['Ohne Raum', 0],
].map(([name, powerW]) => ({ name, powerW, devices: 1 }));
const devices = rooms.map(({ name, powerW }, i) => ({
    id: 'preview.' + i, name: name + ' · Demo', room: name, powerW,
}));
const logo = fs.readFileSync(path.join(root, 'admin/energy-manager.png')).toString('base64');
const entry = fs.readFileSync(path.join(root, 'admin/dashboard.js'), 'utf8');
if (!entry.endsWith('void connect();\n')) throw Error('Unexpected dashboard entry point');
const previewEntry = entry.replace("hotwin-energy-manager.appearance", "hotwin-energy-manager.preview.web20.appearance")
    .replace("const params = new URLSearchParams(location.search);", "const params = new URLSearchParams(location.search); if (!params.has('lang')) params.set('lang', 'de');");
const demo = previewEntry
    .replace(/void connect\(\);\n$/, `
showSnapshot({
    ts: Date.now(),
    appearance: {design: 'web20'},
    rooms: ${JSON.stringify(rooms)},
    devices: ${JSON.stringify(devices)},
    totalPower: ${rooms.reduce((sum, room) => sum + room.powerW, 0)},
});
el('status').hidden = true;
`);
const html = fs.readFileSync(path.join(root, 'admin/tab.html'), 'utf8')
    .replace('lang="en"', 'lang="de"')
    .replace('<title>Energy Manager</title>', '<title>Energy Manager – Web-2.0-Demo</title>')
    .replace(/<script defer src="dashboard\.js[^"]*"><\/script>/, '')
    .replace('src="energy-manager.png"', 'src="data:image/png;base64,' + logo + '"')
    .replace('<main>', '<main><p class="note"><strong>Demo mit Beispieldaten</strong> · Keine ioBroker-Verbindung</p>')
    .replace('</body>', () => `<script>
if (!location.hash) location.replace(location.href + '#rooms');
try {
    const url = new URL(location.href);
    if (!url.searchParams.has('lang') && url.protocol !== 'file:') {
        url.searchParams.set('lang', 'de');
        history.replaceState(null, '', url.href);
    }
} catch { /* local file */ }
${demo.replaceAll('</script', '<\\/script')}
</script></body>`);
fs.writeFileSync(process.argv[2] || '/tmp/Energy-Manager-Web-2-Demo.html', html);

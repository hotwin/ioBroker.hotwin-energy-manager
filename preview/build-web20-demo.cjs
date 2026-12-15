/* global __dirname, process */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const demoGroups = [
    ['Erdgeschoss', [['Wohnzimmer', 120], ['Küche', 95], ['Flur vorne', 20]]],
    ['1. Obergeschoss', [['Schlafzimmer', 15], ['Badezimmer', 35], ['Flur hinten', 10]]],
    ['2. Obergeschoss', [['Büro', 90], ['Gästezimmer', 20], ['Abstellraum', 5]]],
];
const rooms = demoGroups.flatMap(([label, entries], index) => entries.map(([name, powerW]) => ({
    name, powerW, devices: 1, todayEnergy: powerW * 0.006, group: { id: 'group-' + index, name: label },
})));
const devices = rooms.flatMap(({ name, powerW }, i) => {
    const count = name === 'Wohnzimmer' ? 12 : 1;
    return Array.from({length: count}, (_, index) => ({
        id: 'preview.' + i + '.' + index,
        name: name + ' · Beispieldaten zum aufgeklappten Messgerät ' + (index + 1),
        room: name, powerW: powerW / count,
    }));
});
const logo = fs.readFileSync(path.join(root, 'admin/energy-manager.png')).toString('base64');
const entry = fs.readFileSync(path.join(root, 'admin/dashboard.js'), 'utf8');
if (!entry.endsWith('void connect();\n')) throw Error('Unexpected dashboard entry point');
const previewEntry = entry.replace("hotwin-energy-manager.appearance", "hotwin-energy-manager.preview.web20.appearance")
    .replace("const params = new URLSearchParams(location.search);", "const params = new URLSearchParams(location.search); if (!params.has('lang')) params.set('lang', 'de');");
const demo = previewEntry
    .replace(/void connect\(\);\n$/, `
const now = Date.now();
const interval = Math.floor(now / 3600000) * 3600000;
const demoPrices = [28.6, 24.7, 24.1, 21.3].map((tariffCt, index) => ({
    tariffCt, marketprice: 80 + index * 6,
    start_timestamp: interval + index * 3600000,
    end_timestamp: interval + (index + 1) * 3600000,
}));
showSnapshot({
    ts: now,
    marketCt: 8,
    tariffCt: 28.6,
    prices: demoPrices,
    currentPrice: demoPrices[0],
    daily: { [dayKey(now)]: { kWh: 3.19, pricedKWh: 3.19, costEUR: 0.91 } },
    costs: { today: { costEUR: 0.91 }, month: { kWh: 85.7, variableEUR: 24.51 } },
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

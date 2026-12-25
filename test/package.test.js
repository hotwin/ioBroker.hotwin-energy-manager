'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const pkg = require('../package.json');
const io = require('../io-package.json');
test('package metadata and versions match', () => {
 assert.equal(pkg.name, 'iobroker.hotwin-energy-manager');
 assert.equal(io.common.name, 'hotwin-energy-manager');
 assert.equal(pkg.version, io.common.version);
 assert.equal(pkg.license, io.common.licenseInformation.license);
});
test('required adapter metadata exists', () => {
 for (const key of ['type','connectionType','dataSource','authors','adminUI']) assert.ok(io.common[key], key);
 assert.ok(fs.existsSync(path.join(root, 'LICENSE')));
});
test('admin config is parseable JSON', () => {
 for (const file of ['settings-schema.json']) assert.doesNotThrow(() => JSON.parse(fs.readFileSync(path.join(root,'admin',file),'utf8')));
});

test('native settings tabs preserve unique configuration fields and translated labels', () => {
 const config = JSON.parse(fs.readFileSync(path.join(root, 'admin', 'settings-schema.json'), 'utf8'));
 assert.equal(config.type, 'tabs');
 const fields = Object.values(config.items).flatMap(panel => {
  assert.equal(panel.type, 'panel');
  return Object.entries(panel.items).filter(([key, item]) => item.type !== 'header' && !key.startsWith('_')).map(([key]) => key);
 });
 assert.equal(new Set(fields).size, fields.length);
 const compactUpdates = config.items.storage.items.compactDashboardUpdates;
 for (const size of ['xs', 'sm', 'md', 'lg', 'xl']) {
  assert.ok(Number.isInteger(compactUpdates[size]) && compactUpdates[size] >= 1 && compactUpdates[size] <= 12, size);
 }
 assert.deepEqual(fields.sort(), ["advanceMonthly","autoShelly","autoTuya","autoZigbee","baseMonthly","batterySocId","compactDashboardUpdates","compareHousePower","concessionCt","contractStart","detectedMeterSelections","electricityTaxCt","energyMaxGrossCt","energyMinGrossCt","feedInPowerId","houseEnergyId","housePowerId","householdPersons","leviesCt","marketMarkupPercent","marketPriceSource","marketPriceStateId","markupCt","meterAnnual","meterDeviceNames","meterOverlaps","networkCt","provider","solarPowerId","sources","storageInstance","tariffConfigured","tariffFormula","tariffHistory","tariffName","vatPercent"]);
 for (const lang of fs.readdirSync(path.join(root, 'admin', 'i18n'))) {
  const translations = JSON.parse(fs.readFileSync(path.join(root, 'admin', 'i18n', lang, 'translations.json'), 'utf8'));
  for (const panel of Object.values(config.items)) {
   assert.ok(translations[panel.label], lang + ': ' + panel.label);
   for (const item of Object.values(panel.items)) {
    if (item.type === 'header') assert.ok(translations[item.text], lang + ': ' + item.text);
    if (['compactDashboardUpdates', 'meterOverlaps', 'meterDeviceNames', 'detectedSelections', 'tariffHistory'].includes(item.label)) {
     assert.ok(translations[item.label], lang + ': ' + item.label);
     assert.ok(translations[item.help], lang + ': ' + item.help);
     for (const column of item.items || []) assert.ok(translations[column.title], lang + ': ' + column.title);
    }
   }
  }
 }
});

test('device settings use name-based Admin pickers and explicitly load an editable draft', () => {
 const config = require('../admin/settings-schema.json').items.devices.items;
 assert.equal(io.common.messagebox, true);
 assert.equal(config._prefillMeterLinks.useNative, true);
 assert.equal(config._prefillMeterLinks.command, 'prefillMeterLinks');
 const links = require('../admin/settings-schema.json').items.meterConnections.items.meterOverlaps;
 assert.deepEqual(links.items.slice(0, 2).map(item => [item.type, item.command, item.freeSolo]), [
  ['autocompleteSendTo', 'listLinkableMeters', false], ['autocompleteSendTo', 'listLinkableMeters', false],
 ]);
 assert.equal(links.items.length, 2);
 const table = config.detectedMeterSelections;
 assert.deepEqual(table.items.map(item => item.attr), ['name', 'room', 'brand', 'enabled']);
 assert.ok(table.items.slice(0, 3).every(item => item.filter && item.readOnly));
 assert.equal(table.items[3].type, 'checkbox');
 assert.deepEqual(table.useCardFor, ['xs', 'sm']);
 const details = require('../admin/settings-schema.json').items.meterTechnical.items;
 for (const brand of ['Shelly', 'Zigbee', 'Tuya']) {
  assert.equal(config['_meterCatalog' + brand], undefined);
  assert.equal(details['_meterCatalog' + brand].type, 'textSendTo');
 }
 assert.ok(!fs.readFileSync(path.join(root, 'admin', 'tab.html'), 'utf8').includes('aliasDialog'));
});

test('all contract edits live in instance settings and use unchanged native keys', () => {
 const config = require('../admin/settings-schema.json').items.tariff.items;
 for (const key of ['provider','tariffName','contractStart','tariffFormula','baseMonthly','meterAnnual','markupCt',
  'networkCt','electricityTaxCt','concessionCt','leviesCt','vatPercent','advanceMonthly',
  'marketMarkupPercent','energyMinGrossCt','energyMaxGrossCt','tariffConfigured']) {
  assert.ok(config[key], key);
  assert.ok(Object.hasOwn(io.native, key), key);
 }
 assert.ok(!fs.readFileSync(path.join(root, 'admin', 'tab.html'), 'utf8').includes('contractForm'));
 assert.ok(!fs.readFileSync(path.join(root, 'admin', 'dashboard.js'), 'utf8').includes('extendObject'));
});

test('automatic Tuya and Zigbee inclusion both start disabled', () => {
 const config = require('../admin/settings-schema.json').items.devices.items;
 for (const key of ['autoTuya', 'autoZigbee']) {
  assert.equal(config[key].type, 'checkbox');
  assert.equal(io.native[key], false);
 }
});

test('the preview uses native JSONConfig and retains the HTML fallback unchanged', () => {
 assert.equal(io.common.adminUI.config, 'json');
 assert.equal(io.common.adminUI.tab, 'html');
 assert.equal(io.common.messagebox, true);
 const jsonConfig = JSON.parse(fs.readFileSync(path.join(root, 'admin', 'jsonConfig.json'), 'utf8'));
 const settingsSchema = JSON.parse(fs.readFileSync(path.join(root, 'admin', 'settings-schema.json'), 'utf8'));
 assert.deepEqual(jsonConfig, settingsSchema);
 assert.ok(fs.existsSync(path.join(root, 'admin', 'index.html')));
 assert.ok(fs.existsSync(path.join(root, 'admin', 'instance-settings.js')));
 assert.ok(fs.existsSync(path.join(root, 'admin', 'tab.html')));
});

test('settings footer mirrors the dashboard support destinations', () => {
 const admin = fs.readFileSync(path.join(root,'admin','index.html'),'utf8');
 const dashboard = fs.readFileSync(path.join(root,'admin','tab.html'),'utf8');
 const links = html => Array.from(
  html.split('<footer class="project-footer">')[1].split('</footer>')[0].matchAll(/href="([^"]+)"/g),
  match => match[1]);
 assert.deepEqual(links(admin), links(dashboard));
 assert.deepEqual(links(admin), [
  'https://boettcher-services.duckdns.org/',
  'https://github.com/hotwin/ioBroker.hotwin-energy-manager',
  'https://github.com/hotwin/ioBroker.hotwin-energy-manager/issues',
  'https://github.com/hotwin/ioBroker.hotwin-energy-manager/releases',
 ]);
 const web = fs.readFileSync(path.join(root,'www','index.html'),'utf8');
 assert.deepEqual(links(web), links(dashboard));
});

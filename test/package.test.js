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
 for (const file of ['jsonConfig.json']) assert.doesNotThrow(() => JSON.parse(fs.readFileSync(path.join(root,'admin',file),'utf8')));
});

test('native settings tabs preserve unique configuration fields and translated labels', () => {
 const config = JSON.parse(fs.readFileSync(path.join(root, 'admin', 'jsonConfig.json'), 'utf8'));
 assert.equal(config.type, 'tabs');
 const fields = Object.values(config.items).flatMap(panel => {
  assert.equal(panel.type, 'panel');
  return Object.entries(panel.items).filter(([, item]) => item.type !== 'header').map(([key]) => key);
 });
 assert.equal(new Set(fields).size, fields.length);
 assert.deepEqual(fields.sort(), [...["dashboardDefaultMode","dashboardView_meterSummary","dashboardView_deviceSummaryPanel","dashboardView_priceSummaryPanel","dashboardView_solarSection","dashboardView_energyInsights","dashboardView_flowPanel","dashboardView_hourPanel","dashboardView_weekCostPanel","dashboardView_priceHistoryPanel","dashboardView_deviceGroups","dashboardView_roomCards","dashboardView_statisticsPanel","dashboardView_analysisPanel","dashboardView_priceTablePanel","dashboardView_costCards","dashboardView_costProjectionPanel","dashboardView_costSevenPanel","dashboardView_energySevenPanel","dashboardView_budgetPanel","dashboardView_deviceComparisonPanel","dashboardView_paybackPanel","dashboardView_exportPanel","dashboardView_contractCards","dashboardView_contractForm","dashboardView_updatesPanel"], "advanceMonthly","autoShelly","baseMonthly","batterySocId","compareHousePower","concessionCt","contractStart","electricityTaxCt","feedInPowerId","houseEnergyId","housePowerId","housePhase1PowerId","housePhase2PowerId","housePhase3PowerId","leviesCt","marketPriceSource","marketPriceStateId","markupCt","meterAnnual","networkCt","solarPowerId","sources","storageInstance","tariffConfigured","vatPercent"].sort());
 for (const lang of fs.readdirSync(path.join(root, 'admin', 'i18n'))) {
  const translations = JSON.parse(fs.readFileSync(path.join(root, 'admin', 'i18n', lang, 'translations.json'), 'utf8'));
  for (const panel of Object.values(config.items)) {
   assert.ok(translations[panel.label], lang + ': ' + panel.label);
   for (const item of Object.values(panel.items)) {
    if (item.type === 'header') assert.ok(translations[item.text], lang + ': ' + item.text);
   if (panel === config.items.dashboard && item.type === 'select') {
    assert.ok(translations[item.label]);
    for (const option of item.options) assert.ok(translations[option.label]);
   }
   }
  }
 }
});

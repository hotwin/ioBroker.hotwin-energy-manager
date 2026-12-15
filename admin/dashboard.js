'use strict';

const translations = {
    en: {
        themePrototype: 'First dashboard (Nov 2026)',
        prototypePower: 'Monitored power',
        prototypeTariff: 'Current gross tariff',
        prototypePrices: 'Price preview',
        prototypeLiveHint: 'Historical layout with live readings and the current adapter calculations.',
        webCompact: 'Compact view',
        navigationLayout: 'Navigation',
        navTop: 'Above',
        navSide: 'Sidebar',
        roomGrouping: 'Grouping',
        roomGrouped: 'By category',
        roomFlat: 'All rooms',
        roomLayout: 'Room layout',
        overviewLayout: 'Overview layout',
        roomGrid: 'Cards',
        roomList: 'List',
        roomNoGroup: 'Without group',
        partialTotal: 'Partial reading',
        priceTable: 'Upcoming prices',
        appearance: 'Appearance',
        themeDesign: 'Design',
        themeClassic: 'Current dashboard',
        themeLegacy: 'Old dashboard (0.6.1)',
        themeInstance: 'Use instance defaults',
        themeBackground: 'Background',
        themeAuto: 'Automatic',
        themeLight: 'Light',
        themeDark: 'Dark',
        themeTile: 'Tile color',
        themeAccent: 'Accent color',
        themeHex: 'Hex code',
        themeReset: 'Reset',
        themeInvalid: 'Enter six hexadecimal digits, e.g. #F8FBFF.',
        costs: "Costs",
        costScope: "Recorded energy from included measurement points only. Actual variable costs exclude unpriced energy and fixed charges.",
        costProjection: "Cost forecast and advance payments",
        costSeven: "Variable costs · last 7 days",
        energySeven: "Energy · last 7 days",
        costBudget: "Budget and fixed-price comparison",
        costBudgetInput: "Monthly budget (€)",
        compareRate: "Alternative gross energy rate (ct/kWh)",
        budgetHint: "Comparison uses the same priced monthly energy and excludes alternative fixed charges. Inputs are stored only in this browser.",
        deviceComparison: "Device comparison",
        measuredDays: "Measured days",
        energyPerDay: "kWh per measured day",
        paybackTitle: 'Investment payback', paybackCost: 'Investment (€)', paybackSavings: 'Expected annual net savings (€)', paybackYears: 'Estimated payback', paybackNoSavings: 'Payback requires positive annual savings.', years: 'years',
        deviceEnergy: "Energy (kWh)", deviceCost: "Recorded cost (€)", devicePriceCoverage: "Price coverage",
        costExport: "Export daily data as CSV",
        costExportHint: "Export all recorded daily totals. Missing values remain empty.",
        costToday: "Recorded variable cost today",
        costMonthEnergy: "Recorded energy this month",
        costMonthVariable: "Recorded variable costs this month",
        costYearVariable: "Recorded variable costs this year",
        costFixed: "Current monthly fixed charges",
        costAdvance: "Current monthly advance",
        monthForecast: "Estimated full month",
        yearForecast: "Estimated full year at current rate",
        monthBalance: "Estimated monthly balance (+/−)",
        yearBalance: "Estimated contract-year balance (+/−)",
        monthEnergyForecast: "Estimated monthly energy",
        yearEnergyForecast: "Estimated annual energy",
        forecastHint: "Estimates use recorded days in the last 30 days, excluding today. At least seven recorded days and 95% price coverage are required for cost estimates; recorded days may be incomplete. Assumes current fixed charges and similar usage/prices, not a bill or guarantee.",
        coverageLabel: "Priced energy this month",
        sampleLabel: "Recorded sample days",
        sampleCoverage: "Sample price coverage",
        budgetBalance: "Budget remaining against forecast",
        budgetExceeded: "Projected monthly costs exceed the budget by",
        budgetNoForecast: "There is not enough data to check the budget against a monthly forecast.",
        altVariable: "Alternative variable costs on priced energy",
        altDifference: "Alternative savings (+) / extra cost (−)",
        headerSubtitle: 'Energy monitoring & electricity costs',
        houseMeter: 'Main electricity meter', measuredDevices: 'Monitored devices',
        unassignedPower: 'Unassigned power', meterUnconfigured: 'Select a cumulative Wh or kWh state in the instance settings.',
        meterMissing: 'The configured meter state was not found.',
        meterUnit: 'The configured meter state needs a Wh or kWh unit.',
        meterUnavailable: 'The configured meter has no valid reading.',
        deviceMeterStatus: {
            missing: 'No valid meter reading', resetPending: 'Possible reset: awaiting confirmation',
            spikePending: 'Meter jump: awaiting confirmation', notAccepted: 'Reading not used',
        },
        deviceTodayEnergy: 'Recorded today (kWh)', cumulativeDeviceMeter: 'Cumulative meter reading',
        deviceRoomShare: 'Share assigned to rooms today',
        currentMarket: 'Current market price', currentTariff: 'Current gross contract rate',
        priceValidity: (start, end) => `Valid from ${start} until ${end}`,
        priceAwaiting: 'Waiting for prices for the current interval.',
        insightsTitle: 'Energy insights',
        insightsWaiting: 'The comparison needs a reading from yesterday and at least three of the seven preceding days.',
        twoHourWindow: 'Cheapest two-hour window', solarHeading: 'Solar and battery',
        solarPower: 'Solar generation', feedInPower: 'Grid feed-in', batterySoc: 'Battery state of charge',
        insightsPriceMissing: 'No upcoming interval with a calculated gross rate in the next 24 hours.',
        insightsTrend: { high: 'Unusually high', low: 'Unusually low', usual: 'Within the usual range' },
        insightsCompare: (day, usage, average, count, trend) =>
            `${trend}. Recorded on ${day}: ${usage}. Average of ${count} prior days with readings: ${average}.`,
        insightsRate: (from, to, rate) => `Lowest available gross rate in the next 24 hours: ${rate} (${from} to ${to}).`,
        roomDevices: count => count === 1 ? '1 device' : count + ' devices',
        roomPower: 'Current draw', roomNoReading: 'No power reading',
        roomToday: 'Room total today', roomEarlier: 'Previously recorded use',
        roomExcluded: 'Excluded from total',
        overlapMeasured: 'Meter reading', overlapContribution: 'Counts towards total',
        overlapDownstream: parent => 'After ' + parent, overlapUpstream: 'Upstream meter',
        overlapUnavailable: 'Cannot split these readings yet', overlapInvalid: 'Check the meter links',
        overlapPartialRoom: 'Partial reading · overlapping meters cannot be split yet',
        overlapCostHint: 'Individual meters show their own readings, which can overlap. Room and household totals do not add linked meters twice.',
        energyFlow: 'Energy flow', capturedEnergy: 'Recorded energy', yesterday: 'Yesterday',
        hourlyUsage: 'Hourly consumption', weeklyCosts: 'Daily costs · last 7 days',
        priceHistory: 'Electricity price history',
        priceSpotLegend: 'Spot price', priceGrossLegend: 'Gross energy rate',
        priceChartLegend: 'Blue · spot price. Green · gross energy rate. ct/kWh.',
        flowDetail: 'Rooms and devices', chartsNoData: 'No measurements for this period.',
        flowCoverage: 'Device history is available from the start of recording in this version.',
        missingMeasurement: 'No measurement', missingPrice: 'No cost recorded',
        estimatedDistribution: '* Daily allocation estimated after a measurement gap',
        overview: 'Overview', devices: 'Devices', rooms: 'Rooms', statistics: 'Consumption statistics',
        languageLabel: 'Display language',
        navPrimary: 'Dashboard', navConsumption: 'Consumption', navDevices: 'Devices & rooms',
        navPrices: 'Prices & costs', navVersion: 'Version & updates',
        prices: 'Electricity prices', contract: 'Electricity contract', updates: 'Updates', device: 'Device',
        room: 'Room', power: 'Current power', meter: 'Meter reading', source: 'Source', market: 'Market price',
        tariff: 'Gross contract rate', today: 'Today', seven: 'Last 7 days', month: 'This month', quarter: 'This quarter',
        year: 'This year', period: 'Period', start: 'Start', end: 'End', todayEnergy: 'Consumption today',
        todayCost: 'Variable cost today', unassigned: 'Unassigned', noDevices: 'No meters discovered.',
        noPrices: 'No price data available.', noHistory: 'No consumption recorded for this period.',
        coverage: 'Totals cover the selected measurement points. Link nested meters in the instance settings to avoid double counting.',
        deviceHint: 'Add a meter, channel or device to the Strommessung enum, or configure it manually.',
        sourceNames: ['aWATTar DE', 'External ioBroker state'], sourceUntil: 'Prices through', tariffBreakdown: 'Gross rate breakdown',
        sourceStatus: { ready: 'Current interval available', noInterval: 'No current interval', missing: 'State not found', invalid: 'Invalid price JSON or intervals', unavailable: 'State unavailable', notConfigured: 'No state configured' },
        breakdownLabels: { marketCt: 'Spot price', percentageCt: 'Percentage surcharge', markupCt: 'Other surcharges', electricityTaxCt: 'Electricity tax', networkCt: 'Network charge', concessionCt: 'Concession fee', leviesCt: 'Levies', vatCt: 'VAT', limitCt: 'Price limit adjustment' },
        priceHint: 'Day-ahead market prices, before taxes and surcharges. The gross rate uses your configured contract components. Times shown in Europe/Berlin.',
        costHint: 'Variable costs cover consumption with an attributable tariff. Monthly charges are shown under Electricity contract.',
        contractWebHint: 'Edit the contract in ioBroker Admin → Instances → Energy Manager → Tariff & contract.',
        provider: 'Provider', tariffName: 'Tariff name', tariffFormula: 'Pricing formula',
        additive: 'German spot price plus fixed surcharges', awattarHourly: 'aWATTar Germany HOURLY',
        unsupported: 'Other formula (calculation unavailable)',
        baseMonthly: 'Base charge (€/month net)', meterAnnual: 'Metering (€/year net)',
        markupCt: 'Fixed provider surcharge (ct/kWh net)', networkCt: 'Grid fees (ct/kWh net)',
        electricityTaxCt: 'Electricity tax (ct/kWh net)', concessionCt: 'Concession fee (ct/kWh net)',
        leviesCt: 'Levies (ct/kWh net)', vatPercent: 'VAT (%)', advanceMonthly: 'Advance payment (€/month gross)',
        marketMarkupPercent: 'Surcharge on absolute spot price (%)',
        energyMinGrossCt: 'Minimum energy price (ct/kWh gross; blank = no limit)',
        energyMaxGrossCt: 'Maximum energy price (ct/kWh gross; blank = no limit)',
        tariffConfigured: 'Enable contract pricing (immediately if no start date is set)',
        inactive: 'Contract pricing is disabled.', incomplete: 'Required contract amounts are missing or invalid.',
        future: 'The contract has not started yet.', noMarket: 'No current market price is available.',
        fixed: 'Monthly fixed charge (gross)', extra: 'Surcharges (net)', advance: 'Monthly advance',
        contractStart: 'Contract start', ready: 'Updated', waiting: 'Waiting for the first snapshot',
        stale: 'Last available snapshot', offline: 'Disconnected', connectionError: 'Could not read ioBroker data',
        socketError: 'The ioBroker socket client could not be loaded', installed: 'Installed version',
        projectResponsible: 'Responsible:', projectChangelog: 'Changelog', projectIssues: 'Report a bug or suggest a feature', projectReleases: 'Releases',
        releases: 'View releases and changelog', excluded: 'Excluded', enum: 'Energy measurement enum',
        manual: 'Manual', shelly: 'Shelly', priced: 'priced', instance: 'ioBroker instance',
    },
    de: {
        themePrototype: 'Erstes Dashboard (Nov. 2026)',
        prototypePower: 'Erfasste Leistung',
        prototypeTariff: 'Aktueller Bruttotarif',
        prototypePrices: 'Preisvorschau',
        prototypeLiveHint: 'Historisches Layout mit Live-Messwerten und der heutigen Berechnung.',
        webCompact: 'Kompakte Ansicht',
        navigationLayout: 'Navigation',
        navTop: 'Oben',
        navSide: 'Seitenleiste',
        roomGrouping: 'Gruppierung',
        roomGrouped: 'Nach Gruppen',
        roomFlat: 'Alle Räume',
        roomLayout: 'Raumansicht',
        overviewLayout: 'Übersichtsansicht',
        roomGrid: 'Kacheln',
        roomList: 'Liste',
        roomNoGroup: 'Ohne Gruppe',
        partialTotal: 'Teilwert',
        priceTable: 'Kommende Strompreise',
        appearance: 'Darstellung',
        themeDesign: 'Design',
        themeClassic: 'Aktuelles Dashboard',
        themeLegacy: 'Altes Dashboard (0.6.1)',
        themeInstance: 'Instanzvorgabe verwenden',
        themeBackground: 'Hintergrund',
        themeAuto: 'Automatisch',
        themeLight: 'Hell',
        themeDark: 'Dunkel',
        themeTile: 'Kachelfarbe',
        themeAccent: 'Akzentfarbe',
        themeHex: 'Farbcode',
        themeReset: 'Zurücksetzen',
        themeInvalid: 'Gib sechs Hex-Zeichen ein, z. B. #F8FBFF.',
        costs: "Kosten",
        costScope: "Erfasste Energie der einbezogenen Messstellen. Die variablen Ist-Kosten enthalten weder unbewertete Energie noch Fixkosten.",
        costProjection: "Kostenprognose und Abschläge",
        costSeven: "Variable Kosten · letzte 7 Tage",
        energySeven: "Verbrauch · letzte 7 Tage",
        costBudget: "Budget und Festpreisvergleich",
        costBudgetInput: "Monatsbudget (€)",
        compareRate: "Alternativer Brutto-Arbeitspreis (ct/kWh)",
        budgetHint: "Vergleich auf Basis derselben bewerteten Monatsenergie, ohne alternative Fixkosten. Eingaben werden nur in diesem Browser gespeichert.",
        deviceComparison: "Gerätevergleich",
        measuredDays: "Messtage",
        energyPerDay: "kWh pro Messtag",
        paybackTitle: 'Amortisationsrechner', paybackCost: 'Investition (€)', paybackSavings: 'Erwartete jährliche Nettoersparnis (€)', paybackYears: 'Geschätzte Amortisationsdauer', paybackNoSavings: 'Eine Amortisation setzt eine positive jährliche Ersparnis voraus.', years: 'Jahre',
        deviceEnergy: "Verbrauch (kWh)", deviceCost: "Erfasste Kosten (€)", devicePriceCoverage: "Preisabdeckung",
        costExport: "Tagesdaten als CSV exportieren",
        costExportHint: "Export aller erfassten Tagessummen. Fehlende Werte bleiben leer.",
        costToday: "Erfasste variable Kosten heute",
        costMonthEnergy: "Erfasster Monatsverbrauch",
        costMonthVariable: "Erfasste variable Monatskosten",
        costYearVariable: "Erfasste variable Jahreskosten",
        costFixed: "Aktuelle monatliche Fixkosten",
        costAdvance: "Aktueller monatlicher Abschlag",
        monthForecast: "Prognose für vollen Monat",
        yearForecast: "Jahreshochrechnung zum aktuellen Niveau",
        monthBalance: "Prognose Monatssaldo (+/−)",
        yearBalance: "Prognose Jahressaldo (+/−)",
        monthEnergyForecast: "Prognose Monatsverbrauch",
        yearEnergyForecast: "Prognose Jahresverbrauch",
        forecastHint: "Hochrechnung aus erfassten Tagen der letzten 30 Tage, ohne den heutigen Tag. Kostenprognosen benötigen mindestens sieben erfasste Tage und 95 % Preisabdeckung. Auch erfasste Tage können unvollständig sein. Annahme: heutige Fixkosten und ähnlicher Verbrauch/Preis. Keine Abrechnung oder Garantie.",
        coverageLabel: "Bewertete Monatsenergie",
        sampleLabel: "Erfasste Tage der Stichprobe",
        sampleCoverage: "Preisabdeckung der Stichprobe",
        budgetBalance: "Restbudget gegenüber Prognose",
        budgetExceeded: "Die prognostizierten Monatskosten überschreiten das Budget um",
        budgetNoForecast: "Für den Budgetvergleich liegen noch nicht genug Daten für eine Monatsprognose vor.",
        altVariable: "Alternative variable Kosten für bewertete Energie",
        altDifference: "Alternative Ersparnis (+) / Mehrkosten (−)",
        headerSubtitle: 'Stromverbrauch, Energie und Kosten im Blick',
        houseMeter: 'Hausstromzähler', measuredDevices: 'Erfasste Geräte',
        unassignedPower: 'Nicht zugeordnete Leistung', meterUnconfigured: 'Wähle in den Instanzeinstellungen einen fortlaufenden Zählerstand in Wh oder kWh.',
        meterMissing: 'Der eingestellte Zählerdatenpunkt wurde nicht gefunden.',
        meterUnit: 'Der eingestellte Zählerdatenpunkt benötigt die Einheit Wh oder kWh.',
        meterUnavailable: 'Für den eingestellten Zähler liegt kein gültiger Messwert vor.',
        deviceMeterStatus: {
            missing: 'Kein gültiger Zählerwert', resetPending: 'Möglicher Reset: Bestätigung steht aus',
            spikePending: 'Zählersprung: Bestätigung steht aus', notAccepted: 'Zählerwert nicht übernommen',
        },
        deviceTodayEnergy: 'Heute erfasst (kWh)', cumulativeDeviceMeter: 'Zählerstand gesamt',
        deviceRoomShare: 'Raumanteil heute',
        currentMarket: 'Aktueller Börsenpreis', currentTariff: 'Aktueller Brutto-Arbeitspreis',
        priceValidity: (start, end) => `Gültig von ${start} bis ${end}`,
        priceAwaiting: 'Warte auf Preise für das laufende Intervall.',
        insightsTitle: 'Stromverbrauch im Blick',
        insightsWaiting: 'Für den Vergleich fehlen Messwerte von gestern oder von mindestens drei der sieben Tage davor.',
        twoHourWindow: 'Günstigstes Zwei-Stunden-Fenster', solarHeading: 'PV und Speicher',
        solarPower: 'PV-Erzeugung', feedInPower: 'Netzeinspeisung', batterySoc: 'Batterieladestand',
        insightsPriceMissing: 'Für die nächsten 24 Stunden ist kein kommendes Intervall mit berechnetem Brutto-Arbeitspreis verfügbar.',
        insightsTrend: { high: 'Ungewöhnlich hoch', low: 'Ungewöhnlich niedrig', usual: 'Im üblichen Bereich' },
        insightsCompare: (day, usage, average, count, trend) =>
            `${trend}. Am ${day} erfasst: ${usage}. Durchschnitt aus ${count} Vortagen mit Messwerten: ${average}.`,
        insightsRate: (from, to, rate) => `Günstigster verfügbarer Brutto-Arbeitspreis der nächsten 24 Stunden: ${rate} (${from} bis ${to}).`,
        roomDevices: count => count === 1 ? '1 Gerät' : count + ' Geräte',
        roomPower: 'Aktuelle Leistung', roomNoReading: 'Kein Leistungswert',
        roomToday: 'Raumverbrauch heute', roomEarlier: 'Früher erfasster Verbrauch',
        roomExcluded: 'Nicht in der Summe',
        overlapMeasured: 'Gemessen', overlapContribution: 'Anteil an der Summe',
        overlapDownstream: parent => 'Hinter ' + parent, overlapUpstream: 'Vorgeschaltete Messstelle',
        overlapUnavailable: 'Messwerte noch nicht aufteilbar', overlapInvalid: 'Messstellen-Zuordnung prüfen',
        overlapPartialRoom: 'Teilwert · überlappende Messwerte noch nicht aufteilbar',
        overlapCostHint: 'Einzelgeräte zeigen ihre eigenen Messwerte. Diese können sich überlappen; Raum- und Gesamtsummen zählen verknüpfte Messstellen nicht doppelt.',
        energyFlow: 'Energiefluss', capturedEnergy: 'Erfasste Energie', yesterday: 'Gestern',
        hourlyUsage: 'Stundenverbrauch', weeklyCosts: 'Tageskosten · letzte 7 Tage',
        priceHistory: 'Strompreisverlauf',
        priceSpotLegend: 'Börsenpreis', priceGrossLegend: 'Brutto-Arbeitspreis',
        priceChartLegend: 'Blau · Börsenpreis. Grün · Brutto-Arbeitspreis. ct/kWh.',
        flowDetail: 'Räume und Geräte', chartsNoData: 'Für diesen Zeitraum liegen keine Messwerte vor.',
        flowCoverage: 'Die Gerätehistorie beginnt mit der Aufzeichnung in dieser Version.',
        missingMeasurement: 'Kein Messwert', missingPrice: 'Keine Kosten erfasst',
        estimatedDistribution: '* Tagesverteilung nach Messlücke geschätzt',
        overview: 'Übersicht', devices: 'Geräte', rooms: 'Räume', statistics: 'Verbrauchsstatistik',
        languageLabel: 'Anzeigesprache',
        navPrimary: 'Dashboard', navConsumption: 'Verbrauch', navDevices: 'Geräte & Räume',
        navPrices: 'Preise & Kosten', navVersion: 'Version & Updates',
        prices: 'Strompreise', contract: 'Stromvertrag', updates: 'Updates', device: 'Gerät', room: 'Raum',
        power: 'Aktuelle Leistung', meter: 'Zählerstand', source: 'Quelle', market: 'Börsenpreis',
        tariff: 'Brutto-Arbeitspreis', today: 'Heute', seven: 'Letzte 7 Tage', month: 'Dieser Monat', quarter: 'Dieses Quartal',
        year: 'Dieses Jahr', period: 'Zeitraum', start: 'Beginn', end: 'Ende', todayEnergy: 'Verbrauch heute',
        todayCost: 'Variable Kosten heute', unassigned: 'Ohne Raum', noDevices: 'Keine Messgeräte gefunden.',
        noPrices: 'Keine Strompreise verfügbar.', noHistory: 'In diesem Zeitraum wurde kein Verbrauch erfasst.',
        coverage: 'Die Summe umfasst die ausgewählten Messpunkte. Verschachtelte Messstellen lassen sich in der Instanzkonfiguration verknüpfen, damit sie nur einmal zählen.',
        deviceHint: 'Füge einen Zähler, Kanal oder ein Gerät zur Aufzählung Strommessung hinzu oder hinterlege es manuell.',
        sourceNames: ['aWATTar DE', 'Externer ioBroker-Datenpunkt'], sourceUntil: 'Preise bis', tariffBreakdown: 'Brutto-Arbeitspreis im Detail',
        sourceStatus: { ready: 'Aktuelles Intervall verfügbar', noInterval: 'Kein aktuelles Intervall', missing: 'Datenpunkt fehlt', invalid: 'Ungültiges Preis-JSON oder ungültige Intervalle', unavailable: 'Datenpunkt nicht verfügbar', notConfigured: 'Kein Datenpunkt konfiguriert' },
        breakdownLabels: { marketCt: 'Börsenpreis', percentageCt: 'Prozentualer Aufschlag', markupCt: 'Weitere Aufschläge', electricityTaxCt: 'Stromsteuer', networkCt: 'Netzentgelt', concessionCt: 'Konzessionsabgabe', leviesCt: 'Umlagen', vatCt: 'Mehrwertsteuer', limitCt: 'Anpassung durch Preisgrenze' },
        priceHint: 'Day-Ahead-Börsenpreise vor Steuern und Aufschlägen. Der Bruttopreis basiert auf deinen hinterlegten Vertragsbestandteilen. Uhrzeit in Europe/Berlin.',
        costHint: 'Die variablen Kosten umfassen Verbrauch mit zuordenbarem Tarif. Monatliche Fixkosten stehen unter Stromvertrag.',
        contractWebHint: 'Bearbeiten unter ioBroker Admin → Instanzen → Energy Manager → Tarif & Vertrag.',
        provider: 'Anbieter', tariffName: 'Tarifname', tariffFormula: 'Preisformel',
        additive: 'Deutscher Börsenpreis plus feste Aufschläge', awattarHourly: 'aWATTar Deutschland HOURLY',
        unsupported: 'Andere Formel (Berechnung nicht verfügbar)',
        baseMonthly: 'Grundpreis (€/Monat netto)', meterAnnual: 'Messstellenbetrieb (€/Jahr netto)',
        markupCt: 'Fester Anbieteraufschlag (ct/kWh netto)', networkCt: 'Netzentgelte (ct/kWh netto)',
        electricityTaxCt: 'Stromsteuer (ct/kWh netto)', concessionCt: 'Konzessionsabgabe (ct/kWh netto)',
        leviesCt: 'Umlagen (ct/kWh netto)', vatPercent: 'MwSt. (%)', advanceMonthly: 'Abschlag (€/Monat brutto)',
        marketMarkupPercent: 'Aufschlag auf den Betrag des Börsenpreises (%)',
        energyMinGrossCt: 'Mindestpreis Energie (ct/kWh brutto; leer = keine Grenze)',
        energyMaxGrossCt: 'Höchstpreis Energie (ct/kWh brutto; leer = keine Grenze)',
        tariffConfigured: 'Tarifberechnung aktivieren (ohne Startdatum sofort)',
        inactive: 'Die Tarifberechnung ist deaktiviert.', incomplete: 'Benötigte Vertragsbeträge fehlen oder sind ungültig.',
        future: 'Der Vertrag hat noch nicht begonnen.', noMarket: 'Es liegt kein aktueller Börsenpreis vor.',
        fixed: 'Monatliche Fixkosten (brutto)', extra: 'Aufschläge (netto)', advance: 'Monatlicher Abschlag',
        contractStart: 'Vertragsbeginn', ready: 'Messstand', waiting: 'Warte auf den ersten Messstand',
        stale: 'Letzter verfügbarer Messstand', offline: 'Verbindung getrennt', connectionError: 'ioBroker-Daten konnten nicht gelesen werden',
        socketError: 'Der ioBroker-Socket-Client konnte nicht geladen werden', installed: 'Installierte Version',
        projectResponsible: 'Verantwortlich:', projectChangelog: 'Änderungsprotokoll', projectIssues: 'Fehler melden oder Verbesserung vorschlagen', projectReleases: 'Releases',
        releases: 'Versionen und Änderungsprotokoll ansehen', excluded: 'Ausgeschlossen', enum: 'Aufzählung Strommessung',
        manual: 'Manuell', shelly: 'Shelly', priced: 'bewertet', instance: 'ioBroker-Instanz',
    },
};

const el = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const adminTab = location.pathname.endsWith('/tab.html');
const dashboardGroups = [
    { label: 'overview', pages: ['overview'] },
    { label: 'navConsumption', pages: ['statistics'] },
    { label: 'navDevices', pages: ['devices', 'rooms'] },
    { label: 'navPrices', pages: ['prices', 'costs', 'contract'] },
];
const pages = [...dashboardGroups.flatMap(group => group.pages), 'updates'];
const legacyPages = ['overview', 'devices', 'rooms', 'statistics', 'prices', 'costs', 'contract', 'updates'];
const periods = ['today', 'seven', 'month', 'quarter', 'year'];
const flowPeriods = ['today', 'yesterday', 'seven', 'month', 'year'];
const hourMs = 3600000;
function resolveDashboardLanguage(requested, adminLanguage, browserLanguage) {
    return [requested, adminLanguage, browserLanguage].find(value => typeof value === 'string' && value.trim())
        ?.trim().toLowerCase().startsWith('de') ? 'de' : 'en';
}
let language = resolveDashboardLanguage(params.get('lang'), window.sysLang || window.systemLang, navigator.language);
let words = translations[language];
let snapshot;
let displayStatus = 'waiting';
let overviewDeadline;

function node(tag, value, className) {
    const item = document.createElement(tag);
    if (value != null) item.textContent = value;
    if (className) item.className = className;
    return item;
}

function format(value, unit, digits = 2) {
    if (!Number.isFinite(value)) return '–';
    if (unit === 'W' && Math.abs(value) >= 1000) return format(value / 1000, 'kW');
    return value.toLocaleString(language, { maximumFractionDigits: digits }) + ' ' + unit;
}

function dateTime(value) {
    return new Date(value).toLocaleString(language, { timeZone: 'Europe/Berlin', timeZoneName: 'short' });
}

function dayKey(value) {
    return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' }).format(value);
}

function updateStatus() {
    const stale = snapshot && Date.now() - snapshot.ts > 120000;
    const key = stale && displayStatus === 'ready' ? 'stale' : displayStatus;
    el('status').dataset.state = key;
    el('status').textContent = words[key] + (snapshot ? ' · ' + dateTime(snapshot.ts) : '');
}

function selectPage() {
    const hash = location.hash.slice(1);
    const active = pages.includes(hash) ? hash : 'overview';
    const prototype = document.documentElement.dataset?.style === 'prototype';
    const legacy = document.documentElement.dataset?.style === 'legacy';
    el('prototypeDashboard').hidden = !prototype;
    const group = dashboardGroups.find(item => item.pages.includes(active));
    const hasSubnav = !legacy && (group?.pages.length || 0) > 1;
    for (const page of pages) el(page).hidden = prototype || page !== active;
    for (const link of el('navigation').children) {
        if (legacy ? link.hash === '#' + active : link.dataset.group === group?.label) {
            link.setAttribute('aria-current', hasSubnav ? 'true' : 'page');
        }
        else link.removeAttribute('aria-current');
    }
    const subnav = el('subnavigation');
    subnav.hidden = !hasSubnav;
    subnav.setAttribute('aria-label', hasSubnav ? words[group.label] : '');
    for (const link of subnav.children) {
        link.hidden = link.dataset.group !== group?.label;
        if (link.hash === '#' + active) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
    }
    el('versionLink').hidden = prototype || legacy || active !== 'updates' && !snapshot?.version;
    if (active === 'updates') el('versionLink').setAttribute('aria-current', 'page');
    else el('versionLink').removeAttribute('aria-current');
}

const web20Icons = {
    bolt: 'M13 2 4 14h7l-1 8 10-12h-7z',
    contract: 'M5 3h10l4 4v14H5zM14 3v5h5M8 12h8m-8 4h6',
    updates: 'M20 9a8 8 0 1 0-1 8M20 3v6h-6',
    export: 'M12 3v12m-4-4 4 4 4-4M5 16v5h14v-5',
    sun: 'M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',

    home: 'm3 11 9-7 9 7M5 10v10h14V10M10 20v-6h4v6',
    chart: 'M4 20h16M7 16v-4m5 4V8m5 8V4',
    plug: 'M9 3v5m6-5v5M6 8h12v3a6 6 0 0 1-12 0V8m6 9v4',
    costs: 'M3 7l7-4h10v10l-9 8-8-8zm12 0h.01',
    bath: 'M3 12h18l-2 6H5zm3 6-1 3m13-3 1 3M5 12V6a3 3 0 0 1 6 0v1',
    balcony: 'M3 20h18V9H3zm0-6h18M8 9v11m8-11v11M7 9V4h10v5',
    office: 'M3 4h18v13H3zm9 13v4m-5 0h10',
    door: 'M5 21h14M7 21V3h10v18m-3-9h.01',
    toilet: 'M4 3h7v8H4zm2 8h14a7 7 0 0 1-7 7v3H8v-4a6 6 0 0 1-2-6',
    bed: 'M3 18v3m18-3v3M3 18h18v-6H3zm2-6V6h14v6m-7-6v6',
    kitchen: 'M4 12h16v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm-2 2h2m16 0h2M8 8c0-2 2-2 2-4m4 4c0-2 2-2 2-4',
    sofa: 'M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M5 19v2m14-2v2M5 19h14v-3a2.5 2.5 0 1 0-3-2H8a2.5 2.5 0 1 0-3 2z',
    layers: 'm12 3 9 5-9 5-9-5zm9 9-9 5-9-5m18 4-9 5-9-5',
};

function web20Icon(key) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const line = document.createElementNS(svg.namespaceURI, 'path');
    svg.classList.add('web20-icon');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    line.setAttribute('d', web20Icons[key] || web20Icons.home);
    svg.append(line);
    return svg;
}

function roomIconKey(name) {
    const keys = [
        [/gäst(e|e-)(bad|wc)|toilet|guest wc/i, 'toilet'],
        [/bad|bath/i, 'bath'], [/balkon|balcony/i, 'balcony'],
        [/büro|office/i, 'office'], [/flur|hall/i, 'door'],
        [/wc/i, 'toilet'], [/küche|kitchen/i, 'kitchen'],
        [/schlaf|kind(er)?zimmer|bedroom/i, 'bed'], [/wohnzimmer|living/i, 'sofa'],
        [/ohne raum|unassigned|no room/i, 'layers'],
    ];
    return keys.find(([pattern]) => pattern.test(name))?.[1];
}

const pageIcons = {
    overview: 'home', statistics: 'chart', navConsumption: 'chart', navDevices: 'plug', navPrices: 'costs',
    devices: 'plug', rooms: 'home', prices: 'costs', costs: 'costs', contract: 'contract', updates: 'updates',
    priceTable: 'chart', priceHistory: 'chart', energyFlow: 'bolt', hourlyUsage: 'chart', weeklyCosts: 'costs',
    costProjection: 'chart', costSeven: 'costs', energySeven: 'bolt', costBudget: 'costs',
    deviceComparison: 'plug', paybackTitle: 'chart', costExport: 'export', houseMeter: 'bolt',
    measuredDevices: 'plug', solarHeading: 'sun', insightsTitle: 'chart'
};

function dashboardLink(page, label, group) {
    const link = node('a', words[label]);
    link.href = '#' + page;
    link.dataset.group = group;
    const icon = pageIcons[label] || pageIcons[page];
    if (icon) link.prepend(web20Icon(icon));
    return link;
}

function renderDashboardNavigation() {
    const legacy = document.documentElement.dataset?.style === 'legacy';
    el('navigation').setAttribute('aria-label', words.navPrimary);
    el('navigation').replaceChildren(...(legacy
        ? legacyPages.map(page => dashboardLink(page, page))
        : dashboardGroups.map(({ label, pages }) => dashboardLink(pages[0], label, label))));
    el('subnavigation').replaceChildren(...(legacy ? [] : dashboardGroups.filter(group => group.pages.length > 1)
        .flatMap(({ label, pages }) => pages.map(page => dashboardLink(page, page, label)))));
}

function translate() {
    document.documentElement.lang = language;
    words = translations[language];
    for (const item of document.querySelectorAll('[data-text]')) item.textContent = words[item.dataset.text];
    el('dashboardLanguage').setAttribute('aria-label', words.languageLabel);
    el('languageDe').setAttribute('aria-pressed', String(language === 'de'));
    el('languageEn').setAttribute('aria-pressed', String(language === 'en'));
    renderDashboardNavigation();
    const period = el('period').value || 'today';
    el('period').replaceChildren(...periods.map(key => new Option(words[key], key)));
    el('period').value = period;
    const flowPeriod = el('flowPeriod').value || 'today';
    el('flowPeriod').replaceChildren(...flowPeriods.map(key => new Option(words[key], key)));
    el('flowPeriod').value = flowPeriod;
    selectPage();
    applyWebPresentation();
    render();
}

function cards(target, entries) {
    el(target).replaceChildren(...entries.map(([label, value, detail]) => {
        const card = node('article');
        const title = node('p', label, 'tile-heading');
        if (document.documentElement.dataset.style === 'web20') {
            title.prepend(web20Icon(unitIcon(value)));
        }
        card.append(title, node('strong', value, 'value'));
        if (detail) card.append(node('small', detail));
        return card;
    }));
}

function rows(target, records, empty, columns) {
    const result = records.map(record => {
        const row = node('tr');
        row.append(...record.map(value => {
            const cell = node('td');
            if (value instanceof Node) cell.append(value);
            else cell.textContent = value ?? '';
            return cell;
        }));
        return row;
    });
    if (!result.length) {
        const row = node('tr');
        const cell = node('td', empty);
        cell.colSpan = columns;
        row.append(cell);
        result.push(row);
    }
    target.replaceChildren(...result);
}

function periodBounds(period, now) {
    const end = new Date(dayKey(now) + 'T12:00:00Z');
    if (period === 'yesterday') end.setUTCDate(end.getUTCDate() - 1);
    const start = new Date(end);
    switch (period) {
        case 'seven': start.setUTCDate(start.getUTCDate() - 6); break;
        case 'month': start.setUTCDate(1); break;
        case 'quarter': start.setUTCMonth(Math.floor(start.getUTCMonth() / 3) * 3, 1); break;
        case 'year': start.setUTCMonth(0, 1); break;
    }
    return [start.toISOString().slice(0, 10), end.toISOString().slice(0, 10)];
}

function recordedDay(key) {
    const day = snapshot?.daily?.[key];
    if (!Number.isFinite(day?.kWh)) return null;
    const observed = day.aggregateObserved ?? Object.keys(snapshot.deviceDays?.[key] || {}).length > 0;
    return day.kWh > 0 || (day.kWh === 0 && observed) ? day : null;
}

function renderStats() {
    const now = Date.now();
    const period = el('period').value;
    const [from, through] = periodBounds(period, now);
    const days = Object.entries(snapshot?.daily || {}).filter(([key]) =>
        key >= from && key <= through && recordedDay(key)).sort();
    const total = key => days.reduce((sum, [, day]) => sum + (day[key] || 0), 0);
    const priced = total('pricedKWh');
    el('statsTotal').textContent = days.length ? [
        format(total('kWh'), 'kWh', 3),
        priced > 0 && format(total('costEUR'), '€') + ' · ' + format(priced, 'kWh', 3) + ' ' + words.priced,
    ].filter(Boolean).join(' · ') : words.noHistory;
    syncFoldReadings();
    const hours = period === 'today' || period === 'yesterday' ? hourlyPoints(through, now) : [];
    const points = hours.some(([, value]) => Number.isFinite(value))
        ? hours
        : days.map(([key, day]) => [key, day.kWh]);
    const target = el('statsBars');
    if (!points.some(([, value]) => Number.isFinite(value))) {
        target.replaceChildren(node('p', words.noHistory));
        return;
    }

    const max = Math.max(0.001, ...points.map(([, value]) => value ?? 0));
    const chart = node('ul', null, 'stats-columns');
    for (const [label, value] of points) {
        const item = node('li', null, 'stats-column');
        const measured = Number.isFinite(value);
        const description = measured ? format(value, 'kWh', 3) : words.missingMeasurement;
        const track = node('div', null, 'stats-track');
        const bar = node('span', null, 'stats-column-fill');
        bar.style.height = measured ? (value / max * 100) + '%' : '0%';
        track.append(bar);
        item.append(node('small', measured ? format(value, '', 3).trim() : '–'), track, node('small', label));
        item.title = label + ' · ' + description;
        item.setAttribute('aria-label', item.title);
        chart.append(item);
    }
    target.replaceChildren(node('small', format(max, 'kWh', 3)), chart);
}


function renderFlow(from, through) {
    const target = el('flowChart');
    const liveDevices = new Map((snapshot?.devices || []).map(device => [device.aliasKey || device.id, device]));
    const rooms = new Map();
    for (const [day, records] of Object.entries(snapshot?.deviceDays || {})) {
        if (day < from || day > through) continue;
        for (const [id, record] of Object.entries(records)) {
            const contributions = Array.isArray(record.roomParts)
                ? record.roomParts : [[record.room, record.attributed || record]];
            for (const [room, part] of contributions) {
                if (part.observed === false || !Number.isFinite(part.kWh) || part.kWh <= 0) continue;
                const devices = rooms.get(room) || new Map();
                const current = liveDevices.get(id);
                const stillHere = current && (current.room || '') === room;
                const key = stillHere ? id : null;
                const device = devices.get(key) || { name: stillHere ? current.name : words.roomEarlier, kWh: 0 };
                device.kWh += part.kWh;
                devices.set(key, device);
                rooms.set(room, devices);
            }
        }
    }
    const groups = [...rooms].map(([name, devices]) => {
        const entries = [...devices.values()].sort((a, b) => b.kWh - a.kWh);
        return { name: name || words.unassigned, devices: entries, kWh: entries.reduce((sum, item) => sum + item.kWh, 0) };
    }).sort((a, b) => b.kWh - a.kWh);
    const total = groups.reduce((sum, room) => sum + room.kWh, 0);
    if (!total) {
        target.replaceChildren(node('p', words.chartsNoData), node('p', words.flowCoverage, 'note'));
        return;
    }

    const describe = item => item.name + ' · ' + format(item.kWh, 'kWh', 3) + ' · ' + format(item.kWh / total * 100, '%', 1);
    const canvas = node('canvas');
    canvas.width = 900;
    canvas.height = Math.max(180, 44 + groups.reduce((sum, room) => sum + room.devices.length * 30, 0));
    canvas.setAttribute('aria-hidden', 'true');
    const ctx = canvas.getContext('2d');
    const deviceCount = groups.reduce((sum, room) => sum + room.devices.length, 0);
    const scale = (canvas.height - 54 - deviceCount * 16) / total;
    ctx.font = '13px system-ui';
    ctx.textBaseline = 'middle';
    const ribbon = (x1, y1, x2, y2, height, color) => {
        const mid = (x1 + x2) / 2;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.bezierCurveTo(mid, y1, mid, y2, x2, y2);
        ctx.lineTo(x2, y2 + height);
        ctx.bezierCurveTo(mid, y2 + height, mid, y1 + height, x1, y1 + height);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
    };
    const palette = ['--chart-green', '--chart-blue', '--chart-amber', '--chart-purple'].map(chartColor);
    ctx.fillStyle = chartColor('--ink');
    ctx.fillText(words.capturedEnergy + ' · ' + format(total, 'kWh', 3), 12, 15, 245);
    ctx.fillRect(15, 40, 10, total * scale);
    const detail = node('details', null, 'flow-detail');
    const list = node('ul');
    detail.append(node('summary', words.flowDetail), list);
    let sourceY = 40;
    let roomY = 40;
    let deviceY = 40;
    groups.forEach((room, index) => {
        const height = room.kWh * scale;
        const color = palette[index % palette.length];
        const roomLabelY = roomY + height / 2 + 6;
        ribbon(25, sourceY, 300, roomY, height, color + '40');
        ctx.fillStyle = color;
        ctx.fillRect(300, roomY, 10, height);
        const item = node('li', describe(room));
        const children = node('ul');
        item.append(children);
        list.append(item);
        let nextRoomY = roomY;
        for (const device of room.devices) {
            const width = device.kWh * scale;
            ribbon(310, nextRoomY, 575, deviceY, width, color + '55');
            ctx.fillStyle = color;
            ctx.fillRect(575, deviceY, 10, width);
            ctx.fillStyle = chartColor('--ink');
            ctx.fillText(describe(device), 594, deviceY + 8, 296);
            children.append(node('li', describe(device)));
            nextRoomY += width;
            deviceY += 16 + width;
        }
        ctx.fillStyle = chartColor('--ink');
        ctx.fillText(describe(room), 320, Math.min(canvas.height - 10, roomLabelY), 245);
        sourceY += height;
        roomY = deviceY;
    });
    const wrapper = node('div', null, 'flow-surface');
    wrapper.append(canvas);
    target.replaceChildren(wrapper, detail, node('p', words.flowCoverage, 'note'));
}

function renderHistoryBars(id, points, unit, missing) {
    const peak = Math.max(0.001, ...points.map(([, value]) => Math.abs(value ?? 0)));
    el(id).replaceChildren(...points.map(([label, value]) => {
        const row = node('div', null, 'history-row');
        const middle = Number.isFinite(value) ? node('progress') : node('small', missing);
        if (Number.isFinite(value)) {
            middle.max = peak;
            middle.value = Math.abs(value);
            middle.setAttribute('aria-label', label + ' · ' + format(value, unit, 3));
        }
        row.append(node('small', label), middle, node('small', format(value, unit, 3)));
        return row;
    }));
}

function renderPriceHistory(now) {
    const canvas = el('priceChart');
    const status = el('priceHistoryStatus');
    const start = now - 24 * hourMs;
    const points = (snapshot?.priceHistory || []).filter(item => item.end_timestamp > start && item.start_timestamp < now);
    canvas.hidden = !points.length;
    status.textContent = points.length ? dateTime(start) + ' – ' + dateTime(now) : words.chartsNoData;
    if (!points.length) return;
    canvas.setAttribute('aria-label', words.priceHistory + '. ' + words.priceChartLegend + ' ' + status.textContent);
    const ctx = canvas.getContext('2d');
    const values = points.flatMap(item => [item.marketprice / 10, item.tariffCt]).filter(Number.isFinite);
    const low = Math.min(0, ...values);
    const high = Math.max(low + 1, ...values);
    const x = time => 60 + (time - start) / (now - start) * (canvas.width - 75);
    const baseline = canvas.height - 33;
    const y = rate => baseline - (rate - low) / (high - low) * (baseline - 20);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = '14px system-ui';
    for (let step = 0; step <= 4; step++) {
        const rate = low + (high - low) * step / 4;
        ctx.strokeStyle = chartColor('--line');
        ctx.beginPath();
        ctx.moveTo(60, y(rate));
        ctx.lineTo(canvas.width - 15, y(rate));
        ctx.stroke();
        ctx.fillStyle = chartColor('--ink');
        ctx.fillText(format(rate, '', 1).trim(), 4, y(rate) + 4);
    }
    const clock = new Intl.DateTimeFormat(language, {
        timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    });
    const ticks = canvas.clientWidth < 520 ? 2 : 4;
    for (let step = 0; step <= ticks; step++) {
        const time = start + (now - start) * step / ticks;
        const left = x(time);
        ctx.strokeStyle = chartColor('--line');
        ctx.beginPath();
        ctx.moveTo(left, 20);
        ctx.lineTo(left, baseline + 4);
        ctx.stroke();
        ctx.textAlign = step === 0 ? 'left' : step === ticks ? 'right' : 'center';
        ctx.fillStyle = chartColor('--ink');
        ctx.fillText(clock.format(time), left, baseline + 24);
    }
    ctx.textAlign = 'left';
    for (const [color, value] of [[chartColor('--chart-blue'), item => item.marketprice / 10], [chartColor('--chart-green'), item => item.tariffCt]]) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        let previous;
        for (const item of [...points].sort((a, b) => a.start_timestamp - b.start_timestamp)) {
            const rate = value(item);
            if (!Number.isFinite(rate)) continue;
            const left = x(Math.max(start, item.start_timestamp));
            if (previous === item.start_timestamp) ctx.lineTo(left, y(rate));
            else ctx.moveTo(left, y(rate));
            ctx.lineTo(x(Math.min(now, item.end_timestamp)), y(rate));
            previous = item.end_timestamp;
        }
        ctx.stroke();
    }
}

function hourlyPoints(hourDay, now) {
    const utcMidday = Date.parse(hourDay + 'T12:00:00Z');
    const formatHour = new Intl.DateTimeFormat(language, {
        timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit', timeZoneName: 'short',
    });
    return Array.from({ length: 28 }, (_, index) => utcMidday + (index - 14) * hourMs)
        .filter(time => time <= now && dayKey(time) === hourDay)
        .map(time => [formatHour.format(time), snapshot?.hourly?.[time]]);
}

function renderOverviewCharts() {
    const now = Date.now();
    const period = el('flowPeriod').value;
    renderFlow(...periodBounds(period, now));
    const hourDay = periodBounds(period === 'yesterday' ? 'yesterday' : 'today', now)[1];
    const hours = hourlyPoints(hourDay, now);
    const [weekStart] = periodBounds('seven', now);
    const formatDay = new Intl.DateTimeFormat(language, { weekday: 'short', month: 'numeric', day: 'numeric', timeZone: 'UTC' });
    const costs = Array.from({ length: 7 }, (_, index) => {
        const date = new Date(Date.parse(weekStart + 'T12:00:00Z') + index * 86400000);
        const day = snapshot?.daily?.[date.toISOString().slice(0, 10)];
        return [formatDay.format(date), day?.pricedKWh > 0 ? day.costEUR : null];
    });
    renderHistoryBars('hourChart', hours, 'kWh', words.missingMeasurement);
    renderHistoryBars('costChart', costs, '€', words.missingPrice);
    renderPriceHistory(now);
}

function formatMeterConsumption(value) {
    if (!Number.isFinite(value)) return '–';
    const display = measured => measured.toLocaleString(language, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return value > 0 && value < 0.01 ? '< ' + display(0.01) + ' kWh' : display(value) + ' kWh';
}

function deviceEnergyReading(device, todayRecords, openCounters = new Set()) {
    const key = device.aliasKey || device.id;
    const recorded = Object.hasOwn(todayRecords, key) ? todayRecords[key] : null;
    const cell = node('div', null, 'device-energy');
    // Only accepted counter deltas are consumption. The live counter is diagnostic, not history.
    const room = device.room || '';
    const moved = Boolean(recorded && typeof recorded.room === 'string' &&
        (recorded.room !== room || recorded.roomRawParts?.some(([name]) => name !== room)));
    const localKWh = moved ? recorded.roomRawParts?.find(([name]) => name === room)?.[1] ?? 0 : recorded?.kWh;
    cell.append(node('strong', formatMeterConsumption(localKWh)));
    const localPart = moved ? recorded.roomParts?.find(([name]) => name === room)?.[1] : null;
    const attributed = moved ? (recorded?.attributed && localPart ? { ...localPart, observed: true } : null)
        : recorded?.attributed;
    if (attributed?.incomplete && (!attributed.observed || !(attributed.kWh > 0))) {
        cell.append(node('div', words.deviceRoomShare + ': ' + words.overlapUnavailable, 'note'));
    } else if (attributed?.observed && Number.isFinite(attributed.kWh)) {
        const label = words.deviceRoomShare + ': ' + formatMeterConsumption(attributed.kWh);
        cell.append(node('div', attributed.incomplete ? label + ' · ' + words.overlapUnavailable : label, 'note'));
    }

    const status = device.energyReadingStatus;
    if (Object.hasOwn(words.deviceMeterStatus, status)) {
        cell.append(node('div', words.deviceMeterStatus[status], 'note'));
    } else if (!moved && Number.isFinite(device.energyKWh) && device.energyKWh >= 0) {
        const counter = node('details', null, 'device-details');
        counter.dataset.counter = key;
        trackDisclosure(counter, 'meter', key, openCounters.has(key));
        counter.append(node('summary', words.cumulativeDeviceMeter), node('small', format(device.energyKWh, 'kWh', 3)));
        cell.append(counter);
    }
    return cell;
}

function renderDevices(devices, roomTotals, todayRecords = {}) {
    const roomByName = new Map(roomTotals.map(room => [room.name, room]));
    const target = el('deviceGroups');
    const previous = new Map([...target.querySelectorAll('.device-group')].map(group => [group.dataset.room, group]));
    const openCounters = new Set([...target.querySelectorAll('[data-counter][open]')].map(counter => counter.dataset.counter));
    const focusedCounter = document.activeElement?.closest('[data-counter]')?.dataset.counter;
    const focusedRoom = document.activeElement?.closest('#deviceGroups details')?.dataset.room;
    const rooms = new Map();
    for (const device of devices) {
        const room = device.room || '';
        if (!rooms.has(room)) rooms.set(room, []);
        rooms.get(room).push(device);
    }
    const names = [...new Set([...rooms.keys(), ...roomByName.keys()])].sort((a, b) => Number(!a) - Number(!b) || a.localeCompare(b, language));
    const groups = names.map(room => {
        const group = el('deviceGroupTemplate').content.firstElementChild.cloneNode(true);
        const members = rooms.get(room) || [];
        group.dataset.room = room;
        trackDisclosure(group, 'devices', room, previous.get(room)?.open ?? names.length === 1);
        const title = node('span', null, 'device-group-title');
        const name = node('strong', room || words.unassigned, 'tile-heading');
        if (document.documentElement.dataset.style === 'web20') name.prepend(web20Icon(roomIconKey(room || words.unassigned)));
        title.append(name, node('small', words.roomDevices(members.length)));
        const measuredRoom = roomByName.get(room);
        const power = measuredRoom?.powerW;
        const reading = node('strong', format(power, 'W'), 'device-group-reading');
        const status = node('small', measuredRoom?.overlapIncomplete ? words.overlapPartialRoom :
            Number.isFinite(power) ? words.roomPower : words.roomNoReading, 'device-group-status');
        const summary = group.querySelector('summary');
        summary.append(title, reading, status);
        if (Number.isFinite(measuredRoom?.todayEnergy)) title.append(node('small',
            words.roomToday + ': ' + formatMeterConsumption(measuredRoom.todayEnergy)));
        for (const header of group.querySelectorAll('[data-text]')) {
            header.textContent = words[header.dataset.text];
        }
        rows(group.querySelector('tbody'), members.map(device => [
            deviceLabel(device), devicePowerReading(device), deviceEnergyReading(device, todayRecords, openCounters),
            [words[device.source], device.exclude && words.excluded].filter(Boolean).join(' · '),
        ]), words.noDevices, 4);
        return group;
    });
    target.replaceChildren(...(groups.length ? groups : [node('p', words.noDevices, 'surface')]));
    const counter = focusedCounter === undefined ? null : [...target.querySelectorAll('[data-counter]')]
        .find(item => item.dataset.counter === focusedCounter);
    if (counter) counter.querySelector('summary').focus({ preventScroll: true });
    else groups.find(group => group.dataset.room === focusedRoom)?.querySelector('summary').focus({ preventScroll: true });
}

function sumRoomPower(rooms) {
    const known = rooms.filter(room => Number.isFinite(room.powerW));
    return {
        value: known.length ? known.reduce((sum, room) => sum + room.powerW, 0) : null,
        partial: known.length > 0 && (known.length !== rooms.length || rooms.some(room => room.overlapIncomplete)),
    };
}

function groupRank(name) {
    if (/^(keller|basement|untergeschoss|ug)$/i.test(name.trim())) return -1;
    if (/^(erdgeschoss|eg|ground floor)$/i.test(name.trim())) return 0;
    const floor = /^(\d+)\.?\s*(?:obergeschoss|stock|og|floor)/i.exec(name.trim());
    return floor ? Number(floor[1]) : 1000;
}

function renderRoomGroups(target, rooms, cards) {
    const web = document.documentElement.dataset.style === 'web20';
    el('roomViewControls').hidden = !web;
    const groupsExist = rooms.some(room => room.group?.id && room.group?.name);
    el('roomGroupingControl').hidden = !groupsExist;
    const grouped = web && groupsExist && webView.grouping === 'grouped';
    target.dataset.grouped = String(grouped);
    target.dataset.layout = web ? webView.rooms : 'grid';
    if (!grouped) {
        target.replaceChildren(...cards);
        return;
    }
    const previous = new Map([...target.querySelectorAll('details[data-room-group]')]
        .map(detail => [detail.dataset.roomGroup, detail.open]));
    const active = document.activeElement?.parentElement?.dataset.roomGroup;
    const byGroup = new Map();
    rooms.forEach((room, index) => {
        const group = room.group?.id && room.group?.name ? room.group : { id: '', name: words.roomNoGroup };
        if (!byGroup.has(group.id)) byGroup.set(group.id, { ...group, rooms: [], cards: [] });
        byGroup.get(group.id).rooms.push(room);
        byGroup.get(group.id).cards.push(cards[index]);
    });
    let focus;
    const details = [...byGroup.values()].sort((a, b) => Number(!a.id) - Number(!b.id) || groupRank(a.name) - groupRank(b.name) || a.name.localeCompare(b.name, language, { numeric: true }))
        .map(group => {
            const detail = node('details', null, 'web-fold');
            detail.dataset.roomGroup = group.id;
            trackDisclosure(detail, 'room-group', group.id, previous.get(group.id) ?? true);
            const summary = node('summary');
            const total = sumRoomPower(group.rooms);
            const reading = format(total.value, 'W') + (total.partial ? ' · ' + words.partialTotal : '');
            const description = node('span', null, 'fold-copy');
            description.append(node('span', group.name), node('strong', reading, 'fold-result'));
            summary.append(web20Icon('layers'), description);
            const list = node('div', null, 'room-grid');
            list.append(...group.cards);
            detail.append(summary, list);
            if (group.id === active) focus = summary;
            return detail;
        });
    target.replaceChildren(...details);
    focus?.focus({ preventScroll: true });
}

function renderRooms(rooms, devices) {
    const target = el('roomCards');
    const details = [...target.querySelectorAll('details[data-room]')];
    const openRooms = new Set(details.filter(item => item.open).map(item => item.dataset.room));
    const focusedRoom = details.find(item => item.firstElementChild === document.activeElement)?.dataset.room;
    const devicesByRoom = new Map();
    for (const device of devices) {
        const key = device.room || '';
        if (!devicesByRoom.has(key)) devicesByRoom.set(key, []);
        devicesByRoom.get(key).push(device);
    }
    if (!rooms.length) {
        renderRoomGroups(target, [], [node('p', words.noDevices, 'surface')]);
        return;
    }
    let focus;
    const cards = rooms.map(room => {
        const key = room.name || '';
        const name = !key || key === 'Ohne Raum' ? words.unassigned : key;
        const localDevices = devicesByRoom.get(key) || [];
        const compact = document.documentElement.dataset.compact === 'true' && localDevices.length > 0;
        const card = node(compact ? 'details' : 'article', null, 'room-card' + (compact ? ' compact-room' : ''));
        const header = node('div', null, 'room-heading');
        const icon = node('span', null, 'room-icon');
        icon.append(node('span', '⌂', 'classic-room-icon'), web20Icon(roomIconKey(name)));
        icon.setAttribute('aria-hidden', 'true');
        header.append(icon, node('h3', name));
        const power = node('div', null, 'room-power');
        power.append(node('strong', format(room.powerW, 'W'), 'value'),
            node('span', room.overlapIncomplete ? words.overlapPartialRoom :
                Number.isFinite(room.powerW) ? words.roomPower : words.roomNoReading));
        if (compact) {
            card.dataset.room = key;
            trackDisclosure(card, 'room', key, openRooms.has(key));
            const summary = node('summary', null, 'room-tile-summary');
            summary.setAttribute('aria-label', name + ' · ' + words.roomDevices(localDevices.length) + ' · ' + power.textContent);
            summary.append(header, power);
            card.append(summary);
            if (key === focusedRoom) focus = summary;
        } else card.append(header, power);
        if (Number.isFinite(room.todayEnergy)) card.append(node('p',
            words.roomToday + ': ' + formatMeterConsumption(room.todayEnergy), 'room-device-count'));
        if (!localDevices.length) {
            card.append(node('p', words.roomDevices(room.devices || 0), 'room-device-count'));
            return card;
        }
        const disclosure = node('details');
        disclosure.dataset.room = key;
        trackDisclosure(disclosure, 'room', key, openRooms.has(key));
        const summary = node('summary', words.roomDevices(localDevices.length));
        summary.setAttribute('aria-label', name + ' · ' + summary.textContent);
        if (!compact && key === focusedRoom) focus = summary;
        const list = node('ul', null, 'room-device-list');
        for (const device of localDevices) {
            const item = node('li');
            const label = node('span', device.name || device.id);
            if (device.exclude) label.append(node('small', words.roomExcluded));
            if (device.upstreamName) label.append(node('small', words.overlapDownstream(device.upstreamName)));
            item.append(label, device.overlapStatus ? devicePowerReading(device) :
                node('span', format(device.powerW, 'W'), 'room-device-power'));
            list.append(item);
        }
        if (compact) card.append(list);
        else {
            disclosure.append(summary, list);
            card.append(disclosure);
        }
        return card;
    });
    renderRoomGroups(target, rooms, cards);
    focus?.focus({ preventScroll: true });
}

function renderInsights(insights, now) {
    el('energyInsights').hidden = !insights;
    if (!insights) return;
    const { comparison, cheapest } = insights;
    el('insightsComparison').textContent = comparison
        ? words.insightsCompare(comparison.yesterday, format(comparison.kWh, 'kWh'),
            format(comparison.average, 'kWh'), comparison.days, words.insightsTrend[comparison.trend])
        : words.insightsWaiting;
    el('insightsPrice').textContent = cheapest && cheapest.from > now
        ? words.insightsRate(dateTime(cheapest.from), dateTime(cheapest.to), format(cheapest.rate, 'ct/kWh'))
        : words.insightsPriceMissing;
    const window = insights.cheapestTwoHours;
    el('insightsTwoHours').textContent = window && window.from > now
        ? words.twoHourWindow + ' · ' + dateTime(window.from) + ' – ' + dateTime(window.to) +
            ' · Ø ' + format(window.rate, 'ct/kWh')
        : '';

}

function renderSummary(id, metrics) {
    el(id).replaceChildren(...metrics.map(([label, value, page]) => {
        const metric = node(page ? 'a' : 'div', null, 'summary-metric');
        if (page) metric.href = '#' + page;
        const reading = node('strong', null, 'tile-value');
        const parts = /^(\S+)\s+(\S+)$/.exec(value);
        if (parts) reading.append(parts[1], ' ', node('span', parts[2], 'tile-unit'));
        else reading.textContent = value;
        if (document.documentElement.dataset.style === 'web20') metric.append(web20Icon(unitIcon(value)));
        metric.append(node('span', words[label], 'tile-label'), reading);
        return metric;
    }));
}

function renderLiveOverview(data) {
    clearTimeout(overviewDeadline);
    const now = Date.now();
    // Older adapters publish the same interval in the price list alongside the snapshot's price pair.
    const interval = data.currentPrice ?? data.prices?.find(price =>
        price.start_timestamp <= data.ts && data.ts < price.end_timestamp);
    const current = interval && interval.start_timestamp <= now && now < interval.end_timestamp;
    const currentPrice = format(current ? data.tariffCt : null, 'ct/kWh');
    const priceHeadline = el('priceHeadline');
    priceHeadline.replaceChildren(web20Icon('costs'), node('span', words.currentTariff),
        node('strong', current ? currentPrice : words.priceAwaiting));
    const validUntil = el('priceValidity');
    validUntil.textContent = current
        ? words.priceValidity(dateTime(interval.start_timestamp), dateTime(interval.end_timestamp))
        : words.priceAwaiting;
    renderSummary('priceMetrics', [
        ['currentMarket', format(current ? data.marketCt : null, 'ct/kWh'), 'prices'],
        ['currentTariff', format(current ? data.tariffCt : null, 'ct/kWh'), 'prices'],
    ]);
    const reason = current ? words[data.contract?.status] || '' : '';
    el('summaryTariffStatus').textContent = reason;
    el('summaryTariffStatus').hidden = !reason;
    const source = data.marketSource;
    const sourceInfo = el('marketSourceStatus');
    sourceInfo.textContent = source ? [
        source.name || words.sourceNames[Number(source.external)],
        words.sourceStatus[source.status === 'ready' && !current ? 'noInterval' : source.status],
        source.availableUntil > now ? words.sourceUntil + ' ' + dateTime(source.availableUntil) : '',
    ].filter(Boolean).join(' · ') : '';
    sourceInfo.hidden = !source;
    const breakdown = current && data.contract?.breakdown;
    el('tariffBreakdown').hidden = !breakdown;
    const breakdownRows = Object.entries(breakdown || {}).filter(([, value]) => Number.isFinite(value) && value !== 0);
    if (breakdown) breakdownRows.push(['total', data.tariffCt]);
    el('tariffBreakdownMetrics').replaceChildren(...breakdownRows.map(([key, value]) => {
        const row = node('div', null, key === 'total' ? 'tariff-breakdown-total' : '');
        row.append(node('dt', key === 'total' ? words.currentTariff : words.breakdownLabels[key]),
            node('dd', format(value, '', 3).trim()));
        return row;
    }));
    const meter = data.houseMeter;
    const meterReason = {
        unconfigured: words.meterUnconfigured, missing: words.meterMissing,
        unit: words.meterUnit, unavailable: words.meterUnavailable,
    }[meter?.energyStatus];
    const meterStatus = el('meterStatus');
    meterStatus.textContent = meterReason || '';
    meterStatus.hidden = !meterReason;
    el('meterSummary').hidden = !meter;
    const freshPower = Number.isFinite(meter?.unassignedUntil) && now < meter.unassignedUntil;
    renderSummary('meterMetrics', [
        ...(meter?.powerW !== undefined ? [['power', format(meter.powerW, 'W')]] : []),
        ['meter', format(meter?.energyKWh, 'kWh', 3)],
        ...(freshPower ? [['unassignedPower', format(meter.unassignedW, 'W')]] : []),
    ]);
    renderInsights(data.insights, now);
    const nextChange = Math.min(...[current && interval.end_timestamp, meter?.unassignedUntil,
        data.insights?.cheapest?.from, data.insights?.cheapestTwoHours?.from].filter(time => Number.isFinite(time) && time > now));
    if (Number.isFinite(nextChange)) overviewDeadline = setTimeout(() => renderLiveOverview(data), nextChange - now);
}

function costInput(id) {
    const input = el(id);
    return input.value.trim() && Number.isFinite(input.valueAsNumber) && input.valueAsNumber >= 0 && input.validity.valid
        ? input.valueAsNumber : null;
}

function renderPayback() {
    const cost = costInput('paybackCost');
    const savings = costInput('paybackSavings');
    const result = el('paybackResult');
    if (cost === null || savings === null) {
        result.textContent = '';
    } else if (savings === 0) {
        result.textContent = words.paybackNoSavings;
    } else {
        result.textContent = words.paybackYears + ': ' + format(cost / savings, words.years, 1);
    }
}

for (const id of ['paybackCost', 'paybackSavings']) {
    el(id).addEventListener('input', renderPayback);
}

function renderCostBudget(costs) {
    const budget = costInput('costBudgetInput');
    const alternative = costInput('compareRate');
    const month = costs?.month;
    const altCost = alternative !== null && month?.pricedKWh > 0 ? alternative * month.pricedKWh / 100 : null;
    const diff = altCost !== null && Number.isFinite(month?.variableEUR) ? month.variableEUR - altCost : null;
    const balance = budget !== null && Number.isFinite(costs?.monthForecast) ? budget - costs.monthForecast : null;
    const message = el('costBudgetStatus');
    message.classList.toggle('budget-exceeded', balance !== null && balance < 0);
    message.textContent = budget === null ? '' : balance === null ? words.budgetNoForecast :
        balance < 0 ? words.budgetExceeded + ' ' + format(-balance, '€') + '.' : '';
    message.hidden = !message.textContent;
    cards('costBudgetCards', [
        [words.budgetBalance, format(balance, '€')],
        [words.altVariable, format(altCost, '€')],
        [words.altDifference, format(diff, '€')],
    ]);
}

function formatDeviceCost(value) {
    if (Number.isFinite(value) && value !== 0 && Math.abs(value) < 0.005) {
        return (value < 0 ? '−' : '') + '< ' + format(0.01, '€');
    }
    return format(value, '€');
}

function formatPriceCoverage(value) {
    return value > 0 && value < 0.05 ? '< ' + format(0.1, '%', 1) : format(value, '%', 1);
}

function renderCostDevices() {
    const select = el('costDevicePeriod');
    const selected = select.value || 'month';
    const archive = snapshot?.monthlyArchive || {};
    const months = Object.keys(archive).sort().reverse();
    const monthFormat = new Intl.DateTimeFormat(document.documentElement.lang, {
        month: 'long', year: 'numeric', timeZone: 'UTC',
    });
    select.replaceChildren(...['today', 'seven', 'month', 'year'].map(key => new Option(words[key], key)),
        ...months.map(month => new Option(monthFormat.format(new Date(month + '-01T12:00:00Z')), month)));
    select.value = months.includes(selected) || ['today', 'seven', 'month', 'year'].includes(selected) ? selected : 'month';
    const average = (energy, days) => format(days > 0 ? energy / days : null, 'kWh', 3);
    if (archive[select.value]) {
        rows(el('costDeviceRows'), [...archive[select.value]].sort((a, b) => b.energy - a.energy)
            .map(item => [item.name, format(item.energy, 'kWh', 3), formatDeviceCost(item.cost),
                item.measuredDays, average(item.energy, item.measuredDays), formatPriceCoverage(item.coverage)]), words.noHistory, 6);
        return;
    }
    const [from, through] = periodBounds(select.value, Date.now());
    const totals = new Map();
    const names = new Map((snapshot?.devices || []).map(device => [device.aliasKey || device.id, device.name]));
    for (const [day, devices] of Object.entries(snapshot?.deviceDays || {})) {
        if (day < from || day > through) continue;
        for (const [id, value] of Object.entries(devices)) {
            if (!Number.isFinite(value.kWh)) continue;
            const old = totals.get(id);
            totals.set(id, {
                name: names.get(id) || value.name || id,
                kWh: (old?.kWh || 0) + value.kWh,
                measuredDays: (old?.measuredDays || 0) + 1,
                pricedKWh: (old?.pricedKWh || 0) + (value.pricedKWh || 0),
                costEUR: (old?.costEUR || 0) + (value.costEUR || 0),
            });
        }
    }
    rows(el('costDeviceRows'), [...totals.values()].sort((a, b) => b.kWh - a.kWh)
        .map(item => [item.name, format(item.kWh, 'kWh', 3),
            formatDeviceCost(item.pricedKWh > 0 ? item.costEUR : null),
            item.measuredDays, average(item.kWh, item.measuredDays),
            formatPriceCoverage(item.kWh > 0 ? item.pricedKWh / item.kWh * 100 : null)]), words.noHistory, 6);
}

function renderCosts() {
    renderPayback();
    const costs = snapshot?.costs;
    const month = costs?.month;
    const sample = costs?.sample;
    el('costHeadline').textContent = Number.isFinite(costs?.today?.costEUR)
        ? words.costToday + ': ' + format(costs.today.costEUR, '€') : '';
    cards('costCards', [
        [words.costToday, format(costs?.today?.costEUR, '€')],
        [words.costMonthEnergy, format(month?.kWh, 'kWh', 3)],
        [words.costMonthVariable, format(month?.variableEUR, '€')],
        [words.costYearVariable, format(costs?.year?.variableEUR, '€')],
        [words.costFixed, format(costs?.fixedMonthly, '€')],
        [words.costAdvance, format(costs?.advanceMonthly, '€')],
    ]);
    const seven = costs?.seven || [];
    const estimated = day => snapshot?.daily?.[day]?.estimatedKWh > 0;
    el('costCoverage').textContent = [
        words.coverageLabel + ': ' + format(Number.isFinite(month?.coverage) ? month.coverage * 100 : null, '%', 1),
        words.sampleLabel + ': ' + (sample?.days ?? '–'),
        words.sampleCoverage + ': ' + format(Number.isFinite(sample?.coverage) ? sample.coverage * 100 : null, '%', 1),
        ...(seven.some(item => estimated(item.day)) ? [words.estimatedDistribution] : []),
    ].join(' · ');
    cards('costForecastCards', [
        [words.monthForecast, format(costs?.monthForecast, '€')],
        [words.yearForecast, format(costs?.yearForecast, '€')],
        [words.monthBalance, format(costs?.monthBalance, '€')],
        [words.yearBalance, format(costs?.annualBalance, '€')],
        [words.monthEnergyForecast, format(costs?.monthEnergyForecast, 'kWh', 1)],
        [words.yearEnergyForecast, format(costs?.annualEnergyForecast, 'kWh', 1)],
    ]);
    renderHistoryBars('costSevenBars', seven.map(item => [item.day, item.costEUR]), '€', words.missingPrice);
    renderHistoryBars('energySevenBars', seven.map(item => [item.day + (estimated(item.day) ? ' *' : ''), item.kWh]), 'kWh', words.missingMeasurement);
    renderCostBudget(costs);
    renderCostDevices();
    el('costExport').disabled = !snapshot || !Object.keys(snapshot.daily || {}).length;
}

function restoreCostInputs() {
    for (const id of ['costBudgetInput', 'compareRate']) {
        el(id).value = '';
        try { el(id).value = localStorage.getItem('hotwin-energy-manager.' + selectedInstance + '.' + id) || ''; } catch { /* optional storage */ }
    }
}

for (const id of ['costBudgetInput', 'compareRate']) {
    el(id).addEventListener('input', () => {
        try { localStorage.setItem('hotwin-energy-manager.' + selectedInstance + '.' + id, costInput(id) ?? ''); } catch { /* optional storage */ }
        renderCostBudget(snapshot?.costs);
    });
}
el('costDevicePeriod').addEventListener('change', renderCostDevices);
el('costExport').addEventListener('click', () => {
    const values = Object.keys(snapshot?.daily || {}).sort().filter(day => /^\d{4}-\d{2}-\d{2}$/.test(day)).map(day => {
        const item = recordedDay(day);
        const priced = item && Number.isFinite(item.pricedKWh) && item.pricedKWh > 0;
        return [day, item?.kWh ?? '', priced ? item.pricedKWh : '', priced && Number.isFinite(item.costEUR) ? item.costEUR : ''].join(',');
    });
    const blob = new Blob(['date,kWh,pricedKWh,variableEUR\n' + values.join('\n') + '\n'], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = node('a');
    link.href = url;
    link.download = 'energy-manager-daily.csv';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
});

function renderPrototype(data) {
    clearTimeout(overviewDeadline);
    const now = Date.now();
    const prices = (data.prices || []).filter(price => price.end_timestamp > now).slice(0, 96);
    const interval = data.currentPrice || prices.find(price => price.start_timestamp <= now);
    const current = interval && interval.start_timestamp <= now && now < interval.end_timestamp;
    el('prototypePower').textContent = format(data.totalPower, 'W');
    el('prototypeMarket').textContent = format(current ? data.marketCt : null, 'ct/kWh');
    el('prototypeTariff').textContent = format(current ? data.tariffCt : null, 'ct/kWh');
    rows(el('prototypeDevices'), (data.devices || []).map(device => [
        device.name || device.id, devicePowerReading(device), format(device.energyKWh, 'kWh', 3),
    ]), words.noDevices, 3);
    el('prototypePrices').replaceChildren(...(prices.length ? prices.map(price => node('p',
        dateTime(price.start_timestamp) + ' · ' + format(price.marketprice / 10, 'ct/kWh'))) : [node('p', words.noPrices)]));
    if (current) overviewDeadline = setTimeout(() => renderPrototype(data), interval.end_timestamp - now);
}

function render() {
    const data = snapshot || {};
    if (document.documentElement.dataset.style === 'prototype') {
        updateStatus();
        renderPrototype(data);
        return;
    }
    el('solarSection').hidden = !data.solar;
    cards('solarCards', [
        [words.solarPower, format(data.solar?.solarW, 'W')],
        [words.feedInPower, format(data.solar?.feedInW, 'W')],
        [words.batterySoc, format(data.solar?.batterySoc, '%')],
    ]);
    const todayKey = dayKey(Date.now());
    const today = recordedDay(todayKey);
    updateStatus();
    renderLiveOverview(data);
    renderSummary('deviceMetrics', [
        ['power', format(data.totalPower, 'W'), 'devices'],
        ['todayEnergy', format(today?.kWh, 'kWh', 3), 'statistics'],
        ['todayCost', format(today?.pricedKWh > 0 ? today.costEUR : null, '€'), 'statistics'],
    ]);
    renderDevices(data.devices || [], data.rooms || [], data.deviceDays?.[todayKey]);
    renderRooms(data.rooms || [], data.devices || []);
    rows(el('priceRows'), (data.prices || []).filter(price => price.end_timestamp > Date.now()).map(price => [
        dateTime(price.start_timestamp), dateTime(price.end_timestamp), format(price.marketprice / 10, 'ct/kWh'),
        format(price.tariffCt, 'ct/kWh'),
    ]), words.noPrices, 4);
    const contract = data.contract || {};
    const reason = words[contract.status] || '';
    el('tariffStatus').textContent = reason;
    cards('contractCards', [
        [words.fixed, format(contract.fixedMonthlyGross, '€')],
        [words.extra, format(contract.extraCt, 'ct/kWh')],
        [words.advance, format(contract.advanceMonthly, '€')],
        [words.contractStart, contract.start || '–'],
    ]);
    el('installed').textContent = words.installed + ' · ' + (data.version || '–');
    el('versionLink').hidden = document.documentElement.dataset.style === 'legacy' ||
        location.hash !== '#updates' && !data.version;
    renderStats();
    renderCosts();
    syncFoldReadings();
    renderOverviewCharts();
}

el('flowPeriod').addEventListener('change', renderOverviewCharts);

const given = params.get('instance') ?? [...params.keys()].find(key => /^\d+$/.test(key));
let selectedInstance = /^\d+$/.test(given) ? given : '0';
let socket;
let stateId;
let connected = false;
let subscribed = false;
let lastAccessToken;

function devicePowerReading(device) {
    if (!device.overlapStatus) return format(device.powerW, 'W');
    const card = node('span', null, 'meter-split');
    const raw = node('span', null, 'meter-split-line');
    raw.append(node('small', words.overlapMeasured), node('strong', format(device.powerW, 'W')));
    card.append(raw);
    if (device.overlapStatus === 'active') {
        const part = node('span', null, 'meter-split-line meter-split-net');
        part.append(node('small', words.overlapContribution), node('strong', format(device.contributionW, 'W')));
        card.append(part);
    } else {
        card.append(node('small', device.overlapStatus === 'invalid' ? words.overlapInvalid :
            words.overlapUnavailable, 'meter-split-warning'));
    }
    return card;
}

function deviceLabel(device) {
    const container = node('div', null, 'device-name');
    const label = node('span', device.name || device.id);
    container.append(label);
    if (device.upstreamName || device.overlapStatus === 'active') {
        container.append(node('small', device.upstreamName ? words.overlapDownstream(device.upstreamName) :
            words.overlapUpstream, 'meter-link-badge'));
    }
    const source = [device.technicalName || device.originalName,
        [device.powerId, device.powerUnit].filter(Boolean).join(' · '), device.meterId].filter(Boolean);
    if (source.length) {
        const details = node('details', null, 'device-details');
        details.append(node('summary', words.source), ...source.map(text => node('small', text)));
        container.append(details);
    }
    return container;
}

let lastSnapshotReceivedAt = 0;
let snapshotBase;
let queuedDelta;

function materializeSnapshot(base, frame) {
    if (!base || base.ts !== frame?.baseTs || !(frame.live?.ts > base.ts)) return null;
    const merged = { ...frame.live };
    const isRecord = value => Boolean(value && typeof value === 'object' && !Array.isArray(value));
    for (const key of ['daily', 'deviceDays', 'hourly']) {
        const part = frame.delta?.[key];
        if (!isRecord(base[key]) || !isRecord(part?.replace) || !Array.isArray(part.remove) ||
            part.remove.some(item => typeof item !== 'string')) return null;
        merged[key] = { ...base[key], ...part.replace };
        for (const item of part.remove) delete merged[key][item];
    }
    return merged;
}

function readSnapshotValue(state) {
    return typeof state?.val === 'string' ? JSON.parse(state.val) : state?.val;
}

function showSnapshot(data) {
    if (snapshot && data.ts < snapshot.ts) return;
    lastSnapshotReceivedAt = Date.now();
    if (snapshot && data.ts === snapshot.ts && displayStatus === 'ready') return;
    snapshot = data;
    readInstanceAppearance(data.appearance);
    displayStatus = 'ready';
    render();
}

function accept(state) {
    try {
        const data = readSnapshotValue(state);
        if (!Number.isFinite(data?.ts)) throw Error('Missing snapshot');
        if (snapshotBase && data.ts < snapshotBase.ts) return;
        snapshotBase = data;
        const merged = materializeSnapshot(data, queuedDelta);
        if (queuedDelta && queuedDelta.baseTs <= data.ts) queuedDelta = null;
        showSnapshot(merged ?? data);
    } catch {
        if (!snapshot) {
            displayStatus = 'waiting';
            render();
        }
    }
}

function acceptLive(state) {
    try {
        const frame = readSnapshotValue(state);
        if (!Number.isFinite(frame?.baseTs) || !Number.isFinite(frame.live?.ts) || frame.live.ts <= frame.baseTs ||
            snapshot && frame.live.ts < snapshot.ts || snapshotBase && frame.baseTs < snapshotBase.ts) return;
        const merged = materializeSnapshot(snapshotBase, frame);
        if (merged) {
            showSnapshot(merged);
        } else if ((!snapshotBase || frame.baseTs > snapshotBase.ts) &&
            (!queuedDelta || frame.live.ts > queuedDelta.live.ts)) {
            queuedDelta = frame;
        }
    } catch {
        // A missing or malformed optional update cannot replace the last valid full snapshot.
    }
}

function read() {
    const requested = stateId;
    socket.emit('getState', requested, (error, state) => {
        if (!connected || stateId !== requested) return;
        if (error) {
            displayStatus = 'connectionError';
            updateStatus();
        } else accept(state);
    });
    socket.emit('getState', requested + 'Live', (error, state) => {
        if (!error && connected && stateId === requested) acceptLive(state);
    });
}

function selectInstance() {
    restoreCostInputs();
    el('roomCards').replaceChildren();
    if (subscribed) {
        socket.emit('unsubscribe', stateId);
        socket.emit('unsubscribe', stateId + 'Live');
    }
    stateId = 'hotwin-energy-manager.' + selectedInstance + '.snapshot';
    subscribed = false;
    snapshot = null;
    restoreAppearance();
    snapshotBase = null;
    queuedDelta = null;
    lastSnapshotReceivedAt = 0;
    displayStatus = 'waiting';
    render();
    if (connected) {
        subscribe();
    }
}

function subscribe() {
    socket.emit('subscribe', stateId);
    socket.emit('subscribe', stateId + 'Live');
    subscribed = true;
    read();
}

function onConnect() {
    if (connected) return;
    connected = true;
    subscribe();
    if (adminTab) {
        socket.emit('getObjectView', 'system', 'instance', {
            startkey: 'system.adapter.hotwin-energy-manager.', endkey: 'system.adapter.hotwin-energy-manager.\u9999',
        }, (error, view) => {
            if (error || !view?.rows?.length) return;
            const instances = view.rows.map(row => row.id?.split('.').at(-1)).filter(id => /^\d+$/.test(id));
            if (!/^\d+$/.test(given) && instances.length && !instances.includes(selectedInstance)) {
                selectedInstance = instances.sort((a, b) => Number(a) - Number(b))[0];
                selectInstance();
            }
        });
    }
}

function syncAdminSession(force = false) {
    // The enclosing Admin owns renewal. Forward its current access token only
    // to the same-origin Admin socket so the session can stay active.
    try {
        const value = window.sessionStorage.getItem('iob_tokens') || window.localStorage.getItem('iob_tokens');
        const [, , token, expires] = (value || '').split(';');
        if (!token || !(Date.parse(expires) > Date.now()) || !force && token === lastAccessToken) return;
        socket.emit('updateTokenExpiration', token, (error, accepted) => {
            if (!error && accepted) lastAccessToken = token;
        });
    } catch {
        // Without storage, the socket can still use its same-origin session cookie.
    }
}

function script(url) {
    return new Promise((resolve, reject) => {
        const element = node('script');
        element.src = url;
        element.onload = resolve;
        element.onerror = reject;
        document.head.append(element);
    });
}

async function connect() {
    try {
        if (adminTab) await script('../../_socket/info.js').catch(() => {});
        language = resolveDashboardLanguage(params.get('lang'), window.sysLang || window.systemLang, navigator.language);
        translate();
        await script(adminTab ? '../../lib/js/socket.io.js' : '../socket.io/socket.io.js');
        const base = new URL(adminTab ? '../../' : '../', location.href);
        const options = { path: base.pathname + 'socket.io', query: 'ws=true', name: 'hotwin-energy-manager' };
        if (!adminTab) options.transports = ['websocket'];
        const client = window.io || window.iob;
        socket = client.connect ? client.connect(base.origin + (window.socketPath || ''), options) : client(base.origin, options);
        socket.on('stateChange', (id, state) => {
            if (!connected) return;
            if (id === stateId) accept(state);
            else if (id === stateId + 'Live') acceptLive(state);
        });
        socket.on('disconnect', () => {
            connected = false;
            subscribed = false;
            lastAccessToken = undefined;
            displayStatus = 'offline';
            updateStatus();
        });
        socket.on('connect_error', () => { displayStatus = 'connectionError'; updateStatus(); });
        const authenticate = () => {
            if (adminTab) {
                socket.emit('authenticate', ok => {
                    if (ok === true) onConnect();
                    else { displayStatus = 'connectionError'; updateStatus(); }
                });
            } else onConnect();
        };
        if (adminTab) {
            socket.on('reauthenticate', () => syncAdminSession(true));
            window.addEventListener('storage', event => {
                if (event.key === 'iob_tokens' && connected) syncAdminSession();
            });
        }
        socket.on('connect', authenticate);
        socket.on('reconnect', authenticate);
        if (socket.connected) authenticate();
        window.setInterval(() => {
            if (!connected) return;
            if (adminTab) syncAdminSession();
            // The subscription supplies live snapshots. Poll only to recover missing events.
            if (!subscribed || !snapshot || Date.now() - lastSnapshotReceivedAt > 65000) read();
        }, 30000);
        window.setInterval(updateStatus, 10000);
    } catch {
        displayStatus = 'socketError';
        updateStatus();
    }
}

// ioBroker Admin passes react=light or react=dark to custom tabs.
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const themeParam = new URLSearchParams(location.search);
let adminTheme = themeParam.get('react') || themeParam.get('theme');
function chartColor(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}
const appearanceKey = 'hotwin-energy-manager.appearance';
const defaultTile = '#f8fbff';
const defaultAccent = '#0864e9';
const safeHex = value => typeof value === 'string' && /^#[a-f0-9]{6}$/i.test(value);
let storedAppearance;
let instanceAppearance;
const normalizeAppearance = value => ({
    design: ['prototype', 'legacy', 'web20'].includes(value?.design) ? value.design : 'classic',
    mode: ['light', 'dark'].includes(value?.mode) ? value.mode : 'auto',
    tile: safeHex(value?.tile) ? value.tile : defaultTile,
    accent: safeHex(value?.accent) ? value.accent : defaultAccent,
});
const appearance = normalizeAppearance();
const appearanceStorageKey = () => appearanceKey + '.' + selectedInstance;
const designSelect = el('dashboardDesign');
const modeSelect = el('dashboardMode');

function restoreAppearance() {
    try { storedAppearance = JSON.parse(window.localStorage.getItem(appearanceStorageKey())); }
    catch { storedAppearance = null; }
    instanceAppearance = null;
    restoreDisclosures();
    restoreWebView();
    fillAppearance();
}

function readInstanceAppearance(value) {
    instanceAppearance = value && typeof value === 'object' ? value : null;
    el('themeUseInstance').hidden = !instanceAppearance || !storedAppearance && !localWebView;
    const layoutChanged = syncWebView();
    if (!storedAppearance && instanceAppearance) {
        const next = normalizeAppearance(instanceAppearance);
        if (Object.keys(next).some(key => next[key] !== appearance[key])) fillAppearance();
    }
    if (layoutChanged) applyWebPresentation();
}

function fillAppearance() {
    Object.assign(appearance, normalizeAppearance(storedAppearance || instanceAppearance));
    designSelect.value = appearance.design;
    modeSelect.value = appearance.mode;
    for (const key of ['tile', 'accent']) {
        el(key + 'Picker').value = appearance[key];
        el(key + 'Hex').value = appearance[key].toUpperCase();
        el(key + 'Hex').setCustomValidity('');
    }
    applyTheme();
}

function colorLuminance(color) {
    return color.slice(1).match(/../g).map(part => parseInt(part, 16) / 255)
        .map(n => n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4)
        .reduce((sum, n, i) => sum + n * [0.2126, 0.7152, 0.0722][i], 0);
}

function readableAccent(accent, background) {
    const baseLight = colorLuminance(background);
    const readable = color => {
        const value = colorLuminance(color);
        return (Math.max(value, baseLight) + 0.05) / (Math.min(value, baseLight) + 0.05) >= 5;
    };
    if (readable(accent)) return accent;
    const target = baseLight < 0.179 ? 255 : 0;
    const channels = accent.slice(1).match(/../g).map(part => parseInt(part, 16));
    for (let mix = 1; mix <= 20; mix++) {
        const tinted = '#' + channels.map(n => Math.round(n + (target - n) * mix / 20).toString(16).padStart(2, '0')).join('');
        if (readable(tinted)) return tinted;
    }
    return target ? '#ffffff' : '#000000';
}

const webView = { compact: false, navigation: 'top', rooms: 'grid', overview: 'list', grouping: 'grouped' };
let localWebView;
const webViewKey = () => appearanceStorageKey() + '.layout';
const disclosureKey = () => appearanceStorageKey() + '.disclosure';
let savedDisclosures = new Map();

function restoreDisclosures() {
    try {
        const input = JSON.parse(window.localStorage.getItem(disclosureKey()));
        savedDisclosures = new Map(Array.isArray(input) ? input.filter(entry =>
            Array.isArray(entry) && typeof entry[0] === 'string' && typeof entry[1] === 'boolean').slice(-400) : []);
    } catch { savedDisclosures = new Map(); }
}

function trackDisclosure(detail, scope, id, fallback) {
    const key = JSON.stringify([scope, id]);
    const initial = savedDisclosures.get(key) ?? fallback;
    detail.open = initial;
    let previous = initial;
    detail.addEventListener('toggle', () => {
        if (!detail.isConnected || previous === detail.open) return;
        previous = detail.open;
        savedDisclosures.delete(key);
        savedDisclosures.set(key, detail.open);
        if (savedDisclosures.size > 400) savedDisclosures.delete(savedDisclosures.keys().next().value);
        try { window.localStorage.setItem(disclosureKey(), JSON.stringify([...savedDisclosures])); } catch { /* optional storage */ }
    });
}

function restoreWebView() {
    try { localWebView = JSON.parse(window.localStorage.getItem(webViewKey())); } catch { localWebView = null; }
    syncWebView();
}

function syncWebView() {
    const saved = localWebView;
    const compact = (saved?.compact ?? instanceAppearance?.compact) === true;
    const navigation = (saved?.navigation ?? instanceAppearance?.navigation) === 'side' ? 'side' : 'top';
    const rooms = saved?.rooms === 'list' ? 'list' : 'grid';
    const overview = saved?.overview === 'grid' ? 'grid' : 'list';
    const grouping = saved?.grouping === 'flat' ? 'flat' : 'grouped';
    const changed = compact !== webView.compact || navigation !== webView.navigation ||
        rooms !== webView.rooms || overview !== webView.overview || grouping !== webView.grouping;
    if (!changed) return false;
    Object.assign(webView, { compact, navigation, rooms, overview, grouping });
    el('webCompact').checked = compact;
    el('webNavigation').value = navigation;
    el('roomLayout').value = rooms;
    el('overviewLayout').value = overview;
    el('roomGrouping').value = grouping;
    return true;
}

function unitIcon(value) {
    return /€|ct\/kWh/.test(value) ? 'costs' : /kWh/.test(value) ? 'chart' : 'bolt';
}

function syncFoldReadings() {
    for (const reading of document.querySelectorAll('.fold-result[data-fold-reading], .fold-result[data-fold-metrics]')) {
        reading.textContent = reading.dataset.foldMetrics
            ? (el(reading.dataset.foldMetrics)?.querySelector('.tile-value')?.textContent || '')
            : (el(reading.dataset.foldReading)?.textContent || '');
    }
}

function applyWebPresentation() {
    const root = document.documentElement;
    const web = root.dataset.style === 'web20';
    const compact = web && webView.compact;
    root.dataset.navigation = web ? webView.navigation : 'top';
    root.dataset.compact = String(compact);
    root.dataset.overviewLayout = web ? webView.overview : 'grid';
    el('overviewLayout').value = webView.overview;
    el('overviewLayoutControl').hidden = !web;
    el('priceHeadline').hidden = !compact;
    for (const heading of document.querySelectorAll('[data-page] > h2, .room-toolbar > h2')) {
        const key = heading.dataset.text;
        if (!key) continue;
        heading.classList.toggle('web20-page-heading', web);
        heading.textContent = words[key];
        if (web) heading.prepend(web20Icon(pageIcons[key] || 'chart'));
    }
    for (const panel of document.querySelectorAll('[data-web-fold]')) {
        let detail = panel.parentElement.classList.contains('panel-disclosure') ? panel.parentElement : null;
        if (!compact && detail) {
            detail.replaceWith(panel);
        } else if (compact) {
            if (!detail) {
                detail = node('details', null, 'web-fold panel-disclosure');
                trackDisclosure(detail, 'panel', panel.dataset.webFold, false);
                panel.before(detail);
                detail.append(node('summary'), panel);
                detail.addEventListener('toggle', () => {
                    if (detail.open && !el('overview').hidden) renderOverviewCharts();
                });
            }
            const icon = web20Icon(pageIcons[panel.dataset.webFold] || 'chart');
            const contents = node('span', null, 'fold-copy');
            const value = node('strong', null, 'fold-result');
            if (panel.dataset.foldValue) value.dataset.foldReading = panel.dataset.foldValue;
            if (panel.dataset.foldMetrics) value.dataset.foldMetrics = panel.dataset.foldMetrics;
            contents.append(node('span', words[panel.dataset.webFold]), value);
            detail.firstElementChild.replaceChildren(icon, contents);
        }
    }
    syncFoldReadings();
}

for (const [id, key] of [['webCompact', 'compact'], ['webNavigation', 'navigation'],
    ['roomLayout', 'rooms'], ['roomGrouping', 'grouping'], ['overviewLayout', 'overview']]) {
    const input = el(id);
    input.addEventListener('change', () => {
        webView[key] = input.type === 'checkbox' ? input.checked : input.value;
        localWebView = { ...localWebView, [key]: webView[key] };
        try { window.localStorage.setItem(webViewKey(), JSON.stringify(localWebView)); } catch { /* optional storage */ }
        el('themeUseInstance').hidden = !instanceAppearance;
        if (key === 'rooms' || key === 'grouping') renderRooms(snapshot?.rooms || [], snapshot?.devices || []);
        else {
            applyWebPresentation();
            if (key === 'compact') renderRooms(snapshot?.rooms || [], snapshot?.devices || []);
        }
    });
}

function applyTheme() {
    const autoDark = adminTheme ? /dark/i.test(adminTheme) : systemTheme.matches;
    const dark = appearance.mode === 'auto' ? autoDark : appearance.mode === 'dark';
    const root = document.documentElement;
    const next = dark ? 'dark' : 'light';
    const designChanged = root.dataset.style !== appearance.design;
    const changed = root.dataset.theme !== next || designChanged;
    root.dataset.theme = next;
    root.dataset.style = appearance.design;
    el('themeColors').hidden = appearance.design !== 'web20';
    el('themeUseInstance').hidden = !instanceAppearance || !storedAppearance && !localWebView;
    if (appearance.design === 'web20') {
        const ink = colorLuminance(appearance.tile) < 0.179 ? '#ffffff' : '#000000';
        const accentInk = colorLuminance(appearance.accent) < 0.179 ? '#ffffff' : '#000000';
        root.style.setProperty('--tile-paper', appearance.tile);
        root.style.setProperty('--tile-ink', ink);
        root.style.setProperty('--tile-link', readableAccent(appearance.accent, appearance.tile));
        root.style.setProperty('--tile-line', 'color-mix(in srgb, ' + appearance.tile + ' 78%, ' + ink + ')');
        root.style.setProperty('--accent', appearance.accent);
        root.style.setProperty('--accent-ink', accentInk);
        root.style.setProperty('--accent-edge', accentInk === '#ffffff' ? '#000000' : '#ffffff');
        root.style.setProperty('--accent-page-link', readableAccent(appearance.accent, dark ? '#1b2b47' : '#fbfdff'));
    }
    if (designChanged) {
        renderDashboardNavigation();
        selectPage();
        applyWebPresentation();
        if (snapshot) render();
    } else if (changed && snapshot) renderOverviewCharts();
}

function saveAppearance() {
    storedAppearance = { ...appearance };
    try { window.localStorage.setItem(appearanceStorageKey(), JSON.stringify(storedAppearance)); } catch { /* optional storage */ }
    applyTheme();
}

function bindColorPreference(key, fallback) {
    const picker = el(key + 'Picker');
    const hex = el(key + 'Hex');
    function display() {
        picker.value = appearance[key];
        hex.value = appearance[key].toUpperCase();
        hex.setCustomValidity('');
    }
    function apply(color) {
        appearance[key] = color.toLowerCase();
        display();
        saveAppearance();
    }
    display();
    picker.addEventListener('input', () => apply(picker.value));
    hex.addEventListener('input', () => hex.setCustomValidity(''));
    hex.addEventListener('change', () => {
        const value = '#' + hex.value.trim().replace(/^#/, '');
        if (safeHex(value)) apply(value);
        else {
            hex.setCustomValidity(words.themeInvalid);
            hex.reportValidity();
        }
    });
    hex.addEventListener('keydown', event => { if (event.key === 'Enter') hex.blur(); });
    el(key + 'Reset').addEventListener('click', () => apply(fallback));
}

designSelect.addEventListener('change', () => { appearance.design = designSelect.value; saveAppearance(); });
modeSelect.addEventListener('change', () => { appearance.mode = modeSelect.value; saveAppearance(); });
bindColorPreference('tile', defaultTile);
bindColorPreference('accent', defaultAccent);
el('themeUseInstance').addEventListener('click', () => {
    storedAppearance = null;
    localWebView = null;
    try {
        window.localStorage.removeItem(appearanceStorageKey());
        window.localStorage.removeItem(webViewKey());
    } catch { /* optional storage */ }
    syncWebView();
    fillAppearance();
    applyWebPresentation();
    renderRooms(snapshot?.rooms || [], snapshot?.devices || []);
});
systemTheme.addEventListener('change', applyTheme);
window.addEventListener('message', event => {
    if (event.source !== window.parent || event.origin !== location.origin) return;
    if (event.data?.type === 'updateTheme' && typeof event.data.themeName === 'string') {
        adminTheme = event.data.themeName;
        applyTheme();
    }
});
applyTheme();

function setDashboardLanguage(next) {
    language = next;
    params.set('lang', next);
    const url = new URL(location.href);
    url.searchParams.set('lang', next);
    // Keep the selected page and ioBroker instance; do not reconnect or write any settings.
    window.history.replaceState(window.history.state, '', url.href);
    translate();
}
el('languageDe').addEventListener('click', () => setDashboardLanguage('de'));
el('languageEn').addEventListener('click', () => setDashboardLanguage('en'));
window.addEventListener('hashchange', selectPage);
el('period').addEventListener('change', renderStats);
translate();
selectInstance();
void connect();

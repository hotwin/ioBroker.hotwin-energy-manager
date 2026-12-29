'use strict';

const translations = {
    en: {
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
        householdTitle: "Household comparison",
        householdSizeLabel: "Household size",
        householdOptions: ['1 person', '2 persons', '3 persons', '4 persons', '5+ persons'],
        householdYourYear: "Estimated annual usage",
        householdBenchmark: "Reference benchmark",
        householdDiff: "Difference vs. benchmark",
        householdHint: "Typical annual electricity consumption benchmarks (approx. 1,500 / 2,400 / 3,200 / 4,000 / 4,800 kWh/year without electric heating or EV). Stored locally in this browser.",
        householdBelow: (pct, kwh) => `${pct} below the reference benchmark (${kwh} less per year).`,
        householdAbove: (pct, kwh) => `${pct} above the reference benchmark (${kwh} more per year).`,
        householdNoForecast: "There is not enough data yet for an annual energy comparison.",
        headerSubtitle: 'Energy usage at a glance',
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
        insightsDriver: (name, diff) => `Top driver: ${name} (+${diff})`,
        insightsCompare: (day, usage, average, count, trend) =>
            `${trend}. Recorded on ${day}: ${usage}. Average of ${count} prior days with readings: ${average}.`,
        insightsRate: (from, to, rate) => `Lowest available gross rate in the next 24 hours: ${rate} (${from} to ${to}).`,
        roomDevices: count => count === 1 ? '1 device' : count + ' devices',
        roomPower: 'Current draw', roomNoReading: 'No power reading',
        roomToday: 'Room total today', roomEarlier: 'Previously recorded use',
        roomExcluded: 'Excluded from total',
        overlapMeasured: 'Meter reading', overlapIndividual: 'Individual consumption', overlapContribution: 'Remaining consumption',
        overlapDownstream: parent => 'After ' + parent, overlapUpstream: 'Main socket',
        overlapMeasurement: 'Overlapping measurement',
        overlapUnavailable: 'Cannot split these readings yet', overlapInvalid: 'Check the meter links',
        overlapStale: 'Reading outdated', lastSuccessfulMeasurement: 'Last successful measurement',
        measurementIncomplete: 'Measurement incomplete', deviceUnreachable: 'Device unreachable',
        overlapPartialRoom: 'Partial reading · overlapping meters cannot be split yet',
        overlapCostHint: 'Individual meters show their own readings, which can overlap. Room and household totals do not add linked meters twice.',
        energyFlow: 'Energy flow', flow: 'Energy flow',
        expandFlow: 'Enlarge ↗', backToOverview: '← Overview',
        capturedEnergy: 'Recorded energy', yesterday: 'Yesterday',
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
        householdTitle: "Haushaltsvergleich",
        householdSizeLabel: "Haushaltsgröße",
        householdOptions: ['1 Person', '2 Personen', '3 Personen', '4 Personen', '5+ Personen'],
        householdYourYear: "Geschätzter Jahresverbrauch",
        householdBenchmark: "Richtwert Haushalt",
        householdDiff: "Abweichung zum Richtwert",
        householdHint: "Typische Jahres-Richtwerte (ca. 1.500 / 2.400 / 3.200 / 4.000 / 4.800 kWh/Jahr ohne Wärmepumpe oder E-Auto). Auswahl wird nur lokal im Browser gespeichert.",
        householdBelow: (pct, kwh) => `${pct} unter dem Richtwert (${kwh} weniger pro Jahr).`,
        householdAbove: (pct, kwh) => `${pct} über dem Richtwert (${kwh} mehr pro Jahr).`,
        householdNoForecast: "Für den Haushaltsvergleich liegen noch nicht genug Tage für eine Jahresprognose vor.",
        headerSubtitle: 'Stromverbrauch im Blick',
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
        insightsDriver: (name, diff) => `Haupttreiber: ${name} (+${diff})`,
        insightsCompare: (day, usage, average, count, trend) =>
            `${trend}. Am ${day} erfasst: ${usage}. Durchschnitt aus ${count} Vortagen mit Messwerten: ${average}.`,
        insightsRate: (from, to, rate) => `Günstigster verfügbarer Brutto-Arbeitspreis der nächsten 24 Stunden: ${rate} (${from} bis ${to}).`,
        roomDevices: count => count === 1 ? '1 Gerät' : count + ' Geräte',
        roomPower: 'Aktuelle Leistung', roomNoReading: 'Kein Leistungswert',
        roomToday: 'Raumverbrauch heute', roomEarlier: 'Früher erfasster Verbrauch',
        roomExcluded: 'Nicht in der Summe',
        overlapMeasured: 'Gemessen', overlapIndividual: 'Einzelverbrauch', overlapContribution: 'Restverbrauch',
        overlapDownstream: parent => 'Hinter ' + parent, overlapUpstream: 'Hauptsteckdose',
        overlapMeasurement: 'Überlappende Messung',
        overlapUnavailable: 'Messwerte noch nicht aufteilbar', overlapInvalid: 'Messstellen-Zuordnung prüfen',
        overlapStale: 'Messwert veraltet', lastSuccessfulMeasurement: 'Letzte erfolgreiche Messung',
        measurementIncomplete: 'Messung unvollständig', deviceUnreachable: 'Gerät nicht erreichbar',
        overlapPartialRoom: 'Teilwert · überlappende Messwerte noch nicht aufteilbar',
        overlapCostHint: 'Einzelgeräte zeigen ihre eigenen Messwerte. Diese können sich überlappen; Raum- und Gesamtsummen zählen verknüpfte Messstellen nicht doppelt.',
        energyFlow: 'Energiefluss', flow: 'Energiefluss',
        expandFlow: 'Vergrößern ↗', backToOverview: '← Übersicht',
        capturedEnergy: 'Erfasste Energie', yesterday: 'Gestern',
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
    es: {
        costs: "Costes",
        devices: "Dispositivos",
        rooms: "Estancias",
        statistics: "Estadísticas de consumo",
        prices: "Precios de electricidad",
        contract: "Contrato eléctrico",
        updates: "Actualizaciones",
        device: "Dispositivo",
        room: "Estancia",
        power: "Potencia actual",
        meter: "Lectura del contador",
        source: "Fuente",
        market: "Precio de mercado",
        tariff: "Tarifa bruta",
        today: "Hoy",
        yesterday: "Ayer",
        seven: "Últimos 7 días",
        month: "Este mes",
        quarter: "Este trimestre",
        year: "Este año",
        period: "Periodo",
        start: "Inicio",
        end: "Fin",
        todayEnergy: "Consumo hoy",
        todayCost: "Coste variable hoy",
        unassigned: "Sin estancia",
        noDevices: "No se encontraron medidores.",
        noPrices: "No hay datos de precios.",
        noHistory: "No hay consumo registrado en este periodo.",
        headerSubtitle: "Consumo eléctrico de un vistazo",
        houseMeter: "Contador principal",
        measuredDevices: "Dispositivos monitorizados",
        unassignedPower: "Potencia no asignada",
        currentMarket: "Precio de mercado actual",
        currentTariff: "Tarifa bruta actual",
        insightsTitle: "Análisis de consumo",
        twoHourWindow: "Ventana de dos horas más barata",
        solarHeading: "Solar y batería",
        solarPower: "Generación solar",
        feedInPower: "Inyección a red",
        batterySoc: "Carga de batería",
        energyFlow: "Flujo de energía",
        flow: "Flujo de energía",
        expandFlow: "Ampliar ↗",
        backToOverview: "← Resumen",
        capturedEnergy: "Energía registrada",
        hourlyUsage: "Consumo por hora",
        weeklyCosts: "Costes diarios · últimos 7 días",
        priceHistory: "Historial de precios",
        priceSpotLegend: "Precio spot",
        priceGrossLegend: "Precio bruto",
        roomPower: "Potencia actual",
        roomNoReading: "Sin lectura de potencia",
        roomToday: "Total de estancia hoy",
        roomEarlier: "Uso registrado anteriormente",
        roomExcluded: "Excluido del total",
        deviceTodayEnergy: "Registrado hoy (kWh)",
        cumulativeDeviceMeter: "Lectura acumulada",
        deviceRoomShare: "Parte asignada hoy",
        missingMeasurement: "Sin medición",
        missingPrice: "Sin coste registrado",
        ready: "Actualizado",
        waiting: "Esperando la primera instantánea",
        stale: "Última instantánea disponible",
        offline: "Desconectado",
        connectionError: "No se pudieron leer los datos de ioBroker",
        socketError: "No se pudo cargar el cliente socket de ioBroker",
        installed: "Versión instalada",
        languageLabel: "Idioma",
        excluded: "Excluido",
        manual: "Manual",
        shelly: "Shelly",
        priced: "valorado",
        instance: "Instancia ioBroker",
        overview: 'Resumen', navPrimary: 'Panel', navConsumption: 'Consumo', navDevices: 'Dispositivos y estancias', navPrices: 'Precios y costes',
        overlapMeasured: 'Lectura', overlapIndividual: 'Consumo individual', overlapContribution: 'Consumo restante',
        overlapUpstream: 'Toma principal', overlapMeasurement: 'Medición superpuesta',
        overlapUnavailable: 'Los valores aún no se pueden dividir', overlapInvalid: 'Revisar la asignación de medidores',
        overlapStale: 'Valor de medición obsoleto', lastSuccessfulMeasurement: 'Última medición correcta',
        measurementIncomplete: 'Medición incompleta', deviceUnreachable: 'Dispositivo no accesible',
        overlapPartialRoom: 'Valor parcial · mediciones superpuestas aún no divisibles',
    },
    fr: {
        costs: "Coûts",
        devices: "Appareils",
        rooms: "Pièces",
        statistics: "Statistiques de consommation",
        prices: "Prix de l’électricité",
        contract: "Contrat d’électricité",
        updates: "Mises à jour",
        device: "Appareil",
        room: "Pièce",
        power: "Puissance actuelle",
        meter: "Index du compteur",
        source: "Source",
        market: "Prix du marché",
        tariff: "Tarif brut",
        today: "Aujourd’hui",
        yesterday: "Hier",
        seven: "7 derniers jours",
        month: "Ce mois",
        quarter: "Ce trimestre",
        year: "Cette année",
        period: "Période",
        start: "Début",
        end: "Fin",
        todayEnergy: "Consommation aujourd’hui",
        todayCost: "Coût variable aujourd’hui",
        unassigned: "Non attribué",
        noDevices: "Aucun compteur détecté.",
        noPrices: "Aucune donnée de prix.",
        noHistory: "Aucune consommation enregistrée sur cette période.",
        headerSubtitle: "Consommation d’énergie en un coup d’œil",
        houseMeter: "Compteur principal",
        measuredDevices: "Appareils suivis",
        unassignedPower: "Puissance non attribuée",
        currentMarket: "Prix du marché actuel",
        currentTariff: "Tarif brut actuel",
        insightsTitle: "Aperçu énergétique",
        twoHourWindow: "Créneau de deux heures le moins cher",
        solarHeading: "Solaire et batterie",
        solarPower: "Production solaire",
        feedInPower: "Injection réseau",
        batterySoc: "Niveau de batterie",
        energyFlow: "Flux d’énergie",
        flow: "Flux d’énergie",
        expandFlow: "Agrandir ↗",
        backToOverview: "← Aperçu",
        capturedEnergy: "Énergie enregistrée",
        hourlyUsage: "Consommation horaire",
        weeklyCosts: "Coûts quotidiens · 7 derniers jours",
        priceHistory: "Historique des prix",
        priceSpotLegend: "Prix spot",
        priceGrossLegend: "Tarif brut",
        roomPower: "Puissance actuelle",
        roomNoReading: "Aucune mesure",
        roomToday: "Total pièce aujourd’hui",
        roomEarlier: "Consommation précédente",
        roomExcluded: "Exclu du total",
        deviceTodayEnergy: "Enregistré aujourd’hui (kWh)",
        cumulativeDeviceMeter: "Index cumulé",
        deviceRoomShare: "Part attribuée aujourd’hui",
        missingMeasurement: "Aucune mesure",
        missingPrice: "Aucun coût enregistré",
        ready: "Mis à jour",
        waiting: "En attente du premier instantané",
        stale: "Dernier instantané disponible",
        offline: "Déconnecté",
        connectionError: "Impossible de lire les données ioBroker",
        socketError: "Impossible de charger le client socket ioBroker",
        installed: "Version installée",
        languageLabel: "Langue d’affichage",
        excluded: "Exclu",
        manual: "Manuel",
        shelly: "Shelly",
        priced: "tarifé",
        instance: "Instance ioBroker",
        overview: 'Aperçu', navPrimary: 'Tableau de bord', navConsumption: 'Consommation', navDevices: 'Appareils et pièces', navPrices: 'Prix et coûts',
        overlapMeasured: 'Mesuré', overlapIndividual: 'Consommation individuelle', overlapContribution: 'Consommation restante',
        overlapUpstream: 'Prise principale', overlapMeasurement: 'Mesure chevauchante',
        overlapUnavailable: 'Valeurs pas encore répartissables', overlapInvalid: 'Vérifier l’association des compteurs',
        overlapStale: 'Valeur de mesure obsolète', lastSuccessfulMeasurement: 'Dernière mesure réussie',
        measurementIncomplete: 'Mesure incomplète', deviceUnreachable: 'Appareil injoignable',
        overlapPartialRoom: 'Valeur partielle · mesures chevauchantes pas encore répartissables',
    },
    it: {
        costs: "Costi",
        devices: "Dispositivi",
        rooms: "Stanze",
        statistics: "Statistiche di consumo",
        prices: "Prezzi dell’energia",
        contract: "Contratto elettrico",
        updates: "Aggiornamenti",
        device: "Dispositivo",
        room: "Stanza",
        power: "Potenza attuale",
        meter: "Lettura contatore",
        source: "Fonte",
        market: "Prezzo di mercato",
        tariff: "Tariffa lorda",
        today: "Oggi",
        yesterday: "Ieri",
        seven: "Ultimi 7 giorni",
        month: "Questo mese",
        quarter: "Questo trimestre",
        year: "Quest’anno",
        period: "Periodo",
        start: "Inizio",
        end: "Fine",
        todayEnergy: "Consumo oggi",
        todayCost: "Costo variabile oggi",
        unassigned: "Non assegnato",
        noDevices: "Nessun contatore trovato.",
        noPrices: "Nessun dato sui prezzi.",
        noHistory: "Nessun consumo registrato in questo periodo.",
        headerSubtitle: "Consumo elettrico a colpo d’occhio",
        houseMeter: "Contatore principale",
        measuredDevices: "Dispositivi monitorati",
        unassignedPower: "Potenza non assegnata",
        currentMarket: "Prezzo di mercato attuale",
        currentTariff: "Tariffa lorda attuale",
        insightsTitle: "Analisi dei consumi",
        twoHourWindow: "Fascia di due ore più conveniente",
        solarHeading: "Solare e batteria",
        solarPower: "Produzione solare",
        feedInPower: "Immissione in rete",
        batterySoc: "Carica batteria",
        energyFlow: "Flusso energetico",
        flow: "Flusso energetico",
        expandFlow: "Ingrandisci ↗",
        backToOverview: "← Panoramica",
        capturedEnergy: "Energia registrata",
        hourlyUsage: "Consumo orario",
        weeklyCosts: "Costi giornalieri · ultimi 7 giorni",
        priceHistory: "Storico prezzi",
        priceSpotLegend: "Prezzo spot",
        priceGrossLegend: "Tariffa lorda",
        roomPower: "Potenza attuale",
        roomNoReading: "Nessuna lettura",
        roomToday: "Totale stanza oggi",
        roomEarlier: "Consumo precedente",
        roomExcluded: "Escluso dal totale",
        deviceTodayEnergy: "Registrato oggi (kWh)",
        cumulativeDeviceMeter: "Lettura cumulativa",
        deviceRoomShare: "Quota assegnata oggi",
        missingMeasurement: "Nessuna misura",
        missingPrice: "Nessun costo registrato",
        ready: "Aggiornato",
        waiting: "In attesa del primo snapshot",
        stale: "Ultimo snapshot disponibile",
        offline: "Disconnesso",
        connectionError: "Impossibile leggere i dati ioBroker",
        socketError: "Impossibile caricare il client socket ioBroker",
        installed: "Versione installata",
        languageLabel: "Lingua",
        excluded: "Escluso",
        manual: "Manuale",
        shelly: "Shelly",
        priced: "valorizzato",
        instance: "Istanza ioBroker",
        overview: 'Panoramica', navPrimary: 'Dashboard', navConsumption: 'Consumo', navDevices: 'Dispositivi e stanze', navPrices: 'Prezzi e costi',
        overlapMeasured: 'Misurato', overlapIndividual: 'Consumo individuale', overlapContribution: 'Consumo residuo',
        overlapUpstream: 'Presa principale', overlapMeasurement: 'Misurazione sovrapposta',
        overlapUnavailable: 'Valori non ancora suddivisibili', overlapInvalid: 'Verificare l’associazione dei contatori',
        overlapStale: 'Valore di misura obsoleto', lastSuccessfulMeasurement: 'Ultima misurazione riuscita',
        measurementIncomplete: 'Misurazione incompleta', deviceUnreachable: 'Dispositivo non raggiungibile',
        overlapPartialRoom: 'Valore parziale · misurazioni sovrapposte non ancora suddivisibili',
    },
    nl: {
        costs: "Kosten",
        devices: "Apparaten",
        rooms: "Ruimtes",
        statistics: "Verbruiksstatistiek",
        prices: "Stroomprijzen",
        contract: "Stroomcontract",
        updates: "Updates",
        device: "Apparaat",
        room: "Ruimte",
        power: "Huidig vermogen",
        meter: "Meterstand",
        source: "Bron",
        market: "Beursprijs",
        tariff: "Brutotarief",
        today: "Vandaag",
        yesterday: "Gisteren",
        seven: "Laatste 7 dagen",
        month: "Deze maand",
        quarter: "Dit kwartaal",
        year: "Dit jaar",
        period: "Periode",
        start: "Start",
        end: "Einde",
        todayEnergy: "Verbruik vandaag",
        todayCost: "Variabele kosten vandaag",
        unassigned: "Niet toegewezen",
        noDevices: "Geen meters gevonden.",
        noPrices: "Geen prijsgegevens beschikbaar.",
        noHistory: "Geen verbruik geregistreerd in deze periode.",
        headerSubtitle: "Energieverbruik in één oogopslag",
        houseMeter: "Hoofdmeter",
        measuredDevices: "Bewaakte apparaten",
        unassignedPower: "Niet-toegewezen vermogen",
        currentMarket: "Huidige marktprijs",
        currentTariff: "Huidig brutotarief",
        insightsTitle: "Verbruiksinzichten",
        twoHourWindow: "Goedkoopste blok van twee uur",
        solarHeading: "Zon en accu",
        solarPower: "Zonne-opwek",
        feedInPower: "Teruglevering",
        batterySoc: "Acculading",
        energyFlow: "Energiestroom",
        flow: "Energiestroom",
        expandFlow: "Vergroten ↗",
        backToOverview: "← Overzicht",
        capturedEnergy: "Geregistreerde energie",
        hourlyUsage: "Uurverbruik",
        weeklyCosts: "Dagkosten · laatste 7 dagen",
        priceHistory: "Prijsverloop",
        priceSpotLegend: "Spotprijs",
        priceGrossLegend: "Brutotarief",
        roomPower: "Huidig vermogen",
        roomNoReading: "Geen vermogenswaarde",
        roomToday: "Ruimtetotaal vandaag",
        roomEarlier: "Eerder geregistreerd verbruik",
        roomExcluded: "Uitgesloten van totaal",
        deviceTodayEnergy: "Vandaag geregistreerd (kWh)",
        cumulativeDeviceMeter: "Cumulatieve meterstand",
        deviceRoomShare: "Aandeel vandaag",
        missingMeasurement: "Geen meting",
        missingPrice: "Geen kosten geregistreerd",
        ready: "Bijgewerkt",
        waiting: "Wachten op eerste snapshot",
        stale: "Laatst beschikbare snapshot",
        offline: "Verbinding verbroken",
        connectionError: "Kan ioBroker-gegevens niet lezen",
        socketError: "Kan de ioBroker-socketclient niet laden",
        installed: "Geïnstalleerde versie",
        languageLabel: "Weergavetaal",
        excluded: "Uitgesloten",
        manual: "Handmatig",
        shelly: "Shelly",
        priced: "beprijsd",
        instance: "ioBroker-instantie",
        overview: 'Overzicht', navPrimary: 'Dashboard', navConsumption: 'Verbruik', navDevices: 'Apparaten en ruimtes', navPrices: 'Prijzen en kosten',
        overlapMeasured: 'Gemeten', overlapIndividual: 'Individueel verbruik', overlapContribution: 'Restverbruik',
        overlapUpstream: 'Hoofdstopcontact', overlapMeasurement: 'Overlappende meting',
        overlapUnavailable: 'Meetwaarden nog niet te verdelen', overlapInvalid: 'Controleer de meterkoppelingen',
        overlapStale: 'Meetwaarde verouderd', lastSuccessfulMeasurement: 'Laatste geslaagde meting',
        measurementIncomplete: 'Meting onvolledig', deviceUnreachable: 'Apparaat niet bereikbaar',
        overlapPartialRoom: 'Deelwaarde · overlappende metingen nog niet te verdelen',
    },
    pl: {
        costs: "Koszty",
        devices: "Urządzenia",
        rooms: "Pomieszczenia",
        statistics: "Statystyki zużycia",
        prices: "Ceny energii",
        contract: "Umowa na prąd",
        updates: "Aktualizacje",
        device: "Urządzenie",
        room: "Pomieszczenie",
        power: "Aktualna moc",
        meter: "Stan licznika",
        source: "Źródło",
        market: "Cena rynkowa",
        tariff: "Stawka brutto",
        today: "Dziś",
        yesterday: "Wczoraj",
        seven: "Ostatnie 7 dni",
        month: "Ten miesiąc",
        quarter: "Ten kwartał",
        year: "Ten rok",
        period: "Okres",
        start: "Początek",
        end: "Koniec",
        todayEnergy: "Zużycie dziś",
        todayCost: "Koszt zmienny dziś",
        unassigned: "Nieprzypisane",
        noDevices: "Nie znaleziono liczników.",
        noPrices: "Brak danych o cenach.",
        noHistory: "Brak zarejestrowanego zużycia w tym okresie.",
        headerSubtitle: "Zużycie energii w skrócie",
        houseMeter: "Licznik główny",
        measuredDevices: "Monitorowane urządzenia",
        unassignedPower: "Moc nieprzypisana",
        currentMarket: "Aktualna cena rynkowa",
        currentTariff: "Aktualna stawka brutto",
        insightsTitle: "Analiza zużycia",
        twoHourWindow: "Najtańsze dwugodzinne okno",
        solarHeading: "Fotowoltaika i bateria",
        solarPower: "Produkcja PV",
        feedInPower: "Oddawanie do sieci",
        batterySoc: "Naładowanie baterii",
        energyFlow: "Przepływ energii",
        flow: "Przepływ energii",
        expandFlow: "Powiększ ↗",
        backToOverview: "← Przegląd",
        capturedEnergy: "Zarejestrowana energia",
        hourlyUsage: "Zużycie godzinowe",
        weeklyCosts: "Koszty dzienne · ostatnie 7 dni",
        priceHistory: "Historia cen",
        priceSpotLegend: "Cena spot",
        priceGrossLegend: "Stawka brutto",
        roomPower: "Aktualna moc",
        roomNoReading: "Brak odczytu mocy",
        roomToday: "Suma pomieszczenia dziś",
        roomEarlier: "Wcześniejsze zużycie",
        roomExcluded: "Wykluczone z sumy",
        deviceTodayEnergy: "Zarejestrowano dziś (kWh)",
        cumulativeDeviceMeter: "Łączny stan licznika",
        deviceRoomShare: "Udział przypisany dziś",
        missingMeasurement: "Brak pomiaru",
        missingPrice: "Brak zapisanych kosztów",
        ready: "Zaktualizowano",
        waiting: "Oczekiwanie na pierwszy zrzut",
        stale: "Ostatni dostępny zrzut",
        offline: "Rozłączono",
        connectionError: "Nie można odczytać danych ioBroker",
        socketError: "Nie można załadować klienta socket ioBroker",
        installed: "Zainstalowana wersja",
        languageLabel: "Język",
        excluded: "Wykluczone",
        manual: "Ręcznie",
        shelly: "Shelly",
        priced: "wycenione",
        instance: "Instancja ioBroker",
        overview: 'Przegląd', navPrimary: 'Panel', navConsumption: 'Zużycie', navDevices: 'Urządzenia i pomieszczenia', navPrices: 'Ceny i koszty',
        overlapMeasured: 'Zmierzono', overlapIndividual: 'Zużycie indywidualne', overlapContribution: 'Pozostałe zużycie',
        overlapUpstream: 'Gniazdo główne', overlapMeasurement: 'Pomiar nakładający się',
        overlapUnavailable: 'Nie można jeszcze podzielić pomiarów', overlapInvalid: 'Sprawdź powiązania liczników',
        overlapStale: 'Nieaktualna wartość pomiaru', lastSuccessfulMeasurement: 'Ostatni udany pomiar',
        measurementIncomplete: 'Pomiar niekompletny', deviceUnreachable: 'Urządzenie nieosiągalne',
        overlapPartialRoom: 'Wartość częściowa · nakładające się pomiary nie są jeszcze podzielne',
    },
    pt: {
        costs: "Custos",
        devices: "Dispositivos",
        rooms: "Divisões",
        statistics: "Estatísticas de consumo",
        prices: "Preços da eletricidade",
        contract: "Contrato de eletricidade",
        updates: "Atualizações",
        device: "Dispositivo",
        room: "Divisão",
        power: "Potência atual",
        meter: "Leitura do contador",
        source: "Fonte",
        market: "Preço de mercado",
        tariff: "Tarifa bruta",
        today: "Hoje",
        yesterday: "Ontem",
        seven: "Últimos 7 dias",
        month: "Este mês",
        quarter: "Este trimestre",
        year: "Este ano",
        period: "Período",
        start: "Início",
        end: "Fim",
        todayEnergy: "Consumo hoje",
        todayCost: "Custo variável hoje",
        unassigned: "Não atribuído",
        noDevices: "Nenhum contador encontrado.",
        noPrices: "Sem dados de preços.",
        noHistory: "Nenhum consumo registado neste período.",
        headerSubtitle: "Consumo de energia num relance",
        houseMeter: "Contador principal",
        measuredDevices: "Dispositivos monitorizados",
        unassignedPower: "Potência não atribuída",
        currentMarket: "Preço de mercado atual",
        currentTariff: "Tarifa bruta atual",
        insightsTitle: "Análise de energia",
        twoHourWindow: "Janela de duas horas mais barata",
        solarHeading: "Solar e bateria",
        solarPower: "Produção solar",
        feedInPower: "Injeção na rede",
        batterySoc: "Carga da bateria",
        energyFlow: "Fluxo de energia",
        flow: "Fluxo de energia",
        expandFlow: "Ampliar ↗",
        backToOverview: "← Visão geral",
        capturedEnergy: "Energia registada",
        hourlyUsage: "Consumo horário",
        weeklyCosts: "Custos diários · últimos 7 dias",
        priceHistory: "Histórico de preços",
        priceSpotLegend: "Preço spot",
        priceGrossLegend: "Tarifa bruta",
        roomPower: "Potência atual",
        roomNoReading: "Sem leitura de potência",
        roomToday: "Total da divisão hoje",
        roomEarlier: "Consumo anterior",
        roomExcluded: "Excluído do total",
        deviceTodayEnergy: "Registado hoje (kWh)",
        cumulativeDeviceMeter: "Leitura acumulada",
        deviceRoomShare: "Quota atribuída hoje",
        missingMeasurement: "Sem medição",
        missingPrice: "Sem custo registado",
        ready: "Atualizado",
        waiting: "A aguardar o primeiro snapshot",
        stale: "Último snapshot disponível",
        offline: "Desligado",
        connectionError: "Não foi possível ler dados do ioBroker",
        socketError: "Não foi possível carregar o cliente socket do ioBroker",
        installed: "Versão instalada",
        languageLabel: "Idioma",
        excluded: "Excluído",
        manual: "Manual",
        shelly: "Shelly",
        priced: "tarifado",
        instance: "Instância ioBroker",
        overview: 'Visão geral', navPrimary: 'Painel', navConsumption: 'Consumo', navDevices: 'Dispositivos e divisões', navPrices: 'Preços e custos',
        overlapMeasured: 'Medido', overlapIndividual: 'Consumo individual', overlapContribution: 'Consumo restante',
        overlapUpstream: 'Tomada principal', overlapMeasurement: 'Medição sobreposta',
        overlapUnavailable: 'Ainda não é possível dividir os valores', overlapInvalid: 'Verificar a associação dos medidores',
        overlapStale: 'Valor de medição desatualizado', lastSuccessfulMeasurement: 'Última medição bem-sucedida',
        measurementIncomplete: 'Medição incompleta', deviceUnreachable: 'Dispositivo inacessível',
        overlapPartialRoom: 'Valor parcial · medições sobrepostas ainda não divisíveis',
    },
    ru: {
        costs: "Расходы",
        devices: "Устройства",
        rooms: "Комнаты",
        statistics: "Статистика потребления",
        prices: "Цены на электроэнергию",
        contract: "Договор на электроэнергию",
        updates: "Обновления",
        device: "Устройство",
        room: "Комната",
        power: "Текущая мощность",
        meter: "Показания счётчика",
        source: "Источник",
        market: "Рыночная цена",
        tariff: "Тариф брутто",
        today: "Сегодня",
        yesterday: "Вчера",
        seven: "Последние 7 дней",
        month: "Этот месяц",
        quarter: "Этот квартал",
        year: "Этот год",
        period: "Период",
        start: "Начало",
        end: "Конец",
        todayEnergy: "Потребление сегодня",
        todayCost: "Переменные расходы сегодня",
        unassigned: "Без комнаты",
        noDevices: "Счётчики не найдены.",
        noPrices: "Нет данных о ценах.",
        noHistory: "За этот период потребление не зафиксировано.",
        headerSubtitle: "Контроль электропотребления",
        houseMeter: "Главный счётчик",
        measuredDevices: "Отслеживаемые устройства",
        unassignedPower: "Нераспределённая мощность",
        currentMarket: "Текущая рыночная цена",
        currentTariff: "Текущий тариф брутто",
        insightsTitle: "Обзор потребления",
        twoHourWindow: "Самое дешёвое 2-часовое окно",
        solarHeading: "Солнце и батарея",
        solarPower: "Солнечная генерация",
        feedInPower: "Отдача в сеть",
        batterySoc: "Заряд батареи",
        energyFlow: "Поток энергии",
        flow: "Поток энергии",
        expandFlow: "Увеличить ↗",
        backToOverview: "← Обзор",
        capturedEnergy: "Учтённая энергия",
        hourlyUsage: "Почасовое потребление",
        weeklyCosts: "Дневные расходы · 7 дней",
        priceHistory: "История цен",
        priceSpotLegend: "Спотовая цена",
        priceGrossLegend: "Тариф брутто",
        roomPower: "Текущая мощность",
        roomNoReading: "Нет данных о мощности",
        roomToday: "Итого по комнате сегодня",
        roomEarlier: "Ранее учтённое потребление",
        roomExcluded: "Исключено из суммы",
        deviceTodayEnergy: "Учтено сегодня (кВт·ч)",
        cumulativeDeviceMeter: "Накопленные показания",
        deviceRoomShare: "Доля комнаты сегодня",
        missingMeasurement: "Нет измерения",
        missingPrice: "Расходы не учтены",
        ready: "Обновлено",
        waiting: "Ожидание первого снимка",
        stale: "Последний доступный снимок",
        offline: "Отключено",
        connectionError: "Не удалось прочитать данные ioBroker",
        socketError: "Не удалось загрузить socket-клиент ioBroker",
        installed: "Установленная версия",
        languageLabel: "Язык интерфейса",
        excluded: "Исключено",
        manual: "Вручную",
        shelly: "Shelly",
        priced: "оценено",
        instance: "Экземпляр ioBroker",
        overview: 'Обзор', navPrimary: 'Панель', navConsumption: 'Потребление', navDevices: 'Устройства и комнаты', navPrices: 'Цены и расходы',
        overlapMeasured: 'Измерено', overlapIndividual: 'Индивидуальное потребление', overlapContribution: 'Остаточное потребление',
        overlapUpstream: 'Главная розетка', overlapMeasurement: 'Перекрывающееся измерение',
        overlapUnavailable: 'Значения пока нельзя разделить', overlapInvalid: 'Проверьте привязку счётчиков',
        overlapStale: 'Значение измерения устарело', lastSuccessfulMeasurement: 'Последнее успешное измерение',
        measurementIncomplete: 'Измерение неполное', deviceUnreachable: 'Устройство недоступно',
        overlapPartialRoom: 'Частичное значение · перекрывающиеся измерения пока нельзя разделить',
    },
    uk: {
        costs: "Витрати",
        devices: "Пристрої",
        rooms: "Кімнати",
        statistics: "Статистика споживання",
        prices: "Ціни на електроенергию",
        contract: "Договір на електроенергію",
        updates: "Оновлення",
        device: "Пристрій",
        room: "Кімната",
        power: "Поточна потужність",
        meter: "Показник лічильника",
        source: "Джерело",
        market: "Ринкова ціна",
        tariff: "Тариф брутто",
        today: "Сьогодні",
        yesterday: "Вчора",
        seven: "Останні 7 днів",
        month: "Цей місяць",
        quarter: "Цей квартал",
        year: "Цей рік",
        period: "Період",
        start: "Початок",
        end: "Кінець",
        todayEnergy: "Споживання сьогодні",
        todayCost: "Змінні витрати сьогодні",
        unassigned: "Без кімнати",
        noDevices: "Лічильники не знайдено.",
        noPrices: "Немає даних про ціни.",
        noHistory: "За цей період споживання не зафіксовано.",
        headerSubtitle: "Огляд споживання електроенергії",
        houseMeter: "Головний лічильник",
        measuredDevices: "Відстежувані пристрої",
        unassignedPower: "Нерозподілена потужність",
        currentMarket: "Поточна ринкова ціна",
        currentTariff: "Поточний тариф брутто",
        insightsTitle: "Огляд споживання",
        twoHourWindow: "Найдешевше 2-годинне вікно",
        solarHeading: "Сонце та батарея",
        solarPower: "Сонячна генерація",
        feedInPower: "Віддача в мережу",
        batterySoc: "Заряд батареї",
        energyFlow: "Потік енергії",
        flow: "Потік енергії",
        expandFlow: "Збільшити ↗",
        backToOverview: "← Огляд",
        capturedEnergy: "Зафіксована енергія",
        hourlyUsage: "Погодинне споживання",
        weeklyCosts: "Денні витрати · 7 днів",
        priceHistory: "Історія цін",
        priceSpotLegend: "Спотова ціна",
        priceGrossLegend: "Тариф брутто",
        roomPower: "Поточна потужність",
        roomNoReading: "Немає даних потужності",
        roomToday: "Підсумок кімнати сьогодні",
        roomEarlier: "Раніше зафіксоване споживання",
        roomExcluded: "Виключено із суми",
        deviceTodayEnergy: "Зафіксовано сьогодні (кВт·год)",
        cumulativeDeviceMeter: "Накопичені показники",
        deviceRoomShare: "Частка кімнати сьогодні",
        missingMeasurement: "Немає вимірювання",
        missingPrice: "Витрати не зафіксовано",
        ready: "Оновлено",
        waiting: "Очікування першого знімка",
        stale: "Останній доступний знімок",
        offline: "Відключено",
        connectionError: "Не вдалося прочитати дані ioBroker",
        socketError: "Не вдалося завантажити socket-клієнт ioBroker",
        installed: "Встановлена версія",
        languageLabel: "Мова інтерфейсу",
        excluded: "Виключено",
        manual: "Вручну",
        shelly: "Shelly",
        priced: "оцінено",
        instance: "Екземпляр ioBroker",
        overview: 'Огляд', navPrimary: 'Панель', navConsumption: 'Споживання', navDevices: 'Пристрої та кімнати', navPrices: 'Ціни та витрати',
        overlapMeasured: 'Виміряно', overlapIndividual: 'Окреме споживання', overlapContribution: 'Залишкове споживання',
        overlapUpstream: 'Головна розетка', overlapMeasurement: 'Перехресне вимірювання',
        overlapUnavailable: 'Значення ще не можна розділити', overlapInvalid: 'Перевірте прив’язку лічильників',
        overlapStale: 'Значення вимірювання застаріло', lastSuccessfulMeasurement: 'Останнє успішне вимірювання',
        measurementIncomplete: 'Вимірювання неповне', deviceUnreachable: 'Пристрій недоступний',
        overlapPartialRoom: 'Часткове значення · перехресні вимірювання ще не можна розділити',
    },
    'zh-cn': {
        costs: "费用",
        devices: "设备",
        rooms: "房间",
        statistics: "用电统计",
        prices: "电价",
        contract: "用电合同",
        updates: "更新",
        device: "设备",
        room: "房间",
        power: "当前功率",
        meter: "电表读数",
        source: "来源",
        market: "市场电价",
        tariff: "含税电价",
        today: "今天",
        yesterday: "昨天",
        seven: "最近7天",
        month: "本月",
        quarter: "本季度",
        year: "今年",
        period: "时段",
        start: "开始",
        end: "结束",
        todayEnergy: "今日用电",
        todayCost: "今日可变费用",
        unassigned: "未分配",
        noDevices: "未发现电表。",
        noPrices: "暂无电价数据。",
        noHistory: "该时段无用电记录。",
        headerSubtitle: "用电情况一目了然",
        houseMeter: "主电表",
        measuredDevices: "监测设备",
        unassignedPower: "未分配功率",
        currentMarket: "当前市场电价",
        currentTariff: "当前含税电价",
        insightsTitle: "用电洞察",
        twoHourWindow: "最便宜的两小时时段",
        solarHeading: "光伏与储能",
        solarPower: "光伏发电",
        feedInPower: "上网功率",
        batterySoc: "电池电量",
        energyFlow: "能量流向",
        flow: "能量流向",
        expandFlow: "放大 ↗",
        backToOverview: "← 概览",
        capturedEnergy: "已记录电量",
        hourlyUsage: "每小时用电",
        weeklyCosts: "每日费用 · 最近7天",
        priceHistory: "电价历史",
        priceSpotLegend: "现货电价",
        priceGrossLegend: "含税电价",
        roomPower: "当前功率",
        roomNoReading: "无功率读数",
        roomToday: "房间今日合计",
        roomEarlier: "此前记录的用电",
        roomExcluded: "不计入总计",
        deviceTodayEnergy: "今日已记录 (kWh)",
        cumulativeDeviceMeter: "累计电表读数",
        deviceRoomShare: "今日房间分摊",
        missingMeasurement: "无测量值",
        missingPrice: "未记录费用",
        ready: "已更新",
        waiting: "等待首个快照",
        stale: "最后可用快照",
        offline: "已断开",
        connectionError: "无法读取 ioBroker 数据",
        socketError: "无法加载 ioBroker socket 客户端",
        installed: "已安装版本",
        languageLabel: "显示语言",
        excluded: "已排除",
        manual: "手动",
        shelly: "Shelly",
        priced: "已计价",
        instance: "ioBroker 实例",
        overview: '概览', navPrimary: '仪表板', navConsumption: '用电量', navDevices: '设备与房间', navPrices: '电价与费用',
        overlapMeasured: '已测读数', overlapIndividual: '单项用电', overlapContribution: '剩余用电',
        overlapUpstream: '主插座', overlapMeasurement: '重叠测量',
        overlapUnavailable: '测量值暂无法拆分', overlapInvalid: '请检查电表关联',
        overlapStale: '测量值已过期', lastSuccessfulMeasurement: '最近一次成功测量',
        measurementIncomplete: '测量不完整', deviceUnreachable: '设备不可达',
        overlapPartialRoom: '部分数值 · 重叠测量暂无法拆分',
    },
};

function resolveWords(lang) {
    const base = translations.en;
    const local = translations[lang] || {};
    const merged = { ...base, ...local };
    for (const nested of ['deviceMeterStatus', 'sourceStatus', 'breakdownLabels', 'insightsTrend']) {
        merged[nested] = { ...base[nested], ...(local[nested] || {}) };
    }
    return merged;
}

const el = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const adminTab = location.pathname.endsWith('/tab.html');
const dashboardGroups = [
    { label: 'overview', pages: ['overview'] },
    { label: 'navConsumption', pages: ['statistics'] },
    { label: 'navDevices', pages: ['devices', 'rooms'] },
    { label: 'navPrices', pages: ['prices', 'costs', 'contract'] },
];
const pages = [...dashboardGroups.flatMap(group => group.pages), 'flow', 'updates'];
const periods = ['today', 'seven', 'month', 'quarter', 'year'];
const flowPeriods = ['today', 'yesterday', 'seven', 'month', 'year'];
const hourMs = 3600000;
function resolveDashboardLanguage(requested, adminLanguage, browserLanguage) {
    const supported = new Set(['en', 'de', 'es', 'fr', 'it', 'nl', 'pl', 'pt', 'ru', 'uk', 'zh-cn']);
    for (const candidate of [requested, adminLanguage, browserLanguage]) {
        if (typeof candidate !== 'string' || !candidate.trim()) continue;
        const normalized = candidate.trim().toLowerCase().replace(/_/g, '-');
        if (supported.has(normalized)) return normalized;
        if (normalized.startsWith('zh')) return 'zh-cn';
        const base = normalized.split('-')[0];
        if (supported.has(base)) return base;
    }
    return 'en';
}
let language = resolveDashboardLanguage(params.get('lang'), window.sysLang || window.systemLang, navigator.language);
let manualLanguage = Boolean(params.get('lang'));
let words = resolveWords(language);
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
    const group = dashboardGroups.find(item => item.pages.includes(active));
    const hasSubnav = (group?.pages.length || 0) > 1;
    for (const page of pages) if (el(page)) el(page).hidden = page !== active;
    for (const link of el('navigation').children) {
        if (link.dataset.group === group?.label) link.setAttribute('aria-current', hasSubnav ? 'true' : 'page');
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
    el('versionLink').hidden = active !== 'updates' && !snapshot?.version;
    if (active === 'updates') el('versionLink').setAttribute('aria-current', 'page');
    else el('versionLink').removeAttribute('aria-current');
}

function dashboardLink(page, label, group) {
    const link = node('a', words[label]);
    link.href = '#' + page;
    link.dataset.group = group;
    return link;
}

function translate() {
    document.documentElement.lang = language;
    words = resolveWords(language);
    for (const item of document.querySelectorAll('[data-text]')) item.textContent = words[item.dataset.text];
    el('dashboardLanguage').setAttribute('aria-label', words.languageLabel);
    el('languageDe').setAttribute('aria-pressed', String(language === 'de'));
    el('languageEn').setAttribute('aria-pressed', String(language === 'en'));
    el('navigation').setAttribute('aria-label', words.navPrimary);
    el('navigation').replaceChildren(...dashboardGroups.map(({ label, pages }) => dashboardLink(pages[0], label, label)));
    el('subnavigation').replaceChildren(...dashboardGroups.filter(group => group.pages.length > 1)
        .flatMap(({ label, pages }) => pages.map(page => dashboardLink(page, page, label))));
    const period = el('period').value || 'today';
    el('period').replaceChildren(...periods.map(key => new Option(words[key], key)));
    el('period').value = period;
    const flowPeriod = el('flowPeriod').value || 'today';
    el('flowPeriod').replaceChildren(...flowPeriods.map(key => new Option(words[key], key)));
    el('flowPeriod').value = flowPeriod;
    if (el('flowPagePeriod')) {
        el('flowPagePeriod').replaceChildren(...flowPeriods.map(key => new Option(words[key], key)));
        el('flowPagePeriod').value = flowPeriod;
    }
    selectPage();
    render();
}

function cards(target, entries) {
    el(target).replaceChildren(...entries.map(([label, value, detail]) => {
        const card = node('article');
        card.append(node('p', label), node('strong', value, 'value'));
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
    const hours = period === 'today' || period === 'yesterday' ? hourlyPoints(through, now) : [];
    const points = hours.some(([, value]) => Number.isFinite(value))
        ? hours.map(([label, value, time]) => {
            const match = Number.isFinite(time) ? snapshot?.prices?.find(p => p.start_timestamp <= time && time < p.end_timestamp) : null;
            const priceLabel = Number.isFinite(match?.tariffCt) ? format(match.tariffCt, 'ct', 1) : '';
            return [label, value, priceLabel];
        })
        : days.map(([key, day]) => [key, day.kWh, day.pricedKWh > 0 ? format(day.costEUR, '€') : '']);
    const target = el('statsBars');
    if (!points.some(([, value]) => Number.isFinite(value))) {
        target.replaceChildren(node('p', words.noHistory));
        return;
    }

    const max = Math.max(0.001, ...points.map(([, value]) => value ?? 0));
    const chart = node('ul', null, 'stats-columns');
    for (const [label, value, priceLabel] of points) {
        const item = node('li', null, 'stats-column');
        const measured = Number.isFinite(value);
        const ratio = measured ? value / max : 0;
        const description = measured ? format(value, 'kWh', 3) : words.missingMeasurement;
        const track = node('div', null, 'stats-track');
        const bar = node('span', null, 'stats-column-fill');
        bar.style.height = measured ? (ratio * 100) + '%' : '0%';
        if (measured) bar.dataset.level = ratio >= 0.75 ? 'high' : ratio >= 0.45 ? 'mid' : 'low';
        track.append(bar);
        const priceEl = node('small', priceLabel || '–', 'stats-price');
        item.append(node('small', measured ? format(value, '', 3).trim() : '–'), track, node('small', label), priceEl);
        item.title = [label, description, priceLabel].filter(Boolean).join(' · ');
        item.setAttribute('aria-label', item.title);
        chart.append(item);
    }
    target.replaceChildren(node('small', format(max, 'kWh', 3)), chart);
}


function renderFlow(from, through, targetId = 'flowChart', large = false) {
    const target = el(targetId);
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
    const rowStep = large ? 42 : 32;
    const gapStep = large ? 26 : 18;
    canvas.width = large ? 1200 : 900;
    canvas.height = Math.max(large ? 300 : 190, 48 + groups.reduce((sum, room) => sum + room.devices.length * rowStep, 0));
    canvas.setAttribute('aria-hidden', 'true');
    const ctx = canvas.getContext('2d');
    const deviceCount = groups.reduce((sum, room) => sum + room.devices.length, 0);
    const scale = (canvas.height - 56 - deviceCount * gapStep) / total;
    ctx.font = large ? '500 15px system-ui' : '13px system-ui';
    ctx.textBaseline = 'middle';
    const roomX = large ? 360 : 280;
    const deviceX = large ? 720 : 540;
    const roomTextMax = large ? 330 : 235;
    const deviceTextMax = large ? 450 : 330;
    const ribbon = (x1, y1, x2, y2, height, fromColor, toColor) => {
        const mid = (x1 + x2) / 2;
        const grad = ctx.createLinearGradient(x1, 0, x2, 0);
        grad.addColorStop(0, fromColor);
        grad.addColorStop(1, toColor);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.bezierCurveTo(mid, y1, mid, y2, x2, y2);
        ctx.lineTo(x2, y2 + height);
        ctx.bezierCurveTo(mid, y2 + height, mid, y1 + height, x1, y1 + height);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
    };
    const fallbackPalette = ['#00acc1', '#5c7cfa', '#f59f00', '#9c36b5', '#ff6b6b', '#20c997', '#f06595', '#748ffc'];
    const palette = ['--chart-green', '--chart-blue', '--chart-amber', '--chart-purple', '--chart-coral', '--chart-indigo']
        .map((name, index) => {
            const value = chartColor(name);
            return /^#[0-9a-f]{6}$/i.test(value) ? value : fallbackPalette[index];
        }).concat(fallbackPalette.slice(6));
    const sourceColor = palette[0];
    ctx.fillStyle = chartColor('--ink');
    ctx.fillText(words.capturedEnergy + ' · ' + format(total, 'kWh', 3), 12, 15, roomTextMax);
    ctx.fillStyle = sourceColor;
    ctx.fillRect(15, 40, 10, Math.max(4, total * scale));
    const detail = node('details', null, 'flow-detail');
    if (large) detail.open = true;
    const list = node('ul');
    detail.append(node('summary', words.flowDetail), list);
    let sourceY = 40;
    let roomY = 40;
    let deviceY = 40;
    let deviceColorIndex = 0;
    groups.forEach((room, index) => {
        const height = room.kWh * scale;
        const color = palette[index % palette.length];
        const roomLabelY = roomY + Math.max(4, height) / 2;
        ribbon(25, sourceY, roomX, roomY, height, sourceColor + '55', color + '66');
        ctx.fillStyle = color;
        ctx.fillRect(roomX, roomY, 10, Math.max(4, height));
        const item = node('li', describe(room));
        const children = node('ul');
        item.append(children);
        list.append(item);
        let nextRoomY = roomY;
        for (const device of room.devices) {
            const width = device.kWh * scale;
            const deviceColor = palette[(deviceColorIndex++ + 1) % palette.length];
            const barHeight = Math.max(3, width);
            ribbon(roomX + 10, nextRoomY, deviceX, deviceY, width, color + '55', deviceColor + '70');
            ctx.fillStyle = deviceColor;
            ctx.fillRect(deviceX, deviceY, 10, barHeight);
            ctx.fillStyle = chartColor('--ink');
            ctx.fillText(describe(device), deviceX + 18, deviceY + barHeight / 2, deviceTextMax);
            children.append(node('li', describe(device)));
            nextRoomY += width;
            deviceY += gapStep + barHeight;
        }
        ctx.fillStyle = chartColor('--ink');
        ctx.fillText(describe(room), roomX + 18, Math.min(canvas.height - 12, roomLabelY), roomTextMax);
        sourceY += height;
        roomY = deviceY;
    });
    const wrapper = node('div', null, 'flow-surface');
    if (!large) {
        wrapper.title = words.expandFlow;
        wrapper.addEventListener('click', () => { location.hash = '#flow'; });
    }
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
        .map(time => [formatHour.format(time), snapshot?.hourly?.[time], time]);
}

function renderOverviewCharts() {
    const now = Date.now();
    const period = el('flowPeriod').value;
    const bounds = periodBounds(period, now);
    renderFlow(...bounds, 'flowChart', false);
    renderFlow(...bounds, 'flowChartFull', true);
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
        const suffix = attributed.incomplete ? ' · ' + words.overlapUnavailable :
            attributed.uncertain ? ' · ' + words.measurementIncomplete : '';
        cell.append(node('div', label + suffix, 'note'));
    }

    const status = device.energyReadingStatus;
    if (Object.hasOwn(words.deviceMeterStatus, status)) {
        cell.append(node('div', words.deviceMeterStatus[status], 'note'));
    } else if (!moved && Number.isFinite(device.energyKWh) && device.energyKWh >= 0) {
        const counter = node('details', null, 'device-details');
        counter.dataset.counter = key;
        counter.open = openCounters.has(key);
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
        group.open = previous.get(room)?.open ?? names.length === 1;
        const title = node('span', null, 'device-group-title');
        title.append(node('strong', room || words.unassigned), node('small', words.roomDevices(members.length)));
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

function renderRooms(rooms, devices) {
    const target = el('roomCards');
    const details = [...target.querySelectorAll('details')];
    const openRooms = new Set(details.filter(item => item.open).map(item => item.dataset.room));
    const focusedRoom = details.find(item => item.firstElementChild === document.activeElement)?.dataset.room;
    const devicesByRoom = new Map();
    for (const device of devices) {
        const key = device.room || '';
        if (!devicesByRoom.has(key)) devicesByRoom.set(key, []);
        devicesByRoom.get(key).push(device);
    }
    if (!rooms.length) {
        target.replaceChildren(node('p', words.noDevices, 'surface'));
        return;
    }
    let focus;
    const cards = rooms.map(room => {
        const key = room.name || '';
        const name = !key || key === 'Ohne Raum' ? words.unassigned : key;
        const card = node('article', null, 'room-card');
        const header = node('div', null, 'room-heading');
        const icon = node('span', '⌂', 'room-icon');
        icon.setAttribute('aria-hidden', 'true');
        header.append(icon, node('h3', name));
        const power = node('div', null, 'room-power');
        power.append(node('strong', format(room.powerW, 'W'), 'value'),
            node('span', room.overlapIncomplete ? words.overlapPartialRoom :
                Number.isFinite(room.powerW) ? words.roomPower : words.roomNoReading));
        card.append(header, power);
        if (Number.isFinite(room.todayEnergy)) card.append(node('p',
            words.roomToday + ': ' + formatMeterConsumption(room.todayEnergy), 'room-device-count'));
        const localDevices = devicesByRoom.get(key) || [];
        if (!localDevices.length) {
            card.append(node('p', words.roomDevices(room.devices || 0), 'room-device-count'));
            return card;
        }
        const disclosure = node('details');
        disclosure.dataset.room = key;
        disclosure.open = openRooms.has(key);
        const summary = node('summary', words.roomDevices(localDevices.length));
        summary.setAttribute('aria-label', name + ' · ' + summary.textContent);
        if (key === focusedRoom) focus = summary;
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
        disclosure.append(summary, list);
        card.append(disclosure);
        return card;
    });
    target.replaceChildren(...cards);
    focus?.focus({ preventScroll: true });
}

function renderInsights(insights, now) {
    el('energyInsights').hidden = !insights;
    if (!insights) return;
    const { comparison, cheapest } = insights;
    const activeComparison = insights.weekdayComparison || comparison;
    const topDriver = activeComparison?.trend === 'high' && insights.topConsumers?.[0];
    el('insightsComparison').textContent = activeComparison
        ? words.insightsCompare(activeComparison.yesterday, format(activeComparison.kWh, 'kWh'),
            format(activeComparison.average, 'kWh'), activeComparison.days, words.insightsTrend[activeComparison.trend]) +
            (topDriver ? ' · ' + words.insightsDriver(topDriver.name, format(topDriver.difference, 'kWh')) : '')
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

function renderHouseholdComparison(costs) {
    const benchmarks = [1500, 2400, 3200, 4000, 4800];
    const select = el('householdSize');
    const configured = Number.isInteger(snapshot?.householdPersons) && snapshot.householdPersons >= 1 ? snapshot.householdPersons : null;
    let saved = null;
    try { saved = localStorage.getItem('hotwin-energy-manager.' + selectedInstance + '.householdSize'); } catch { /* optional storage */ }
    const activeChoice = saved || (configured ? String(Math.min(5, configured)) : '2');
    select.replaceChildren(...words.householdOptions.map((label, idx) => new Option(label, String(idx + 1))));
    select.value = ['1', '2', '3', '4', '5'].includes(activeChoice) ? activeChoice : '2';
    const persons = !saved && configured ? configured : Number(select.value);
    const refKWh = persons <= 5 ? (benchmarks[persons - 1] || 2400) : benchmarks[4] + (persons - 5) * 800;
    const dailyEnergy = costs?.sample?.days >= 7 && Number.isFinite(costs?.sample?.kWh)
        ? costs.sample.kWh / costs.sample.days
        : null;
    const annual = dailyEnergy !== null
        ? dailyEnergy * (costs?.yearDays || 365)
        : (Number.isFinite(costs?.monthEnergyForecast) && costs?.monthDays > 0
            ? costs.monthEnergyForecast / costs.monthDays * (costs?.yearDays || 365)
            : null);
    const hasAnnual = Number.isFinite(annual) && annual >= 0;
    const diffKWh = hasAnnual ? annual - refKWh : null;
    const diffPct = hasAnnual ? (diffKWh / refKWh) * 100 : null;
    const status = el('householdStatus');
    if (!hasAnnual) {
        status.className = 'note';
        status.textContent = words.householdNoForecast;
    } else if (diffKWh <= 0) {
        status.className = 'note';
        status.textContent = words.householdBelow(format(Math.abs(diffPct), '%', 1), format(Math.abs(diffKWh), 'kWh', 0));
    } else {
        status.className = 'note budget-exceeded';
        status.textContent = words.householdAbove(format(diffPct, '%', 1), format(diffKWh, 'kWh', 0));
    }
    cards('householdCards', [
        [words.householdYourYear, format(annual, 'kWh', 0)],
        [words.householdBenchmark, format(refKWh, 'kWh', 0)],
        [words.householdDiff, hasAnnual ? (diffPct > 0 ? '+' : '') + format(diffPct, '%', 1) : '–'],
    ]);
    const badge = el('householdOverviewBadge');
    if (badge) badge.textContent = words.householdOptions[Math.min(5, persons) - 1] || (persons + ' ' + words.householdSizeLabel);
    const overviewCards = el('householdOverviewCards');
    if (overviewCards) {
        overviewCards.replaceChildren(...[
            [words.householdYourYear, format(annual, 'kWh', 0)],
            [words.householdBenchmark, format(refKWh, 'kWh', 0)],
            [words.householdDiff, hasAnnual ? (diffPct > 0 ? '+' : '') + format(diffPct, '%', 1) : '–'],
        ].map(([label, val]) => {
            const tile = node('a', null, 'summary-metric');
            tile.href = '#costs';
            tile.append(node('span', label, 'tile-label'), node('span', val, 'tile-value'));
            return tile;
        }));
    }
    const overviewStatus = el('householdOverviewStatus');
    if (overviewStatus) {
        overviewStatus.className = status.className;
        overviewStatus.textContent = status.textContent;
    }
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
    renderHouseholdComparison(costs);
    renderCostDevices();
    el('costExport').disabled = !snapshot || !Object.keys(snapshot.daily || {}).length;
}

function restoreCostInputs() {
    for (const id of ['costBudgetInput', 'compareRate']) {
        el(id).value = '';
        try { el(id).value = localStorage.getItem('hotwin-energy-manager.' + selectedInstance + '.' + id) || ''; } catch { /* optional storage */ }
    }
    try {
        const savedSize = localStorage.getItem('hotwin-energy-manager.' + selectedInstance + '.householdSize');
        if (savedSize) el('householdSize').value = savedSize;
    } catch { /* optional storage */ }
}

el('householdSize').addEventListener('change', () => {
    try { localStorage.setItem('hotwin-energy-manager.' + selectedInstance + '.householdSize', el('householdSize').value); } catch { /* optional storage */ }
    renderHouseholdComparison(snapshot?.costs);
});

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

function render() {
    const data = snapshot || {};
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
    el('versionLink').hidden = location.hash !== '#updates' && !data.version;
    renderStats();
    renderCosts();
    renderOverviewCharts();
}

el('flowPeriod').addEventListener('change', () => {
    el('flowPagePeriod').value = el('flowPeriod').value;
    renderOverviewCharts();
});
el('flowPagePeriod').addEventListener('change', () => {
    el('flowPeriod').value = el('flowPagePeriod').value;
    renderOverviewCharts();
});

const given = params.get('instance') ?? [...params.keys()].find(key => /^\d+$/.test(key));
let selectedInstance = /^\d+$/.test(given) ? given : '0';
let socket;
let stateId;
let connected = false;
let subscribed = false;
let lastAccessToken;

function overlapReasonText(device) {
    if (device.overlapStatus === 'invalid') return words.overlapInvalid;
    switch (device.overlapReason) {
    case 'stale': return words.overlapStale;
    case 'unreachable': return words.deviceUnreachable;
    case 'missing': return words.measurementIncomplete;
    default: return words.overlapUnavailable;
    }
}

function devicePowerReading(device) {
    if (!device.overlapStatus) return format(device.powerW, 'W');
    const card = node('span', null, 'meter-split');
    const raw = node('span', null, 'meter-split-line');
    const isChild = Boolean(device.upstreamName);
    raw.append(node('small', isChild ? words.overlapIndividual : words.overlapMeasured), node('strong', format(device.powerW, 'W')));
    card.append(raw);
    if (device.overlapStatus === 'active' || device.overlapStatus === 'uncertain') {
        if (!isChild) {
            const part = node('span', null, 'meter-split-line meter-split-net');
            part.append(node('small', words.overlapContribution), node('strong', format(device.contributionW, 'W')));
            card.append(part);
        }
        if (device.overlapStatus === 'uncertain') {
            card.append(node('small', overlapReasonText(device), 'meter-split-warning'));
            if (Number.isFinite(device.lastSuccessfulTs)) {
                card.append(node('small', words.lastSuccessfulMeasurement + ': ' + dateTime(device.lastSuccessfulTs), 'note'));
            }
        }
    } else {
        card.append(node('small', overlapReasonText(device), 'meter-split-warning'));
        if (Number.isFinite(device.lastSuccessfulTs)) {
            card.append(node('small', words.lastSuccessfulMeasurement + ': ' + dateTime(device.lastSuccessfulTs), 'note'));
        }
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
    if (!manualLanguage && data.language) {
        const nextLang = resolveDashboardLanguage(null, data.language, navigator.language);
        if (nextLang !== language) {
            language = nextLang;
            translate();
        }
    }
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
    const instance = 'hotwin-energy-manager.' + selectedInstance;
    socket.emit('sendTo', instance, 'getSnapshot', null, result => {
        if (!connected || stateId !== requested) return;
        if (Number.isFinite(result?.ts)) accept({ val: result });
    });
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
const themeParam = new URLSearchParams(location.search);
let adminTheme = themeParam.get('react') || themeParam.get('theme');
function chartColor(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}
function applyTheme() {
    const dark = adminTheme ? /dark/i.test(adminTheme) : false;
    const next = dark ? 'dark' : 'light';
    const changed = document.documentElement.dataset.theme !== next;
    document.documentElement.dataset.theme = next;
    if (changed && snapshot) renderOverviewCharts();
}
window.addEventListener('message', event => {
    if (event.source !== window.parent || event.origin !== location.origin) return;
    if (event.data?.type === 'updateTheme' && typeof event.data.themeName === 'string') {
        adminTheme = event.data.themeName;
        applyTheme();
    }
});
applyTheme();

function setDashboardLanguage(next) {
    manualLanguage = true;
    language = resolveDashboardLanguage(next, null, 'en');
    params.set('lang', language);
    const url = new URL(location.href);
    url.searchParams.set('lang', language);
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

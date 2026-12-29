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
        costScope: "Energía registrada solo de los puntos incluidos. Los costes variables excluyen energía sin tarifa y cargos fijos.",
        costProjection: "Previsión de costes y pagos anticipados",
        costSeven: "Costes variables · últimos 7 días",
        energySeven: "Energía · últimos 7 días",
        costBudget: "Presupuesto y comparación de tarifa fija",
        costBudgetInput: "Presupuesto mensual (€)",
        compareRate: "Tarifa bruta alternativa (ct/kWh)",
        budgetHint: "La comparación usa la misma energía mensual valorada sin cargos fijos alternativos. Los datos se guardan solo en este navegador.",
        deviceComparison: "Comparación de dispositivos",
        measuredDays: "Días medidos",
        energyPerDay: "kWh por día medido",
        paybackTitle: "Amortización de inversión",
        paybackCost: "Inversión (€)",
        paybackSavings: "Ahorro neto anual esperado (€)",
        paybackYears: "Amortización estimada",
        paybackNoSavings: "La amortización requiere un ahorro anual positivo.",
        years: "años",
        deviceEnergy: "Energía (kWh)",
        deviceCost: "Coste registrado (€)",
        devicePriceCoverage: "Cobertura de precios",
        costExport: "Exportar datos diarios como CSV",
        costExportHint: "Exporta todos los totales diarios registrados. Los valores faltantes quedan vacíos.",
        costToday: "Coste variable registrado hoy",
        costMonthEnergy: "Energía registrada este mes",
        costMonthVariable: "Costes variables este mes",
        costYearVariable: "Costes variables este año",
        costFixed: "Cargos fijos mensuales actuales",
        costAdvance: "Pago anticipado mensual actual",
        monthForecast: "Estimación mes completo",
        yearForecast: "Estimación año completo al ritmo actual",
        monthBalance: "Saldo mensual estimado (+/−)",
        yearBalance: "Saldo anual de contrato estimado (+/−)",
        monthEnergyForecast: "Energía mensual estimada",
        yearEnergyForecast: "Energía anual estimada",
        forecastHint: "Estimaciones basadas en los últimos 30 días excluyendo hoy. Se requieren al menos 7 días y 95 % de cobertura de precios. No es una factura ni garantía.",
        coverageLabel: "Energía valorada este mes",
        sampleLabel: "Días de muestra registrados",
        sampleCoverage: "Cobertura de precios de la muestra",
        budgetBalance: "Presupuesto restante frente a previsión",
        budgetExceeded: "Los costes mensuales previstos superan el presupuesto en",
        budgetNoForecast: "No hay suficientes datos para comprobar el presupuesto.",
        altVariable: "Costes variables alternativos sobre energía valorada",
        altDifference: "Ahorro alternativo (+) / coste extra (−)",
        householdTitle: "Comparación de hogares",
        householdSizeLabel: "Tamaño del hogar",
        householdOptions: ["1 persona","2 personas","3 personas","4 personas","5+ personas"],
        householdYourYear: "Consumo anual estimado",
        householdBenchmark: "Valor de referencia",
        householdDiff: "Diferencia respecto a referencia",
        householdHint: "Valores anuales típicos (aprox. 1.500 / 2.400 / 3.200 / 4.000 / 4.800 kWh/año sin calefacción eléctrica ni VE). Guardado solo en este navegador.",
        householdNoForecast: "Aún no hay suficientes datos para una comparación anual.",
        meterUnconfigured: "Seleccione un estado acumulativo en Wh o kWh en los ajustes de la instancia.",
        meterMissing: "No se encontró el estado del contador configurado.",
        meterUnit: "El estado del contador requiere unidad Wh o kWh.",
        meterUnavailable: "El contador configurado no tiene una lectura válida.",
        deviceMeterStatus: {"missing":"Sin lectura válida","resetPending":"Posible reinicio: esperando confirmación","spikePending":"Salto del contador: esperando confirmación","notAccepted":"Lectura no usada"},
        priceAwaiting: "Esperando precios para el intervalo actual.",
        insightsWaiting: "La comparación requiere una lectura de ayer y al menos tres de los siete días anteriores.",
        insightsPriceMissing: "No hay ningún intervalo con tarifa bruta calculada en las próximas 24 horas.",
        insightsTrend: {"high":"Inusualmente alto","low":"Inusualmente bajo","usual":"Dentro del rango habitual"},
        overlapCostHint: "Cada medidor muestra sus propias lecturas, que pueden superponerse. Los totales de estancia y hogar no suman dos veces los medidores enlazados.",
        priceChartLegend: "Azul · precio spot. Verde · tarifa bruta. ct/kWh.",
        flowDetail: "Estancias y dispositivos",
        chartsNoData: "No hay mediciones para este periodo.",
        flowCoverage: "El historial por dispositivo comienza con el registro en esta versión.",
        estimatedDistribution: "* Distribución diaria estimada tras una interrupción de medición",
        navVersion: "Versión y actualizaciones",
        coverage: "Los totales cubren los puntos seleccionados. Enlace medidores anidados en los ajustes para evitar doble conteo.",
        deviceHint: "Añada un contador, canal o dispositivo a la enumeración Strommessung o configúrelo manualmente.",
        sourceNames: ["aWATTar DE","Estado externo de ioBroker"],
        sourceUntil: "Precios hasta",
        tariffBreakdown: "Desglose de tarifa bruta",
        sourceStatus: {"ready":"Intervalo actual disponible","noInterval":"Sin intervalo actual","missing":"Estado no encontrado","invalid":"JSON o intervalos de precios no válidos","unavailable":"Estado no disponible","notConfigured":"Ningún estado configurado"},
        breakdownLabels: {"marketCt":"Precio spot","percentageCt":"Recargo porcentual","markupCt":"Otros recargos","electricityTaxCt":"Impuesto eléctrico","networkCt":"Peajes de red","concessionCt":"Canon de concesión","leviesCt":"Gravámenes","vatCt":"IVA","limitCt":"Ajuste por límite de precio"},
        priceHint: "Precios spot antes de impuestos y recargos. La tarifa bruta usa sus componentes de contrato en Europe/Berlin.",
        costHint: "Los costes variables cubren el consumo con tarifa asignable. Los cargos mensuales figuran en Contrato eléctrico.",
        contractWebHint: "Editar el contrato en ioBroker Admin → Instancias → Energy Manager → Tarifa y contrato.",
        provider: "Proveedor",
        tariffName: "Nombre de tarifa",
        tariffFormula: "Fórmula de precio",
        additive: "Precio spot alemán más recargos fijos",
        awattarHourly: "aWATTar Alemania HOURLY",
        unsupported: "Otra fórmula (cálculo no disponible)",
        baseMonthly: "Cuota base (€/mes neto)",
        meterAnnual: "Medición (€/año neto)",
        markupCt: "Recargo fijo del proveedor (ct/kWh neto)",
        networkCt: "Peajes de red (ct/kWh neto)",
        electricityTaxCt: "Impuesto eléctrico (ct/kWh neto)",
        concessionCt: "Canon de concesión (ct/kWh neto)",
        leviesCt: "Gravámenes (ct/kWh neto)",
        vatPercent: "IVA (%)",
        advanceMonthly: "Pago anticipado (€/mes bruto)",
        marketMarkupPercent: "Recargo sobre el precio spot absoluto (%)",
        energyMinGrossCt: "Precio mínimo (ct/kWh bruto; vacío = sin límite)",
        energyMaxGrossCt: "Precio máximo (ct/kWh bruto; vacío = sin límite)",
        tariffConfigured: "Activar cálculo de tarifa (inmediato si no hay fecha de inicio)",
        inactive: "El cálculo de tarifa está desactivado.",
        incomplete: "Faltan importes del contrato o no son válidos.",
        future: "El contrato aún no ha comenzado.",
        noMarket: "No hay precio de mercado actual disponible.",
        fixed: "Cargo fijo mensual (bruto)",
        extra: "Recargos (neto)",
        advance: "Pago anticipado mensual",
        contractStart: "Inicio de contrato",
        projectResponsible: "Responsable:",
        projectChangelog: "Historial de cambios",
        projectIssues: "Informar un error o sugerir mejora",
        projectReleases: "Versiones",
        releases: "Ver versiones e historial de cambios",
        enum: "Enumeración de medición",
        householdBelow: (pct, kwh) => `${pct} por debajo de la referencia (${kwh} menos al año).`,
        householdAbove: (pct, kwh) => `${pct} por encima de la referencia (${kwh} más al año).`,
        priceValidity: (start, end) => `Válido desde ${start} hasta ${end}`,
        insightsDriver: (name, diff) => `Principal impulsor: ${name} (+${diff})`,
        insightsCompare: (day, usage, average, count, trend) => `${trend}. Registrado el ${day}: ${usage}. Media de ${count} días previos: ${average}.`,
        insightsRate: (from, to, rate) => `Tarifa bruta más baja en las próximas 24 horas: ${rate} (${from} a ${to}).`,
        roomDevices: count => count === 1 ? "1 dispositivo" : count + " dispositivos",
        overlapDownstream: parent => "Tras " + parent,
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
        costScope: "Énergie enregistrée des points inclus uniquement. Les coûts variables excluent l’énergie non tarifée et les frais fixes.",
        costProjection: "Prévision des coûts et acomptes",
        costSeven: "Coûts variables · 7 derniers jours",
        energySeven: "Énergie · 7 derniers jours",
        costBudget: "Budget et comparaison à tarif fixe",
        costBudgetInput: "Budget mensuel (€)",
        compareRate: "Tarif brut alternatif (ct/kWh)",
        budgetHint: "La comparaison utilise la même énergie mensuelle tarifée sans frais fixes alternatifs. Stocké uniquement dans ce navigateur.",
        deviceComparison: "Comparaison des appareils",
        measuredDays: "Jours mesurés",
        energyPerDay: "kWh par jour mesuré",
        paybackTitle: "Retour sur investissement",
        paybackCost: "Investissement (€)",
        paybackSavings: "Économie nette annuelle attendue (€)",
        paybackYears: "Retour estimé",
        paybackNoSavings: "Le retour nécessite une économie annuelle positive.",
        years: "ans",
        deviceEnergy: "Énergie (kWh)",
        deviceCost: "Coût enregistré (€)",
        devicePriceCoverage: "Couverture des prix",
        costExport: "Exporter les données quotidiennes en CSV",
        costExportHint: "Exporte tous les totaux quotidiens. Les valeurs manquantes restent vides.",
        costToday: "Coût variable enregistré aujourd’hui",
        costMonthEnergy: "Énergie enregistrée ce mois",
        costMonthVariable: "Coûts variables ce mois",
        costYearVariable: "Coûts variables cette année",
        costFixed: "Frais fixes mensuels actuels",
        costAdvance: "Acompte mensuel actuel",
        monthForecast: "Estimation mois complet",
        yearForecast: "Estimation année complète au rythme actuel",
        monthBalance: "Solde mensuel estimé (+/−)",
        yearBalance: "Solde annuel estimé (+/−)",
        monthEnergyForecast: "Énergie mensuelle estimée",
        yearEnergyForecast: "Énergie annuelle estimée",
        forecastHint: "Estimations sur les 30 derniers jours hors aujourd’hui. Au moins 7 jours et 95 % de couverture des prix requis. Ne constitue pas une facture.",
        coverageLabel: "Énergie tarifée ce mois",
        sampleLabel: "Jours d’échantillon enregistrés",
        sampleCoverage: "Couverture des prix de l’échantillon",
        budgetBalance: "Budget restant par rapport à la prévision",
        budgetExceeded: "Les coûts mensuels prévus dépassent le budget de",
        budgetNoForecast: "Pas assez de données pour vérifier le budget.",
        altVariable: "Coûts variables alternatifs sur l’énergie tarifée",
        altDifference: "Économie alternative (+) / surcoût (−)",
        householdTitle: "Comparaison des foyers",
        householdSizeLabel: "Taille du foyer",
        householdOptions: ["1 personne","2 personnes","3 personnes","4 personnes","5+ personnes"],
        householdYourYear: "Consommation annuelle estimée",
        householdBenchmark: "Valeur de référence",
        householdDiff: "Écart par rapport à la référence",
        householdHint: "Repères annuels typiques (env. 1 500 / 2 400 / 3 200 / 4 000 / 4 800 kWh/an sans chauffage électrique ni VE). Stocké localement.",
        householdNoForecast: "Pas encore assez de données pour une comparaison annuelle.",
        meterUnconfigured: "Sélectionnez un état cumulatif en Wh ou kWh dans les paramètres de l’instance.",
        meterMissing: "L’état de compteur configuré est introuvable.",
        meterUnit: "L’état du compteur doit avoir l’unité Wh ou kWh.",
        meterUnavailable: "Le compteur configuré n’a pas de lecture valide.",
        deviceMeterStatus: {"missing":"Aucune lecture valide","resetPending":"Réinitialisation possible : en attente","spikePending":"Saut de compteur : en attente","notAccepted":"Lecture non utilisée"},
        priceAwaiting: "En attente des prix pour l’intervalle en cours.",
        insightsWaiting: "La comparaison nécessite une mesure d’hier et d’au moins trois des sept jours précédents.",
        insightsPriceMissing: "Aucun intervalle avec tarif brut calculé dans les prochaines 24 heures.",
        insightsTrend: {"high":"Inhabituellement élevé","low":"Inhabituellement bas","usual":"Dans la plage habituelle"},
        overlapCostHint: "Chaque compteur affiche ses propres lectures, qui peuvent se chevaucher. Les totaux par pièce et du foyer évitent le double comptage.",
        priceChartLegend: "Bleu · prix spot. Vert · tarif brut. ct/kWh.",
        flowDetail: "Pièces et appareils",
        chartsNoData: "Aucune mesure pour cette période.",
        flowCoverage: "L’historique par appareil débute avec l’enregistrement dans cette version.",
        estimatedDistribution: "* Répartition quotidienne estimée après une coupure de mesure",
        navVersion: "Version et mises à jour",
        coverage: "Les totaux couvrent les points sélectionnés. Liez les compteurs imbriqués dans les paramètres pour éviter le double comptage.",
        deviceHint: "Ajoutez un compteur, canal ou appareil à l’énumération Strommessung ou configurez-le manuellement.",
        sourceNames: ["aWATTar DE","État ioBroker externe"],
        sourceUntil: "Prix jusqu’au",
        tariffBreakdown: "Détail du tarif brut",
        sourceStatus: {"ready":"Intervalle actuel disponible","noInterval":"Aucun intervalle actuel","missing":"État introuvable","invalid":"JSON ou intervalles invalides","unavailable":"État indisponible","notConfigured":"Aucun état configuré"},
        breakdownLabels: {"marketCt":"Prix spot","percentageCt":"Majoration en %","markupCt":"Autres suppléments","electricityTaxCt":"Taxe électricité","networkCt":"Frais de réseau","concessionCt":"Redevance de concession","leviesCt":"Prélèvements","vatCt":"TVA","limitCt":"Ajustement plafond/plancher"},
        priceHint: "Prix spot avant taxes et suppléments. Le tarif brut utilise vos composants de contrat en Europe/Berlin.",
        costHint: "Les coûts variables couvrent la consommation avec tarif attribuable. Les frais fixes figurent sous Contrat d’électricité.",
        contractWebHint: "Modifier le contrat dans ioBroker Admin → Instances → Energy Manager → Tarif et contrat.",
        provider: "Fournisseur",
        tariffName: "Nom du tarif",
        tariffFormula: "Formule de prix",
        additive: "Prix spot allemand plus suppléments fixes",
        awattarHourly: "aWATTar Allemagne HOURLY",
        unsupported: "Autre formule (calcul indisponible)",
        baseMonthly: "Abonnement (€/mois HT)",
        meterAnnual: "Comptage (€/an HT)",
        markupCt: "Supplément fixe fournisseur (ct/kWh HT)",
        networkCt: "Frais de réseau (ct/kWh HT)",
        electricityTaxCt: "Taxe électricité (ct/kWh HT)",
        concessionCt: "Redevance de concession (ct/kWh HT)",
        leviesCt: "Prélèvements (ct/kWh HT)",
        vatPercent: "TVA (%)",
        advanceMonthly: "Acompte (€/mois TTC)",
        marketMarkupPercent: "Majoration sur le prix spot absolu (%)",
        energyMinGrossCt: "Prix minimum (ct/kWh TTC ; vide = illimité)",
        energyMaxGrossCt: "Prix maximum (ct/kWh TTC ; vide = illimité)",
        tariffConfigured: "Activer le calcul tarifaire (immédiat sans date de début)",
        inactive: "Le calcul tarifaire est désactivé.",
        incomplete: "Des montants de contrat requis manquent ou sont invalides.",
        future: "Le contrat n’a pas encore commencé.",
        noMarket: "Aucun prix de marché actuel disponible.",
        fixed: "Frais fixes mensuels (TTC)",
        extra: "Suppléments (HT)",
        advance: "Acompte mensuel",
        contractStart: "Début du contrat",
        projectResponsible: "Responsable :",
        projectChangelog: "Journal des modifications",
        projectIssues: "Signaler un bug ou suggérer une amélioration",
        projectReleases: "Versions",
        releases: "Voir les versions et le journal",
        enum: "Énumération de mesure",
        householdBelow: (pct, kwh) => `${pct} sous la référence (${kwh} de moins par an).`,
        householdAbove: (pct, kwh) => `${pct} au-dessus de la référence (${kwh} de plus par an).`,
        priceValidity: (start, end) => `Valable du ${start} au ${end}`,
        insightsDriver: (name, diff) => `Facteur principal : ${name} (+${diff})`,
        insightsCompare: (day, usage, average, count, trend) => `${trend}. Enregistré le ${day} : ${usage}. Moyenne sur ${count} jours précédents : ${average}.`,
        insightsRate: (from, to, rate) => `Tarif brut le plus bas dans les prochaines 24 h : ${rate} (${from} à ${to}).`,
        roomDevices: count => count === 1 ? "1 appareil" : count + " appareils",
        overlapDownstream: parent => "Après " + parent,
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
        costScope: "Energia registrata solo dai punti inclusi. I costi variabili escludono energia senza tariffa e costi fissi.",
        costProjection: "Previsione costi e acconti",
        costSeven: "Costi variabili · ultimi 7 giorni",
        energySeven: "Energia · ultimi 7 giorni",
        costBudget: "Budget e confronto tariffa fissa",
        costBudgetInput: "Budget mensile (€)",
        compareRate: "Tariffa lorda alternativa (ct/kWh)",
        budgetHint: "Il confronto usa la stessa energia mensile valorizzata senza costi fissi alternativi. Salvato solo in questo browser.",
        deviceComparison: "Confronto dispositivi",
        measuredDays: "Giorni misurati",
        energyPerDay: "kWh per giorno misurato",
        paybackTitle: "Ritorno dell’investimento",
        paybackCost: "Investimento (€)",
        paybackSavings: "Risparmio netto annuo atteso (€)",
        paybackYears: "Ritorno stimato",
        paybackNoSavings: "Il ritorno richiede un risparmio annuo positivo.",
        years: "anni",
        deviceEnergy: "Energia (kWh)",
        deviceCost: "Costo registrato (€)",
        devicePriceCoverage: "Copertura prezzi",
        costExport: "Esporta dati giornalieri in CSV",
        costExportHint: "Esporta tutti i totali giornalieri. I valori mancanti restano vuoti.",
        costToday: "Costo variabile registrato oggi",
        costMonthEnergy: "Energia registrata questo mese",
        costMonthVariable: "Costi variabili questo mese",
        costYearVariable: "Costi variabili quest’anno",
        costFixed: "Costi fissi mensili attuali",
        costAdvance: "Acconto mensile attuale",
        monthForecast: "Stima mese intero",
        yearForecast: "Stima anno intero al ritmo attuale",
        monthBalance: "Saldo mensile stimato (+/−)",
        yearBalance: "Saldo annuale stimato (+/−)",
        monthEnergyForecast: "Energia mensile stimata",
        yearEnergyForecast: "Energia annuale stimata",
        forecastHint: "Stime sugli ultimi 30 giorni escluso oggi. Richiesti almeno 7 giorni e 95 % di copertura prezzi. Non è una bolletta.",
        coverageLabel: "Energia valorizzata questo mese",
        sampleLabel: "Giorni campione registrati",
        sampleCoverage: "Copertura prezzi del campione",
        budgetBalance: "Budget residuo rispetto alla previsione",
        budgetExceeded: "I costi mensili previsti superano il budget di",
        budgetNoForecast: "Dati insufficienti per verificare il budget.",
        altVariable: "Costi variabili alternativi su energia valorizzata",
        altDifference: "Risparmio alternativo (+) / costo extra (−)",
        householdTitle: "Confronto domestico",
        householdSizeLabel: "Dimensione nucleo",
        householdOptions: ["1 persona","2 persone","3 persone","4 persone","5+ persone"],
        householdYourYear: "Consumo annuo stimato",
        householdBenchmark: "Valore di riferimento",
        householdDiff: "Differenza rispetto al riferimento",
        householdHint: "Valori annui tipici (circa 1.500 / 2.400 / 3.200 / 4.000 / 4.800 kWh/anno senza riscaldamento elettrico o EV). Salvato localmente.",
        householdNoForecast: "Dati ancora insufficienti per un confronto annuale.",
        meterUnconfigured: "Seleziona uno stato cumulativo in Wh o kWh nelle impostazioni dell’istanza.",
        meterMissing: "Lo stato del contatore configurato non è stato trovato.",
        meterUnit: "Lo stato del contatore richiede l’unità Wh o kWh.",
        meterUnavailable: "Il contatore configurato non ha una lettura valida.",
        deviceMeterStatus: {"missing":"Nessuna lettura valida","resetPending":"Possibile reset: in attesa di conferma","spikePending":"Salto contatore: in attesa di conferma","notAccepted":"Lettura non usata"},
        priceAwaiting: "In attesa dei prezzi per l’intervallo corrente.",
        insightsWaiting: "Il confronto richiede una lettura di ieri e almeno tre dei sette giorni precedenti.",
        insightsPriceMissing: "Nessun intervallo con tariffa lorda calcolata nelle prossime 24 ore.",
        insightsTrend: {"high":"Insolitamente alto","low":"Insolitamente basso","usual":"Nella norma"},
        overlapCostHint: "I singoli contatori mostrano le proprie letture, che possono sovrapporsi. I totali di stanza e casa non contano due volte i contatori collegati.",
        priceChartLegend: "Blu · prezzo spot. Verde · tariffa lorda. ct/kWh.",
        flowDetail: "Stanze e dispositivi",
        chartsNoData: "Nessuna misurazione per questo periodo.",
        flowCoverage: "Lo storico per dispositivo inizia dalla registrazione in questa versione.",
        estimatedDistribution: "* Ripartizione giornaliera stimata dopo un’interruzione",
        navVersion: "Versione e aggiornamenti",
        coverage: "I totali coprono i punti selezionati. Collega i contatori nidificati nelle impostazioni per evitare doppi conteggi.",
        deviceHint: "Aggiungi un contatore, canale o dispositivo all’enumerazione Strommessung o configuralo manualmente.",
        sourceNames: ["aWATTar DE","Stato esterno ioBroker"],
        sourceUntil: "Prezzi fino a",
        tariffBreakdown: "Dettaglio tariffa lorda",
        sourceStatus: {"ready":"Intervallo attuale disponibile","noInterval":"Nessun intervallo attuale","missing":"Stato non trovato","invalid":"JSON o intervalli non validi","unavailable":"Stato non disponibile","notConfigured":"Nessuno stato configurato"},
        breakdownLabels: {"marketCt":"Prezzo spot","percentageCt":"Maggiorazione %","markupCt":"Altri supplementi","electricityTaxCt":"Imposta elettrica","networkCt":"Oneri di rete","concessionCt":"Canone di concessione","leviesCt":"Prelievi","vatCt":"IVA","limitCt":"Adeguamento limite prezzo"},
        priceHint: "Prezzi spot al netto di imposte e supplementi. La tariffa lorda usa i componenti del contratto in Europe/Berlin.",
        costHint: "I costi variabili coprono i consumi con tariffa attribuibile. I costi fissi sono in Contratto elettrico.",
        contractWebHint: "Modifica il contratto in ioBroker Admin → Istanze → Energy Manager → Tariffa e contratto.",
        provider: "Fornitore",
        tariffName: "Nome tariffa",
        tariffFormula: "Formula prezzo",
        additive: "Prezzo spot tedesco più supplementi fissi",
        awattarHourly: "aWATTar Germania HOURLY",
        unsupported: "Altra formula (calcolo non disponibile)",
        baseMonthly: "Quota fissa (€/mese netto)",
        meterAnnual: "Misurazione (€/anno netto)",
        markupCt: "Supplemento fisso fornitore (ct/kWh netto)",
        networkCt: "Oneri di rete (ct/kWh netto)",
        electricityTaxCt: "Imposta elettrica (ct/kWh netto)",
        concessionCt: "Canone concessione (ct/kWh netto)",
        leviesCt: "Prelievi (ct/kWh netto)",
        vatPercent: "IVA (%)",
        advanceMonthly: "Acconto (€/mese lordo)",
        marketMarkupPercent: "Maggiorazione sul prezzo spot assoluto (%)",
        energyMinGrossCt: "Prezzo minimo (ct/kWh lordo; vuoto = nessun limite)",
        energyMaxGrossCt: "Prezzo massimo (ct/kWh lordo; vuoto = nessun limite)",
        tariffConfigured: "Attiva calcolo tariffario (immediato senza data di inizio)",
        inactive: "Il calcolo tariffario è disattivato.",
        incomplete: "Importi contrattuali mancanti o non validi.",
        future: "Il contratto non è ancora iniziato.",
        noMarket: "Nessun prezzo di mercato attuale disponibile.",
        fixed: "Costo fisso mensile (lordo)",
        extra: "Supplementi (netto)",
        advance: "Acconto mensile",
        contractStart: "Inizio contratto",
        projectResponsible: "Responsabile:",
        projectChangelog: "Registro modifiche",
        projectIssues: "Segnala un bug o suggerisci una funzione",
        projectReleases: "Versioni",
        releases: "Vedi versioni e registro modifiche",
        enum: "Enumerazione misurazione",
        householdBelow: (pct, kwh) => `${pct} sotto il riferimento (${kwh} in meno all’anno).`,
        householdAbove: (pct, kwh) => `${pct} sopra il riferimento (${kwh} in più all’anno).`,
        priceValidity: (start, end) => `Valido da ${start} a ${end}`,
        insightsDriver: (name, diff) => `Fattore principale: ${name} (+${diff})`,
        insightsCompare: (day, usage, average, count, trend) => `${trend}. Registrato il ${day}: ${usage}. Media di ${count} giorni precedenti: ${average}.`,
        insightsRate: (from, to, rate) => `Tariffa lorda più bassa nelle prossime 24 ore: ${rate} (${from} - ${to}).`,
        roomDevices: count => count === 1 ? "1 dispositivo" : count + " dispositivi",
        overlapDownstream: parent => "Dopo " + parent,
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
        costScope: "Geregistreerde energie alleen van opgenomen meetpunten. Variabele kosten zijn exclusief onbeprijsde energie en vaste lasten.",
        costProjection: "Kostenprognose en voorschotten",
        costSeven: "Variabele kosten · laatste 7 dagen",
        energySeven: "Energie · laatste 7 dagen",
        costBudget: "Budget en vergelijking vast tarief",
        costBudgetInput: "Maandbudget (€)",
        compareRate: "Alternatief brutotarief (ct/kWh)",
        budgetHint: "Vergelijking gebruikt dezelfde beprijsde maandenergie zonder alternatieve vaste lasten. Alleen in deze browser opgeslagen.",
        deviceComparison: "Apparaatvergelijking",
        measuredDays: "Gemeten dagen",
        energyPerDay: "kWh per gemeten dag",
        paybackTitle: "Terugverdientijd",
        paybackCost: "Investering (€)",
        paybackSavings: "Verwachte jaarlijkse nettobesparing (€)",
        paybackYears: "Geschatte terugverdientijd",
        paybackNoSavings: "Terugverdientijd vereist een positieve jaarlijkse besparing.",
        years: "jaar",
        deviceEnergy: "Energie (kWh)",
        deviceCost: "Geregistreerde kosten (€)",
        devicePriceCoverage: "Prijsdekking",
        costExport: "Daggegevens als CSV exporteren",
        costExportHint: "Exporteer alle dagtotalen. Ontbrekende waarden blijven leeg.",
        costToday: "Variabele kosten vandaag",
        costMonthEnergy: "Geregistreerde energie deze maand",
        costMonthVariable: "Variabele kosten deze maand",
        costYearVariable: "Variabele kosten dit jaar",
        costFixed: "Huidige maandelijkse vaste lasten",
        costAdvance: "Huidig maandelijks voorschot",
        monthForecast: "Schatting volledige maand",
        yearForecast: "Schatting volledig jaar op huidig niveau",
        monthBalance: "Geschat maandsaldo (+/−)",
        yearBalance: "Geschat jaarsaldo (+/−)",
        monthEnergyForecast: "Geschatte maandenergie",
        yearEnergyForecast: "Geschat jaarverbruik",
        forecastHint: "Schattingen op basis van de laatste 30 dagen exclusief vandaag. Minimaal 7 dagen en 95 % prijsdekking vereist. Geen factuur of garantie.",
        coverageLabel: "Beprijsde energie deze maand",
        sampleLabel: "Geregistreerde steekproefdagen",
        sampleCoverage: "Prijsdekking van steekproef",
        budgetBalance: "Resterend budget t.o.v. prognose",
        budgetExceeded: "De verwachte maandkosten overschrijden het budget met",
        budgetNoForecast: "Onvoldoende gegevens om het budget te controleren.",
        altVariable: "Alternatieve variabele kosten op beprijsde energie",
        altDifference: "Alternatieve besparing (+) / meerkosten (−)",
        householdTitle: "Huishoudvergelijking",
        householdSizeLabel: "Huishoudgrootte",
        householdOptions: ["1 persoon","2 personen","3 personen","4 personen","5+ personen"],
        householdYourYear: "Geschat jaarverbruik",
        householdBenchmark: "Referentiewaarde",
        householdDiff: "Verschil t.o.v. referentie",
        householdHint: "Typische jaarwaarden (ca. 1.500 / 2.400 / 3.200 / 4.000 / 4.800 kWh/jaar zonder warmtepomp of EV). Alleen lokaal opgeslagen.",
        householdNoForecast: "Nog onvoldoende gegevens voor een jaarvergelijking.",
        meterUnconfigured: "Selecteer een cumulatieve Wh- of kWh-state in de instantie-instellingen.",
        meterMissing: "De geconfigureerde meterstate is niet gevonden.",
        meterUnit: "De meterstate vereist de eenheid Wh of kWh.",
        meterUnavailable: "De geconfigureerde meter heeft geen geldige meting.",
        deviceMeterStatus: {"missing":"Geen geldige meting","resetPending":"Mogelijke reset: wacht op bevestiging","spikePending":"Metersprong: wacht op bevestiging","notAccepted":"Meting niet gebruikt"},
        priceAwaiting: "Wachten op prijzen voor het huidige interval.",
        insightsWaiting: "Voor vergelijking zijn een meting van gisteren en minstens drie van de zeven voorgaande dagen nodig.",
        insightsPriceMissing: "Geen komend interval met berekend brutotarief in de volgende 24 uur.",
        insightsTrend: {"high":"Ongewoon hoog","low":"Ongewoon laag","usual":"Binnen het gebruikelijke bereik"},
        overlapCostHint: "Individuele meters tonen hun eigen waarden, die kunnen overlappen. Ruimte- en huistotalen tellen gekoppelde meters niet dubbel.",
        priceChartLegend: "Blauw · spotprijs. Groen · brutotarief. ct/kWh.",
        flowDetail: "Ruimtes en apparaten",
        chartsNoData: "Geen metingen voor deze periode.",
        flowCoverage: "Apparaathistorie start vanaf de opname in deze versie.",
        estimatedDistribution: "* Dagverdeling geschat na een meetonderbreking",
        navVersion: "Versie en updates",
        coverage: "Totalen dekken de geselecteerde meetpunten. Koppel geneste meters in de instellingen om dubbeltelling te voorkomen.",
        deviceHint: "Voeg een meter, kanaal of apparaat toe aan de enum Strommessung of configureer deze handmatig.",
        sourceNames: ["aWATTar DE","Externe ioBroker-state"],
        sourceUntil: "Prijzen t/m",
        tariffBreakdown: "Opbouw brutotarief",
        sourceStatus: {"ready":"Huidig interval beschikbaar","noInterval":"Geen huidig interval","missing":"State niet gevonden","invalid":"Ongeldige prijs-JSON of intervallen","unavailable":"State niet beschikbaar","notConfigured":"Geen state geconfigureerd"},
        breakdownLabels: {"marketCt":"Spotprijs","percentageCt":"Procentuele toeslag","markupCt":"Overige toeslagen","electricityTaxCt":"Energiebelasting","networkCt":"Netbeheerkosten","concessionCt":"Concessievergoeding","leviesCt":"Heffingen","vatCt":"BTW","limitCt":"Prijslimiet-aanpassing"},
        priceHint: "Day-ahead marktprijzen vóór belastingen en toeslagen. Brutotarief gebruikt uw contractonderdelen in Europe/Berlin.",
        costHint: "Variabele kosten dekken verbruik met toewijsbaar tarief. Maandelijkse lasten staan onder Stroomcontract.",
        contractWebHint: "Bewerk het contract in ioBroker Admin → Instanties → Energy Manager → Tarief & contract.",
        provider: "Leverancier",
        tariffName: "Tariefnaam",
        tariffFormula: "Prijsformule",
        additive: "Duitse spotprijs plus vaste toeslagen",
        awattarHourly: "aWATTar Duitsland HOURLY",
        unsupported: "Andere formule (berekening niet beschikbaar)",
        baseMonthly: "Vastrecht (€/maand netto)",
        meterAnnual: "Meetkosten (€/jaar netto)",
        markupCt: "Vaste leveranciersopslag (ct/kWh netto)",
        networkCt: "Netkosten (ct/kWh netto)",
        electricityTaxCt: "Energiebelasting (ct/kWh netto)",
        concessionCt: "Concessievergoeding (ct/kWh netto)",
        leviesCt: "Heffingen (ct/kWh netto)",
        vatPercent: "BTW (%)",
        advanceMonthly: "Voorschot (€/maand bruto)",
        marketMarkupPercent: "Opslag op absolute spotprijs (%)",
        energyMinGrossCt: "Minimumprijs (ct/kWh bruto; leeg = geen limiet)",
        energyMaxGrossCt: "Maximumprijs (ct/kWh bruto; leeg = geen limiet)",
        tariffConfigured: "Tariefberekening inschakelen (direct zonder startdatum)",
        inactive: "Tariefberekening is uitgeschakeld.",
        incomplete: "Vereiste contractbedragen ontbreken of zijn ongeldig.",
        future: "Het contract is nog niet begonnen.",
        noMarket: "Geen huidige marktprijs beschikbaar.",
        fixed: "Maandelijkse vaste lasten (bruto)",
        extra: "Toeslagen (netto)",
        advance: "Maandelijks voorschot",
        contractStart: "Contractstart",
        projectResponsible: "Verantwoordelijk:",
        projectChangelog: "Wijzigingslogboek",
        projectIssues: "Bug melden of functie voorstellen",
        projectReleases: "Releases",
        releases: "Bekijk releases en wijzigingslogboek",
        enum: "Energiemeting-enum",
        householdBelow: (pct, kwh) => `${pct} onder de referentie (${kwh} minder per jaar).`,
        householdAbove: (pct, kwh) => `${pct} boven de referentie (${kwh} meer per jaar).`,
        priceValidity: (start, end) => `Geldig van ${start} tot ${end}`,
        insightsDriver: (name, diff) => `Hoofdoorzaak: ${name} (+${diff})`,
        insightsCompare: (day, usage, average, count, trend) => `${trend}. Op ${day} geregistreerd: ${usage}. Gemiddelde van ${count} voorgaande dagen: ${average}.`,
        insightsRate: (from, to, rate) => `Laagste brutotarief in de komende 24 uur: ${rate} (${from} tot ${to}).`,
        roomDevices: count => count === 1 ? "1 apparaat" : count + " apparaten",
        overlapDownstream: parent => "Achter " + parent,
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
        costScope: "Zarejestrowana energia tylko z uwzględnionych punktów. Koszty zmienne nie obejmują energii bez taryfy i opłat stałych.",
        costProjection: "Prognoza kosztów i zaliczek",
        costSeven: "Koszty zmienne · ostatnie 7 dni",
        energySeven: "Energia · ostatnie 7 dni",
        costBudget: "Budżet i porównanie ze stałą ceną",
        costBudgetInput: "Budżet miesięczny (€)",
        compareRate: "Alternatywna stawka brutto (ct/kWh)",
        budgetHint: "Porównanie używa tej samej wycenionej energii miesięcznej bez alternatywnych opłat stałych. Dane zapisywane tylko w tej przeglądarce.",
        deviceComparison: "Porównanie urządzeń",
        measuredDays: "Dni pomiarowe",
        energyPerDay: "kWh na dzień pomiarowy",
        paybackTitle: "Zwrot z inwestycji",
        paybackCost: "Inwestycja (€)",
        paybackSavings: "Oczekiwane roczne oszczędności netto (€)",
        paybackYears: "Szacowany zwrot",
        paybackNoSavings: "Zwrot wymaga dodatnich rocznych oszczędności.",
        years: "lat",
        deviceEnergy: "Energia (kWh)",
        deviceCost: "Zarejestrowany koszt (€)",
        devicePriceCoverage: "Pokrycie cenowe",
        costExport: "Eksportuj dane dzienne jako CSV",
        costExportHint: "Eksportuje wszystkie sumy dzienne. Brakujące wartości pozostają puste.",
        costToday: "Zarejestrowany koszt zmienny dziś",
        costMonthEnergy: "Energia zarejestrowana w tym miesiącu",
        costMonthVariable: "Koszty zmienne w tym miesiącu",
        costYearVariable: "Koszty zmienne w tym roku",
        costFixed: "Obecne miesięczne opłaty stałe",
        costAdvance: "Obecna miesięczna zaliczka",
        monthForecast: "Prognoza pełnego miesiąca",
        yearForecast: "Prognoza pełnego roku przy obecnym poziomie",
        monthBalance: "Szacowane saldo miesięczne (+/−)",
        yearBalance: "Szacowane saldo roczne (+/−)",
        monthEnergyForecast: "Szacowana energia miesięczna",
        yearEnergyForecast: "Szacowana energia roczna",
        forecastHint: "Szacunki na podstawie ostatnich 30 dni bez dzisiaj. Wymagane co najmniej 7 dni i 95 % pokrycia cen. To nie jest rachunek.",
        coverageLabel: "Wyceniona energia w tym miesiącu",
        sampleLabel: "Zarejestrowane dni próby",
        sampleCoverage: "Pokrycie cen próby",
        budgetBalance: "Pozostały budżet wobec prognozy",
        budgetExceeded: "Prognozowane koszty miesięczne przekraczają budżet o",
        budgetNoForecast: "Za mało danych, aby sprawdzić budżet.",
        altVariable: "Alternatywne koszty zmienne dla wycenionej energii",
        altDifference: "Alternatywna oszczędność (+) / dopłata (−)",
        householdTitle: "Porównanie gospodarstw",
        householdSizeLabel: "Wielkość gospodarstwa",
        householdOptions: ["1 osoba","2 osoby","3 osoby","4 osoby","5+ osób"],
        householdYourYear: "Szacowane roczne zużycie",
        householdBenchmark: "Wartość referencyjna",
        householdDiff: "Różnica wobec wartości referencyjnej",
        householdHint: "Typowe roczne zużycie (ok. 1500 / 2400 / 3200 / 4000 / 4800 kWh/rok bez ogrzewania elektrycznego i EV). Zapisane lokalnie.",
        householdNoForecast: "Za mało danych do porównania rocznego.",
        meterUnconfigured: "Wybierz stan kumulacyjny Wh lub kWh w ustawieniach instancji.",
        meterMissing: "Nie znaleziono skonfigurowanego stanu licznika.",
        meterUnit: "Stan licznika wymaga jednostki Wh lub kWh.",
        meterUnavailable: "Skonfigurowany licznik nie ma prawidłowego odczytu.",
        deviceMeterStatus: {"missing":"Brak prawidłowego odczytu","resetPending":"Możliwy reset: oczekiwanie na potwierdzenie","spikePending":"Skok licznika: oczekiwanie na potwierdzenie","notAccepted":"Odczyt nieużyty"},
        priceAwaiting: "Oczekiwanie na ceny dla bieżącego przedziału.",
        insightsWaiting: "Porównanie wymaga odczytu z wczoraj i co najmniej trzech z siedmiu poprzednich dni.",
        insightsPriceMissing: "Brak nadchodzącego przedziału z obliczoną stawką brutto w ciągu najbliższych 24 godzin.",
        insightsTrend: {"high":"Niezwykle wysoko","low":"Niezwykle nisko","usual":"W zwykłym zakresie"},
        overlapCostHint: "Poszczególne liczniki pokazują własne odczyty, które mogą się nakładać. Sumy pomieszczeń i domu nie liczą powiązanych liczników podwójnie.",
        priceChartLegend: "Niebieski · cena spot. Zielony · stawka brutto. ct/kWh.",
        flowDetail: "Pomieszczenia i urządzenia",
        chartsNoData: "Brak pomiarów dla tego okresu.",
        flowCoverage: "Historia urządzeń rozpoczyna się od początku rejestracji w tej wersji.",
        estimatedDistribution: "* Rozkład dzienny oszacowany po przerwie w pomiarach",
        navVersion: "Wersja i aktualizacje",
        coverage: "Sumy obejmują wybrane punkty pomiarowe. Powiąż zagnieżdżone liczniki w ustawieniach, aby uniknąć podwójnego liczenia.",
        deviceHint: "Dodaj licznik, kanał lub urządzenie do wyliczenia Strommessung albo skonfiguruj ręcznie.",
        sourceNames: ["aWATTar DE","Zewnętrzny stan ioBroker"],
        sourceUntil: "Ceny do",
        tariffBreakdown: "Szczegóły stawki brutto",
        sourceStatus: {"ready":"Bieżący przedział dostępny","noInterval":"Brak bieżącego przedziału","missing":"Nie znaleziono stanu","invalid":"Nieprawidłowy JSON cen lub przedziały","unavailable":"Stan niedostępny","notConfigured":"Nie skonfigurowano stanu"},
        breakdownLabels: {"marketCt":"Cena spot","percentageCt":"Narzut procentowy","markupCt":"Inne dopłaty","electricityTaxCt":"Podatek od energii","networkCt":"Opłata sieciowa","concessionCt":"Opłata koncesyjna","leviesCt":"Daniny","vatCt":"VAT","limitCt":"Korekta limitu ceny"},
        priceHint: "Ceny spot przed podatkami i opłatami. Stawka brutto używa składników umowy w Europe/Berlin.",
        costHint: "Koszty zmienne obejmują zużycie z przypisaną taryfą. Opłaty miesięczne są w sekcji Umowa na prąd.",
        contractWebHint: "Edytuj umowę w ioBroker Admin → Instancje → Energy Manager → Taryfa i umowa.",
        provider: "Dostawca",
        tariffName: "Nazwa taryfy",
        tariffFormula: "Formuła cenowa",
        additive: "Niemiecka cena spot plus stałe dopłaty",
        awattarHourly: "aWATTar Niemcy HOURLY",
        unsupported: "Inna formuła (obliczenia niedostępne)",
        baseMonthly: "Opłata stała (€/mies. netto)",
        meterAnnual: "Pomiary (€/rok netto)",
        markupCt: "Stały narzut dostawcy (ct/kWh netto)",
        networkCt: "Opłaty sieciowe (ct/kWh netto)",
        electricityTaxCt: "Podatek od energii (ct/kWh netto)",
        concessionCt: "Opłata koncesyjna (ct/kWh netto)",
        leviesCt: "Daniny (ct/kWh netto)",
        vatPercent: "VAT (%)",
        advanceMonthly: "Zaliczka (€/mies. brutto)",
        marketMarkupPercent: "Narzut na bezwzględną cenę spot (%)",
        energyMinGrossCt: "Cena minimalna (ct/kWh brutto; puste = bez limitu)",
        energyMaxGrossCt: "Cena maksymalna (ct/kWh brutto; puste = bez limitu)",
        tariffConfigured: "Włącz obliczanie taryfy (natychmiast bez daty startu)",
        inactive: "Obliczanie taryfy jest wyłączone.",
        incomplete: "Wymagane kwoty umowy są niepełne lub nieprawidłowe.",
        future: "Umowa jeszcze się nie rozpoczęła.",
        noMarket: "Brak aktualnej ceny rynkowej.",
        fixed: "Miesięczna opłata stała (brutto)",
        extra: "Dopłaty (netto)",
        advance: "Zaliczka miesięczna",
        contractStart: "Początek umowy",
        projectResponsible: "Odpowiedzialny:",
        projectChangelog: "Lista zmian",
        projectIssues: "Zgłoś błąd lub zaproponuj funkcję",
        projectReleases: "Wydania",
        releases: "Zobacz wydania i listę zmian",
        enum: "Wyliczenie pomiaru energii",
        householdBelow: (pct, kwh) => `${pct} poniżej wartości referencyjnej (${kwh} mniej rocznie).`,
        householdAbove: (pct, kwh) => `${pct} powyżej wartości referencyjnej (${kwh} więcej rocznie).`,
        priceValidity: (start, end) => `Ważne od ${start} do ${end}`,
        insightsDriver: (name, diff) => `Główny czynnik: ${name} (+${diff})`,
        insightsCompare: (day, usage, average, count, trend) => `${trend}. Zarejestrowano ${day}: ${usage}. Średnia z ${count} poprzednich dni: ${average}.`,
        insightsRate: (from, to, rate) => `Najniższa stawka brutto w ciągu najbliższych 24 h: ${rate} (${from} do ${to}).`,
        roomDevices: count => count === 1 ? "1 urządzenie" : count + " urządzeń",
        overlapDownstream: parent => "Za " + parent,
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
        costScope: "Energia registada apenas dos pontos incluídos. Os custos variáveis excluem energia sem tarifa e encargos fixos.",
        costProjection: "Previsão de custos e adiantamentos",
        costSeven: "Custos variáveis · últimos 7 dias",
        energySeven: "Energia · últimos 7 dias",
        costBudget: "Orçamento e comparação de tarifa fixa",
        costBudgetInput: "Orçamento mensal (€)",
        compareRate: "Tarifa bruta alternativa (ct/kWh)",
        budgetHint: "A comparação usa a mesma energia mensal tarifada sem encargos fixos alternativos. Guardado apenas neste navegador.",
        deviceComparison: "Comparação de dispositivos",
        measuredDays: "Dias medidos",
        energyPerDay: "kWh por dia medido",
        paybackTitle: "Retorno do investimento",
        paybackCost: "Investimento (€)",
        paybackSavings: "Poupança líquida anual esperada (€)",
        paybackYears: "Retorno estimado",
        paybackNoSavings: "O retorno requer uma poupança anual positiva.",
        years: "anos",
        deviceEnergy: "Energia (kWh)",
        deviceCost: "Custo registado (€)",
        devicePriceCoverage: "Cobertura de preços",
        costExport: "Exportar dados diários como CSV",
        costExportHint: "Exporta todos os totais diários. Os valores em falta ficam vazios.",
        costToday: "Custo variável registado hoje",
        costMonthEnergy: "Energia registada este mês",
        costMonthVariable: "Custos variáveis este mês",
        costYearVariable: "Custos variáveis este ano",
        costFixed: "Encargos fixos mensais atuais",
        costAdvance: "Adiantamento mensal atual",
        monthForecast: "Estimativa mês completo",
        yearForecast: "Estimativa ano completo ao ritmo atual",
        monthBalance: "Saldo mensal estimado (+/−)",
        yearBalance: "Saldo anual estimado (+/−)",
        monthEnergyForecast: "Energia mensal estimada",
        yearEnergyForecast: "Energia anual estimada",
        forecastHint: "Estimativas nos últimos 30 dias excluindo hoje. Requer pelo menos 7 dias e 95 % de cobertura de preços. Não é uma fatura.",
        coverageLabel: "Energia tarifada este mês",
        sampleLabel: "Dias de amostra registados",
        sampleCoverage: "Cobertura de preços da amostra",
        budgetBalance: "Orçamento restante face à previsão",
        budgetExceeded: "Os custos mensais previstos excedem o orçamento em",
        budgetNoForecast: "Dados insuficientes para verificar o orçamento.",
        altVariable: "Custos variáveis alternativos na energia tarifada",
        altDifference: "Poupança alternativa (+) / custo extra (−)",
        householdTitle: "Comparação doméstica",
        householdSizeLabel: "Tamanho do agregado",
        householdOptions: ["1 pessoa","2 pessoas","3 pessoas","4 pessoas","5+ pessoas"],
        householdYourYear: "Consumo anual estimado",
        householdBenchmark: "Valor de referência",
        householdDiff: "Diferença face à referência",
        householdHint: "Valores anuais típicos (aprox. 1.500 / 2.400 / 3.200 / 4.000 / 4.800 kWh/ano sem aquecimento elétrico ou VE). Guardado localmente.",
        householdNoForecast: "Ainda sem dados suficientes para comparação anual.",
        meterUnconfigured: "Selecione um estado acumulativo em Wh ou kWh nas definições da instância.",
        meterMissing: "O estado do contador configurado não foi encontrado.",
        meterUnit: "O estado do contador requer unidade Wh ou kWh.",
        meterUnavailable: "O contador configurado não tem uma leitura válida.",
        deviceMeterStatus: {"missing":"Sem leitura válida","resetPending":"Possível reinício: a aguardar confirmação","spikePending":"Salto no contador: a aguardar confirmação","notAccepted":"Leitura não usada"},
        priceAwaiting: "A aguardar preços para o intervalo atual.",
        insightsWaiting: "A comparação requer uma leitura de ontem e pelo menos três dos sete dias anteriores.",
        insightsPriceMissing: "Nenhum intervalo com tarifa bruta calculada nas próximas 24 horas.",
        insightsTrend: {"high":"Invulgarmente alto","low":"Invulgarmente baixo","usual":"Dentro do intervalo habitual"},
        overlapCostHint: "Cada contador mostra as suas próprias leituras, que podem sobrepor-se. Os totais de divisão e casa não contam duas vezes.",
        priceChartLegend: "Azul · preço spot. Verde · tarifa bruta. ct/kWh.",
        flowDetail: "Divisões e dispositivos",
        chartsNoData: "Sem medições para este período.",
        flowCoverage: "O histórico por dispositivo inicia com o registo nesta versão.",
        estimatedDistribution: "* Distribuição diária estimada após falha de medição",
        navVersion: "Versão e atualizações",
        coverage: "Os totais cobrem os pontos selecionados. Associe contadores ligados nas definições para evitar contagem dupla.",
        deviceHint: "Adicione um contador, canal ou dispositivo à enumeração Strommessung ou configure-o manualmente.",
        sourceNames: ["aWATTar DE","Estado externo ioBroker"],
        sourceUntil: "Preços até",
        tariffBreakdown: "Detalhe da tarifa bruta",
        sourceStatus: {"ready":"Intervalo atual disponível","noInterval":"Sem intervalo atual","missing":"Estado não encontrado","invalid":"JSON ou intervalos inválidos","unavailable":"Estado indisponível","notConfigured":"Nenhum estado configurado"},
        breakdownLabels: {"marketCt":"Preço spot","percentageCt":"Acréscimo percentual","markupCt":"Outros acréscimos","electricityTaxCt":"Imposto elétrico","networkCt":"Tarifas de rede","concessionCt":"Taxa de concessão","leviesCt":"Taxas","vatCt":"IVA","limitCt":"Ajuste de limite de preço"},
        priceHint: "Preços spot antes de impostos e encargos. A tarifa bruta usa os componentes do contrato em Europe/Berlin.",
        costHint: "Os custos variáveis cobrem o consumo com tarifa atribuível. Os encargos fixos constam em Contrato de eletricidade.",
        contractWebHint: "Editar contrato em ioBroker Admin → Instâncias → Energy Manager → Tarifa e contrato.",
        provider: "Fornecedor",
        tariffName: "Nome da tarifa",
        tariffFormula: "Fórmula de preço",
        additive: "Preço spot alemão mais encargos fixos",
        awattarHourly: "aWATTar Alemanha HOURLY",
        unsupported: "Outra fórmula (cálculo indisponível)",
        baseMonthly: "Taxa base (€/mês líquido)",
        meterAnnual: "Contagem (€/ano líquido)",
        markupCt: "Acréscimo fixo do fornecedor (ct/kWh líquido)",
        networkCt: "Tarifas de rede (ct/kWh líquido)",
        electricityTaxCt: "Imposto elétrico (ct/kWh líquido)",
        concessionCt: "Taxa de concessão (ct/kWh líquido)",
        leviesCt: "Taxas (ct/kWh líquido)",
        vatPercent: "IVA (%)",
        advanceMonthly: "Adiantamento (€/mês bruto)",
        marketMarkupPercent: "Acréscimo sobre o preço spot absoluto (%)",
        energyMinGrossCt: "Preço mínimo (ct/kWh bruto; vazio = sem limite)",
        energyMaxGrossCt: "Preço máximo (ct/kWh bruto; vazio = sem limite)",
        tariffConfigured: "Ativar cálculo de tarifa (imediato sem data de início)",
        inactive: "O cálculo de tarifa está desativado.",
        incomplete: "Faltam valores do contrato ou são inválidos.",
        future: "O contrato ainda não começou.",
        noMarket: "Nenhum preço de mercado atual disponível.",
        fixed: "Encargo fixo mensal (bruto)",
        extra: "Encargos (líquido)",
        advance: "Adiantamento mensal",
        contractStart: "Início do contrato",
        projectResponsible: "Responsável:",
        projectChangelog: "Registo de alterações",
        projectIssues: "Reportar erro ou sugerir melhoria",
        projectReleases: "Versões",
        releases: "Ver versões e registo de alterações",
        enum: "Enumeração de medição",
        householdBelow: (pct, kwh) => `${pct} abaixo da referência (${kwh} a menos por ano).`,
        householdAbove: (pct, kwh) => `${pct} acima da referência (${kwh} a mais por ano).`,
        priceValidity: (start, end) => `Válido de ${start} até ${end}`,
        insightsDriver: (name, diff) => `Principal fator: ${name} (+${diff})`,
        insightsCompare: (day, usage, average, count, trend) => `${trend}. Registado em ${day}: ${usage}. Média de ${count} dias anteriores: ${average}.`,
        insightsRate: (from, to, rate) => `Tarifa bruta mais baixa nas próximas 24 horas: ${rate} (${from} a ${to}).`,
        roomDevices: count => count === 1 ? "1 dispositivo" : count + " dispositivos",
        overlapDownstream: parent => "Após " + parent,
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
        costScope: "Учтённая энергия только по включённым точкам. Переменные расходы не включают энергию без тарифа и постоянные платежи.",
        costProjection: "Прогноз расходов и авансы",
        costSeven: "Переменные расходы · 7 дней",
        energySeven: "Энергия · 7 дней",
        costBudget: "Бюджет и сравнение с фикс. тарифом",
        costBudgetInput: "Месячный бюджет (€)",
        compareRate: "Альтернативный тариф брутто (ct/kWh)",
        budgetHint: "Сравнение использует ту же оценённую энергию без альтернативных фикс. платежей. Сохраняется только в этом браузере.",
        deviceComparison: "Сравнение устройств",
        measuredDays: "Дней с измерениями",
        energyPerDay: "кВт·ч за измеренный день",
        paybackTitle: "Окупаемость инвестиций",
        paybackCost: "Инвестиции (€)",
        paybackSavings: "Ожидаемая годовая чистая экономия (€)",
        paybackYears: "Оценочная окупаемость",
        paybackNoSavings: "Окупаемость требует положительной годовой экономии.",
        years: "лет",
        deviceEnergy: "Энергия (кВт·ч)",
        deviceCost: "Учтённые расходы (€)",
        devicePriceCoverage: "Охват тарифами",
        costExport: "Экспорт дневных данных в CSV",
        costExportHint: "Экспорт всех дневных итогов. Отсутствующие значения остаются пустыми.",
        costToday: "Переменные расходы сегодня",
        costMonthEnergy: "Энергия за этот месяц",
        costMonthVariable: "Переменные расходы за месяц",
        costYearVariable: "Переменные расходы за год",
        costFixed: "Текущие месячные фикс. платежи",
        costAdvance: "Текущий месячный аванс",
        monthForecast: "Прогноз на полный месяц",
        yearForecast: "Прогноз на год по текущему уровню",
        monthBalance: "Оценочный баланс за месяц (+/−)",
        yearBalance: "Оценочный баланс за год (+/−)",
        monthEnergyForecast: "Оценка энергии за месяц",
        yearEnergyForecast: "Оценка энергии за год",
        forecastHint: "Оценка по последним 30 дням без сегодня. Требуется минимум 7 дней и 95 % охвата тарифом. Не является счётом.",
        coverageLabel: "Оценённая энергия за месяц",
        sampleLabel: "Дней выборки",
        sampleCoverage: "Охват цен выборки",
        budgetBalance: "Остаток бюджета к прогнозу",
        budgetExceeded: "Прогнозируемые расходы превышают бюджет на",
        budgetNoForecast: "Недостаточно данных для проверки бюджета.",
        altVariable: "Альтернативные переменные расходы",
        altDifference: "Экономия (+) / переплата (−)",
        householdTitle: "Сравнение домохозяйств",
        householdSizeLabel: "Размер домохозяйства",
        householdOptions: ["1 человек","2 человека","3 человека","4 человека","5+ человек"],
        householdYourYear: "Оценочное годовое потребление",
        householdBenchmark: "Эталонное значение",
        householdDiff: "Отклонение от эталона",
        householdHint: "Типичные годовые значения (около 1500 / 2400 / 3200 / 4000 / 4800 кВт·ч/год без электроотопления и ЭМ). Сохранено локально.",
        householdNoForecast: "Пока недостаточно данных для годового сравнения.",
        meterUnconfigured: "Выберите накопительный счётчик в Wh или kWh в настройках экземпляра.",
        meterMissing: "Настроенный объект счётчика не найден.",
        meterUnit: "Для счётчика требуется единица Wh или kWh.",
        meterUnavailable: "У настроенного счётчика нет достоверных показаний.",
        deviceMeterStatus: {"missing":"Нет достоверных показаний","resetPending":"Возможен сброс: ожидание подтверждения","spikePending":"Скачок счётчика: ожидание подтверждения","notAccepted":"Показание не использовано"},
        priceAwaiting: "Ожидание цен для текущего интервала.",
        insightsWaiting: "Для сравнения нужны показания за вчера и минимум три из семи предыдущих дней.",
        insightsPriceMissing: "Нет интервала с рассчитанным тарифом брутто в ближайшие 24 часа.",
        insightsTrend: {"high":"Необычно высоко","low":"Необычно низко","usual":"В пределах нормы"},
        overlapCostHint: "Отдельные счётчики показывают собственные значения, которые могут пересекаться. Суммы по комнатам и дому исключают двойной учёт.",
        priceChartLegend: "Синий · спотовая цена. Зелёный · тариф брутто. ct/kWh.",
        flowDetail: "Комнаты и устройства",
        chartsNoData: "Нет измерений за этот период.",
        flowCoverage: "История устройств начинается с момента записи в этой версии.",
        estimatedDistribution: "* Дневное распределение оценено после перерыва",
        navVersion: "Версия и обновления",
        coverage: "Итоги включают выбранные точки. Свяжите вложенные счётчики в настройках, чтобы избежать двойного учёта.",
        deviceHint: "Добавьте счётчик, канал или устройство в перечисление Strommessung или настройте вручную.",
        sourceNames: ["aWATTar DE","Внешний объект ioBroker"],
        sourceUntil: "Цены до",
        tariffBreakdown: "Детализация тарифа брутто",
        sourceStatus: {"ready":"Текущий интервал доступен","noInterval":"Нет текущего интервала","missing":"Объект не найден","invalid":"Некорректный JSON или интервалы","unavailable":"Объект недоступен","notConfigured":"Объект не настроен"},
        breakdownLabels: {"marketCt":"Спотовая цена","percentageCt":"Процентная надбавка","markupCt":"Прочие надбавки","electricityTaxCt":"Налог на энергию","networkCt":"Сетевой тариф","concessionCt":"Концессионный сбор","leviesCt":"Сборы","vatCt":"НДС","limitCt":"Коррекция ценового предела"},
        priceHint: "Биржевые цены до налогов и надбавок. Тариф брутто рассчитывается по параметрам договора в Europe/Berlin.",
        costHint: "Переменные расходы охватывают потребление с тарифом. Постоянные платежи указаны в разделе Договор.",
        contractWebHint: "Редактировать договор в ioBroker Admin → Экземпляры → Energy Manager → Тариф и договор.",
        provider: "Поставщик",
        tariffName: "Название тарифа",
        tariffFormula: "Формула цены",
        additive: "Немецкая спотовая цена плюс фикс. надбавки",
        awattarHourly: "aWATTar Германия HOURLY",
        unsupported: "Другая формула (расчёт недоступен)",
        baseMonthly: "Абонентская плата (€/мес. нетто)",
        meterAnnual: "Учёт (€/год нетто)",
        markupCt: "Фиксированная надбавка (ct/kWh нетто)",
        networkCt: "Сетевые сборы (ct/kWh нетто)",
        electricityTaxCt: "Налог на энергию (ct/kWh нетто)",
        concessionCt: "Концессионный сбор (ct/kWh нетто)",
        leviesCt: "Сборы (ct/kWh нетто)",
        vatPercent: "НДС (%)",
        advanceMonthly: "Аванс (€/мес. брутто)",
        marketMarkupPercent: "Надбавка к абсолютной спотовой цене (%)",
        energyMinGrossCt: "Мин. цена (ct/kWh брутто; пусто = без лимита)",
        energyMaxGrossCt: "Макс. цена (ct/kWh брутто; пусто = без лимита)",
        tariffConfigured: "Включить расчёт тарифа (сразу, если не задана дата начала)",
        inactive: "Расчёт тарифа отключён.",
        incomplete: "Необходимые суммы договора отсутствуют или неверны.",
        future: "Договор ещё не вступил в силу.",
        noMarket: "Нет текущей рыночной цены.",
        fixed: "Месячные фикс. платежи (брутто)",
        extra: "Надбавки (нетто)",
        advance: "Месячный аванс",
        contractStart: "Начало договора",
        projectResponsible: "Ответственный:",
        projectChangelog: "Журнал изменений",
        projectIssues: "Сообщить об ошибке или предложить улучшение",
        projectReleases: "Релизы",
        releases: "Посмотреть релизы и журнал изменений",
        enum: "Перечисление измерений",
        householdBelow: (pct, kwh) => `${pct} ниже эталона (${kwh} меньше в год).`,
        householdAbove: (pct, kwh) => `${pct} выше эталона (${kwh} больше в год).`,
        priceValidity: (start, end) => `Действует с ${start} по ${end}`,
        insightsDriver: (name, diff) => `Главный фактор: ${name} (+${diff})`,
        insightsCompare: (day, usage, average, count, trend) => `${trend}. Зафиксировано ${day}: ${usage}. Среднее за ${count} пред. дней: ${average}.`,
        insightsRate: (from, to, rate) => `Самый низкий тариф брутто в ближайшие 24 ч: ${rate} (${from} – ${to}).`,
        roomDevices: count => count === 1 ? "1 устройство" : count + " устройств",
        overlapDownstream: parent => "После " + parent,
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
        costScope: "Зафіксована енергія лише з включених точок. Змінні витрати не включають енергію без тарифу та фіксовані платежі.",
        costProjection: "Прогноз витрат та авансів",
        costSeven: "Змінні витрати · 7 днів",
        energySeven: "Енергія · 7 днів",
        costBudget: "Бюджет і порівняння з фікс. тарифом",
        costBudgetInput: "Місячний бюджет (€)",
        compareRate: "Альтернативний тариф брутто (ct/kWh)",
        budgetHint: "Порівняння використовує ту саму оцінену енергію без альтернативних фікс. платежів. Зберігається лише в цьому браузері.",
        deviceComparison: "Порівняння пристроїв",
        measuredDays: "Днів вимірювань",
        energyPerDay: "кВт·год за виміряний день",
        paybackTitle: "Окупність інвестицій",
        paybackCost: "Інвестиція (€)",
        paybackSavings: "Очікувана річна чиста економія (€)",
        paybackYears: "Очікувана окупність",
        paybackNoSavings: "Окупність потребує позитивної річної економії.",
        years: "років",
        deviceEnergy: "Енергія (кВт·год)",
        deviceCost: "Зафіксовані витрати (€)",
        devicePriceCoverage: "Покриття тарифами",
        costExport: "Експортувати денні дані в CSV",
        costExportHint: "Експорт усіх денних підсумків. Відсутні значення залишаються порожніми.",
        costToday: "Змінні витрати сьогодні",
        costMonthEnergy: "Енергія за цей місяць",
        costMonthVariable: "Змінні витрати за місяць",
        costYearVariable: "Змінні витрати за рік",
        costFixed: "Поточні місячні фікс. платежі",
        costAdvance: "Поточний місячний аванс",
        monthForecast: "Прогноз повного місяця",
        yearForecast: "Прогноз повного року за поточним рівнем",
        monthBalance: "Оціночний баланс за місяць (+/−)",
        yearBalance: "Оціночний баланс за рік (+/−)",
        monthEnergyForecast: "Оцінка енергії за місяць",
        yearEnergyForecast: "Оцінка енергії за рік",
        forecastHint: "Оцінка за останні 30 днів без сьогодні. Потрібно щонайменше 7 днів і 95 % покриття цін. Це не рахунок.",
        coverageLabel: "Оцінена енергія за місяць",
        sampleLabel: "Днів вибірки",
        sampleCoverage: "Покриття цін вибірки",
        budgetBalance: "Залишок бюджету щодо прогнозу",
        budgetExceeded: "Прогнозовані витрати перевищують бюджет на",
        budgetNoForecast: "Недостатньо даних для перевірки бюджету.",
        altVariable: "Альтернативні змінні витрати",
        altDifference: "Економія (+) / переплата (−)",
        householdTitle: "Порівняння домогосподарств",
        householdSizeLabel: "Розмір домогосподарства",
        householdOptions: ["1 особа","2 особи","3 особи","4 особи","5+ осіб"],
        householdYourYear: "Оціночне річне споживання",
        householdBenchmark: "Еталонне значення",
        householdDiff: "Відхилення від еталона",
        householdHint: "Типові річні значення (прибл. 1500 / 2400 / 3200 / 4000 / 4800 кВт·год/рік без електроопалення та ЕМ). Збережено локально.",
        householdNoForecast: "Ще недостатньо даних для річного порівняння.",
        meterUnconfigured: "Виберіть накопичувальний лічильник у Wh або kWh у налаштуваннях екземпляра.",
        meterMissing: "Налаштований стан лічильника не знайдено.",
        meterUnit: "Стан лічильника потребує одиницю Wh або kWh.",
        meterUnavailable: "Налаштований лічильник не має дійсного показника.",
        deviceMeterStatus: {"missing":"Немає дійсного показника","resetPending":"Можливе скидання: очікування підтвердження","spikePending":"Стрибок лічильника: очікування підтвердження","notAccepted":"Показник не використано"},
        priceAwaiting: "Очікування цін для поточного інтервалу.",
        insightsWaiting: "Для порівняння потрібне вимірювання за вчора та щонайменше три з семи попередніх днів.",
        insightsPriceMissing: "Немає інтервалу з розрахованим тарифом брутто у найближчі 24 години.",
        insightsTrend: {"high":"Незвично високо","low":"Незвично низько","usual":"У звичайних межах"},
        overlapCostHint: "Окремі лічильники показують власні показники, які можуть перекриватися. Підсумки по кімнатах і дому не рахують двічі.",
        priceChartLegend: "Синій · спотова ціна. Зелений · тариф брутто. ct/kWh.",
        flowDetail: "Кімнати та пристрої",
        chartsNoData: "Немає вимірювань за цей період.",
        flowCoverage: "Історія пристроїв починається з моменту запису в цій версії.",
        estimatedDistribution: "* Денний розподіл оцінено після перерви",
        navVersion: "Версія та оновлення",
        coverage: "Підсумки охоплюють вибрані точки. Пов’яжіть вкладені лічильники в налаштуваннях, щоб уникнути подвійного обліку.",
        deviceHint: "Додайте лічильник, канал або пристрій до переліку Strommessung або налаштуйте вручну.",
        sourceNames: ["aWATTar DE","Зовнішній стан ioBroker"],
        sourceUntil: "Ціни до",
        tariffBreakdown: "Деталізація тарифу брутто",
        sourceStatus: {"ready":"Поточний інтервал доступний","noInterval":"Немає поточного інтервалу","missing":"Стан не знайдено","invalid":"Недійсний JSON або інтервали","unavailable":"Стан недоступний","notConfigured":"Стан не налаштовано"},
        breakdownLabels: {"marketCt":"Спотова ціна","percentageCt":"Відсоткова надбавка","markupCt":"Інші надбавки","electricityTaxCt":"Податок на енергію","networkCt":"Мережевий тариф","concessionCt":"Концесійний збір","leviesCt":"Збори","vatCt":"ПДВ","limitCt":"Коригування межі ціни"},
        priceHint: "Біржові ціни до податків і надбавок. Тариф брутто розраховується за договором у Europe/Berlin.",
        costHint: "Змінні витрати охоплюють споживання з тарифом. Фіксовані платежі вказано в розділі Договір.",
        contractWebHint: "Редагуйте договір в ioBroker Admin → Екземпляри → Energy Manager → Тариф і договір.",
        provider: "Постачальник",
        tariffName: "Назва тарифу",
        tariffFormula: "Формула ціни",
        additive: "Німецька спотова ціна плюс фікс. надбавки",
        awattarHourly: "aWATTar Німеччина HOURLY",
        unsupported: "Інша формула (розрахунок недоступний)",
        baseMonthly: "Абонплата (€/міс. нетто)",
        meterAnnual: "Облік (€/рік нетто)",
        markupCt: "Фіксована надбавка (ct/kWh нетто)",
        networkCt: "Мережеві збори (ct/kWh нетто)",
        electricityTaxCt: "Податок на енергію (ct/kWh нетто)",
        concessionCt: "Концесійний збір (ct/kWh нетто)",
        leviesCt: "Збори (ct/kWh нетто)",
        vatPercent: "ПДВ (%)",
        advanceMonthly: "Аванс (€/міс. брутто)",
        marketMarkupPercent: "Надбавка на абсолютну спотову ціну (%)",
        energyMinGrossCt: "Мін. ціна (ct/kWh брутто; порожньо = без ліміту)",
        energyMaxGrossCt: "Макс. ціна (ct/kWh брутто; порожньо = без ліміту)",
        tariffConfigured: "Увімкнути розрахунок тарифу (одразу без дати початку)",
        inactive: "Розрахунок тарифу вимкнено.",
        incomplete: "Необхідні суми договору відсутні або недійсні.",
        future: "Договір ще не почався.",
        noMarket: "Немає поточної ринкової ціни.",
        fixed: "Місячні фікс. платежі (брутто)",
        extra: "Надбавки (нетто)",
        advance: "Місячний аванс",
        contractStart: "Початок договору",
        projectResponsible: "Відповідальний:",
        projectChangelog: "Журнал змін",
        projectIssues: "Повідомити про помилку або запропонувати функцію",
        projectReleases: "Релізи",
        releases: "Переглянути релізи та журнал змін",
        enum: "Перелік вимірювань",
        householdBelow: (pct, kwh) => `${pct} нижче еталона (${kwh} менше на рік).`,
        householdAbove: (pct, kwh) => `${pct} вище еталона (${kwh} більше на рік).`,
        priceValidity: (start, end) => `Діє з ${start} до ${end}`,
        insightsDriver: (name, diff) => `Головний фактор: ${name} (+${diff})`,
        insightsCompare: (day, usage, average, count, trend) => `${trend}. Зафіксовано ${day}: ${usage}. Середнє за ${count} попер. днів: ${average}.`,
        insightsRate: (from, to, rate) => `Найнижчий тариф брутто за 24 год: ${rate} (${from} – ${to}).`,
        roomDevices: count => count === 1 ? "1 пристрій" : count + " пристроїв",
        overlapDownstream: parent => "Після " + parent,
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
        costScope: "仅包含已纳入测量点的记录电量。可变费用不包含未计价电量和固定费用。",
        costProjection: "费用预测与预付款",
        costSeven: "可变费用 · 最近7天",
        energySeven: "用电量 · 最近7天",
        costBudget: "预算与固定电价对比",
        costBudgetInput: "每月预算 (€)",
        compareRate: "替代含税电价 (ct/kWh)",
        budgetHint: "对比基于相同的月度计价电量，不含替代固定费用。仅保存在当前浏览器中。",
        deviceComparison: "设备对比",
        measuredDays: "测量天数",
        energyPerDay: "每日平均用电 (kWh)",
        paybackTitle: "投资回收期",
        paybackCost: "投资额 (€)",
        paybackSavings: "预计年净节省 (€)",
        paybackYears: "预计回收期",
        paybackNoSavings: "回收期需要正的年度节省。",
        years: "年",
        deviceEnergy: "用电量 (kWh)",
        deviceCost: "已记录费用 (€)",
        devicePriceCoverage: "电价覆盖率",
        costExport: "导出每日数据为 CSV",
        costExportHint: "导出所有每日总计。缺失值保持为空。",
        costToday: "今日可变费用",
        costMonthEnergy: "本月已记录电量",
        costMonthVariable: "本月可变费用",
        costYearVariable: "本年可变费用",
        costFixed: "当前每月固定费用",
        costAdvance: "当前每月预付款",
        monthForecast: "全月费用预测",
        yearForecast: "按当前水平估算全年费用",
        monthBalance: "预计月度结余 (+/−)",
        yearBalance: "预计年度结余 (+/−)",
        monthEnergyForecast: "预计月度电量",
        yearEnergyForecast: "预计年度电量",
        forecastHint: "基于过去30天（不含今天）的记录估算。需至少7天且95%电价覆盖率。并非账单或保证。",
        coverageLabel: "本月已计价电量",
        sampleLabel: "样本记录天数",
        sampleCoverage: "样本电价覆盖率",
        budgetBalance: "相对预测的剩余预算",
        budgetExceeded: "预计月度费用超出预算",
        budgetNoForecast: "数据不足，无法检查预算。",
        altVariable: "计价电量的替代可变费用",
        altDifference: "替代节省 (+) / 额外费用 (−)",
        householdTitle: "家庭对比",
        householdSizeLabel: "家庭人数",
        householdOptions: ["1人","2人","3人","4人","5人及以上"],
        householdYourYear: "预计年用电量",
        householdBenchmark: "参考基准",
        householdDiff: "与基准差异",
        householdHint: "典型年用电参考值（约 1500 / 2400 / 3200 / 4000 / 4800 kWh/年，不含电采暖或电动车）。仅保存在本地。",
        householdNoForecast: "数据尚不足以进行年度对比。",
        meterUnconfigured: "请在实例设置中选择累计 Wh 或 kWh 状态。",
        meterMissing: "未找到配置的电表状态。",
        meterUnit: "电表状态需要 Wh 或 kWh 单位。",
        meterUnavailable: "配置的电表没有有效读数。",
        deviceMeterStatus: {"missing":"无有效读数","resetPending":"可能重置：等待确认","spikePending":"电表跳变：等待确认","notAccepted":"读数未使用"},
        priceAwaiting: "正在等待当前时段电价。",
        insightsWaiting: "对比需要昨天的读数以及前七天中至少三天的数据。",
        insightsPriceMissing: "未来24小时内没有已计算的含税电价时段。",
        insightsTrend: {"high":"异常偏高","low":"异常偏低","usual":"处于正常范围"},
        overlapCostHint: "单个电表显示各自读数（可能存在重叠）。房间与家庭总计不会重复计算关联电表。",
        priceChartLegend: "蓝色 · 现货电价。绿色 · 含税电价。ct/kWh。",
        flowDetail: "房间与设备",
        chartsNoData: "该时段无测量数据。",
        flowCoverage: "设备历史记录从本版本开始记录。",
        estimatedDistribution: "* 测量中断后的每日估算分配",
        navVersion: "版本与更新",
        coverage: "总计涵盖所选测量点。请在实例设置中关联嵌套电表以避免重复计算。",
        deviceHint: "将电表、通道或设备添加到 Strommessung 枚举，或手动配置。",
        sourceNames: ["aWATTar DE","外部 ioBroker 状态"],
        sourceUntil: "电价有效至",
        tariffBreakdown: "含税电价明细",
        sourceStatus: {"ready":"当前时段可用","noInterval":"无当前时段","missing":"未找到状态","invalid":"无效的电价 JSON 或时段","unavailable":"状态不可用","notConfigured":"未配置状态"},
        breakdownLabels: {"marketCt":"现货电价","percentageCt":"百分比加价","markupCt":"其他加价","electricityTaxCt":"电力税","networkCt":"网络费","concessionCt":"特许经营费","leviesCt":"附加费","vatCt":"增值税","limitCt":"限价调整"},
        priceHint: "税费前的日前市场电价。含税电价基于您在 Europe/Berlin 时区的合同设置。",
        costHint: "可变费用涵盖可分配电价的用电量。固定费用见“用电合同”。",
        contractWebHint: "在 ioBroker Admin → 实例 → Energy Manager → 电价与合同 中编辑。",
        provider: "供应商",
        tariffName: "电价名称",
        tariffFormula: "计价公式",
        additive: "德国现货电价加固定附加费",
        awattarHourly: "aWATTar 德国 HOURLY",
        unsupported: "其他公式（无法计算）",
        baseMonthly: "基础费 (€/月 净价)",
        meterAnnual: "计量费 (€/年 净价)",
        markupCt: "供应商固定加价 (ct/kWh 净价)",
        networkCt: "网络费 (ct/kWh 净价)",
        electricityTaxCt: "电力税 (ct/kWh 净价)",
        concessionCt: "特许经营费 (ct/kWh 净价)",
        leviesCt: "附加费 (ct/kWh 净价)",
        vatPercent: "增值税 (%)",
        advanceMonthly: "预付款 (€/月 含税)",
        marketMarkupPercent: "现货电价绝对值加价 (%)",
        energyMinGrossCt: "最低电价 (ct/kWh 含税；留空 = 无限制)",
        energyMaxGrossCt: "最高电价 (ct/kWh 含税；留空 = 无限制)",
        tariffConfigured: "启用电价计算（未设开始日期则立即生效）",
        inactive: "电价计算已禁用。",
        incomplete: "缺少必需的合同金额或金额无效。",
        future: "合同尚未开始。",
        noMarket: "暂无当前市场电价。",
        fixed: "每月固定费用（含税）",
        extra: "附加费（净价）",
        advance: "每月预付款",
        contractStart: "合同开始日期",
        projectResponsible: "负责人：",
        projectChangelog: "更新日志",
        projectIssues: "报告错误或建议功能",
        projectReleases: "发布版本",
        releases: "查看发布版本与更新日志",
        enum: "电能测量枚举",
        householdBelow: (pct, kwh) => `低于参考基准 ${pct}（每年少用 ${kwh}）。`,
        householdAbove: (pct, kwh) => `高于参考基准 ${pct}（每年多用 ${kwh}）。`,
        priceValidity: (start, end) => `有效期：${start} 至 ${end}`,
        insightsDriver: (name, diff) => `主要因素：${name} (+${diff})`,
        insightsCompare: (day, usage, average, count, trend) => `${trend}。${day} 记录：${usage}。前 ${count} 天平均：${average}。`,
        insightsRate: (from, to, rate) => `未来24小时最低含税电价：${rate}（${from} 至 ${to}）。`,
        roomDevices: count => `${count} 台设备`,
        overlapDownstream: parent => "位于 " + parent + " 之后",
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
function resolveDashboardLanguage(requested, adminLanguage, htmlLanguage, browserLanguage) {
    const supported = new Set(['en', 'de', 'es', 'fr', 'it', 'nl', 'pl', 'pt', 'ru', 'uk', 'zh-cn']);
    for (const candidate of [requested, adminLanguage, htmlLanguage, browserLanguage]) {
        if (typeof candidate !== 'string' || !candidate.trim()) continue;
        const normalized = candidate.trim().toLowerCase().replace(/_/g, '-');
        if (supported.has(normalized)) return normalized;
        if (normalized.startsWith('zh')) return 'zh-cn';
        const base = normalized.split('-')[0];
        if (supported.has(base)) return base;
    }
    return 'en';
}
const initialHtmlLanguage = typeof document !== 'undefined' ? document.documentElement?.lang : '';
let language = resolveDashboardLanguage(params.get('lang'), window.sysLang || window.systemLang, initialHtmlLanguage, navigator.language);
let manualLanguage = Boolean(params.get('lang'));
let adminConfigLanguage = null;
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
        adminConfigLanguage = data.language;
        const nextLang = resolveDashboardLanguage(null, data.language, initialHtmlLanguage, navigator.language);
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
    if (!manualLanguage) {
        socket.emit('getObject', 'system.config', (error, obj) => {
            const sysLang = !error && obj?.common?.language;
            if (!sysLang || manualLanguage) return;
            adminConfigLanguage = sysLang;
            const nextLang = resolveDashboardLanguage(null, sysLang, initialHtmlLanguage, navigator.language);
            if (nextLang !== language) {
                language = nextLang;
                translate();
                if (snapshot) render();
            }
        });
    }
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
        language = resolveDashboardLanguage(params.get('lang'), adminConfigLanguage || window.sysLang || window.systemLang,
            initialHtmlLanguage, navigator.language);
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

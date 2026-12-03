'use strict';

const translations = {
    en: {
        costs: "Costs",
        costScope: "Recorded energy uses included meters or the configured main meter. Device allocation can be incomplete. Variable costs exclude unpriced energy and fixed charges.",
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
        monthBalance: "Monthly run rate: advance minus forecast",
        yearBalance: "Annual run rate: 12 advances minus forecast",
        monthEnergyForecast: "Estimated monthly energy",
        yearEnergyForecast: "Estimated annual energy",
        forecastHint: "Estimates use recorded days in the last 30 days, excluding today. At least seven recorded days and 95% price coverage are required for cost estimates; recorded days may be incomplete. The unpriced share is estimated at the average recorded price. Full calendar month/year at current rates and advances; actual payments and billing periods are not included. Positive = projected surplus, negative = projected shortfall. Not a bill.",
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
        houseTotalToday: 'Total recorded consumption today', houseTotalCost: 'Total recorded variable cost today',
        unassignedEnergy: 'Energy today (compared)', unassignedCost: 'Variable cost today',
        houseAccountingNote: 'Totals use the main meter from activation onward. Earlier records remain unchanged.',
        housePartial: 'Allocation incomplete: missing or incomparable counter intervals. Unassigned values cover comparable intervals only.',
        restName: 'Unassigned household consumption', restHeading: 'Unassigned consumption',
        houseDetails: 'About the calculation', houseIncomplete: 'Allocation incomplete', houseAwaiting: 'Waiting for comparable readings',
        houseCompared: 'Comparable intervals', housePowerShare: 'Measured share of current power',
        unassignedPower: 'Unassigned power', meterUnconfigured: 'Select a cumulative Wh or kWh state in the instance settings.',
        meterMissing: 'The configured meter state was not found.',
        meterUnit: 'The configured meter state needs a Wh or kWh unit.',
        meterUnavailable: 'The configured meter has no valid reading.',
        currentMarket: 'Current market price', currentTariff: 'Current gross contract rate',
        priceValidity: (start, end) => `Valid from ${start} until ${end}`,
        priceAwaiting: 'Waiting for prices for the current interval.',
        insightsTitle: 'Energy insights',
        contractIdentity: 'Contract details', contractFixed: 'Fixed costs and advances', contractVariable: 'Variable price components', contractHourly: 'Dynamic energy price',
        noVisiblePages: 'All dashboard sections are hidden. Enable a section in the adapter instance settings under Dashboard.',
        dashboardView: 'Dashboard display options', dashboardViewHint: 'Change each section separately. Hidden sections only affect the display; data collection continues.', dashboardAllNormal: 'All normal', dashboardAllCompact: 'All compact', contractFormView: 'Contract editor',
        insightsView: 'Energy insights display', insightsNormal: 'Normal', insightsCompact: 'Compact', insightsHidden: 'Hidden',
        insightsWaiting: 'The comparison needs a reading from yesterday and at least three of the seven preceding days.',
        twoHourWindow: 'Cheapest two-hour window', solarHeading: 'Solar and battery',
        solarPower: 'Solar generation', feedInPower: 'Grid feed-in', batterySoc: 'Battery state of charge',
        insightsPriceMissing: 'No upcoming interval with a calculated gross rate in the next 24 hours.',
        insightsTrend: { high: 'Unusually high', low: 'Unusually low', usual: 'Within the usual range' },
        insightsYesterday: 'Recorded yesterday',
        insightsAverage: 'Average consumption',
        insightsDays: count => count + ' prior days with readings',
        insightsCheapest: 'Lowest available gross rate',
        insightsHorizon: 'Upcoming 24 hours · available prices only',
        insightsWindowMissing: 'No complete upcoming two-hour window with calculated gross rates.',
        insightsDeviation: value => value + ' vs. average',
        insightsBarTitle: 'Consumption comparison',
        roomDevices: count => count === 1 ? '1 device' : count + ' devices',
        roomPower: 'Current draw', roomNoReading: 'No power reading',
        roomExcluded: 'Excluded from total',
        energyFlow: 'Energy flow', capturedEnergy: 'Recorded energy', yesterday: 'Yesterday',
        hourlyUsage: 'Hourly consumption', weeklyCosts: 'Daily costs · last 7 days',
        priceHistory: 'Electricity price history',
        priceSpotLegend: 'Spot price', priceGrossLegend: 'Gross energy rate',
        priceChartLegend: 'Blue · spot price. Green · gross energy rate. ct/kWh.',
        flowDetail: 'Rooms and devices', chartsNoData: 'No measurements for this period.',
        flowCoverage: 'Device allocation may differ from the main meter total when readings are missing or overlap.',
        flowTotal: 'Recorded total consumption', flowAssigned: 'Recorded device consumption',
        flowRest: 'Unassigned consumption', flowBalance: 'Unresolved balance (provisional)',
        flowPending: 'Unassigned consumption cannot yet be reliably determined for all intervals.',
        flowMismatch: 'Device allocation exceeds the recorded total for some days. Check meter timing and overlap.',
        flowBalanceHint: 'The provisional balance is an arithmetic difference between recorded totals, not a confirmed measurement or an additional charge.',
        missingMeasurement: 'No measurement', missingPrice: 'No cost recorded',
        editName: 'Edit device name', saveName: 'Save', resetName: 'Restore original name', cancelName: 'Cancel',
        aliasError: 'Could not save the device name. Check your instance configuration permissions.',
        analysisTrend: "Consumption and trends",
        analysisProfile: "Typical daily load profile",
        analysisDailyPower: "Power by day",
        analysisHistogram: "Power distribution",
        analysisDuration: "Load duration curve",
        analysisDailyEnergy: "Daily consumption",
        analysisMonthlyEnergy: "Monthly consumption",
        analysisYearlyEnergy: "Yearly consumption",
        analysisSourceMain: "Main meter",
        analysisSourceDevices: "Monitored devices",
        analysisSince: "Measured since",
        analysisHours: "Recorded measurement hours",
        analysisNone: "Not enough measured data yet.",
        analysisCalendarHint: "Recorded totals only. Missing dates are blank. Older daily values may be unavailable; monthly archives are used for monthly and yearly totals. Current periods are incomplete.",
        analysisLoadHint: "Power analysis uses valid samples, weighted by time. Daily curves use minute averages for seven days; repeated clock minutes during the autumn time change are averaged together. Long-term profiles use 15-minute averages and power distributions use 100 W bins, with an overflow bin at 50 kW. Gaps are omitted. Changing the measurement source starts a new load series. The analysis covers at most ten calendar years.",
        analysisAdvanced: "Advanced analysis",
        analysisHeatmap: "Power heatmap (7 days)",
        analysisHeatmapHint: "Mean of available minute power readings per hour. Blank cells mean missing data, not 0 W.",
        analysisDiagnostics: "Measurement diagnostics",
        diagDevices: "Included devices",
        diagExcluded: "Excluded devices",
        diagPowerMissing: "Missing or old power readings",
        diagEnergyMissing: "Missing or old counter readings",
        diagPending: "Counter verification pending",
        diagLedger: "Consumption ledger size",
        diagStorage: "Daily storage target",
        diagSync: "Last successful daily check",
        diagIncomplete: "Remainder allocation incomplete",
        diagNote: "Reading age: power > 60 s, energy > 180 s. Slow-updating devices are not necessarily faulty.",
        designLabel: "Design preview",
        designDetails: "Meter details and electricity prices",
        designAnalysis: "More consumption analysis",
        designFlow: "Energy flow (current power)",
        designHouse: "Main electricity meter",
        designMeasured: "Monitored devices",
        designRest: "Unassigned",
        designComparePending: "Remainder requires comparable readings.",
        designPower: "Power today",
        designPhases: "Phase power",
        designTop: "Top 5 recorded device costs today",
        designTopNote: "Ranked by recorded cost, not estimated total. Bars show energy. Unpriced devices are excluded; costs may be incomplete.",
        designPriceLow: "Low", designPriceMid: "Medium", designPriceHigh: "High",
        designPriceReference: "Relative to available rates today", designNextWindow: "Cheapest upcoming 2 h",
        designBalance: "Consumption & costs",
        designToday: "Today",
        designWeek: "Week",
        designMonth: "Month",
        designYear: "Year",
        designMonthEnergy: "Consumption this month",
        designForecast: "Monthly forecast",
        designTodayEnergy: "Consumption today",
        designDetailPrice: "Current energy rate",
        designNoPhases: "Select L1, L2, L3 in adapter configuration.",
        designNoData: "No readings yet",
        designVariable: "Recorded variable costs",
        designPartial: "Recorded values only; price coverage may be incomplete.",
        designDevices: "Device sum",
        designMain: "Main meter",
        designUnknown: "Unavailable",
        designLive: "Current power",
        designPriceSource: "Gross energy rate",
        designNoMeter: "No comparable main meter configured.",
        layoutLabel: "Layout",
        layoutClassic: "Classic",
        layoutModern: "Modern",
        loadBase: "Night base load (P10)",
        loadPeak: "Highest minute average",
        loadMean: "Mean power today",
        loadCoverage: "Available minute readings",
        loadHint: "Base load: 10th percentile of valid minute values from 00–05 h, at least 60 readings. Missing minutes are not estimated.",
        loadRestToday: "Unassigned energy today (compared)",
        loadRestShare: "Share of main meter",
        overviewChartChoice: 'Chart', costDetailChoice: 'Cost details',
        analysisToday: "Today",
        analysisLiveMode: "Live", analysisMonthMode: "Month", analysisYearMode: "Year", analysisDecadeMode: "10 years",
        analysisRange: "Display period", analysisLiveNote: "Recorded minute averages, updated each measurement cycle. Phase power is displayed separately and is not added to the total.",
        analysisTotalLine: "Total power", analysisPhaseHint: "Configure optional L1, L2 and L3 power states in the measurement settings.",
        analysisLastMonth: "Previous month",
        analysisThisMonth: "Current month",
        analysisAll: "Overall",
        analysisWeekday: "Weekdays",
        analysisWeekend: "Weekends",
        analysisSummer: "Summer (Apr–Sep)",
        analysisWinter: "Winter (Oct–Mar)",
        analysisMeasurementDate: "Measurement date",
        analysisMonth: "Calendar month",
        analysisYear: "Calendar year",
        analysisPeriod: "Load analysis period",
        analysisDurationAxis: "Share of measured time (%)",
        analysisPowerAxis: "Power (W)",
        analysisFrequencyAxis: "Share of measured time (%)",
        analysisPartial: "Recorded days",
        analysisArchiveHint: "Existing archives are used as available; no external historical data is imported.",
        overview: 'Overview', devices: 'Devices', rooms: 'Rooms', statistics: 'Consumption statistics', analysis: 'Consumption analysis',
        prices: 'Electricity prices', contract: 'Electricity contract', updates: 'Updates', device: 'Device',
        room: 'Room', power: 'Current power', meter: 'Meter reading', source: 'Source', market: 'Market price',
        tariff: 'Gross contract rate', today: 'Today', seven: 'Last 7 days', month: 'This month', quarter: 'This quarter',
        year: 'This year', period: 'Period', start: 'Start', end: 'End', todayEnergy: 'Consumption today',
        todayCost: 'Variable cost today', unassigned: 'Unassigned', noDevices: 'No meters discovered.',
        noPrices: 'No price data available.', noHistory: 'No consumption recorded for this period.',
        coverage: 'Totals cover the selected measurement points. Exclude overlapping meters in the instance settings.',
        deviceHint: 'Add a meter, channel or device to the Strommessung enum, or configure it manually.',
        sourceNames: ['aWATTar DE', 'External ioBroker state'], sourceUntil: 'Prices through', tariffBreakdown: 'Gross rate breakdown',
        sourceStatus: { ready: 'Current interval available', noInterval: 'No current interval', missing: 'State not found', invalid: 'Invalid price JSON or intervals', unavailable: 'State unavailable', notConfigured: 'No state configured' },
        breakdownLabels: { marketCt: 'Spot price', percentageCt: 'Percentage surcharge', markupCt: 'Other surcharges', electricityTaxCt: 'Electricity tax', networkCt: 'Network charge', concessionCt: 'Concession fee', leviesCt: 'Levies', vatCt: 'VAT', limitCt: 'Price limit adjustment' },
        priceHint: 'Day-ahead market prices, before taxes and surcharges. The gross rate uses your configured contract components. Times shown in Europe/Berlin.',
        costHint: 'Variable costs cover consumption with an attributable tariff. Monthly charges are shown under Electricity contract.',
        contractHint: 'Use the amounts from your contract. Enter 0 for charges that do not apply. Leave optional energy price limits empty if your contract has no limit; 0 is an actual price limit.',
        contractWebHint: 'Open Energy Manager in ioBroker Admin to edit the contract.',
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
        saveContract: 'Save contract', contractLoading: 'Loading contract …',
        contractLoadError: 'Could not read this instance configuration.',
        contractSaveError: 'Save could not be confirmed. Check your connection and write permission.',
        contractSaved: 'Contract saved. The adapter will refresh prices automatically.',
        invalidNumber: 'Enter a valid amount with a decimal point or comma.',
        missingAmount: 'Enter the contract amount, or 0 if this charge does not apply.',
        invalidLimit: 'The maximum must be at least the minimum.',
        inactive: 'Contract pricing is disabled.', incomplete: 'Required contract amounts are missing or invalid.',
        future: 'The contract has not started yet.', noMarket: 'No current market price is available.',
        fixed: 'Monthly fixed charge (gross)', extra: 'Surcharges (net)', advance: 'Monthly advance',
        contractStart: 'Contract start', ready: 'Updated', waiting: 'Waiting for the first snapshot',
        stale: 'Last available snapshot', offline: 'Disconnected', connectionError: 'Could not read ioBroker data',
        socketError: 'The ioBroker socket client could not be loaded', installed: 'Installed version',
        projectResponsible: 'Responsible:', projectChangelog: 'Changelog', projectIssues: 'Report a bug or suggest a feature', projectReleases: 'Releases',
        updateAvailable: 'Update available', updateVersion: 'Available version', updateNotice: 'A newer stable version is available. Review its release notes before installing it through ioBroker Admin or the documented installation procedure.',
        releases: 'View releases and changelog', excluded: 'Excluded', enum: 'Energy measurement enum',
        manual: 'Manual', shelly: 'Shelly', priced: 'priced', instance: 'ioBroker instance',
    },
    de: {
        costs: "Kosten",
        costScope: "Erfasste Energie aus einbezogenen Messstellen oder dem aktivierten Hauptzähler. Die Geräteaufteilung kann unvollständig sein. Variable Ist-Kosten enthalten weder unbewertete Energie noch Fixkosten.",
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
        monthBalance: "Monatshochrechnung: Abschlag minus Kosten",
        yearBalance: "Jahreshochrechnung: 12 Abschläge minus Kosten",
        monthEnergyForecast: "Prognose Monatsverbrauch",
        yearEnergyForecast: "Prognose Jahresverbrauch",
        forecastHint: "Hochrechnung aus erfassten Tagen der letzten 30 Tage, ohne den heutigen Tag. Kostenprognosen benötigen mindestens sieben erfasste Tage und 95 % Preisabdeckung. Auch erfasste Tage können unvollständig sein. Unbewertete Energie wird zum mittleren erfassten Preis geschätzt. Hochrechnung auf einen ganzen Kalendermonat bzw. ein Kalenderjahr mit aktuellen Tarifen und Abschlägen; tatsächliche Zahlungen und Abrechnungszeiträume bleiben unberücksichtigt. Positiv = rechnerischer Überschuss, negativ = Fehlbetrag. Keine Abrechnung.",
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
        houseTotalToday: 'Gesamtverbrauch heute', houseTotalCost: 'Variable Gesamtkosten heute',
        unassignedEnergy: 'Verbrauch heute (verglichen)', unassignedCost: 'Variable Kosten heute',
        houseAccountingNote: 'Seit Aktivierung zählt der Hauptzähler zur Gesamtsumme. Frühere Aufzeichnungen bleiben unverändert.',
        housePartial: 'Aufteilung unvollständig: fehlende oder nicht vergleichbare Zählerintervalle. Restwerte enthalten nur vergleichbare Intervalle.',
        restName: 'Nicht zugeordneter Hausverbrauch', restHeading: 'Restverbrauch',
        houseDetails: 'Hinweise zur Berechnung', houseIncomplete: 'Aufteilung unvollständig', houseAwaiting: 'Warte auf vergleichbare Messwerte',
        houseCompared: 'Vergleichbare Intervalle', housePowerShare: 'Anteil erfasster Leistung',
        unassignedPower: 'Nicht zugeordnete Leistung', meterUnconfigured: 'Wähle in den Instanzeinstellungen einen fortlaufenden Zählerstand in Wh oder kWh.',
        meterMissing: 'Der eingestellte Zählerdatenpunkt wurde nicht gefunden.',
        meterUnit: 'Der eingestellte Zählerdatenpunkt benötigt die Einheit Wh oder kWh.',
        meterUnavailable: 'Für den eingestellten Zähler liegt kein gültiger Messwert vor.',
        currentMarket: 'Aktueller Börsenpreis', currentTariff: 'Aktueller Brutto-Arbeitspreis',
        priceValidity: (start, end) => `Gültig von ${start} bis ${end}`,
        priceAwaiting: 'Warte auf Preise für das laufende Intervall.',
        insightsTitle: 'Stromverbrauch im Blick',
        contractIdentity: 'Vertragsdaten', contractFixed: 'Fixkosten und Abschläge', contractVariable: 'Variable Preisbestandteile', contractHourly: 'Dynamischer Energiepreis',
        noVisiblePages: 'Alle Dashboard-Bereiche sind ausgeblendet. Aktiviere einen Bereich in den Instanzeinstellungen unter Dashboard.',
        dashboardView: 'Dashboard-Einstellungen', dashboardViewHint: 'Jeden Bereich einzeln anpassen. Ausblenden ändert nur die Darstellung; die Datenerfassung läuft weiter.', dashboardAllNormal: 'Alles normal', dashboardAllCompact: 'Alles kompakt', contractFormView: 'Vertrag bearbeiten',
        insightsView: 'Verbrauchsanzeige', insightsNormal: 'Normal', insightsCompact: 'Kompakt', insightsHidden: 'Ausgeblendet',
        insightsWaiting: 'Für den Vergleich fehlen Messwerte von gestern oder von mindestens drei der sieben Tage davor.',
        twoHourWindow: 'Günstigstes Zwei-Stunden-Fenster', solarHeading: 'PV und Speicher',
        solarPower: 'PV-Erzeugung', feedInPower: 'Netzeinspeisung', batterySoc: 'Batterieladestand',
        insightsPriceMissing: 'Für die nächsten 24 Stunden ist kein kommendes Intervall mit berechnetem Brutto-Arbeitspreis verfügbar.',
        insightsTrend: { high: 'Ungewöhnlich hoch', low: 'Ungewöhnlich niedrig', usual: 'Im üblichen Bereich' },
        insightsYesterday: 'Verbrauch gestern',
        insightsAverage: 'Durchschnittsverbrauch',
        insightsDays: count => count + ' Vortage mit Messwerten',
        insightsCheapest: 'Günstigster verfügbarer Brutto-Arbeitspreis',
        insightsHorizon: 'Nächste 24 Stunden · nur verfügbare Preise',
        insightsWindowMissing: 'Kein vollständiges kommendes Zwei-Stunden-Fenster mit berechneten Brutto-Arbeitspreisen verfügbar.',
        insightsDeviation: value => value + ' gegenüber dem Durchschnitt',
        insightsBarTitle: 'Verbrauchsvergleich',
        roomDevices: count => count === 1 ? '1 Gerät' : count + ' Geräte',
        roomPower: 'Aktuelle Leistung', roomNoReading: 'Kein Leistungswert',
        roomExcluded: 'Nicht in der Summe',
        energyFlow: 'Energiefluss', capturedEnergy: 'Erfasste Energie', yesterday: 'Gestern',
        hourlyUsage: 'Stundenverbrauch', weeklyCosts: 'Tageskosten · letzte 7 Tage',
        priceHistory: 'Strompreisverlauf',
        priceSpotLegend: 'Börsenpreis', priceGrossLegend: 'Brutto-Arbeitspreis',
        priceChartLegend: 'Blau · Börsenpreis. Grün · Brutto-Arbeitspreis. ct/kWh.',
        flowDetail: 'Räume und Geräte', chartsNoData: 'Für diesen Zeitraum liegen keine Messwerte vor.',
        flowCoverage: 'Die Geräteaufteilung kann bei fehlenden oder überlappenden Messwerten von der Hauptzählersumme abweichen.',
        flowTotal: 'Erfasster Gesamtverbrauch', flowAssigned: 'Erfasster Geräteverbrauch',
        flowRest: 'Nicht erfasster Verbrauch', flowBalance: 'Offene Bilanzdifferenz (vorläufig)',
        flowPending: 'Der Restverbrauch ist noch nicht für alle Messintervalle zuverlässig bestimmbar.',
        flowMismatch: 'An einzelnen Tagen übersteigt die Geräteaufteilung den erfassten Gesamtverbrauch. Prüfe Zeitbezug und überlappende Messstellen.',
        flowBalanceHint: 'Die vorläufige Bilanzdifferenz ist nur eine rechnerische Differenz der aufgezeichneten Summen, kein bestätigter Messwert und keine zusätzliche Kostenposition.',
        missingMeasurement: 'Kein Messwert', missingPrice: 'Keine Kosten erfasst',
        editName: 'Gerätenamen bearbeiten', saveName: 'Speichern', resetName: 'Originalnamen wiederherstellen', cancelName: 'Abbrechen',
        aliasError: 'Der Gerätename konnte nicht gespeichert werden. Prüfe deine Berechtigung für die Instanzkonfiguration.',
        analysisTrend: "Verbrauch und Trends",
        analysisProfile: "Typisches Tageslastprofil",
        analysisDailyPower: "Leistungsaufnahme im Tagesverlauf",
        analysisHistogram: "Histogramm der Leistungsaufnahme",
        analysisDuration: "Lastdauerlinie",
        analysisDailyEnergy: "Verbrauch nach Tagen",
        analysisMonthlyEnergy: "Verbrauch nach Monaten",
        analysisYearlyEnergy: "Verbrauch nach Jahren",
        analysisSourceMain: "Hausstromzähler",
        analysisSourceDevices: "Erfasste Geräte",
        analysisSince: "Messbeginn",
        analysisHours: "Erfasste Messstunden",
        analysisNone: "Noch nicht genügend Messdaten vorhanden.",
        analysisCalendarHint: "Nur aufgezeichnete Summen. Fehlende Tage bleiben leer. Ältere Tageswerte können fehlen; für Monats- und Jahressummen werden Monatsarchive genutzt. Laufende Zeiträume sind unvollständig.",
        analysisLoadHint: "Leistungsanalyse aus gültigen, zeitgewichteten Messwerten. Tageskurven nutzen Minutenmittelwerte für sieben Tage; doppelte Uhrzeitminuten bei der Winterzeitumstellung werden gemittelt. Langzeitprofile nutzen 15-Minuten-Mittelwerte, Leistungsverteilungen 100-W-Klassen mit Sammelklasse ab 50 kW. Messlücken bleiben frei. Ein Wechsel der Messquelle startet eine neue Lastreihe. Auswertung über höchstens zehn Kalenderjahre.",
        analysisAdvanced: "Erweiterte Analyse",
        analysisHeatmap: "Leistungs-Heatmap (7 Tage)",
        analysisHeatmapHint: "Mittelwert der verfügbaren Minutenleistungen pro Stunde. Leere Felder bedeuten fehlende Daten, nicht 0 W.",
        analysisDiagnostics: "Messwertdiagnose",
        diagDevices: "Einbezogene Geräte",
        diagExcluded: "Ausgeschlossene Geräte",
        diagPowerMissing: "Fehlende oder alte Leistungswerte",
        diagEnergyMissing: "Fehlende oder alte Zählerwerte",
        diagPending: "Zählerprüfung ausstehend",
        diagLedger: "Größe des Verbrauchsdatensatzes",
        diagStorage: "Speicher für Tageswerte",
        diagSync: "Letzte erfolgreiche Tagesprüfung",
        diagIncomplete: "Restverbrauch teilweise ungeklärt",
        diagNote: "Messwertalter: Leistung > 60 s, Zählerstand > 180 s. Langsam aktualisierte Geräte sind nicht automatisch defekt.",
        designLabel: "Design-Test",
        designDetails: "Zählerdetails und Strompreise",
        designAnalysis: "Weitere Verbrauchsauswertungen",
        designFlow: "Energiefluss (aktuelle Leistung)",
        designHouse: "Hausstromzähler",
        designMeasured: "Erfasste Geräte",
        designRest: "Nicht erfasst",
        designComparePending: "Restleistung nur bei vergleichbaren Messwerten verfügbar.",
        designPower: "Leistung heute",
        designPhases: "Phasenleistung",
        designTop: "Top 5 erfasste Gerätekosten heute",
        designTopNote: "Rangfolge nach erfassten Kosten, nicht geschätzten Gesamtkosten. Balken zeigen Verbrauch. Geräte ohne Preisbewertung fehlen; Kosten können unvollständig sein.",
        designPriceLow: "Günstig", designPriceMid: "Mittel", designPriceHigh: "Teuer",
        designPriceReference: "Relativ zu verfügbaren Preisen heute", designNextWindow: "Günstigstes kommendes 2-Stunden-Fenster",
        designBalance: "Verbrauch & Kosten",
        designToday: "Heute",
        designWeek: "Woche",
        designMonth: "Monat",
        designYear: "Jahr",
        designMonthEnergy: "Verbrauch Monat",
        designForecast: "Prognose Monat",
        designTodayEnergy: "Verbrauch heute",
        designDetailPrice: "Aktueller Arbeitspreis",
        designNoPhases: "L1, L2, L3 in der Adapterkonfiguration auswählen.",
        designNoData: "Noch keine Messwerte",
        designVariable: "Erfasste variable Kosten",
        designPartial: "Nur aufgezeichnete Werte; Preisabdeckung kann unvollständig sein.",
        designDevices: "Gerätesumme",
        designMain: "Hauptzähler",
        designUnknown: "Nicht verfügbar",
        designLive: "Aktuelle Leistung",
        designPriceSource: "Brutto-Arbeitspreis",
        designNoMeter: "Kein vergleichbarer Hauptzähler eingerichtet.",
        layoutLabel: "Ansicht",
        layoutClassic: "Klassisch",
        layoutModern: "Modern",
        loadBase: "Nachtgrundlast (P10)",
        loadPeak: "Höchster Minutenmittelwert",
        loadMean: "Mittlere Leistung heute",
        loadCoverage: "Verfügbare Minutenwerte",
        loadHint: "Grundlast: 10. Perzentil der gültigen Minutenwerte von 00–05 Uhr, mindestens 60 Werte. Keine Schätzung fehlender Minuten.",
        loadRestToday: "Restverbrauch heute (verglichen)",
        loadRestShare: "Anteil am Hauptzähler",
        overviewChartChoice: 'Diagramm', costDetailChoice: 'Kostendetails',
        analysisToday: "Heute",
        analysisLiveMode: "Live", analysisMonthMode: "Monat", analysisYearMode: "Jahr", analysisDecadeMode: "10 Jahre",
        analysisRange: "Anzeigezeitraum", analysisLiveNote: "Minutenmittelwerte, aktualisiert mit dem Messzyklus. Phasenleistungen werden separat angezeigt und nicht zur Summe addiert.",
        analysisTotalLine: "Gesamtleistung", analysisPhaseHint: "Optionale Leistungsdatenpunkte L1, L2 und L3 in den Messungseinstellungen auswählen.",
        analysisLastMonth: "Vormonat",
        analysisThisMonth: "Aktueller Monat",
        analysisAll: "Gesamt",
        analysisWeekday: "Werktage (Mo–Fr)",
        analysisWeekend: "Wochenenden",
        analysisSummer: "Sommer (Apr–Sep)",
        analysisWinter: "Winter (Okt–Mär)",
        analysisMeasurementDate: "Messtag",
        analysisMonth: "Kalendermonat",
        analysisYear: "Kalenderjahr",
        analysisPeriod: "Zeitraum der Lastanalyse",
        analysisDurationAxis: "Anteil der Messzeit (%)",
        analysisPowerAxis: "Leistung (W)",
        analysisFrequencyAxis: "Anteil der Messzeit (%)",
        analysisPartial: "Erfasste Tage",
        analysisArchiveHint: "Vorhandene Archive werden genutzt; externe historische Daten werden nicht automatisch importiert.",
        overview: 'Übersicht', devices: 'Geräte', rooms: 'Räume', statistics: 'Verbrauchsstatistik', analysis: 'Verbrauchsanalyse',
        prices: 'Strompreise', contract: 'Stromvertrag', updates: 'Updates', device: 'Gerät', room: 'Raum',
        power: 'Aktuelle Leistung', meter: 'Zählerstand', source: 'Quelle', market: 'Börsenpreis',
        tariff: 'Brutto-Arbeitspreis', today: 'Heute', seven: 'Letzte 7 Tage', month: 'Dieser Monat', quarter: 'Dieses Quartal',
        year: 'Dieses Jahr', period: 'Zeitraum', start: 'Beginn', end: 'Ende', todayEnergy: 'Verbrauch heute',
        todayCost: 'Variable Kosten heute', unassigned: 'Ohne Raum', noDevices: 'Keine Messgeräte gefunden.',
        noPrices: 'Keine Strompreise verfügbar.', noHistory: 'In diesem Zeitraum wurde kein Verbrauch erfasst.',
        coverage: 'Die Summe umfasst die ausgewählten Messpunkte. Überlappende Zähler lassen sich in der Instanzkonfiguration ausschließen.',
        deviceHint: 'Füge einen Zähler, Kanal oder ein Gerät zur Aufzählung Strommessung hinzu oder hinterlege es manuell.',
        sourceNames: ['aWATTar DE', 'Externer ioBroker-Datenpunkt'], sourceUntil: 'Preise bis', tariffBreakdown: 'Brutto-Arbeitspreis im Detail',
        sourceStatus: { ready: 'Aktuelles Intervall verfügbar', noInterval: 'Kein aktuelles Intervall', missing: 'Datenpunkt fehlt', invalid: 'Ungültiges Preis-JSON oder ungültige Intervalle', unavailable: 'Datenpunkt nicht verfügbar', notConfigured: 'Kein Datenpunkt konfiguriert' },
        breakdownLabels: { marketCt: 'Börsenpreis', percentageCt: 'Prozentualer Aufschlag', markupCt: 'Weitere Aufschläge', electricityTaxCt: 'Stromsteuer', networkCt: 'Netzentgelt', concessionCt: 'Konzessionsabgabe', leviesCt: 'Umlagen', vatCt: 'Mehrwertsteuer', limitCt: 'Anpassung durch Preisgrenze' },
        priceHint: 'Day-Ahead-Börsenpreise vor Steuern und Aufschlägen. Der Bruttopreis basiert auf deinen hinterlegten Vertragsbestandteilen. Uhrzeit in Europe/Berlin.',
        costHint: 'Die variablen Kosten umfassen Verbrauch mit zuordenbarem Tarif. Monatliche Fixkosten stehen unter Stromvertrag.',
        contractHint: 'Übernimm die Beträge aus deinem Vertrag. Gib 0 für entfallende Aufschläge ein. Optionale Energiepreisgrenzen ohne vertragliche Begrenzung leer lassen; 0 ist eine tatsächliche Preisgrenze.',
        contractWebHint: 'Öffne den Energy Manager im ioBroker Admin, um den Vertrag zu bearbeiten.',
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
        saveContract: 'Vertrag speichern', contractLoading: 'Vertrag wird geladen …',
        contractLoadError: 'Die Konfiguration dieser Instanz konnte nicht gelesen werden.',
        contractSaveError: 'Speichern konnte nicht bestätigt werden. Prüfe Verbindung und Schreibrechte.',
        contractSaved: 'Vertrag gespeichert. Der Adapter aktualisiert die Preise automatisch.',
        invalidNumber: 'Gib einen gültigen Betrag mit Dezimalkomma oder Dezimalpunkt ein.',
        missingAmount: 'Gib den Vertragsbetrag ein oder 0, falls dieser Posten entfällt.',
        invalidLimit: 'Der Höchstpreis muss mindestens so hoch wie der Mindestpreis sein.',
        inactive: 'Die Tarifberechnung ist deaktiviert.', incomplete: 'Benötigte Vertragsbeträge fehlen oder sind ungültig.',
        future: 'Der Vertrag hat noch nicht begonnen.', noMarket: 'Es liegt kein aktueller Börsenpreis vor.',
        fixed: 'Monatliche Fixkosten (brutto)', extra: 'Aufschläge (netto)', advance: 'Monatlicher Abschlag',
        contractStart: 'Vertragsbeginn', ready: 'Messstand', waiting: 'Warte auf den ersten Messstand',
        stale: 'Letzter verfügbarer Messstand', offline: 'Verbindung getrennt', connectionError: 'ioBroker-Daten konnten nicht gelesen werden',
        socketError: 'Der ioBroker-Socket-Client konnte nicht geladen werden', installed: 'Installierte Version',
        projectResponsible: 'Verantwortlich:', projectChangelog: 'Änderungsprotokoll', projectIssues: 'Fehler melden oder Verbesserung vorschlagen', projectReleases: 'Releases',
        updateAvailable: 'Update verfügbar', updateVersion: 'Verfügbare Version', updateNotice: 'Eine neuere stabile Version ist verfügbar. Prüfe die Versionshinweise vor der Installation über ioBroker Admin oder den dokumentierten Installationsweg.',
        releases: 'Versionen und Änderungsprotokoll ansehen', excluded: 'Ausgeschlossen', enum: 'Aufzählung Strommessung',
        manual: 'Manuell', shelly: 'Shelly', priced: 'bewertet', instance: 'ioBroker-Instanz',
    },
};

const el = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const adminTab = location.pathname.endsWith('/tab.html');
const pages = ['overview', 'devices', 'rooms', 'statistics', 'analysis', 'prices', 'costs', 'contract', 'updates'];
const pagePanels = {"overview":["meterSummary","deviceSummaryPanel","priceSummaryPanel","solarSection","energyInsights","flowPanel","hourPanel","weekCostPanel","priceHistoryPanel"],"devices":["deviceGroups"],"rooms":["roomCards"],"statistics":["statisticsPanel"],"analysis":["analysisPanel"],"prices":["priceTablePanel"],"costs":["costCards","costProjectionPanel","costSevenPanel","energySevenPanel","budgetPanel","deviceComparisonPanel","paybackPanel","exportPanel"],"contract":["contractCards","contractForm"],"updates":["updatesPanel"]};
let visiblePages = pages.filter(page => page !== 'updates');
let updateVisible = false;
const periods = ['today', 'seven', 'month', 'quarter', 'year'];
const flowPeriods = ['today', 'yesterday', 'seven', 'month', 'year'];
const hourMs = 3600000;
let language = 'en';
let words = translations.en;
let snapshot;
let displayStatus = 'waiting';
let overviewDeadline;
let insightsMode = 'normal';
let analysisMode = 'live';
const analysisLines = { total: true, L1: true, L2: true, L3: true };
const dashboardPanels = ["meterSummary","deviceSummaryPanel","priceSummaryPanel","solarSection","flowPanel","hourPanel","weekCostPanel","priceHistoryPanel","deviceGroups","roomCards","statisticsPanel","analysisPanel","priceTablePanel","costCards","costProjectionPanel","costSevenPanel","energySevenPanel","budgetPanel","deviceComparisonPanel","paybackPanel","exportPanel","contractCards","contractForm","updatesPanel"];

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
    const active = visiblePages.includes(hash) ? hash : visiblePages[0];
    for (const page of pages) el(page).hidden = page !== active;
    const nav = el('navigation');
    nav.hidden = !visiblePages.length;
    el('dashboardEmpty').hidden = visiblePages.length > 0;
    for (const link of nav.children) {
        link.hidden = !visiblePages.includes(link.hash.slice(1));
        if (link.hash === '#updates') link.textContent = updateVisible ? words.updateAvailable : words.updates;
        if (active && link.hash === '#' + active) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
    }
}

// Inline vector icons: no remote fonts, network assets, or additional packages.
function designIcon(name, className = '') {
    const paths = {
        "home": "M3 11 12 3 21 11 M5 10v11h5v-6h4v6h5V10",
        "plug": "M8 3v6 M16 3v6 M6 9h12v3a6 6 0 0 1-12 0Z M12 18v4",
        "rooms": "M3 3h8v8H3Z M13 3h8v8h-8Z M3 13h8v8H3Z M13 13h8v8h-8Z",
        "bars": "M3 3v18h18 M7 17v-6 M12 17V6 M17 17v-9",
        "line": "M3 3v18h18 M6 15l4-5 4 3 6-7",
        "bolt": "M13 2 4 14h7l-1 8L20 10h-8Z",
        "wallet": "M3 6h16a2 2 0 0 1 2 2v12H3Z M3 6l12-3 2 3 M16 12h5v5h-5a2.5 2.5 0 0 1 0-5Z",
        "file": "M5 3h10l4 4v14H5Z M15 3v5h4 M8 12h8 M8 16h8",
        "upload": "M12 19V5 M6 11l6-6 6 6 M4 21h16",
        "calendar": "M3 6h18v15H3Z M7 3v6 M17 3v6 M3 11h18 M7 15h2 M12 15h2 M17 15h1",
        "coins": "M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0 M4 6v6a8 3 0 0 0 16 0V6 M4 12v6a8 3 0 0 0 16 0v-6",
        "tag": "M3 3h9l9 9-9 9-9-9Z M7 7h.1",
        "pulse": "M2 12h5l3-8 4 16 3-8h5",
        "trophy": "M7 3h10v7a5 5 0 0 1-10 0Z M7 5H3v3a4 4 0 0 0 4 4 M17 5h4v3a4 4 0 0 1-4 4 M12 15v5 M8 21h8",
        "more": "M5 12h.1 M12 12h.1 M19 12h.1",
        "arrow": "M3 12h17 M14 6l6 6-6 6",
        "branch": "M3 5v7a5 5 0 0 0 5 5h12 M14 11l6 6-6 6",
        "sun": "M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2 2 M17 17l2 2 M19 5l-2 2 M7 17l-2 2 M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10",
        "battery": "M3 6h16v12H3Z M21 10v4 M7 12h8",
        "meter": "M4 4h16v16H4Z M7 13a5 5 0 0 1 10 0 M12 13l3-3 M8 17h8",
        "washer": "M4 3h16v18H4Z M4 8h16 M8 5h.1 M16 5h.1 M8 14a4 4 0 1 0 8 0 4 4 0 1 0-8 0",
        "dishwasher": "M4 3h16v18H4Z M4 8h16 M7 13h10 M7 17h10 M8 11v8 M16 11v8",
        "fridge": "M6 3h12v18H6Z M6 10h12 M9 5v3 M9 13v4",
        "tv": "M3 4h18v13H3Z M12 17v4 M7 21h10",
        "computer": "M3 4h18v12H3Z M12 16v4 M8 20h8",
        "heater": "M5 5v14 M9 5v14 M13 5v14 M17 5v14 M3 7h16 M3 17h16 M21 9v6",
        "bulb": "M8 16c0-3-3-4-3-8a7 7 0 0 1 14 0c0 4-3 5-3 8Z M9 19h6 M10 22h4",
        "vacuum": "M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0 M9 8h6 M12 12h.1"
    };
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.9');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.setAttribute('class', 'design-icon ' + className);
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', paths[name] || paths.meter);
    svg.append(path);
    return svg;
}

function translate() {
    document.documentElement.lang = language;
    words = translations[language];
    for (const item of document.querySelectorAll('[data-text]')) item.textContent = words[item.dataset.text];
    for (const item of document.querySelectorAll('[data-design-icon]')) item.prepend(designIcon(item.dataset.designIcon, 'design-heading-icon'));
    el('navigation').replaceChildren(...pages.map(page => {
        const link = node('a', words[page]);
        link.href = '#' + page;
        const icons = { overview: 'home', devices: 'plug', rooms: 'rooms', statistics: 'bars', analysis: 'line', prices: 'bolt', costs: 'wallet', contract: 'file', updates: 'upload' };
        const glyph = designIcon(icons[page], 'design-nav-icon');
        link.replaceChildren(glyph, node('span', words[page]));
        return link;
    }));
    const period = el('period').value || 'today';
    el('period').replaceChildren(...periods.map(key => new Option(words[key], key)));
    el('period').value = period;
    const flowPeriod = el('flowPeriod').value || 'today';
    el('flowPeriod').replaceChildren(...flowPeriods.map(key => new Option(words[key], key)));
    el('flowPeriod').value = flowPeriod;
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
    return day.kWh > 0 || (day.kWh === 0 && (day.totalMeasured === true || !day.houseComparisonIncomplete && Object.keys(snapshot.deviceDays?.[key] || {}).length)) ? day : null;
}

function analysisSeries(data, today, month, year) {
    const currentYear = Number(today.slice(0, 4));
    const firstYear = currentYear - 9;
    const records = data?.daily || {};
    const archive = data?.analysisMonthly || {};
    const months = new Map(Object.entries(archive).filter(([key, record]) =>
        Number(key.slice(0, 4)) >= firstYear && Number(key.slice(0, 4)) <= currentYear && Number.isFinite(record?.kWh))
        .map(([key, record]) => [key, record.kWh]));
    const derived = new Map();
    const daily = key => {
        const value = records[key];
        return Number.isFinite(value?.kWh) && (value.kWh > 0 || value.totalMeasured ||
            !value.houseComparisonIncomplete && Object.keys(data?.deviceDays?.[key] || {}).length) ? value.kWh : null;
    };
    for (const key of Object.keys(records)) {
        const value = daily(key);
        if (value !== null) derived.set(key.slice(0, 7), (derived.get(key.slice(0, 7)) || 0) + value);
    }
    for (const [key, value] of derived) if (!months.has(key) && Number(key.slice(0, 4)) >= firstYear) months.set(key, value);
    const count = new Date(Date.UTC(Number(month.slice(0, 4)), Number(month.slice(5, 7)), 0)).getUTCDate();
    const days = Array.from({ length: count }, (_, i) => daily(month + '-' + String(i + 1).padStart(2, '0')));
    const monthly = Array.from({ length: 12 }, (_, i) => months.get(String(year) + '-' + String(i + 1).padStart(2, '0')) ?? null);
    const years = Array.from({ length: 10 }, (_, i) => {
        const y = firstYear + i;
        const values = [...months].filter(([key]) => key.startsWith(y + '-')).map(([, value]) => value);
        return { year: y, kWh: values.length ? values.reduce((sum, value) => sum + value, 0) : null };
    });
    const previous = new Date(Date.UTC(currentYear, Number(today.slice(5, 7)) - 2, 1)).toISOString().slice(0, 7);
    return { today: daily(today), previous: months.get(previous) ?? null, month: months.get(today.slice(0, 7)) ?? null, days, monthly, years };
}

function analysisDistribution(data, step) {
    const entries = Object.entries(data?.histogram || {}).map(([bin, seconds]) => [Number(bin), seconds])
        .filter(([bin, seconds]) => Number.isInteger(bin) && bin >= 0 && Number.isFinite(seconds) && seconds > 0)
        .sort((a, b) => a[0] - b[0]);
    const seconds = entries.reduce((sum, [, value]) => sum + value, 0);
    if (!seconds) return { histogram: [], duration: [] };
    const highest = entries.at(-1)[0];
    const histogram = Array.from({ length: highest + 1 }, (_, bin) => ({
        x: bin * step, y: (data.histogram[bin] || 0) / seconds * 100,
    }));
    let elapsed = 0;
    const duration = [];
    for (const [bin, value] of [...entries].reverse()) {
        duration.push({ x: elapsed / seconds * 100, y: bin * step });
        elapsed += value;
        duration.push({ x: elapsed / seconds * 100, y: bin * step });
    }
    return { histogram, duration };
}

function analysisPlot(id, series, { maximumX, xTicks, unit, bars = false, xTitle = '' }) {
    const target = el(id);
    const finite = series.flatMap(item => item.points.filter(point => Number.isFinite(point.y)));
    if (!finite.length) {
        target.replaceChildren(node('p', words.analysisNone, 'note'));
        return;
    }
    const ns = 'http://www.w3.org/2000/svg';
    const svg = (tag, attrs = {}, value) => {
        const element = document.createElementNS(ns, tag);
        for (const [name, content] of Object.entries(attrs)) element.setAttribute(name, content);
        if (value !== undefined) element.textContent = value;
        return element;
    };
    const width = Math.max(480, Math.round(target.clientWidth || 1000));
    const height = id === 'designPowerChart' ? 240 : el('analysisPanel').dataset.viewMode === 'compact' ? 240 : 340;
    const left = 84, right = width - 28, top = 18, bottom = height - 55;
    const max = Math.max(0.001, ...finite.map(point => point.y));
    const min = Math.min(0, ...finite.map(point => point.y));
    const magnitude = 10 ** Math.floor(Math.log10(Math.max(max, -min)));
    const upper = Math.ceil(max / magnitude * 2) / 2 * magnitude;
    const lower = Math.floor(min / magnitude * 2) / 2 * magnitude;
    const x = value => left + value / Math.max(1, maximumX) * (right - left);
    const y = value => bottom - (value - lower) / (upper - lower) * (bottom - top);
    const chart = svg('svg', { viewBox: '0 0 ' + width + ' ' + height, role: 'img', 'aria-label': target.dataset.label || unit, class: 'analysis-chart-svg' });
    for (let i = 0; i <= 4; i++) {
        const val = lower + (upper - lower) * i / 4, py = y(val);
        chart.append(svg('line', { x1: left, y1: py, x2: right, y2: py, stroke: 'var(--line)' }),
            svg('text', { x: left - 10, y: py + 4, 'text-anchor': 'end', fill: 'var(--muted)' }, format(val, unit, 1)));
    }
    let previousTick = -Infinity;
    for (const [value, label] of xTicks) {
        const px = x(value);
        if (px - previousTick < 42) continue;
        previousTick = px;
        chart.append(svg('line', { x1: px, y1: top, x2: px, y2: bottom, stroke: 'var(--line)', 'stroke-opacity': '.55' }),
            svg('text', { x: px, y: bottom + 20, 'text-anchor': 'middle', fill: 'var(--muted)' }, label));
    }
    if (xTitle) chart.append(svg('text', { x: (left + right) / 2, y: height - 8, 'text-anchor': 'middle', fill: 'var(--muted)' }, xTitle));
    for (const item of series) {
        if (bars) {
            const barWidth = Math.max(1, (right - left) / Math.max(1, item.points.length) * 0.72);
            for (const point of item.points) {
                if (!Number.isFinite(point.y)) continue;
                const rect = svg('rect', { x: x(point.x) - barWidth / 2, y: y(point.y), width: barWidth,
                    height: Math.max(1, bottom - y(point.y)), rx: 1, fill: item.color });
                rect.append(svg('title', {}, (point.label || '') + ' · ' + format(point.y, unit, 3)));
                chart.append(rect);
            }
        } else {
            let path = '', started = false, previous = null;
            for (const point of item.points) {
                if (!Number.isFinite(point.y)) {
                    if (previous && !previous.connected) chart.append(svg('circle', { cx: x(previous.x), cy: y(previous.y), r: 2.5, fill: item.color }));
                    started = false; previous = null; continue;
                }
                if (previous) previous.connected = true;
                path += (started ? ' L' : ' M') + x(point.x).toFixed(2) + ' ' + y(point.y).toFixed(2);
                previous = { x: point.x, y: point.y, connected: started };
                started = true;
            }
            if (previous && !previous.connected) chart.append(svg('circle', { cx: x(previous.x), cy: y(previous.y), r: 2.5, fill: item.color }));
            chart.append(svg('path', { d: path, fill: 'none', stroke: item.color, 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
        }
    }
    const wrapper = node('div', null, 'analysis-chart-scroll');
    wrapper.append(chart);
    const legend = node('div', null, 'analysis-legend');
    for (const item of series) {
        const label = node('span', item.name);
        label.style.borderColor = item.color;
        legend.append(label);
    }
    target.replaceChildren(legend, wrapper);
}

function heatmapRows(days) {
    return Object.entries(days || {}).sort(([a], [b]) => a.localeCompare(b)).slice(-7).map(([date, values]) => ({
        date,
        hours: Array.from({ length: 24 }, (_, hour) => {
            const readings = (values || []).slice(hour * 60, (hour + 1) * 60).filter(Number.isFinite);
            return { minutes: readings.length, watts: readings.length ? readings.reduce((sum, value) => sum + value, 0) / readings.length : null };
        }),
    }));
}

function diagnosticSummary(data, now) {
    const devices = data?.devices || [];
    const included = devices.filter(device => !device.exclude);
    const stale = (value, ts, maximum) => !Number.isFinite(value) || !Number.isFinite(ts) || ts > now || now - ts > maximum;
    return {
        included: included.length, excluded: devices.length - included.length,
        powerMissing: included.filter(device => device.powerId && stale(device.powerW, device.powerTs, 60000)).length,
        energyMissing: included.filter(device => device.meterId && stale(device.energyKWh, device.energyTs, 180000)).length,
    };
}

function renderHeatmap(load) {
    const target = el('analysisHeatmapChart');
    const days = heatmapRows(load?.days);
    if (!days.length || !days.some(day => day.hours.some(hour => hour.minutes))) {
        target.replaceChildren(node('p', words.analysisNone, 'note'));
        return;
    }
    const maximum = Math.max(1, ...days.flatMap(day => day.hours.map(hour => hour.watts ?? 0)));
    const table = node('table', null, 'analysis-heatmap');
    const head = node('tr');
    head.append(node('th', words.analysisMeasurementDate));
    for (let hour = 0; hour < 24; hour++) head.append(node('th', String(hour).padStart(2, '0')));
    table.append(head);
    for (const day of days) {
        const row = node('tr');
        row.append(node('th', day.date));
        for (const hour of day.hours) {
            const cell = node('td');
            const value = hour.watts;
            cell.title = value === null ? words.missingMeasurement : format(value, 'W', 1) + ' · ' + hour.minutes + '/60 min';
            cell.setAttribute('aria-label', cell.title);
            if (value !== null) {
                cell.style.backgroundColor = 'rgba(0, 130, 120, ' + (0.15 + 0.85 * Math.max(0, value) / maximum) + ')';
                cell.textContent = Math.round(value).toString();
            } else cell.textContent = '–';
            row.append(cell);
        }
        table.append(row);
    }
    target.replaceChildren(table);
}

function renderDiagnostics(data, now) {
    const summary = diagnosticSummary(data, now);
    const info = data?.diagnostics || {};
    const today = data?.daily?.[dayKey(now)];
    const items = [
        [words.diagDevices, String(summary.included)],
        [words.diagExcluded, String(summary.excluded)],
        [words.diagPowerMissing, String(summary.powerMissing)],
        [words.diagEnergyMissing, String(summary.energyMissing)],
        [words.diagPending, Number.isFinite(info.pendingMeters) ? String(info.pendingMeters) : '–'],
        [words.diagLedger, format(Number.isFinite(info.ledgerBytes) ? info.ledgerBytes / 1024 : null, 'KiB', 1)],
        [words.diagStorage, info.storageTarget || '–'],
        [words.diagSync, info.lastDailySync || '–'],
    ];
    cards('analysisDiagnosticCards', items);
    el('analysisDiagnosticNote').textContent = (today?.houseComparisonIncomplete ? words.diagIncomplete + '. ' : '') + words.diagNote;
}

function renderAnalysis() {
    if (el('analysis').hidden || el('analysisPanel').dataset.viewMode === 'hidden') return;
    const advanced = [['analysisAdvanced_profile','analysisProfile'], ['analysisAdvanced_histogram','analysisHistogram'], ['analysisAdvanced_duration','analysisDuration'], ['analysisAdvanced_heatmap','analysisHeatmap']];
    const analysisAdvancedMode = selectDetailPanel('analysisAdvancedArea', 'analysisAdvancedMode', advanced, renderAnalysis, 'analysisAdvanced').replace('analysisAdvanced_', '');
    const data = snapshot || {};
    const today = dayKey(Date.now());
    const year = Number(today.slice(0, 4));
    const minYear = year - 9;
    const monthInput = el('analysisMonth');
    monthInput.min = minYear + '-01';
    monthInput.max = today.slice(0, 7);
    if (!monthInput.value || monthInput.value < monthInput.min || monthInput.value > monthInput.max) monthInput.value = monthInput.max;
    const yearInput = el('analysisYear');
    const chosenYear = Number(yearInput.value) || year;
    yearInput.replaceChildren(...Array.from({ length: 10 }, (_, i) => new Option(String(year - i), String(year - i))));
    yearInput.value = String(Math.max(minYear, Math.min(year, chosenYear)));
    const dates = el('analysisDate');
    dates.max = today;
    dates.min = new Date(Date.parse(today + 'T12:00:00Z') - 6 * 86400000).toISOString().slice(0, 10);
    if (!dates.value || dates.value < dates.min || dates.value > dates.max) dates.value = today;
    const loadPeriod = el('analysisLoadPeriod');
    const selected = loadPeriod.value || 'all';
    loadPeriod.replaceChildren(new Option(words.analysisAll, 'all'), ...Array.from({ length: 10 }, (_, i) => new Option(String(year - i), String(year - i))));
    loadPeriod.value = selected === 'all' || Number(selected) >= minYear && Number(selected) <= year ? selected : 'all';
    const stats = analysisSeries(data, today, monthInput.value, Number(yearInput.value));
    cards('analysisTrendCards', [
        [words.analysisLastMonth, format(stats.previous, 'kWh', 2)],
        [words.analysisThisMonth, format(stats.month, 'kWh', 2)],
        [words.analysisToday, format(stats.today, 'kWh', 3)],
    ]);
    const colors = ['var(--chart-green)', 'var(--chart-blue)', 'var(--chart-amber)', 'var(--chart-purple)', 'var(--ink)'];
    const barSeries = (name, values, labels) => [{ name, color: colors[0], points: values.map((y, i) => ({ x: i + .5, y, label: labels[i] })) }];
    const chart = el('analysisSelectedChart');
    const mode = ['live', 'month', 'year', 'decade'].includes(analysisMode) ? analysisMode : 'live';
    el('analysisModes').setAttribute('aria-label', words.analysisRange);
    for (const button of el('analysisModes').children) button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
    for (const [id, value] of [['analysisDateControl', 'live'], ['analysisMonthControl', 'month'], ['analysisYearControl', 'year']]) el(id).hidden = mode !== value;
    el('analysisPhaseControls').hidden = mode !== 'live';
    const heading = { live: words.analysisDailyPower, month: words.analysisDailyEnergy, year: words.analysisMonthlyEnergy, decade: words.analysisYearlyEnergy }[mode];
    el('analysisSelectedHeading').textContent = heading;
    chart.dataset.label = heading;
    el('analysisSelectedNote').textContent = mode === 'live' ? words.analysisLiveNote : words.analysisCalendarHint;
    if (mode === 'month') {
        const labels = stats.days.map((_, i) => String(i + 1));
        analysisPlot('analysisSelectedChart', barSeries(heading, stats.days, labels), {
            maximumX: stats.days.length, unit: 'kWh', bars: true, xTicks: labels.map((label, i) => [i + .5, label]),
        });
    } else if (mode === 'year') {
        const labels = stats.monthly.map((_, i) => new Intl.DateTimeFormat(language, { month: 'short', timeZone: 'UTC' }).format(new Date(Date.UTC(2020, i, 1))));
        analysisPlot('analysisSelectedChart', barSeries(heading, stats.monthly, labels), {
            maximumX: 12, unit: 'kWh', bars: true, xTicks: labels.map((label, i) => [i + .5, label]),
        });
    } else if (mode === 'decade') {
        analysisPlot('analysisSelectedChart', barSeries(heading, stats.years.map(item => item.kWh), stats.years.map(item => item.year)), {
            maximumX: 10, unit: 'kWh', bars: true, xTicks: stats.years.map((item, i) => [i + .5, item.year]),
        });
    }
    const load = data.loadAnalysis;
    renderLoadIndicators('analysisLoadIndicators', load?.days?.[today]);
    const period = loadPeriod.value === 'all' ? load : load?.years?.[loadPeriod.value];
    el('analysisSource').textContent = load ? [load.kind === 'main' ? words.analysisSourceMain : words.analysisSourceDevices,
        period?.first ? words.analysisSince + ': ' + dateTime(period.first) : '',
        period?.seconds ? words.analysisHours + ': ' + format(period.seconds / 3600, 'h', 1) : ''].filter(Boolean).join(' · ') : words.analysisNone;
    const profileNames = [['weekday', words.analysisWeekday], ['weekend', words.analysisWeekend],
        ['summer', words.analysisSummer], ['winter', words.analysisWinter], ['all', words.analysisAll]];
    const tickHours = Array.from({ length: 9 }, (_, i) => [i * 3, String(i * 3).padStart(2, '0') + ':00']);
    const line = (name, values, step, color) => ({ name, color, points: (values || []).map((y, i) => ({ x: i * step, y })) });
    if (analysisAdvancedMode === 'profile') analysisPlot('analysisProfileChart', profileNames.map(([key, name], i) => line(name, period?.profiles?.[key], .25, colors[i])),
        { maximumX: 24, unit: 'W', xTicks: tickHours });
    if (mode === 'live') {
        const series = [
            ...(analysisLines.total ? [line(words.analysisTotalLine, load?.days?.[dates.value], 1 / 60, colors[4])] : []),
        ];
        for (const [index, phase] of ['L1', 'L2', 'L3'].entries()) {
            const input = el('analysisLine' + phase);
            const available = Object.hasOwn(data.phaseAnalysis || {}, phase);
            input.disabled = !available;
            input.checked = analysisLines[phase];
            if (available && analysisLines[phase]) series.push(line(phase, data.phaseAnalysis[phase]?.[dates.value], 1 / 60, colors[index]));
        }
        el('analysisLineTotal').checked = analysisLines.total;
        el('analysisPhaseHint').hidden = ['L1', 'L2', 'L3'].every(phase => Object.hasOwn(data.phaseAnalysis || {}, phase));
        analysisPlot('analysisSelectedChart', series, { maximumX: 24, unit: 'W', xTicks: tickHours });
    }
    el('analysisLoadPeriodControl').hidden = analysisAdvancedMode === 'heatmap';
    if (analysisAdvancedMode === 'heatmap') renderHeatmap(load);
    if (analysisAdvancedMode === 'histogram' || analysisAdvancedMode === 'duration') {
        const distribution = analysisDistribution(period, load?.step || 100);
        const maxPower = Math.max(100, ...distribution.histogram.map(point => point.x));
        if (analysisAdvancedMode === 'histogram') analysisPlot('analysisHistogramChart', [{ name: words.analysisHistogram, color: colors[2], points: distribution.histogram }],
            { maximumX: maxPower, unit: '%', xTicks: Array.from({ length: 5 }, (_, i) => [maxPower * i / 4, format(maxPower * i / 4, 'W', 1)]), xTitle: words.analysisPowerAxis });
        else analysisPlot('analysisDurationChart', [{ name: words.analysisDuration, color: colors[2], points: distribution.duration }],
            { maximumX: 100, unit: 'W', xTicks: Array.from({ length: 11 }, (_, i) => [i * 10, i * 10 + '%']), xTitle: words.analysisDurationAxis });
    }
    if (el('analysisDiagnostics').open) renderDiagnostics(data, Date.now());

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


function flowAccounting(data, from, through) {
    const daily = data?.daily || {};
    const deviceDays = data?.deviceDays || {};
    const valid = value => Number.isFinite(value) && value >= 0;
    let total = null, devices = 0, rest = null, balance = 0;
    let active = false, incomplete = false, mismatch = false;
    for (const date of new Set([...Object.keys(daily), ...Object.keys(deviceDays)])) {
        if (date < from || date > through) continue;
        const day = daily[date];
        const records = deviceDays[date] || {};
        const measured = Object.entries(records).filter(([id, record]) => id !== '@unassigned-house' && valid(record?.kWh))
            .reduce((sum, [, record]) => sum + record.kWh, 0);
        const knownRest = valid(records['@unassigned-house']?.kWh) ? records['@unassigned-house'].kWh : null;
        devices += measured;
        if (knownRest !== null) rest = (rest ?? 0) + knownRest;
        const houseDay = day?.houseMeasured === true || day?.houseComparisonIncomplete === true || knownRest !== null;
        active ||= houseDay;
        if (valid(day?.kWh) && (day.kWh > 0 || day.totalMeasured === true ||
            !day.houseComparisonIncomplete && Object.keys(records).length)) {
            total = (total ?? 0) + day.kWh;
            if (houseDay) {
                const gap = day.kWh - measured - (knownRest ?? 0);
                if (gap > 1e-6) balance += gap;
                if (gap < -1e-6) mismatch = true;
            }
        }
        if (houseDay && (day?.houseComparisonIncomplete || knownRest === null)) incomplete = true;
    }
    const currentDay = data?.ts ? dayKey(data.ts) : null;
    if (data?.houseAccounting === true && currentDay && currentDay >= from && currentDay <= through) {
        active = true;
        if (!daily[currentDay]?.houseMeasured) incomplete = true;
    }
    return { active, total, devices, rest, balance, incomplete, mismatch };
}

function renderFlow(from, through) {
    const target = el('flowChart');
    const accounting = flowAccounting(snapshot, from, through);
    const names = new Map((snapshot?.devices || []).map(device => [device.aliasKey || device.id, device.name]));
    const rooms = new Map();
    for (const [day, records] of Object.entries(snapshot?.deviceDays || {})) {
        if (day < from || day > through) continue;
        for (const [id, record] of Object.entries(records)) {
            if (!Number.isFinite(record.kWh) || record.kWh <= 0) continue;
            const devices = rooms.get(record.room) || new Map();
            const device = devices.get(id) || { name: id === '@unassigned-house' ? words.restName : names.get(id) || record.name, kWh: 0 };
            device.kWh += record.kWh;
            devices.set(id, device);
            rooms.set(record.room, devices);
        }
    }
    const groups = [...rooms].map(([name, devices]) => {
        const entries = [...devices.values()].sort((a, b) => b.kWh - a.kWh);
        return { name: name === '@unassigned-house' ? words.flowRest : name || words.unassigned, rest: name === '@unassigned-house', devices: entries, kWh: entries.reduce((sum, item) => sum + item.kWh, 0) };
    }).sort((a, b) => b.kWh - a.kWh);
    if (accounting.balance > 1e-6) {
        groups.push({ name: words.flowBalance, provisional: true, kWh: accounting.balance,
            devices: [{ name: words.flowBalance, kWh: accounting.balance }] });
    }
    const total = groups.reduce((sum, room) => sum + room.kWh, 0);
    const summary = node('div', null, 'flow-accounting');
    if (accounting.active) {
        for (const [label, value, style] of [
            [words.flowTotal, accounting.total, ''],
            [words.flowAssigned, accounting.devices, ''],
            [words.flowRest, accounting.rest, 'flow-rest'],
            ...(accounting.balance > 1e-6 ? [[words.flowBalance, accounting.balance, 'flow-provisional']] : []),
        ]) {
            const item = node('div', null, 'flow-accounting-item ' + style);
            item.append(node('span', label, 'tile-label'), node('strong', format(value, 'kWh', 3), 'tile-value'));
            summary.append(item);
        }
    }
    const notes = [accounting.incomplete && words.flowPending,
        accounting.mismatch && words.flowMismatch,
        accounting.balance > 1e-6 && words.flowBalanceHint, words.flowCoverage]
        .filter(Boolean).map(note => node('p', note, 'note'));
    if (!total) {
        target.replaceChildren(...(accounting.active ? [summary] : []), node('p', words.chartsNoData), ...notes);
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
    const palette = ['--chart-green', '--chart-blue', '--chart-purple'].map(chartColor);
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
        const color = room.rest ? chartColor('--chart-amber') : room.provisional ? '#8795a5' : palette[index % palette.length];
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
    target.replaceChildren(...(accounting.active ? [summary] : []), wrapper, detail, ...notes);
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
    if (el('overview').hidden || !el('designMore').open || el('priceHistoryPanel').hidden || el('priceHistoryPanel').dataset.viewMode === 'hidden') return;
    const canvas = el('priceChart');
    const status = el('priceHistoryStatus');
    const start = now - 24 * hourMs;
    const points = (snapshot?.priceHistory || []).filter(item => item.end_timestamp > start && item.start_timestamp < now);
    const spot = item => Number.isFinite(item.marketprice) ? item.marketprice / 10 : null;
    const values = points.flatMap(item => [spot(item), item.tariffCt]).filter(Number.isFinite);
    canvas.hidden = !values.length;
    const date = new Intl.DateTimeFormat(language, {
        timeZone: 'Europe/Berlin', day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit', timeZoneName: 'short',
    });
    status.textContent = values.length ? date.format(start) + ' – ' + date.format(now) : words.chartsNoData;
    if (!values.length) return;
    canvas.setAttribute('aria-label', words.priceHistory + '. ' + words.priceChartLegend + ' ' + status.textContent);
    // Draw in CSS pixels and scale the backing bitmap for high-DPI displays.
    // Avoid measuring hidden pages; ResizeObserver redraws when they become visible.
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width < 120 || height < 100) return;
    const ratio = Math.min(3, Math.max(1, window.devicePixelRatio || 1));
    const pixelWidth = Math.round(width * ratio);
    const pixelHeight = Math.round(height * ratio);
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.font = '13px system-ui';
    ctx.textAlign = 'left';
    ctx.lineWidth = 1;
    const low = Math.min(0, ...values);
    const high = Math.max(low + 1, ...values);
    const labels = Array.from({ length: 5 }, (_, step) => format(low + (high - low) * step / 4, '', 1).trim());
    const marginLeft = Math.max(42, ...labels.map(label => ctx.measureText(label).width + 14));
    const right = width - 12;
    const top = 14;
    const baseline = height - 31;
    const x = time => marginLeft + (time - start) / (now - start) * (right - marginLeft);
    const y = rate => baseline - (rate - low) / (high - low) * (baseline - top);
    for (let step = 0; step <= 4; step++) {
        const rate = low + (high - low) * step / 4;
        ctx.strokeStyle = chartColor('--line');
        ctx.beginPath();
        ctx.moveTo(marginLeft, y(rate));
        ctx.lineTo(right, y(rate));
        ctx.stroke();
        ctx.fillStyle = chartColor('--ink');
        ctx.fillText(labels[step], 4, y(rate) + 4);
    }
    const clock = new Intl.DateTimeFormat(language, {
        timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    });
    const ticks = width < 400 ? 2 : width < 750 ? 3 : 4;
    for (let step = 0; step <= ticks; step++) {
        const time = start + (now - start) * step / ticks;
        const left = x(time);
        ctx.strokeStyle = chartColor('--line');
        ctx.beginPath();
        ctx.moveTo(left, top);
        ctx.lineTo(left, baseline + 4);
        ctx.stroke();
        ctx.textAlign = step === 0 ? 'left' : step === ticks ? 'right' : 'center';
        ctx.fillStyle = chartColor('--ink');
        ctx.fillText(clock.format(time), left, baseline + 23);
    }
    ctx.textAlign = 'left';
    const sorted = [...points].sort((a, b) => a.start_timestamp - b.start_timestamp);
    for (const [color, value] of [[chartColor('--chart-blue'), spot], [chartColor('--chart-green'), item => item.tariffCt]]) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        let previous;
        for (const item of sorted) {
            const rate = value(item);
            if (!Number.isFinite(rate)) {
                previous = undefined;
                continue;
            }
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

// Keep the panel's configured visibility separate from the user's current selection.
function choosePanel(options, current, modes) {
    const allowed = options.filter(([id]) => modes[id] !== 'hidden');
    return { allowed, active: allowed.some(([id]) => id === current) ? current : allowed[0]?.[0] || '' };
}

function selectDetailPanel(containerId, tabId, options, onSelect, labelKey) {
    const tabs = el(tabId);
    const modes = Object.fromEntries(options.map(([id]) => [id, el(id).dataset.viewMode]));
    const { allowed, active } = choosePanel(options, tabs.dataset.active, modes);
    const signature = JSON.stringify(allowed.map(([id, label]) => [id, words[label]]));
    tabs.setAttribute('aria-label', words[labelKey]);
    if (tabs.dataset.options !== signature) {
        tabs.replaceChildren(...allowed.map(([id, label]) => {
            const button = node('button', words[label]);
            button.type = 'button';
            button.id = tabId + '-' + id;
            button.dataset.panel = id;
            button.setAttribute('role', 'tab');
            button.setAttribute('aria-controls', id);
            button.addEventListener('click', () => {
                tabs.dataset.active = id;
                onSelect();
            });
            button.addEventListener('keydown', event => {
                const buttons = [...tabs.children];
                const index = buttons.indexOf(button);
                const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1
                    : event.key === 'ArrowRight' ? (index + 1) % buttons.length
                    : event.key === 'ArrowLeft' ? (index + buttons.length - 1) % buttons.length : -1;
                if (next < 0) return;
                event.preventDefault();
                buttons[next].focus();
                buttons[next].click();
            });
            return button;
        }));
        tabs.dataset.options = signature;
    }
    tabs.dataset.active = active;
    el(containerId).hidden = !active;
    for (const button of tabs.children) {
        const selected = button.dataset.panel === active;
        button.setAttribute('aria-selected', String(selected));
        button.tabIndex = selected ? 0 : -1;
    }
    for (const [id] of options) {
        const panel = el(id);
        panel.hidden = id !== active;
        panel.setAttribute('role', 'tabpanel');
        if (allowed.some(([allowedId]) => allowedId === id)) panel.setAttribute('aria-labelledby', tabId + '-' + id);
        else panel.removeAttribute('aria-labelledby');
    }
    return active;
}

const overviewDetails = [['flowPanel','energyFlow'], ['hourPanel','hourlyUsage'], ['weekCostPanel','weeklyCosts'], ['priceHistoryPanel','priceHistory']];
const costDetails = [['costProjectionPanel','costProjection'], ['costSevenPanel','costSeven'], ['energySevenPanel','energySeven'], ['budgetPanel','costBudget'], ['deviceComparisonPanel','deviceComparison'], ['paybackPanel','paybackTitle'], ['exportPanel','costExport']];

function renderOverviewCharts() {
    if (el('overview').hidden || !el('designMore').open) return;
    const active = selectDetailPanel('overviewChartArea', 'overviewChartChoice', overviewDetails, renderOverviewCharts, 'overviewChartChoice');
    const now = Date.now();
    const period = el('flowPeriod').value;
    if (active === 'flowPanel') {
        renderFlow(...periodBounds(period, now));
        return;
    }
    if (active === 'priceHistoryPanel') {
        renderPriceHistory(now);
        return;
    }
    if (active === 'hourPanel') {
        const hourDay = periodBounds(period === 'yesterday' ? 'yesterday' : 'today', now)[1];
        const hours = hourlyPoints(hourDay, now);
        renderHistoryBars('hourChart', hours, 'kWh', words.missingMeasurement);
        return;
    }
    if (active !== 'weekCostPanel') return;
    const [weekStart] = periodBounds('seven', now);
    const formatDay = new Intl.DateTimeFormat(language, { weekday: 'short', month: 'numeric', day: 'numeric', timeZone: 'UTC' });
    const costs = Array.from({ length: 7 }, (_, index) => {
        const date = new Date(Date.parse(weekStart + 'T12:00:00Z') + index * 86400000);
        const day = snapshot?.daily?.[date.toISOString().slice(0, 10)];
        return [formatDay.format(date), day?.pricedKWh > 0 ? day.costEUR : null];
    });
    renderHistoryBars('costChart', costs, '€', words.missingPrice);
}

function renderDevices(devices, roomTotals) {
    const powerByRoom = new Map(roomTotals.map(room => [room.name, room.powerW]));
    const target = el('deviceGroups');
    const previous = new Map([...target.querySelectorAll('details')].map(group => [group.dataset.room, group]));
    const focusedRoom = document.activeElement?.closest('#deviceGroups details')?.dataset.room;
    const rooms = new Map();
    for (const device of devices) {
        const room = device.room || '';
        if (!rooms.has(room)) rooms.set(room, []);
        rooms.get(room).push(device);
    }
    const names = [...rooms.keys()].sort((a, b) => Number(!a) - Number(!b) || a.localeCompare(b, language));
    const groups = names.map(room => {
        const group = el('deviceGroupTemplate').content.firstElementChild.cloneNode(true);
        const members = rooms.get(room);
        group.dataset.room = room;
        group.open = previous.get(room)?.open ?? names.length === 1;
        const title = node('span', null, 'device-group-title');
        title.append(node('strong', room || words.unassigned), node('small', words.roomDevices(members.length), 'note'));
        const power = powerByRoom.get(room);
        const reading = node('span', null, 'device-group-reading');
        reading.append(node('strong', format(power, 'W')),
            node('small', Number.isFinite(power) ? words.roomPower : words.roomNoReading, 'note'));
        group.querySelector('summary').append(title, reading);
        for (const header of group.querySelectorAll('[data-text]')) {
            header.textContent = words[header.dataset.text];
        }
        rows(group.querySelector('tbody'), members.map(device => [
            deviceLabel(device), format(device.powerW, 'W'), format(device.energyKWh, 'kWh', 3),
            [words[device.source], device.exclude && words.excluded].filter(Boolean).join(' · '),
        ]), words.noDevices, 4);
        return group;
    });
    target.replaceChildren(...(groups.length ? groups : [node('p', words.noDevices, 'surface')]));
    groups.find(group => group.dataset.room === focusedRoom)?.querySelector('summary').focus({ preventScroll: true });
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
            node('span', Number.isFinite(room.powerW) ? words.roomPower : words.roomNoReading));
        card.append(header, power);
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
            item.append(label, node('span', format(device.powerW, 'W'), 'room-device-power'));
            list.append(item);
        }
        disclosure.append(summary, list);
        card.append(disclosure);
        return card;
    });
    target.replaceChildren(...cards);
    focus?.focus({ preventScroll: true });
}

function insightDate(value) {
    return new Intl.DateTimeFormat(language, {
        timeZone: 'Europe/Berlin', day: '2-digit', month: '2-digit', year: 'numeric',
    }).format(new Date(value + 'T12:00:00Z'));
}

function insightInterval(value) {
    return new Intl.DateTimeFormat(language, {
        timeZone: 'Europe/Berlin', day: '2-digit', month: '2-digit',
        hour: '2-digit', minute: '2-digit', timeZoneName: 'short',
    }).format(value);
}

function normalizeInsightsMode(value) {
    return ['normal', 'compact', 'hidden'].includes(value) ? value : 'normal';
}

function applyDashboardView(view, update = null) {
    const defaultMode = view?.defaultMode === 'compact' ? 'compact' : 'normal';
    const modeFor = id => {
        const mode = view?.panels?.[id];
        return mode === 'inherit' || mode == null ? defaultMode : normalizeInsightsMode(mode);
    };
    insightsMode = modeFor('energyInsights');
    for (const id of dashboardPanels) el(id).dataset.viewMode = modeFor(id);
    updateVisible = update?.available === true && typeof update.latest === 'string' && /^\d+\.\d+\.\d+$/.test(update.latest);
    visiblePages = pages.filter(page => (page !== 'updates' || updateVisible) && pagePanels[page].some(id => modeFor(id) !== 'hidden'));
}

function renderInsights(insights, now) {
    const section = el('energyInsights');
    section.dataset.mode = insightsMode;
    section.hidden = !insights || insightsMode === 'hidden';
    if (section.hidden) return;
    const { comparison, cheapest, cheapestTwoHours } = insights;
    const valid = comparison && Number.isFinite(comparison.kWh) && comparison.kWh >= 0 &&
        Number.isFinite(comparison.average) && comparison.average >= 0 &&
        typeof comparison.yesterday === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(comparison.yesterday) &&
        Number.isFinite(Date.parse(comparison.yesterday));
    const status = el('insightsStatus');
    status.textContent = valid ? words.insightsTrend[comparison.trend] || '' : words.insightsWaiting;
    status.dataset.trend = valid ? comparison.trend : 'unknown';
    const deviation = valid && comparison.average > 0
        ? (comparison.kWh - comparison.average) / comparison.average : null;
    el('insightsDeviation').textContent = Number.isFinite(deviation)
        ? words.insightsDeviation(deviation.toLocaleString(language, {
            style: 'percent', maximumFractionDigits: 1, signDisplay: 'exceptZero',
        })) : '';
    const isUpcoming = item => item && Number.isFinite(item.from) && Number.isFinite(item.to) &&
        Number.isFinite(item.rate) && item.from > now && item.to > item.from;
    const priceCard = (label, item, missing) => [label, isUpcoming(item) ? format(item.rate, 'ct/kWh') : '–',
        isUpcoming(item) ? insightInterval(item.from) + ' – ' + insightInterval(item.to) : missing];
    cards('insightsCards', [
        [words.insightsYesterday, valid ? format(comparison.kWh, 'kWh') : '–',
            valid ? insightDate(comparison.yesterday) : words.insightsWaiting],
        [words.insightsAverage, valid ? format(comparison.average, 'kWh') : '–',
            valid ? words.insightsDays(comparison.days) : words.insightsWaiting],
        priceCard(words.insightsCheapest, cheapest, words.insightsPriceMissing),
        priceCard(words.twoHourWindow, cheapestTwoHours, words.insightsWindowMissing),
    ]);
    const chart = el('insightsBars');
    chart.hidden = !valid || insightsMode === 'compact';
    const rows = el('insightsBarRows');
    rows.replaceChildren();
    if (!chart.hidden) {
        const maximum = Math.max(comparison.kWh, comparison.average) || 1;
        for (const [label, value, type] of [
            [words.insightsYesterday, comparison.kWh, 'actual'],
            [words.insightsAverage, comparison.average, 'average'],
        ]) {
            const row = node('div', null, 'insights-bar-row');
            const bar = node('progress', null, 'insights-bar ' + type);
            bar.max = maximum;
            bar.value = value;
            bar.setAttribute('aria-label', label + ': ' + format(value, 'kWh'));
            row.append(node('small', label), bar, node('small', format(value, 'kWh')));
            rows.append(row);
        }
    }
}

function renderSummary(id, metrics) {
    el(id).replaceChildren(...metrics.map(([label, value, page]) => {
        const linked = visiblePages.includes(page);
        const metric = node(linked ? 'a' : 'div', null, 'summary-metric');
        if (linked) metric.href = '#' + page;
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
    const day = data.daily?.[dayKey(now)];
    const accounting = data.houseAccounting === true;
    el('meterSummary').dataset.accounting = String(accounting);
    el('houseRemainder').hidden = !accounting;
    el('houseAccountingNote').textContent = accounting ? words.houseAccountingNote + (day?.houseComparisonIncomplete ? ' ' + words.housePartial : '') : '';
    el('houseAllocationStatus').textContent = day?.houseComparisonIncomplete ? words.houseIncomplete
        : Number.isFinite(day?.unassignedKWh) ? words.houseCompared : words.houseAwaiting;
    renderSummary('meterMetrics', [
        ...(meter?.powerW !== undefined ? [['power', format(meter.powerW, 'W')]] : []),
        ['meter', format(meter?.energyKWh, 'kWh', 3)],
        ...(!accounting && freshPower ? [['unassignedPower', format(meter.unassignedW, 'W')]] : []),
        ...(accounting ? [
            ['houseTotalToday', format(recordedDay(dayKey(now))?.kWh, 'kWh', 3), 'statistics'],
            ['houseTotalCost', format(day?.pricedKWh > 0 ? day.costEUR : null, '€'), 'costs'],
        ] : []),
    ]);
    renderSummary('houseRemainderMetrics', [
        ['unassignedPower', format(freshPower ? meter.unassignedW : null, 'W')],
        ['unassignedEnergy', format(day?.unassignedKWh, 'kWh', 3)],
        ['unassignedCost', format(day?.unassignedPricedKWh > 0 ? day.unassignedCostEUR : null, '€')],
    ]);
    const share = freshPower && Number.isFinite(meter?.powerW) && meter.powerW > 0 &&
        Number.isFinite(meter.unassignedW) && meter.unassignedW >= 0 && meter.unassignedW <= meter.powerW
        ? 100 * (meter.powerW - meter.unassignedW) / meter.powerW : null;
    el('houseCoverage').hidden = !accounting || share === null;
    el('houseCoverageBar').value = share ?? 0;
    el('houseCoverageBar').setAttribute('aria-label', words.housePowerShare);
    el('houseCoverageLabel').textContent = share === null ? '' : words.housePowerShare + ': ' + format(share, '%', 1);
    renderInsights(data.insights, now);
    renderDesignOverview(data, now);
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
    if (el('costs').hidden) return;
    const active = selectDetailPanel('costDetailArea', 'costDetailChoice', costDetails, renderCosts, 'costDetailChoice');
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
    if (active === 'costProjectionPanel') {
        el('costCoverage').textContent = [
            words.coverageLabel + ': ' + format(Number.isFinite(month?.coverage) ? month.coverage * 100 : null, '%', 1),
            words.sampleLabel + ': ' + (sample?.days ?? '–'),
            words.sampleCoverage + ': ' + format(Number.isFinite(sample?.coverage) ? sample.coverage * 100 : null, '%', 1),
        ].join(' · ');
        cards('costForecastCards', [
            [words.monthForecast, format(costs?.monthForecast, '€')],
            [words.yearForecast, format(costs?.yearForecast, '€')],
            [words.monthBalance, format(costs?.monthBalance, '€')],
            [words.yearBalance, format(costs?.annualBalance, '€')],
            [words.monthEnergyForecast, format(costs?.monthEnergyForecast, 'kWh', 1)],
            [words.yearEnergyForecast, format(costs?.annualEnergyForecast, 'kWh', 1)],
        ]);
    }
    if (active === 'costSevenPanel') renderHistoryBars('costSevenBars', (costs?.seven || []).map(item => [item.day, item.costEUR]), '€', words.missingPrice);
    if (active === 'energySevenPanel') renderHistoryBars('energySevenBars', (costs?.seven || []).map(item => [item.day, item.kWh]), 'kWh', words.missingMeasurement);
    if (active === 'budgetPanel') renderCostBudget(costs);
    if (active === 'deviceComparisonPanel') renderCostDevices();
    if (active === 'paybackPanel') renderPayback();
    if (active === 'exportPanel') el('costExport').disabled = !snapshot || !Object.keys(snapshot.daily || {}).length;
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

function normalizeLayout(value) {
    return value === 'modern' ? 'modern' : 'classic';
}

function setDashboardLayout(value, persist = false) {
    const layout = normalizeLayout(value);
    const root = document.documentElement;
    const changed = root.dataset.layout !== layout;
    root.dataset.layout = layout;
    el('modernStyles').media = layout === 'modern' ? 'all' : 'not all';
    el('layoutChoice').value = layout;
    if (changed) {
        for (const id of ['designMeterDetails', 'designMore']) el(id).open = layout === 'classic';
    }
    if (persist) {
        try { localStorage.setItem('hotwin-energy-manager.layout', layout); } catch { /* optional browser preference */ }
    }
}

function deviceIconName(device) {
    const name = [device?.name, device?.originalName, device?.technicalName].filter(Boolean).join(' ').toLowerCase();
    if (/waschmaschine|washing machine|washer/.test(name)) return 'washer';
    if (/geschirrsp[üu]ler|sp[üu]lmaschine|dishwasher/.test(name)) return 'dishwasher';
    if (/k[üu]hlschrank|gefrier|fridge|freezer/.test(name)) return 'fridge';
    if (/fernseher|television|smart tv|\btv\b|chromecast/.test(name)) return 'tv';
    if (/computer|\bpc\b|laptop|notebook|monitor/.test(name)) return 'computer';
    if (/heizung|heater|radiator|w[äa]rmepumpe/.test(name)) return 'heater';
    if (/licht|lampe|light|lamp|leuchte/.test(name)) return 'bulb';
    if (/staubsauger|vacuum|saugroboter/.test(name)) return 'vacuum';
    return 'plug';
}

function loadIndicators(minutes) {
    const values = Array.isArray(minutes) ? minutes.slice(0, 1440) : [];
    const valid = value => Number.isFinite(value) && value >= 0;
    const observed = values.filter(valid);
    const night = values.slice(0, 300).filter(valid).sort((a, b) => a - b);
    return { count: observed.length,
        base: night.length >= 60 ? night[Math.floor((night.length - 1) * 0.1)] : null,
        peak: observed.length ? Math.max(...observed) : null,
        mean: observed.length ? observed.reduce((sum, value) => sum + value, 0) / observed.length : null };
}

function renderLoadIndicators(id, minutes) {
    const values = loadIndicators(minutes);
    renderSummary(id, [['loadBase', format(values.base, 'W')], ['loadPeak', format(values.peak, 'W')],
        ['loadMean', format(values.mean, 'W')]]);
}

// The design overview is a projection of the existing snapshot, not another collector.
function designValues(data, now, today) {
    const meter = data.houseMeter;
    const fresh = (value, ts, age = 120000) => Number.isFinite(value) && Number.isFinite(ts) && ts <= now && now - ts <= age;
    const current = data.currentPrice && data.currentPrice.start_timestamp <= now && now < data.currentPrice.end_timestamp;
    const snapshotFresh = fresh(0, data.ts);
    const house = snapshotFresh && fresh(meter?.powerW, meter?.powerTs) ? meter.powerW : null;
    const devices = snapshotFresh && Number.isFinite(data.totalPower) ? data.totalPower : null;
    const rest = snapshotFresh && meter?.unassignedUntil > now && Number.isFinite(meter.unassignedW) ? meter.unassignedW : null;
    const costs = data.costs || {};
    const records = data.deviceDays?.[today] || {};
    const names = new Map((data.devices || []).flatMap(device => [device.id, device.aliasKey].filter(Boolean).map(id => [id, device])));
    const top = Object.entries(records).filter(([id, record]) => id !== '@unassigned-house' && Number.isFinite(record.kWh) && record.kWh > 0 && record.pricedKWh > 0 && Number.isFinite(record.costEUR))
        .map(([id, record]) => ({ id, name: names.get(id)?.name || record.name || id, icon: deviceIconName(names.get(id) || { name: record.name || id }), kWh: record.kWh, costEUR: record.costEUR }))
        .sort((a, b) => b.costEUR - a.costEUR || b.kWh - a.kWh).slice(0, 5);
    const phases = ['L1','L2','L3'].map(key => {
        const sample = data.phasePower?.[key];
        return { key, watts: snapshotFresh && fresh(sample?.value, sample?.ts, 120000) ? sample.value : null };
    });
    return { house, devices, rest, top, phases, price: current && Number.isFinite(data.tariffCt) ? data.tariffCt : null,
        month: costs.month?.kWh, forecast: costs.monthForecast, forecastEnergy: costs.monthEnergyForecast, todayCost: costs.today?.costEUR };
}

function designKpi(label, value, detail, href, icon, tone) {
    const linked = visiblePages.includes(href);
    const card = node(linked ? 'a' : 'article', null, 'design-kpi surface');
    if (linked) card.href = '#' + href;
    card.dataset.tone = tone;
    const mark = node('span', null, 'design-kpi-icon');
    mark.append(designIcon(icon));
    const copy = node('div', null, 'design-kpi-copy');
    copy.append(node('small', label), node('strong', value, 'design-kpi-value'), node('small', detail, 'design-kpi-detail'));
    card.append(mark, copy);
    return card;
}

function renderDesignOverview(data, now) {
    if (document.documentElement.dataset.layout !== 'modern' || el('overview').hidden) return;
    const day = dayKey(now);
    const today = recordedDay(day);
    const values = designValues(data, now, day);
    const enabled = id => el(id).dataset.viewMode !== 'hidden';
    const meterVisible = enabled('meterSummary');
    const deviceVisible = enabled('deviceSummaryPanel');
    const pricesVisible = enabled('priceSummaryPanel');
    const energyVisible = meterVisible || deviceVisible;
    const cards = [];
    if (energyVisible) {
        const useHouse = meterVisible && data.houseMeter?.powerW !== undefined;
        cards.push(designKpi(words.power, format(useHouse ? values.house : deviceVisible ? values.devices : null, 'W'),
            useHouse ? words.designMain : words.designDevices, 'devices', 'bolt', 'amber'));
        cards.push(designKpi(words.designTodayEnergy, format(today?.kWh, 'kWh', 3), format(values.todayCost, '€'), 'statistics', 'plug', 'blue'));
        cards.push(designKpi(words.designMonthEnergy, format(values.month, 'kWh', 2), format(data.costs?.month?.variableEUR, '€'), 'statistics', 'calendar', 'purple'));
        cards.push(designKpi(words.designForecast, format(values.forecastEnergy, 'kWh', 1), format(values.forecast, '€'), 'costs', 'coins', 'amber'));
    }
    if (pricesVisible) {
        const rates = (data.prices || []).filter(item => Number.isFinite(item.start_timestamp) && dayKey(item.start_timestamp) === day && Number.isFinite(item.tariffCt)).map(item => item.tariffCt);
        let tone = 'blue';
        const detail = [data.marketSource?.name || words.designPriceSource];
        if (Number.isFinite(values.price) && rates.length > 1) {
            rates.push(values.price);
            const min = Math.min(...rates), max = Math.max(...rates);
            if (max > min) {
                const position = (values.price - min) / (max - min);
                tone = position <= 1 / 3 ? 'green' : position >= 2 / 3 ? 'red' : 'amber';
                detail.push(({ green: words.designPriceLow, amber: words.designPriceMid, red: words.designPriceHigh })[tone] + ' · ' + words.designPriceReference);
            }
        }
        const window = data.insights?.cheapestTwoHours;
        if (Number.isFinite(window?.from) && Number.isFinite(window?.to) && Number.isFinite(window?.rate) && window.from > now && window.to > window.from) {
            detail.push(words.designNextWindow + ': ' + insightInterval(window.from) + ' – ' + insightInterval(window.to) + ' · ' + format(window.rate, 'ct/kWh'));
        }
        cards.push(designKpi(words.designDetailPrice, format(values.price, 'ct/kWh', 2), detail.join(' · '), 'prices', 'tag', tone));
    }
    el('designKpis').replaceChildren(...cards);
    el('designKpis').hidden = !cards.length;
    const showFlow = enabled('flowPanel') && meterVisible && deviceVisible;
    el('designFlow').hidden = !showFlow;
    if (showFlow) {
        const valid = Number.isFinite(values.house) && Number.isFinite(values.rest) && Number.isFinite(values.devices);
        el('designFlowGrid').dataset.comparable = String(valid);
        el('designFlowGrid').replaceChildren(
            designFlowNode(words.designHouse, format(values.house, 'W'), 'house'),
            designIcon('arrow', 'design-flow-arrow'),
            designFlowNode(words.designMeasured, format(values.devices, 'W'), 'devices'),
            designIcon('arrow', 'design-flow-arrow'),
            designFlowNode(words.designRest, format(values.rest, 'W'), 'rest'));
        const dailyRest = data.daily?.[day]?.unassignedKWh;
        const share = valid && values.house > 0 ? values.rest / values.house * 100 : null;
        el('designFlowNote').textContent = [valid ? words.loadRestShare + ': ' + format(share, '%', 1) : data.houseMeter ? words.designComparePending : words.designNoMeter,
            words.loadRestToday + ': ' + format(dailyRest, 'kWh', 3)].join(' · ');
    }
    const showPower = enabled('hourPanel');
    el('designPower').hidden = !showPower;
    if (showPower) {
        const power = data.loadAnalysis?.days?.[day] || [];
        renderLoadIndicators('designLoadIndicators', power);
        const target = el('designPowerChart');
        target.dataset.label = words.designPower;
        analysisPlot('designPowerChart', [{ name: words.designPower, color: 'var(--chart-blue)', points: power.map((y, i) => ({ x: i / 60, y })) }],
            { maximumX: 24, unit: 'W', xTicks: [0,6,12,18,24].map(hour => [hour, String(hour).padStart(2, '0') + ':00']) });
    }
    el('designMiddle').hidden = !showFlow && !showPower;
    el('designPhases').hidden = !meterVisible;
    if (meterVisible) {
        const configured = Object.keys(data.phasePower || {}).length > 0;
        const phaseSum = values.phases.every(item => Number.isFinite(item.watts) && item.watts >= 0)
            ? values.phases.reduce((sum, item) => sum + item.watts, 0) : null;
        el('designPhaseRows').replaceChildren(...values.phases.map(({ key, watts }, index) => {
            const row = node('div', null, 'design-phase-row');
            const label = node('span', key, 'design-phase-label');
            label.dataset.phase = String(index);
            row.append(label, node('strong', format(watts, 'W')));
            if (phaseSum > 0) {
                const share = node('progress'); share.max = phaseSum; share.value = watts;
                share.setAttribute('aria-label', key + ' · ' + format(watts / phaseSum * 100, '%', 1));
                row.append(share, node('small', format(watts / phaseSum * 100, '%', 1)));
            }
            return row;
        }));
        el('designPhaseHint').textContent = configured ? words.designPartial : words.designNoPhases;
    }
    el('designTop').hidden = !deviceVisible;
    if (deviceVisible) {
        const maximum = Math.max(0.001, ...values.top.map(item => item.kWh));
        el('designTopRows').replaceChildren(...(values.top.length ? values.top.map(item => {
            const row = node('div', null, 'design-top-row');
            const meter = node('progress'); meter.max = maximum; meter.value = item.kWh;
            meter.setAttribute('aria-label', item.name + ' · ' + format(item.kWh, 'kWh', 3));
            const name = node('span', null, 'design-device-label');
            name.append(designIcon(item.icon), node('span', item.name));
            row.append(name, node('strong', format(item.costEUR, '€')), node('small', format(item.kWh, 'kWh', 3), 'design-device-energy'), meter);
            return row;
        }) : [node('p', words.designNoData, 'note')]));
    }
    el('designBalance').hidden = !energyVisible;
    if (energyVisible) renderDesignBalance(data, now);
    el('designBottom').hidden = !energyVisible;
}

function designFlowNode(label, value, kind) {
    const item = node('div', null, 'design-flow-node');
    item.dataset.kind = kind;
    const icons = { house: 'home', devices: 'plug', rest: 'more' };
    item.append(designIcon(icons[kind], 'design-flow-icon'), node('small', label), node('strong', value));
    return item;
}

function renderDesignBalance(data, now) {
    const selected = el('designBalanceTabs').dataset.active || 'today';
    const [from, through] = periodBounds(selected === 'week' ? 'seven' : selected, now);
    const entries = Object.entries(data.daily || {}).filter(([day]) => day >= from && day <= through && recordedDay(day));
    const energy = entries.length ? entries.reduce((sum, [, record]) => sum + record.kWh, 0) : null;
    const priced = entries.filter(([, record]) => record.pricedKWh > 0 && Number.isFinite(record.costEUR));
    const cost = priced.length ? priced.reduce((sum, [, record]) => sum + record.costEUR, 0) : null;
    const current = { today: 'designToday', week: 'designWeek', month: 'designMonth', year: 'designYear' };
    const tabs = el('designBalanceTabs');
    const signature = language;
    if (tabs.dataset.language !== signature) {
        tabs.replaceChildren(...Object.entries(current).map(([key, label]) => {
            const button = node('button', words[label]);
            button.type = 'button';
            button.dataset.period = key;
            button.addEventListener('click', () => { tabs.dataset.active = key; renderDesignBalance(snapshot || {}, Date.now()); });
            return button;
        }));
        tabs.dataset.language = signature;
    }
    for (const button of tabs.children) button.setAttribute('aria-pressed', String(button.dataset.period === selected));
    renderSummary('designBalanceMetrics', [['designBalance', format(energy, 'kWh', 3)], ['designVariable', format(cost, '€')]]);
}

function render() {
    const data = snapshot || {};
    applyDashboardView(data.dashboardView, data.update);
    selectPage();
    el('solarSection').hidden = !data.solar;
    cards('solarCards', [
        [words.solarPower, format(data.solar?.solarW, 'W')],
        [words.feedInPower, format(data.solar?.feedInW, 'W')],
        [words.batterySoc, format(data.solar?.batterySoc, '%')],
    ]);
    const today = recordedDay(dayKey(Date.now()));
    const deviceRecords = Object.entries(data.deviceDays?.[dayKey(Date.now())] || {}).filter(([id]) => id !== '@unassigned-house').map(([, item]) => item);
    const deviceEnergy = deviceRecords.length ? deviceRecords.reduce((sum, item) => sum + item.kWh, 0) : null;
    const pricedDevices = deviceRecords.filter(item => item.pricedKWh > 0);
    const deviceCost = pricedDevices.length ? pricedDevices.reduce((sum, item) => sum + item.costEUR, 0) : null;
    updateStatus();
    renderLiveOverview(data);
    renderSummary('deviceMetrics', [
        ['power', format(data.totalPower, 'W'), 'devices'],
        ['todayEnergy', format(data.houseAccounting ? deviceEnergy : today?.kWh, 'kWh', 3), 'statistics'],
        ['todayCost', format(data.houseAccounting ? deviceCost : today?.pricedKWh > 0 ? today.costEUR : null, '€'), 'statistics'],
    ]);
    if (!el('devices').hidden && el('deviceGroups').dataset.viewMode !== 'hidden') renderDevices(data.devices || [], data.rooms || []);
    if (!el('rooms').hidden && el('roomCards').dataset.viewMode !== 'hidden') renderRooms(data.rooms || [], data.devices || []);
    if (!el('prices').hidden) rows(el('priceRows'), (data.prices || []).filter(price => price.end_timestamp > Date.now()).map(price => [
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
    el('designVersion').textContent = data.version || '0.6.2-dev.7-design.2';
    el('installed').textContent = words.installed + ' · ' + (data.version || '–');
    el('availableVersion').textContent = words.updateVersion + ' · ' + (updateVisible ? data.update.latest : '–');
    if (!el('statistics').hidden && el('statisticsPanel').dataset.viewMode !== 'hidden') renderStats();
    renderAnalysis();
    renderCosts();
    renderOverviewCharts();
}

el('flowPeriod').addEventListener('change', renderOverviewCharts);
el('designMore').addEventListener('toggle', () => { if (el('designMore').open) renderOverviewCharts(); });

const given = params.get('instance') ?? [...params.keys()].find(key => /^\d+$/.test(key));
let selectedInstance = /^\d+$/.test(given) ? given : '0';
let socket;
let stateId;
let connected = false;
let subscribed = false;
let lastAccessToken;

const aliasDialog = el('aliasDialog');
const aliasForm = el('aliasForm');
const aliasInput = el('aliasInput');
const aliasStatus = el('aliasStatus');
let editingAlias;

function deviceLabel(device) {
    const container = node('div', null, 'device-name');
    const label = node('span', device.name || device.id);
    container.append(designIcon(deviceIconName(device), 'device-type-icon'), label);
    if (adminTab && connected && device.aliasKey) {
        const edit = node('button', '✎', 'device-edit');
        edit.type = 'button';
        edit.title = words.editName;
        edit.setAttribute('aria-label', words.editName + ' · ' + label.textContent);
        edit.addEventListener('click', () => {
            editingAlias = { device, instance: selectedInstance };
            aliasInput.value = device.name || '';
            el('originalDeviceName').textContent = device.technicalName || device.originalName || device.id;
            aliasStatus.textContent = '';
            aliasDialog.showModal();
            aliasInput.select();
        });
        container.append(edit);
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

async function saveAlias(value) {
    if (!editingAlias || !adminTab || !connected || editingAlias.instance !== selectedInstance) return;
    const { device, instance } = editingAlias;
    const buttons = [...aliasForm.querySelectorAll('button')];
    for (const button of buttons) button.disabled = true;
    aliasStatus.textContent = '';
    try {
        await contractRpc('extendObject', 'system.adapter.hotwin-energy-manager.' + instance, {
            native: { deviceAliases: { [device.aliasKey]: value } },
        });
        aliasDialog.close();
        read();
    } catch {
        aliasStatus.textContent = words.aliasError;
    } finally {
        for (const button of buttons) button.disabled = false;
    }
}

aliasForm.addEventListener('submit', event => {
    event.preventDefault();
    if (aliasInput.value.trim()) void saveAlias(aliasInput.value.trim());
});
el('resetAlias').addEventListener('click', () => void saveAlias(''));
el('cancelAlias').addEventListener('click', () => aliasDialog.close());

const contractForm = el('contractForm');
const contractFields = contractForm.querySelector('fieldset');
const contractInputs = [...contractForm.querySelectorAll('[name]')];
const contractFeedback = el('contractSaveStatus');
let contractRequest = 0;
let savedContract;

function applyContractFormula() {
    const hourly = contractForm.elements.tariffFormula.value === 'awattarHourly';
    el('contractHourlySection').hidden = !hourly;
    for (const label of contractForm.querySelectorAll('[data-hourly]')) {
        label.hidden = !hourly;
        label.querySelector('input').disabled = !hourly;
    }
}

function contractRpc(command, ...args) {
    return new Promise((resolve, reject) => {
        const timeout = setTimeout(() => reject(Error('Timeout')), 10000);
        socket.emit(command, ...args, (error, result) => {
            clearTimeout(timeout);
            if (error) reject(error);
            else resolve(result);
        });
    });
}

async function loadContract() {
    if (!adminTab) return;
    const request = ++contractRequest;
    contractFields.disabled = true;
    contractFeedback.textContent = words.contractLoading;
    try {
        const object = await contractRpc('getObject', 'system.adapter.hotwin-energy-manager.' + selectedInstance);
        if (request !== contractRequest) return;
        if (object?.type !== 'instance' || !object.native) throw Error('Missing configuration');
        savedContract = object.native;
        for (const input of contractInputs) {
            const value = savedContract[input.name];
            if (input.type === 'checkbox') input.checked = value === true;
            else if (input.name === 'tariffFormula') {
                input.value = value || 'additive';
                if (!input.value) input.value = 'unsupported';
            } else input.value = value ?? '';
        }
        applyContractFormula();
        contractFields.disabled = false;
        contractFeedback.textContent = '';
    } catch {
        if (request === contractRequest) contractFeedback.textContent = words.contractLoadError;
    }
}

contractForm.addEventListener('input', event => {
    event.target.setCustomValidity('');
    contractForm.elements.energyMaxGrossCt.setCustomValidity('');
});
contractForm.elements.tariffFormula.addEventListener('change', () => {
    for (const input of contractInputs) input.setCustomValidity('');
    applyContractFormula();
});
contractForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (!adminTab || !connected || !savedContract || contractFields.disabled) return;
    const form = contractForm.elements;
    const formula = form.tariffFormula.value;
    const active = form.tariffConfigured.checked && formula !== 'unsupported';
    const native = {};
    for (const input of contractInputs) {
        if (input.disabled) continue;
        const raw = input.value.trim();
        let value = input.type === 'checkbox' ? input.checked : raw;
        if (input.inputMode === 'decimal') {
            value = raw ? Number(raw.replace(',', '.')) : null;
            let message = '';
            if (value === null && active && input.hasAttribute('data-variable')) message = words.missingAmount;
            else if (raw && (!/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(raw) || !Number.isFinite(value) ||
                (value < 0 && !input.hasAttribute('data-limit')) ||
                (value > 100 && input.hasAttribute('data-percent')))) message = words.invalidNumber;
            if (message) {
                input.setCustomValidity(message);
                input.reportValidity();
                return;
            }
        }
        native[input.name] = value;
    }
    if (native.energyMinGrossCt != null && native.energyMaxGrossCt != null &&
        native.energyMinGrossCt > native.energyMaxGrossCt) {
        form.energyMaxGrossCt.setCustomValidity(words.invalidLimit);
        form.energyMaxGrossCt.reportValidity();
        return;
    }
    const changed = Object.fromEntries(Object.entries(native).filter(([key, value]) => savedContract[key] !== value));
    if (!Object.keys(changed).length) {
        contractFeedback.textContent = words.contractSaved;
        return;
    }

    const request = contractRequest;
    contractFields.disabled = true;
    contractFeedback.textContent = '';
    try {
        await contractRpc('extendObject', 'system.adapter.hotwin-energy-manager.' + selectedInstance, { native: changed });
        if (request !== contractRequest) return;
        savedContract = { ...savedContract, ...changed };
        contractFeedback.textContent = words.contractSaved;
        read();
    } catch {
        if (request === contractRequest) contractFeedback.textContent = words.contractSaveError;
    } finally {
        if (request === contractRequest) contractFields.disabled = !connected;
    }
});

function accept(state) {
    try {
        const data = typeof state?.val === 'string' ? JSON.parse(state.val) : state?.val;
        if (!Number.isFinite(data?.ts)) throw Error('Missing snapshot');
        if (snapshot && data.ts < snapshot.ts) return;
        if (snapshot && data.ts === snapshot.ts && displayStatus === 'ready') return;
        snapshot = data;
        displayStatus = 'ready';
    } catch {
        displayStatus = 'waiting';
    }
    render();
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
}

function selectInstance() {
    restoreCostInputs();
    el('roomCards').replaceChildren();
    if (aliasDialog.open) aliasDialog.close();
    if (subscribed) socket.emit('unsubscribe', stateId);
    stateId = 'hotwin-energy-manager.' + selectedInstance + '.snapshot';
    subscribed = false;
    snapshot = null;
    displayStatus = 'waiting';
    render();
    savedContract = null;
    contractRequest++;
    contractFields.disabled = true;
    contractForm.reset();
    applyContractFormula();
    if (connected) {
        subscribe();
        void loadContract();
    }
}

function subscribe() {
    socket.emit('subscribe', stateId);
    subscribed = true;
    read();
}

function onConnect() {
    if (connected) return;
    connected = true;
    subscribe();
    if (adminTab) {
        if (savedContract) contractFields.disabled = false;
        else void loadContract();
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
        const locale = params.get('lang') || window.sysLang || navigator.language;
        language = locale.toLowerCase().startsWith('de') ? 'de' : 'en';
        translate();
        await script(adminTab ? '../../lib/js/socket.io.js' : '../socket.io/socket.io.js');
        const base = new URL(adminTab ? '../../' : '../', location.href);
        const options = { path: base.pathname + 'socket.io', query: 'ws=true', name: 'hotwin-energy-manager' };
        if (!adminTab) options.transports = ['websocket'];
        const client = window.io || window.iob;
        socket = client.connect ? client.connect(base.origin + (window.socketPath || ''), options) : client(base.origin, options);
        socket.on('stateChange', (id, state) => { if (id === stateId && connected) accept(state); });
        socket.on('disconnect', () => {
            connected = false;
            contractFields.disabled = true;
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
            // Subscription is the normal update path; read only to recover a missing/stale snapshot.
            if (!document.hidden && (!snapshot || Date.now() - snapshot.ts > 90000 || displayStatus !== 'ready')) read();
        }, 30000);
        document.addEventListener('visibilitychange', () => {
            if (connected && !document.hidden && (!snapshot || Date.now() - snapshot.ts > 90000)) read();
        });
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
function applyTheme() {
    const dark = adminTheme ? /dark/i.test(adminTheme) : systemTheme.matches;
    const next = dark ? 'dark' : 'light';
    const changed = document.documentElement.dataset.theme !== next;
    document.documentElement.dataset.theme = next;
    if (changed && snapshot) { renderOverviewCharts(); renderDesignOverview(snapshot, Date.now()); }
}
systemTheme.addEventListener('change', applyTheme);
window.addEventListener('message', event => {
    if (event.source !== window.parent || event.origin !== location.origin) return;
    if (event.data?.type === 'updateTheme' && typeof event.data.themeName === 'string') {
        adminTheme = event.data.themeName;
        applyTheme();
    }
});
applyTheme();

window.addEventListener('hashchange', render);
for (const id of ['analysisDate', 'analysisMonth', 'analysisYear', 'analysisLoadPeriod']) el(id).addEventListener('change', renderAnalysis);
el('analysisDiagnostics').addEventListener('toggle', () => { if (el('analysisDiagnostics').open) renderDiagnostics(snapshot || {}, Date.now()); });
for (const button of el('analysisModes').children) button.addEventListener('click', () => {
    analysisMode = button.dataset.mode;
    renderAnalysis();
});
for (const [key, id] of [['total', 'analysisLineTotal'], ['L1', 'analysisLineL1'], ['L2', 'analysisLineL2'], ['L3', 'analysisLineL3']]) {
    el(id).addEventListener('change', () => { analysisLines[key] = el(id).checked; renderAnalysis(); });
}
if (typeof ResizeObserver !== 'undefined') {
    const priceResize = new ResizeObserver(() => renderPriceHistory(Date.now()));
    priceResize.observe(el('priceChart'));
}
window.addEventListener('resize', () => {
    renderPriceHistory(Date.now());
    renderAnalysis();
    if (!el('overview').hidden && snapshot) renderDesignOverview(snapshot, Date.now());
});
el('period').addEventListener('change', renderStats);
contractForm.hidden = !adminTab;
el('contractWebHint').hidden = adminTab;
let storedLayout = 'classic';
try { storedLayout = localStorage.getItem('hotwin-energy-manager.layout') || 'classic'; } catch { /* optional browser preference */ }
setDashboardLayout(storedLayout);
el('layoutChoice').addEventListener('change', () => { setDashboardLayout(el('layoutChoice').value, true); render(); });
translate();
selectInstance();
void connect();

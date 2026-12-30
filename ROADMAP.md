# Roadmap

Stand: **30. Dezember 2026** · Grundlage: `main` auf `b21550dc02f5b899e3f6385b474f23645653a167`, offene Pull Requests und dokumentierte Projekt-Issues.

Diese Roadmap beschreibt den belegten Projektstand und die geplante Reihenfolge. Ein Eintrag unter „geplant“ ist weder eine Zusage für eine bestimmte Version noch eine Freigabe. Funktionen gelten erst dann als abgeschlossen, wenn Implementierung, Tests und Dokumentation geprüft sind.

## Aktueller Stand

| Bereich | Status | Nachweis / Hinweis |
|---|---|---|
| Hauptbranch | **0.7.2** | `package.json` und `io-package.json` auf `main` |
| 0.7.3 | **In Arbeit** | [PR #80](https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/80) und [PR #81](https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/81) offen |
| Offizielle ioBroker-Aufnahme | **Offen** | [ioBroker.repositories PR #7613](https://github.com/ioBroker/ioBroker.repositories/pull/7613) nicht gemergt |
| Repository Checker | **Erneut zu prüfen** | [Issue #79](https://github.com/hotwin/ioBroker.hotwin-energy-manager/issues/79) enthält einen Bericht zum Stand 30.12.; Versionsangaben sind teilweise nicht konsistent mit dem aktuellen `main` |
| Produktionsfreigabe | **Nicht erfolgt** | Diese Roadmap führt keine Veröffentlichung, npm-Publikation oder Installation aus |

## Nächster Schritt: 0.7.3 stabilisieren

**Ziel:** Die offenen Übersetzungs- und Objektstruktur-Befunde für den aWATTar-Verfügbarkeitsstatus sauber beheben und einen belastbaren Kandidaten für die offizielle Aufnahme vorbereiten.

- [ ] PR #80 und PR #81 technisch vergleichen. Beide ändern denselben Übersetzungsbereich; Änderungen müssen vor dem Merge zu einer eindeutigen, konfliktfreien Lösung zusammengeführt werden.
- [ ] Alle empfohlenen ioBroker-Sprachschlüssel für `info.awattarAvailable.common.name` vollständig und konsistent halten: `de`, `en`, `ru`, `pt`, `nl`, `fr`, `it`, `es`, `pl`, `uk`, `zh-cn`.
- [ ] Versionen in `package.json` und `io-package.json`, `common.news`, README und Changelog auf denselben Kandidatenstand bringen.
- [ ] Vollständige CI für den endgültigen Commit abwarten und dokumentieren. Frühere Teilresultate oder Preview-Prüfungen nicht als vollständige Freigabe ausgeben.
- [ ] Lokale Prüfungen auf exakt diesem Commit ausführen: Lint, Dashboard-Synchronisierung, Unit-, Paket-, Integrations- und Compact-Mode-Tests sowie `npm pack --dry-run`.
- [ ] Paketinhalt, Versionsmetadaten, Übersetzungen und Release-Dateien prüfen.
- [ ] Einen frischen Objektexport aus einer passenden Testinstallation erzeugen und als Nachweis an [ioBroker.repositories PR #7613](https://github.com/ioBroker/ioBroker.repositories/pull/7613) übermitteln. Ein vorhandener Export gilt nicht automatisch als eingereicht.
- [ ] Den offiziellen Repository Checker erneut auf dem exakten Kandidaten-SHA ausführen. Befunde einzeln beheben oder nachvollziehbar begründen.
- [ ] PR #7613 und alle automatischen Prüfungen erneut kontrollieren; Aufnahme erst nach erfolgreicher Prüfung als abgeschlossen bezeichnen.

**Freigabesperre:** Kein Merge nach `main`, kein Tag, keine GitHub-Release-Erstellung, keine npm-Veröffentlichung und keine Installation auf einer produktiven ioBroker-Instanz ohne ausdrückliche Freigabe des Maintainers.

## Danach: Datenqualität und Wartbarkeit

Diese Punkte bleiben unabhängig vom 0.7.3-Release relevant und werden anhand konkreter Fehlerberichte priorisiert:

- [ ] Messwertfrische und Zeitstempel in der Verbrauchsauswertung weiter absichern; verspätete, fehlende, doppelte und nicht synchronisierte Messwerte dürfen keine scheinbar bestätigten Verbrauchswerte erzeugen.
- [ ] Zähler-Resets, Ausreißer und längere Messlücken mit nachvollziehbarem Status behandeln; Schätzungen müssen klar von gemessenen Werten getrennt bleiben.
- [ ] Unterzähler-Zuordnungen und überlappende Messstellen gegen Doppelzählung absichern.
- [ ] Datenbankzugriffe und Verlaufs-Schreibvorgänge ressourcenschonend halten; unnötige Polling- und Schreiblast vermeiden.
- [ ] Dokumentation und Tests für Admin, Web-Dashboard, VIS Classic und VIS 2 gemeinsam aktuell halten.

## Langfristige Ausbaustufen

Die folgenden Vorhaben stammen aus den bestehenden Projekt-Issues [#62](https://github.com/hotwin/ioBroker.hotwin-energy-manager/issues/62) und [#22](https://github.com/hotwin/ioBroker.hotwin-energy-manager/issues/22). Sie sind Ideen bzw. geplante Ausbaustufen, keine zugesagten Bestandteile eines konkreten Releases.

### Mehrjährige Daten und Migration

- [ ] Mehrjährige Stromverbrauchsarchive mit sicherer Speicherung, Backup und Wiederherstellung.
- [ ] Optionale Migration vorhandener SourceAnalytix-Daten untersuchen: Einheiten, Zeitstempel, Preisabdeckung, Vorschau, Sicherung und Wiederholbarkeit müssen berücksichtigt werden.
- [ ] Vorhandene Verbrauchs- und Kostenanalyse weiter eigenständig ausbauen; SourceAnalytix soll keine Voraussetzung sein.
- [ ] Projektumfang bleibt auf **Strom** begrenzt. Gas- und Wasserverbrauch sind nicht Bestandteil der Planung.

### Erweiterte Auswertung und Berichte

- [ ] Verbrauchs-Heatmap nach Stunde und Wochentag.
- [ ] Individuell anordenbare und ein-/ausblendbare Dashboard-Kacheln.
- [ ] Automatische PDF-Monatsberichte und bessere Abrechnungsvergleiche.
- [ ] Vertragslaufzeiten und Kündigungsfristen als optionale Organisationsfunktionen.
- [ ] Lokale, nachvollziehbare Sparhinweise ohne kostenpflichtige externe KI-API.
- [ ] Erweiterte Geräte-Anomaliehinweise; keine sichere Defektdiagnose versprechen.

### Grundsätze für neue Funktionen

- Lokale Verarbeitung und nachvollziehbare Messdaten haben Vorrang.
- Fehlende Messwerte werden nicht durch erfundene Nullwerte ersetzt.
- Messwerte, Schätzungen und Prognosen werden sichtbar unterschieden.
- Keine unnötigen Dauerabfragen oder Datenbankschreibvorgänge.
- Deutsch und Englisch, responsive Darstellung, dokumentierte Datenpunkte und Regressionstests gehören zu jeder relevanten Änderung.
- Keine Funktion wird als verfügbar beworben, solange sie nicht implementiert und geprüft ist.

## Verknüpfte Vorgänge

- [PR #80 – Übersetzungen und Version 0.7.3](https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/80)
- [PR #81 – fehlende i18n-Schlüssel](https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/81)
- [PR #7613 – Aufnahme in ioBroker LATEST](https://github.com/ioBroker/ioBroker.repositories/pull/7613)
- [Issue #79 – Repository-Checker-Befund](https://github.com/hotwin/ioBroker.hotwin-energy-manager/issues/79)
- [Issue #24 – verbindliches Repository-Checker-Release-Gate](https://github.com/hotwin/ioBroker.hotwin-energy-manager/issues/24)
- [Issue #62 – langfristige Verbrauchs- und Kostenanalyse](https://github.com/hotwin/ioBroker.hotwin-energy-manager/issues/62)
- [Issue #22 – erweiterte Energieanalyse und Berichte](https://github.com/hotwin/ioBroker.hotwin-energy-manager/issues/22)

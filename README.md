# ioBroker Energy Manager

[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?logo=github)](https://github.com/hotwin/ioBroker.hotwin-energy-manager)
[![npm latest](https://img.shields.io/npm/v/iobroker.hotwin-energy-manager?label=npm%20latest)](https://www.npmjs.com/package/iobroker.hotwin-energy-manager)
[![Downloads](https://img.shields.io/npm/dm/iobroker.hotwin-energy-manager?label=downloads)](https://www.npmjs.com/package/iobroker.hotwin-energy-manager)
[![Test and Release](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/workflows/test-and-release.yml/badge.svg?branch=main)](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/workflows/test-and-release.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![GitHub issues](https://img.shields.io/github/issues/hotwin/ioBroker.hotwin-energy-manager)](https://github.com/hotwin/ioBroker.hotwin-energy-manager/issues)

**Verantwortlich:** [Böttcher Services](https://boettcher-services.duckdns.org/) · [hotwin@gmx.net](mailto:hotwin@gmx.net)

Der **ioBroker Energy Manager** erfasst lokale Strommesswerte und wertet Verbrauch, Stromkosten, Tarife sowie optionale PV- und Batteriespeicherwerte aus. Die Auswertung läuft lokal in ioBroker; eine kostenpflichtige KI-API ist dafür nicht erforderlich.

> **Projektstatus (30.12.2026):** Der Standardbranch `main` enthält derzeit die Paketversion **0.7.2**. Die Korrekturen für **0.7.3** werden noch in [PR #80](https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/80) und [PR #81](https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/81) bearbeitet. 0.7.3 ist daher noch nicht als veröffentlichte Version zu verstehen. Die Aufnahme in das offizielle ioBroker-Repository ist mit [PR #7613](https://github.com/ioBroker/ioBroker.repositories/pull/7613) ebenfalls noch offen. Details stehen in der [Roadmap](ROADMAP.md).

[Deutschsprachige Anleitung](doc/de/README.md) · [English documentation](doc/en/README.md) · [Roadmap](ROADMAP.md) · [Changelog](CHANGELOG.md) · [Entwicklungsarchiv (DE/EN)](doc/RELEASE-HISTORY.md) · [Development](DEVELOPMENT.md)

**Weitere Dokumentation:** [Böttcher Services – Wiki](https://boettcher-services.duckdns.org/wiki/) · [Energy-Manager-Anleitung](https://boettcher-services.duckdns.org/wiki/hotwin-energy-manager/)

## Funktionen

### Strommessung und Geräte
- Herstellerunabhängige Erkennung über ioBroker-Funktions-Enums, manuelle Zuordnungen und optionale Shelly-Erkennung.
- Anzeige von aktueller Leistung und Zählerständen, Hauptzähler, Räumen und individuell benennbaren Geräten.
- Geräte- und Raumübersichten mit Energiefluss, Leistungswerten sowie Stunden- und Tagesauswertungen.
- Verknüpfte Unterzähler können sichtbar bleiben, ohne ihre Energie im Gesamtverbrauch doppelt zu zählen.

### Verbrauchsverlauf und Speicherung
- Numerische Verlaufsdatenpunkte für Geräte und Räume.
- Optional konfigurierbare History-, InfluxDB- oder SQL-Instanz für Verlaufs- und Tageswerte.
- Vergleiche von Wochen, Monaten und Jahren sowie Monatsarchive und Gerätevergleiche anhand tatsächlich erfasster Messtage.

### Kosten und Tarife
- Erfasste variable Stromkosten und transparente Preisabdeckung; nicht bewertete Energie wird nicht als kostenbewertet ausgegeben.
- Hochrechnungen, Grundpreise, Abschlagsvergleiche, Budgethinweise und Geräte-Ranglisten.
- aWATTar Deutschland/Österreich, unterstützte Energy-Charts-Gebotszonen und eigene ioBroker-JSON-Preisquellen.
- Tarifaufschlüsselung, Gültigkeitszeiträume und günstigste verfügbare Preisintervalle.

### PV, Speicher und Visualisierung
- Optionale Anzeige von PV-Leistung, Netzeinspeisung und Batterieladestand über zugeordnete Datenpunkte. **Keine Anlagensteuerung.**
- Responsives Dashboard in Deutsch und Englisch mit Hell-/Dunkel-Thema.
- Native ioBroker-Admin-Konfiguration (JSONConfig), Web-Dashboard sowie importierbare VIS-Classic- und VIS-2-Widgets.
- Optionale Migration einer älteren Energy-Manager-Instanz mit Vorschau und Sicherung.

## Installation

**Voraussetzungen:** Node.js ab 22, ioBroker Admin ab 7.6.20 und js-controller ab 7.0.7. Messwerte müssen von installierten Geräte- oder Zähleradaptern bereitgestellt werden.

Solange der Adapter noch nicht im offiziellen ioBroker-Repository verfügbar ist, kann das veröffentlichte npm-Paket auf dem ioBroker-Host installiert werden:

```sh
iob url iobroker.hotwin-energy-manager
```

Nach der Aufnahme in das offizielle Repository ist die Installation zusätzlich über **Adapter** im ioBroker Admin möglich. Den tatsächlichen Veröffentlichungsstand zeigt das [npm-Paket](https://www.npmjs.com/package/iobroker.hotwin-energy-manager); die Versionsnummer im Git-Branch allein bedeutet keine Veröffentlichung.

### Hinweis zur Migration

Die frühere Adapter-ID lautete `energy-manager`, die aktuelle lautet `hotwin-energy-manager`. Einstellungen und Verlaufsdaten verbleiben zunächst im alten Namespace. Für die Übernahme gibt es einen ausdrücklich auszulösenden Import mit Vorschau und Sicherung. Die alte Instanz und ihre Daten sollten bis zur erfolgreichen Prüfung erhalten bleiben. Siehe [deutsche Anleitung](doc/de/README.md) und [englische Anleitung](doc/en/README.md).

## Einrichtung und Datenqualität

Messstellen werden über das ioBroker-Funktions-Enum **Strommessung / Energy measurement**, manuelle Zuordnungen und optionale automatische Erkennung eingebunden. Exportzähler (zum Beispiel `ReturnedEnergy`) dürfen nicht versehentlich als Verbrauchszähler gezählt werden. Überlappende Messstellen sind zu vermeiden oder als verknüpfte Unterzähler zu konfigurieren.

Der Verbrauch wird aus Differenzen kumulativer Zählerstände ermittelt. Zähler-Resets, längere Messlücken und Tagesgrenzen benötigen eine neue bzw. bestätigte Basis. Für nicht beobachtete Zeiträume werden keine Messwerte oder Kosten erfunden. Preisintervalle, die einen Tarifwechsel überdecken, können ohne Kostenbewertung bleiben.

**Prognosen sind Schätzungen:** Sie benötigen ausreichende Messhistorie und Preisabdeckung. Sie sind weder eine Stromrechnung noch eine Garantie. PV- und Batteriewerte werden nur angezeigt, wenn passende Datenpunkte konfiguriert sind.

## Dokumentation und Mitarbeit

- [Deutsche Benutzeranleitung](doc/de/README.md)
- [English user guide](doc/en/README.md)
- [Entwicklungs- und Releaseablauf](DEVELOPMENT.md)
- [Roadmap mit Status und offenen Voraussetzungen](ROADMAP.md)
- [Aktueller Changelog](CHANGELOG.md)
- [Vollständiges zweisprachiges Entwicklungsarchiv](doc/RELEASE-HISTORY.md)
- [Fehler melden und Vorschläge einreichen](https://github.com/hotwin/ioBroker.hotwin-energy-manager/issues)
- [ioBroker-Forum](https://forum.iobroker.net/topic/85923/test-adapter-energy-manager/4)

## VIS Classic und VIS 2

Importiere die [VIS-Classic-Vorlage](doc/vis/energy-manager-vis-classic.json) oder die [VIS-2-Vorlage](doc/vis/energy-manager-vis-2.json). Die numerischen Datenpunkte wie `totalPower`, `todayEnergy`, `todayCost`, `currentMarketPrice`, `currentGrossPrice` und `houseMeterEnergy` sind lesbar und dienen der Anzeige. Fehlende Messwerte bleiben leer; die gewünschte Einheit wird im jeweiligen VIS-Widget festgelegt.

## Lizenz

MIT – siehe [LICENSE](LICENSE).

# Changelog

Alle wesentlichen Änderungen am ioBroker Energy Manager. Einträge mit **nicht veröffentlicht** beschreiben den Git- bzw. Entwicklungsstand und sind keine Aussage über eine npm-Veröffentlichung.

## In Vorbereitung

### 0.7.3 – Kandidat, noch nicht veröffentlicht

Die Änderungen werden in [PR #80](https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/80) und [PR #81](https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/81) vorbereitet:

- Ergänzung der empfohlenen ioBroker-Sprachschlüssel für den Status `info.awattarAvailable`.
- Vereinheitlichung der Versionsangaben in Paket- und Adaptermetadaten.
- Übersetzte Release-Notizen für alle elf unterstützten Sprachen.
- Aktualisierung der README-Versionshistorie.

**Freigabestatus:** PRs sind offen. Die Änderungen sind erst nach Zusammenführung, vollständigen Tests, frischem Objektexport und erfolgreicher Prüfung des offiziellen Repository-Aufnahmeprozesses als abgeschlossen zu betrachten.

## Hauptbranch

### 0.7.2 – Versionsstand von `main` am 30.12.2026

- Bereinigung von `common.news` für die Veröffentlichungsvorbereitung nach der Validierung des 0.7.1-Vorab-Tags.

**Hinweis:** Die Versionsnummer im Hauptbranch ist kein Nachweis einer npm-Veröffentlichung. Maßgeblich ist die [npm-Versionsübersicht](https://www.npmjs.com/package/iobroker.hotwin-energy-manager).

### 0.7.1

- Mindestanforderung auf `js-controller >= 7.0.7` angehoben.
- Veraltete HTML-Admin-Einstellungen zugunsten der nativen JSONConfig entfernt.
- Dashboard-Kopfzeile und Schnellzugriff im hellen Theme überarbeitet.

### 0.7.0

- Native JSONConfig-Admin-Oberfläche mit Übernahme des ioBroker-Hell-/Dunkel-Themes.
- Lokale Energieauswertung ohne externe KI: Vergleich Werktage/Wochenende, Erkennung des größten Verbrauchstreibers und günstige Preisfenster von einer bis vier Stunden.
- Erweiterte, anklickbare Energieflussansicht mit Sankey-Darstellung und Gerätefarben.
- Datenbanklast reduziert: Snapshot auf Anforderung und gedrosselte Schreibvorgänge im Verbrauchsprotokoll.
- Datumsbezogene Tarifhistorie für Änderungen an Arbeitspreis, Grundpreis und Abschlägen einschließlich Überlappungsprüfung.
- Aktualisierte Testabhängigkeiten und Übersetzungen für alle elf Admin-Sprachen.

### 0.6.4

- Zusammenführung geprüfter Korrekturen aus 0.6.2 und 0.6.3 für Verbrauchsberechnung, Zählerzuordnung, Tarifgrenzen und Verlaufsabgleich.
- Aktualisierte Laufzeitabhängigkeiten und bereinigtes Release-Paket.

### 0.6.3

- Übernahme geprüfter Korrekturen aus der 0.6.2-Entwicklung.
- Aktualisierte transitive Laufzeitabhängigkeiten.
- Downloadbares GitHub-Release-Archiv.

### 0.6.1

- Energieüberwachung, Kosten-, Tarif-, PV- und Batteriespeicheranzeige zusammengeführt.
- Wählbare History-, InfluxDB- und SQL-Speicherung sowie numerische Verlaufsdatenpunkte für Geräte und Räume.
- Zeitraumvergleiche und Monatsarchive.
- Verbesserte Messwertabonnements und Schutz vor doppelten Alias-Messungen.
- Korrekturen für Verbrauchserfassung über Tages- und Tarifgrenzen.

## Frühere Entwicklungsstände

### 0.6.2-Beta

- Korrekturen für Historienabgleich und Wiederholbarkeit von Schreibvorgängen.
- Verbesserungen für Shelly-Zähler, verschachtelte Messstellen und Erkennung doppelter Zähler.
- Trennung von gemessenen Werten, Schätzungen und nicht bewerteten Zeiträumen.

### 0.6.0-Beta

- Kostenübersicht mit Geräte-Kosten, Preisabdeckung, Budgethinweisen, Tarifvergleich und CSV-Export.
- Unterstützung für aWATTar, Energy-Charts-Gebotszonen und benutzerdefinierte JSON-Preisquellen.
- Optionale Anzeige von PV-Erzeugung, Netzeinspeisung und Batterieladestand.
- VIS-Classic- und VIS-2-Vorlagen sowie responsive Dashboard-Ansichten.

Weitere ältere Entwicklungsdetails stehen im [vollständigen zweisprachigen Entwicklungsarchiv](doc/RELEASE-HISTORY.md) und in [CHANGELOG_OLD.md](CHANGELOG_OLD.md).

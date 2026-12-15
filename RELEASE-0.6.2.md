# Energy Manager 0.6.2 – Fortschrittsliste

Verbindlicher Arbeitsbranch: `release/0.6.2`. Ausgangspunkt: [0bf9db1](https://github.com/hotwin/ioBroker.hotwin-energy-manager/commit/0bf9db15f9fb91a78b5d9a9055b63fdefd86d423) (`test-0.6.2-beta.1`, 12. Dezember). Dieser Stand enthält die jüngeren Dev-8-Änderungen und nachfolgende Korrekturen. Keine Freigabe über npm, keine Änderung an `main`.

| Bereich | Ergebnis bzw. nächster prüfbarer Schritt |
| --- | --- |
| Frühere Änderungen | `develop/0.6.2` ist älter. Die 13 nur auf `fix/0.6.2-cost-balance` sichtbaren Commit-IDs nicht pauschal übernehmen: Der Beta-Zweig enthält bereits die entsprechenden Funktionen für Abtastlücken, Rücksetzungen, optionale Sprunggrenzen, Shelly-Import, begrenzte Abonnements, schlanke Dashboard-Aktualisierung und den manuellen Shelly-Zähler. Noch offene Randfälle getrennt korrigieren. |
| Standardtests | Im [letzten betroffenen Prüflauf](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/runs/48102016926) waren Codeprüfung und alle neun ioBroker-Adapterjobs grün; rot war der Repository Checker. Lokal am Ausgangsstand: 117 Unit- und 59 Paketprüfungen, Lint und Dashboard-Abgleich bestanden (Linux, Node 24.24). |
| [Issue #39](https://github.com/hotwin/ioBroker.hotwin-energy-manager/issues/39) | Offizielle ioBroker-Check-, Adapter-Test- und Deploy-Actions sind bereits eingebunden. Offene Maintainer-Rückmeldung zur Platzierung der zusätzlichen Release-Checker; keine offizielle Zulassung behaupten. |
| Repository Checker | [Letzter bekannter Fehler](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/runs/48102016926/job/147631237575): historischer v0.6.1-Taglauf, fehlender Test-Tag, fehlende Repository-Aufnahme, widersprüchliche HTML/JSON-Admin-Erkennung und offenes Issue #39. Beim [historischen Lauf](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/runs/46135756604/job/141135072481) war Deploy erfolgreich; die Nachprüfung scheiterte an offenen Review-Hinweisen #39 und #43, nicht an Adaptertests. Keinen vorhandenen Tag verändern und keine Findings unterdrücken. |
| Verbrauch / doppelte Zählung | Regression für einen read-only Shelly-Leistungsalias ohne eigenen Energie-Datenpunkt: genau ein Gerät inkl. nativem Energiezähler; explizite Zuordnungen gehen vor. |
| Kosten / Datenhaltung / Last | Rückrechnungen, Zeitgrenzen, überlappende Zähler und Speicherung gezielt prüfen. Ein korrigierter interner Tageswert muss auch für optionale Langzeitspeicher nachvollziehbar sein. Durchlauf auf einem echten ioBroker-Controller ausstehend; der erste lokale Versuch scheiterte beim Einrichten des Controllers an der Abfrage lokaler Netzwerkinterfaces. |
| Dashboard | Browserprüfung der Admin- und Web-Oberfläche mit PC-, Tablet- und Handybreite; Konfiguration speichern, neu laden und nochmals prüfen. |
| Test-Beta | Erst nach Test der finalen Paketdatei auf einem separaten Test-Controller bereitstellen. Installationslink und Prüfsumme hier ergänzen. |
| 1.0.0 | Erst nach Abschluss von 0.6.2 vorbereiten. Keine neue Funktion in dieser Runde. |

## Testpaket 0.6.2-beta.2 – 15. Dezember 2026

| Commit | Änderung | Warum / Prüfung |
| --- | --- | --- |
| [2ba7914](https://github.com/hotwin/ioBroker.hotwin-energy-manager/commit/2ba7914ceb0363dfae15643479e59cc2925e3bd6) | Shelly-Leistungsalias ergänzt den nativen Verbrauchszähler, wenn kein eigener zugeordnet ist. | 19 Quellentests. Kein Doppelzähler; explizite Energiezuordnung, Hauptzähler und umgerechnete Leistungsaliase behalten Vorrang. |
| [29d19ac](https://github.com/hotwin/ioBroker.hotwin-energy-manager/commit/29d19ac497e9b090a2700978cbb7372c33aa655b) | Letzten echten Messpunkt samt Tarif behalten. | Zwei zuvor rote Regressionen: über Tarifgrenze und Neustart; ungemessene Lücke ohne erfundenen Preis. |
| [b443441](https://github.com/hotwin/ioBroker.hotwin-energy-manager/commit/b443441b1cbcc3352c0d1b50baed4bf48389503f) | Abgewiesene zyklische Verbindung setzt die Auswahl nicht auf einen veralteten Stand zurück. | Regression und Speichern/Neuladen im Chromium mit ioBroker-Testdaten, 1366/780/393/320 CSS-Pixel. |
| [ac41b1f](https://github.com/hotwin/ioBroker.hotwin-energy-manager/commit/ac41b1f99a2d86c4e4da8ff575914c8ff4b7d3ca) | Kein Schreiben der gesamten Historie bei unveränderten gecachten Messwerten. | 35 Verbrauchstests; neue Messzeit, Tarifwechsel und Zählerwechsel werden weiterhin gespeichert. Synthetisches Beispiel: nach Initialisierung 29 von 30 redundanten Schreibvorgängen vermieden; keine Aussage über die Last auf Horsts System. |
| [b21a14e](https://github.com/hotwin/ioBroker.hotwin-energy-manager/commit/b21a14e394d57d208b8339a5f25e64074d6e45c8) | HTML-Einstellungen laden ein eigenes Schema statt einer irreführenden zweiten Admin-Konfiguration. | Selbe HTML-Oberfläche, Prüfung mit Browser und Pakettests; W5046 fehlt im frischen Checker-Bericht. |
| [bfe06e8](https://github.com/hotwin/ioBroker.hotwin-energy-manager/commit/bfe06e8ffdb9d17ec5db99368519682ef8ad19a7) | Version 0.6.2-beta.2 in Paket, Lockdatei und ioBroker-Metadaten. | Private Paketdatei, kein Tag und keine Veröffentlichung. |
| [3274c30](https://github.com/hotwin/ioBroker.hotwin-energy-manager/commit/3274c3077403b5b682247e332af832e7aed86eac) | Repository-Vorschauprüfung als eigener Workflow; offizielle Testmatrix und Prüfungen vor/nach einer späteren Veröffentlichung bleiben erhalten. | [Standard-Tests](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/runs/49450333086) und [Repository Checker](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/runs/49450333257). Der Lint-/Check-Job hat bestanden. |

**Paketprüfung:** Linux/Node 24.24: 122 Unit- und 59 Paketprüfungen, ESLint und Abgleich von Admin/Web grün. Browser-Smoke-Test für Admin und Web sowie Speichern/Neuladen mit Testdaten bei 1366/780/393/320 CSS-Pixeln grün; noch kein Test auf physischen Geräten. Die Paketdatei wurde auf einem getrennten ioBroker 7.2.5 installiert, der Adapter startete, und reale Controller-States wurden gelesen. Die finale Paketdatei enthält zusätzlich den englischen README-Changelog zu 0.6.2-beta.2 (W6030); alle anderen Dateiinhalte sind bytegleich zum Laufzeittest.

**Repository Checker 5.24.3:** Am Code-Commit 3274c30 null Fehler, aber die Prüfung war wegen sechs offenen Warnungen nicht grün. W5046 und E3035 erschienen in diesem lokalen Lauf nicht. W6030 ist im README korrigiert, ein neuer Checker-Lauf muss das bestätigen. Übrig: Aufnahme ins ioBroker-Repository (W4001), offenes Maintainer-Issue #39 (W8004), HTML-Admin-Empfehlung (W5022) und zwei fehlgeschlagene Abfragen der CI/npm-Metadaten im lokalen Checker-Lauf (W3039/W6010). Issue #43 ist auf GitHub geschlossen. Keine Ausnahme hinzugefügt.

**Private Paketdatei:** `iobroker.hotwin-energy-manager-0.6.2-beta.2.tgz`
**SHA-256:** `69f91ea200c967b1ed8251c719a77b8ddd6807365ee40385bed6db1f2810ef14`
**Installationsweg am Testsystem:** `iobroker url /absoluter/pfad/iobroker.hotwin-energy-manager-0.6.2-beta.2.tgz hotwin-energy-manager`

**Nächster Fix:** Wenn ein Zähler nach einer Lücke zurückkehrt, kann das interne Ledger abgeschlossene Tage rückwirkend korrigieren. Optionaler History-/InfluxDB-/SQL-Export schreibt bisher nur fehlende Zeitstempel. Update-Semantik und geänderte Tageswerte gezielt mit echten Backends prüfen; nicht dieselben Tagespunkte erneut anlegen.

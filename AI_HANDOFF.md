# Übergabe für KI-Assistenten – hotwin-energy-manager

## Ziel

Zuverlässige Stromaufteilung und vollständige Mehrsprachigkeit. Hauptsteckdosen und nachgelagerte Messstellen dürfen im Wohnzimmer und in Gesamtsummen nicht doppelt gezählt werden. Pumpen und Heizungen bleiben in Betrieb.

Repository: https://github.com/hotwin/ioBroker.hotwin-energy-manager

## Aufgabenverteilung

### Codex – Prüfung und Praxisabgleich

- Den aktuellen Commit und die Änderungen funktional prüfen, besonders Zeitstempel, Datenlücken und kWh-Aufteilung.
- Die laufende ioBroker-Instanz ausschließlich lesend mit dem Dashboard vergleichen, sofern Zugriff besteht.
- Abweichungen mit Datenpunkt-ID, Messzeitpunkt, Wert und reproduzierbarem Beispiel im Abschnitt „Ergebnisse“ dokumentieren.
- Keine parallelen Änderungen an Dateien vornehmen, die ein anderer Assistent gerade bearbeitet.

### Antigravity, Claude oder anderer Implementierungsassistent

- Die angefragten Änderungen im Repository umsetzen und automatisiert testen.
- Prüfpunkte unten abarbeiten, Fehler mit Regressionstests absichern und Ergebnisse samt Commit-ID eintragen.
- Änderungen an Berechnung und UI in einem eigenen Arbeitszweig bündeln. Keine Veröffentlichung oder Installation ohne Freigabe.

### Unabhängiger Prüfassistent

- Diff und Tests gegen die Anforderungen prüfen. Besonders auf falsche Frischebestätigungen, Doppelzählungen und unvollständige Übersetzungen achten.
- Befunde mit Datei, Zeile, Beispiel und erwarteter Wirkung an den Implementierungsassistenten zurückgeben.

## Bekannter Stand

Der übermittelte Entwicklungsbericht meldet 137/137 Unit-Tests, 62/62 Pakettests sowie erfolgreiche Läufe von `npm run lint` und `npm run check:dashboard`. Diese Ergebnisse wurden hier nicht unabhängig ausgeführt. Die genaue Commit-ID des Berichts fehlt. Vor der Abnahme den tatsächlichen Änderungsstand und die Testläufe bestätigen.

Laut Bericht wurden Cache-Metadaten, Überlappungsberechnung, Tagesverbrauch und elf Sprachen überarbeitet. Im zuvor gelesenen Standardbranch war die beschriebene Cache-Änderung noch nicht sichtbar.

## Praxisbeispiel Wohnzimmer

| Hauptmessstelle | Untergeordnete Messstellen |
| --- | --- |
| Hauptsteckdose Terrarium (`shelly.0.shellyplugsg3#907069423db0#1.Relay0.Power`) | `alias.0.Räume.Wohnzimmer.Terrarium_Pumpe_1.ELECTRIC_POWER`, Terrarium Heizung (`zigbee2mqtt.0.0xa4c138f02d255d0b.load_power`) |
| Hauptsteckdose Aquarium (`shelly.0.shellyplugsg3#28372f275ee0#1.Relay0.Power`) | `alias.0.Räume.Wohnzimmer.Aquarium_Pumpe.ELECTRIC_POWER`, Heizstab Aquarium (`zigbee2mqtt.0.0xa4c138c3cb1a3210.load_power`) |

Die Zuordnungen sind in der Instanz konfiguriert. Ob die physische Verkabelung aller Gruppen stimmt, muss der Betreiber bestätigen. Frühere Momentaufnahme zeigte 168,4 W am Terrarium-Hauptwert, 6 W an der Pumpe und 92 W an der Heizung. Nur bei zeitlich passenden Messungen ergeben sich 70,4 W Restleistung. Die Werte sind historische Beispiele und keine aktuellen Messungen.

## Abnahmekriterien

1. Restleistung = Hauptleistung minus direkte Untergeräte. Einzelgeräte und Restleistung ergeben zusammen den Hauptwert. Verschachtelte Gruppen und negative Differenzen behandeln.
2. Kumulative Energie getrennt von Leistung auswerten. Zählerreset, Neustart, Datenlücken, Mitternacht und Zeitzonenwechsel prüfen. Messwerte und Schätzungen sichtbar unterscheiden.
3. Echte Gerätemessung, letzte Wertänderung, Cache-Lesezeit und Erreichbarkeit getrennt behandeln. Ein erfolgreicher Cache-Lesevorgang oder ein erreichbares Gerät bestätigt allein keinen frischen Leistungswert.
4. Die im Bericht genannten 48 Stunden Maximalalter und 15 Minuten Zeitversatz kritisch prüfen. Veraltete Werte dürfen keine scheinbar exakte aktuelle Restleistung erzeugen. Falls Schätzungen zulässig sind, diese kennzeichnen und von bestätigten Werten trennen.
5. Ein unveränderter Zählerstand kann eine Null-Differenz im beobachteten Zeitraum ergeben. Bei fehlender Übertragung ist der Verbrauch im einzelnen Zeitslot unbekannt. Keine unbelegte Verteilung auf Zeitintervalle vornehmen.
6. Fehlende, nicht erreichbare, veraltete, zeitlich versetzte und widersprüchliche Werte mit verständlichem Grund anzeigen. Keine künstlich erneuerten Messzeitpunkte.
7. Alle elf Sprachen (`en`, `de`, `es`, `fr`, `it`, `nl`, `pl`, `pt`, `ru`, `uk`, `zh-cn`) für Admin und Dashboard prüfen, einschließlich Fallback und Sprachwechsel.
8. Bestehende Zuordnungen und Historie erhalten. Keine Schaltbefehle an Pumpen, Heizungen oder andere Geräte senden. Unterstützte rein lesende Abfragen nur verwenden, wenn tatsächlich verfügbar.

## Vorgehen und Übergabe

- Vor Arbeitsbeginn Branch, Commit und vorhandene Änderungen notieren. Nur ein Assistent bearbeitet dieselbe Datei gleichzeitig.
- Relevante Prüfungen mit `npm run lint`, `npm run check:dashboard`, `npm run test:unit` und `npm run test:package` ausführen.
- Praxisprüfung auf der laufenden Instanz mit mehreren echten, zeitlich passenden Messungen durchführen. Eine bestandene Simulation belegt keine funktionierende Geräteübertragung.
- Ohne ausdrückliche Freigabe keine Installation, Veröffentlichung, Versionsmarkierung oder Änderung der laufenden Instanz vornehmen.
- Ergebnisse und offene Punkte hier ergänzen. Keine Zugangsdaten, Tokens oder privaten Netzadressen eintragen.

## Ergebnisse

| Rolle | Commit / Zeitpunkt | Status / Befund |
| --- | --- | --- |
| Implementierung | `d561843` / 2026-12-27 | Umgesetzt auf `ai/energy-handoff`: getrennte Zeitstempel (`powerTs`/`powerLc`/`powerCommTs` ohne `lastReadAt`), 15-Min-Frische + 15-Min-Skew + bis 48-Std-Stabilität nur als `overlapStatus: 'uncertain'` mit Reason/Zeitstempel, `0 kWh` ohne neue Messbestätigung als `uncertain: true`, vollständige 11-Sprachen-i18n. Tests bestanden: `npm run lint` (0 Fehler), `npm run check:dashboard`, `npm run test:unit` (137/137), `npm run test:package` (62/62). Offen: Praxisabgleich durch Codex & unabhängige Prüfung. |
| Codex | Vor Update, Praxisprüfung | Aufteilung wegen alter bzw. versetzter Messwerte unvollständig (Praxisabgleich gegen `d561843` noch ausstehend) |
| Unabhängige Prüfung | Offen | Zeitstempel-, Unsicherheits- und kWh-Logik gegen `d561843` prüfen |

### Codex – unabhängige Prüfung und Praxisabgleich (2026-12-28)

**Repository / Commit**
- Geprüfter Branch: `ai/energy-handoff`, Stand `0122a080cd0e891496c1e788c42a92c2063a03bd`; der Commit dokumentiert als Elterncommit den Implementierungsstand `d561843542267202b1cf764fd2a8141c667d0feb`.
- Die Änderungen in `d561843` betreffen u. a. `lib/meter-overlap.js`, `lib/measurement-cache.js`, `lib/sources.js`, `lib/consumption.js`, Dashboard und alle elf Admin-Übersetzungsdateien. Die neuen Tests für Überlappung, Cache und i18n sind im Commit enthalten.
- Quellcode-Stichprobe: Die Aufteilung arbeitet mit direkten Kindern, prüft negative Restleistung, fehlende Werte, Messzeitversatz und markiert stabilitätsbasierte Altwerte als unsicher. Die Testdatei enthält verschachtelte Gruppen-, Ausfall-, Zeitversatz- und Wohnzimmer-Beispiele. Dies ist eine Quellcodeprüfung, kein lokaler erneuter Testlauf.

**CI – tatsächlich verifizierter Lauf**
- Workflow-Lauf `52152121221` für `0122a08`: Gesamtstatus `failure`, weil `adapter-tests (26.x, macos-latest)` abgebrochen wurde.
- `check-and-lint` war erfolgreich; darin liefen ioBroker-Check/Lint, `npm run test:unit`, `npm run check:dashboard` und `npm pack --dry-run` erfolgreich.
- Acht von neun Matrix-Jobs waren erfolgreich (Node 22/24/26 auf Ubuntu/Windows sowie Node 22/24 auf macOS); nur Node 26 auf macOS wurde abgebrochen. Kein fehlgeschlagener Testschritt ist in den übrigen Jobs dokumentiert.
- Wichtige Abweichung zum früheren Bericht: Die Workflow-Datei führt `npm run test:package` nicht aus. Die gemeldeten 62/62 Pakettests sind mit diesem CI-Lauf daher nicht bestätigt und müssen separat ausgeführt werden. Der Workflow führt auch keinen unabhängigen Praxis- oder Geräteübertragungstest aus.

**Pull Requests**
- Für `ai/energy-handoff` ist in der Liste offener PRs kein eigener Pull Request vorhanden.
- PR #80 (`fix/0.7.3-awattar-i18n` → `main`) ist weiterhin offen, nicht zusammengeführt; er betrifft die separate 0.7.3-Übersetzungs-/Releasekorrektur und ist nicht der Handoff-Implementierungszweig. Sein CI-Lauf `52150238683` hat ebenfalls den Gesamtstatus `failure`, weil ein macOS-24-Job abgebrochen wurde; die übrigen aufgeführten Testjobs waren erfolgreich.
- Der geprüfte Commit `d561843` enthält in `package.json` weiterhin Version `0.7.2`. PR #80 führt separat Version `0.7.3`. Nicht zusammenführen oder veröffentlichen, bevor die Handoff-Abnahme abgeschlossen ist.

**Praxisabgleich – nur lesende Abfragen**
- Die laufende Instanz meldet Adapterversion `0.7.0`; `hotwin-energy-manager.0` ist aktiviert. Es wurden keine Installationen, Neustarts oder Geräte-Schaltbefehle ausgeführt.
- Wohnzimmer Terrarium: Hauptmessstelle `shelly.0.shellyplugsg3#907069423db0#1.Relay0.Power` = 110,9 W, Zeitstempel 2026-12-28 04:10:00 UTC. Pumpen-Alias = 6 W, Zeitstempel 2026-12-27 16:52:37 UTC. Heizungs-Messstelle = 91 W, Zeitstempel 2026-12-28 04:04:00 UTC.
- Wohnzimmer Aquarium: Hauptmessstelle `shelly.0.shellyplugsg3#28372f275ee0#1.Relay0.Power` = 69,3 W, Zeitstempel 2026-12-26 02:02:59 UTC. Pumpen-Alias = 8,1 W, Zeitstempel 2026-12-27 16:40:56 UTC. Heizstab-Messstelle = 51 W, Zeitstempel 2026-12-28 03:47:39 UTC.
- Diese Momentaufnahme bestätigt keine belastbare aktuelle Restleistung: Terrarium-Pumpenwert ist deutlich älter als 15 Minuten; beim Aquarium ist bereits der Hauptwert rund zwei Tage alt, und die Messzeitpunkte der Untergeräte weichen ebenfalls ab. Deshalb wurden keine Restleistungen berechnet oder als aktuell ausgegeben. Für den geforderten Praxisnachweis sind mehrere zeitlich passende Messungen erforderlich. Die Alias-Werte sind die jeweils vom ioBroker-CLI gelieferten Zustände; die physische Verkabelung bleibt Betreiberbestätigung.

**Offene nächste Schritte**
1. `npm run test:package` separat auf genau `d561843` ausführen und Ergebnis/Anzahl dokumentieren.
2. Node-26/macOS-Matrixjob erneut erfolgreich abschließen lassen; erst danach CI für den Handoff-Commit als vollständig grün bewerten.
3. Praxisabgleich mit mehreren zeitlich passenden Messreihen wiederholen; besonders frische Haupt- und Untergerätewerte sowie Alias-Auflösung prüfen.
4. Danach unabhängige Detailprüfung der kWh-Logik (Zählerreset, Neustart, Mitternacht, Zeitzonenwechsel, fehlende Übertragung) und aller elf Dashboard-Sprachen abschließen.
5. Keine Installation, Veröffentlichung, PR-Zusammenführung oder Änderungen an der laufenden Instanz ohne ausdrückliche Freigabe.

## Verbindliche Startanweisung für jeden neuen KI-Assistenten

**Diese Datei ist vor jeder Arbeit vollständig zu lesen.** Sie ist die maßgebliche Übergabe für Ziele, Regeln, aktuellen Stand, Prüfergebnisse und nächste Schritte. Nicht nur den letzten Abschnitt lesen. Danach:

1. Den aktuellen Branch-Head und die Arbeitskopie prüfen. Die hier genannten Commit-IDs sind historische Prüfpunkte und dürfen nicht ungeprüft als aktueller Stand angenommen werden.
2. Die Abschnitte „Abnahmekriterien“, „Ergebnisse“ und „Offene nächste Schritte“ vollständig berücksichtigen. Bereits erledigte Punkte nicht erneut als offen melden; nur mit neuem Nachweis als erledigt markieren.
3. Vor Änderungen prüfen, ob ein anderer Assistent gerade dieselbe Datei oder dieselben Quelldateien bearbeitet. Keine parallelen, konkurrierenden Änderungen.
4. Nur Aufgaben ausführen, die im aktuellen Stand sicher und freigegeben sind. Bei unklarer Freigabe zunächst rein lesend prüfen und Rückfrage stellen.
5. Nach jeder abgeschlossenen Prüfung die Ergebnisse zeitnah hier dokumentieren: Datum/Uhrzeit mit Zeitzone, Branch, vollständige Commit-ID, genaue Befehle/Prüfungen, Ergebnis und Anzahl, Links zu CI-Läufen/PRs sowie verbleibende Einschränkungen. Fehlgeschlagene, abgebrochene und übersprungene Prüfungen ausdrücklich unterscheiden.
6. Diese Datei nach einer Dokumentationsänderung erneut lesen bzw. den gespeicherten Stand abrufen und den neuen Commit-Hash kontrollieren. Niemals behaupten, etwas eingetragen oder geprüft zu haben, wenn es nicht tatsächlich gespeichert bzw. ausgeführt wurde.
7. Bei jeder Übergabe eine kurze, konkrete Liste der noch offenen Arbeiten mit Voraussetzungen und dem nächsten sinnvollen Schritt hinterlassen.

## Trennung: interne Übergabe vs. Installationspaket

- `AI_HANDOFF.md` ist ein internes Entwicklungs- und Prüfprotokoll. Es ist **kein Bestandteil des installierbaren ioBroker-Adapters** und soll weder in das npm-Installationspaket noch in ein Release-Installationsarchiv gelangen.
- Die Datei bleibt im separaten Branch `ai/energy-handoff` als Arbeitsübergabe erhalten. Sie darf nicht allein deshalb in den Adapter-Quellcode oder einen Release-Branch übernommen werden.
- Vor jeder späteren Paketfreigabe muss der tatsächliche Paketinhalt anhand von `npm pack --dry-run` bzw. der erzeugten Paketdateiliste kontrolliert werden. Dabei ausdrücklich prüfen, dass `AI_HANDOFF.md` und sonstige reine Entwicklungs-/Übergabedokumente ausgeschlossen sind.
- Ein erfolgreicher `npm pack --dry-run`-Schritt allein reicht nicht als Nachweis, solange die Dateiliste nicht geprüft und der Ausschluss von `AI_HANDOFF.md` bestätigt wurde. Ergebnis und Paketdateiliste in diesem Handoff dokumentieren.
- Falls die Datei durch Packlist-/Whitelist-Regeln ohnehin ausgeschlossen wird, diese Regel und den konkreten Packlisten-Nachweis dokumentieren. Keine unnötige Änderung an Paketregeln vornehmen, wenn der Ausschluss bereits korrekt ist.

## Arbeits- und Sicherheitsgrenzen – verbindlich

Ohne ausdrückliche Freigabe des Betreibers niemals:
- Adapter in der produktiven ioBroker-Instanz installieren, aktualisieren, konfigurieren oder neu starten;
- Geräte, Pumpen, Heizungen oder Steckdosen schalten bzw. Steuerbefehle senden;
- produktive Datenpunkte, Zuordnungen oder Historien verändern oder löschen;
- Pull Requests mergen/schließen, Branches löschen, Releases veröffentlichen, Tags setzen oder Pakete publizieren;
- kostenpflichtige Dienste/Runner oder sonstige kostenpflichtige Aktionen auslösen.

Rein lesende Prüfungen an Repository, CI, PRs und – soweit verfügbar und ausdrücklich im Arbeitsplan vorgesehen – an der produktiven Instanz sind zulässig. Keine Zugangsdaten, Tokens, privaten Schlüssel oder unnötigen persönlichen bzw. privaten Netzwerkdaten in diese Datei schreiben.

## CI- und Testnachweise richtig bewerten

- CI-Status immer für den exakten Branch-Commit angeben. Ein abgebrochener oder übersprungener Job ist **kein bestandener Test**. Ein grüner Teiljob macht einen insgesamt fehlgeschlagenen Workflow nicht grün.
- Prüfen, welche Skripte die Workflow-Datei tatsächlich ausführt. Insbesondere `npm run test:package` nicht als durch CI bestätigt bezeichnen, solange dieser Befehl nicht im Workflow ausgeführt oder separat auf dem dokumentierten Commit erfolgreich gestartet wurde.
- Bei `npm pack --dry-run` zwischen „Befehl erfolgreich“ und „Paketinhalt geprüft“ unterscheiden. Die tatsächliche Dateiliste und der Ausschluss der Handoff-Datei müssen nachgewiesen sein.
- Quellcode-Stichproben, automatisierte Tests, CI-Matrix, simulierte Beispiele und reale Praxis-/Gerätemessungen sind unterschiedliche Nachweisarten. Nicht gegeneinander austauschen.
- Ergebnisse aus einem anderen Commit oder Branch nicht auf den aktuellen Stand übertragen. Vorher Commit-Gleichheit oder nachvollziehbare Übertragbarkeit prüfen.
## Projektchronik und bisherige Arbeit – Orientierung für den nächsten Mitarbeiter

Dieser Abschnitt fasst anhand der Git-Historie, Pull Requests und Actions-Läufe nachvollziehbare Meilensteine zusammen. Er ersetzt keine Diffs oder Prüflogs. Git-Autor/Committer ist überwiegend hotwin; daraus lässt sich nicht zuverlässig ableiten, welche konkrete KI oder Person einzelne Codezeilen erstellt hat. Wo die Urheberschaft nicht sicher belegt ist, wird sie nicht zugeschrieben. Rollenbeschreibungen sind ein vorgesehener Arbeitsablauf, kein Identitätsnachweis.

### Nachvollziehbare Meilensteine

| Zeitpunkt (UTC) | Commit / PR | Nachvollziehbare Arbeit |
| --- | --- | --- |
| 2026-12-25 | PR #76, Merge-Commit 9252dc1 | Eigenständige moderne Energy-Manager-Oberfläche für 0.7.0 in den Preview-Zweig integriert; PR gemergt. |
| 2026-12-25 | fc85680 und Folgecommits | Dashboard-Neugestaltung mit eigenständiger EMS-Light/Dark-Architektur; UI-Feinschliff an Topbar, Stundenverbrauchskarte und Standard-Light-Theme. |
| 2026-12-25 | 45612d3, 8671665, 5680bde | Verbrauchs-State-Schreibvorgänge gedrosselt und Snapshot auf Abruf ergänzt; datierte Tarifhistorie mit anteiliger Behandlung unterjähriger Tarifänderungen; Tarifhistorie-Tabelle in Admin-JSONConfig und Übersetzungen ergänzt. |
| 2026-12-26 | ce2a917, 956598d, 8fb6919 bis 9f74ee1 | Verbrauchs-Ledger für Integrationstests unmittelbar persistiert; Poll-Throttling/erzwungene Flushes getestet; Integrationstest-Aufräumarbeiten und Absicherung des Adapter-Stopps im finally-Block. |
| 2026-12-26 | bd49976, 1f6306d | Nicht mehr benötigte Legacy-Admin-Dateien entfernt; Standard-Light-Theme für eigenständiges Dashboard festgelegt. |
| 2026-12-26 | a24207e, e5da873, b21550d | Fehlerbehandlung für historischen v0.6.4-E3035 beim Prepublish-Bootstrap; Release-Vorbereitungen für 0.7.1 und 0.7.2. Vorbereitungscommits allein beweisen keine Veröffentlichung. |
| 2026-12-27 | d561843 | Meter-Überlappungsaufteilung, Unsicherheitsmarkierungen und 11-Sprachen-i18n angepasst; Details und offene Abnahme siehe Prüfabschnitte oben. |
| 2026-12-27 bis 28 | 328afc9, 0122a08, d98b36a, fe93b8d | Gemeinsame KI-Übergabe angelegt, Implementierungs- und Prüfergebnisse protokolliert, unabhängige Quellcode-/Praxisprüfung ergänzt und verbindliche Start-, Sicherheits-, Paket- und CI-Regeln hinzugefügt. |

### Relevante Pull Requests

| PR | Thema | Branch / Ziel | Status beim letzten Abruf |
| --- | --- | --- | --- |
| #76 | Moderne eigenständige Oberfläche 0.7.0 | design/0.7.0-modern-admin-ui → next/0.7.0-admin-ui-preview | Gemergt am 2026-12-25. |
| #73 | Native JSONConfig-Admin-Oberfläche als Preview | next/0.7.0-admin-ui-preview → fix/0.6.2-admin-warning-deferral | Offen, Draft. Nicht mit dem gemergten UI-PR #76 verwechseln. |
| #80 | Fehlende aWATTar-State-Übersetzungen | fix/0.7.3-awattar-i18n → main | Offen, nicht gemergt; Head 91f62a1eb40b113ad873dd84d8f233522dd69e2b. |
| #78 / #77 | Dependabot: adapter-core 3.5.0 / upload-artifact 7 | Dependabot → main | Offen beim letzten Abruf. |
| #74 / #75 | Release-Vorbereitung 0.6.2 / Release-Checker-Semantik | release/0.6.2 → main / codex/release-0.6.2-checker-semver → release/0.6.2 | Beide gemergt; #74 am 2026-12-21, #75 am 2026-12-25. |

Weitere offene und historische PRs sind in GitHub sichtbar. Vor jeder Arbeit Status, Zielbranch und Head-SHA neu abrufen; diese Tabelle ist eine Momentaufnahme.

### CI-/Build-Verlauf des Handoff-Zweigs

| Workflow-Lauf | Commit | Ergebnis / Aussage |
| --- | --- | --- |
| [52151961042](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/runs/52151961042) | 328afc9 | Abgebrochen; kein vollständiger erfolgreicher Build-Nachweis. |
| [52152121221](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/runs/52152121221) | 0122a08 | Gesamtstatus fehlgeschlagen wegen abgebrochenem Node-26/macOS-Job; check-and-lint erfolgreich, 8/9 Matrix-Jobs erfolgreich. |
| [52222283037](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/runs/52222283037) | d98b36a | Gesamtstatus fehlgeschlagen, erneut wegen abgebrochenem Node-26/macOS-Job; check-and-lint erfolgreich, 8/9 Matrix-Jobs erfolgreich. |
| [52261980387](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/runs/52261980387) | fe93b8d | Beim Abruf am 2026-12-28: check-and-lint erfolgreich; neun Adapter-Matrix-Jobs noch in Warteschlange. Gesamtworkflow lief noch. |

check-and-lint enthält ioBroker-Check/Lint, Unit-Tests, Dashboard-Prüfung und npm pack --dry-run. Adapter-Matrixjobs (Node 22/24/26 auf Ubuntu/Windows/macOS) sind getrennt. Ein abgebrochener oder übersprungener Job ist kein bestandener Test. npm run test:package braucht einen separaten Nachweis, da es laut Workflow-Prüfung nicht automatisch ausgeführt wird.

## Technische Leitplanken und bereits getroffene Architekturentscheidungen

Diese Punkte sind als verbindliche Qualitätsziele zu behandeln. Wenn der aktuelle Code davon abweicht, nicht stillschweigend annehmen, dass die Abweichung beabsichtigt ist: Befund dokumentieren und vor riskanten Änderungen Rücksprache halten.

### Datenbanklast und Schreibverhalten

- Datenbank und ioBroker-Controller nicht mit unnötigen State-Schreibvorgängen belasten. Werte nicht in kurzen Intervallen erneut schreiben, wenn sich fachlich nichts geändert hat.
- Polling, Timer und Aktualisierungsintervalle begrenzen und zentral nachvollziehbar halten. Keine unkontrollierten parallelen Poll-Schleifen oder mehrfachen identischen Abfragen einführen.
- Verbrauchs-/Energiehistorie nur dann persistieren, wenn es fachlich erforderlich ist; Flushes gezielt und nachvollziehbar auslösen. Bestehende Drosselung und Ledger-Semantik nicht ohne Messung und Tests verändern.
- Snapshots nach Möglichkeit auf Abruf bereitstellen, statt dafür dauerhaft redundante Datenbank-Schreibvorgänge zu erzeugen.
- Vor Änderungen an Persistenz oder Polling Auswirkungen auf Datenbanklast, CPU, Speicher, Eventloop und Aktualität bewerten. Messwerte und Testbedingungen dokumentieren; keine pauschale Behauptung wie 'keine Datenbanklast', wenn sie nicht gemessen wurde.

### Performance und Ressourcen

- Berechnungen nicht bei jedem irrelevanten Event vollständig wiederholen. Ereignisse bündeln bzw. deduplizieren, wo fachlich korrekt.
- Timer und Listener beim Stoppen des Adapters zuverlässig aufräumen; Stop-/Restart-Verhalten in Tests berücksichtigen.
- Keine unnötigen Abhängigkeiten oder großen Laufzeitkomponenten einführen. Paketgröße und Startverhalten bei wesentlichen Änderungen prüfen.
- Performanceaussagen nur mit reproduzierbarer Messung versehen: Datensatzgröße, Laufzeit, Anzahl Events/Schreibvorgänge und Testumgebung angeben.

### Geräteschutz und Produktionssicherheit

- Berechnungs-, Diagnose- und Testcode darf keine Schaltbefehle an Pumpen, Heizungen, Steckdosen oder andere Geräte senden.
- Bestehende Gerätezuordnungen, Aliase, Historien und produktive Datenpunkte nicht verändern oder löschen, sofern dies nicht ausdrücklich freigegeben wurde.
- Insbesondere Pumpen und Heizungen müssen im laufenden Betrieb weiterarbeiten; keine Optimierung darf ihre Versorgung oder Steuerung unbeabsichtigt beeinflussen.
- Praxisprüfungen zunächst rein lesend durchführen. Physische Verdrahtung und Zuordnung von Hauptzählern/Unterzählern nur dann als bestätigt dokumentieren, wenn sie tatsächlich vor Ort verifiziert wurden.

### Monatsbezogene Messansicht, Offline- und entfernte Geräte

Die fachliche Ansicht ist monatsbezogen: Für jeden Kalendermonat gibt es eine eigene aktuelle Messansicht. Frühere Monate müssen rückwirkend auswählbar bleiben und ihre damals gespeicherten Mess- und Zuordnungsinformationen unverändert anzeigen. Der Monatswechsel darf keine historischen Monatsdaten löschen oder nachträglich umschreiben.

Gerätezustände strikt unterscheiden:

- **Aktiv/erreichbar:** Aktuelle Messwerte normal anzeigen und – sofern zeitlich gültig – in die aktuelle Berechnung einbeziehen. Ein über Stunden oder Tage identischer Leistungswert ist allein kein Offline-Indiz. Entscheidend sind echte Aktualisierungs-/Kommunikations- und Verfügbarkeitsinformationen des jeweiligen Geräteadapters.
- **Offline/nicht erreichbar:** Den letzten gespeicherten Messwert und dessen Zeitstempel in der Historie behalten. In der aktuellen Monatsansicht den alten Zahlenwert nicht als aktuellen Verbrauch darstellen; stattdessen einen klaren Statushinweis wie „Offline – letzter Messwert gespeichert“ anzeigen. Den nicht bestätigten Wert aus der aktuellen Live-Berechnung ausschließen und die betroffene Summe/Restleistung als unvollständig oder unbekannt kennzeichnen. Nicht stillschweigend 0 W oder 0 kWh als gemessenen Verbrauch verbuchen.
- **Entfernt/nicht mehr zugeordnet:** Das Gerät aus der aktiven Messstellen-/Geräteansicht und aus neuen Messungen herausnehmen. Historische Monatsansichten einschließlich des letzten bekannten Werts bleiben erhalten. Einen Hinweis „Gerät entfernt“ nur dort anzeigen, wo er für die Nachvollziehbarkeit sinnvoll ist; nicht als aktuell aktive Messstelle weiterführen.

Monatswechsel und neue Monatsdaten:

- Die Ansicht des neuen Monats wird aus der zu diesem Zeitpunkt gültigen aktiven Gerätekonfiguration und den diesem Monat zugehörigen Messungen aufgebaut. Alte Gerätewerte dürfen nicht allein durch Übernahme des Vormonats als aktuelle Messwerte in den neuen Monat gelangen.
- Ist ein Gerät tatsächlich entfernt oder seine Zuordnung beendet, darf es in der aktuellen/neuen Monatsansicht nicht mehr als aktive Messstelle erscheinen; die Vormonatsdaten bleiben rückwirkend sichtbar.
- Fehlende neue Monatsmessungen oder ein Monatswechsel allein beweisen keine Geräteentfernung. Vor dem Ausblenden als „entfernt“ muss die aktuelle Konfiguration bzw. eine bestätigte Entfernungs-/Zuordnungsänderung geprüft werden. Fehlt diese Bestätigung, ist der Zustand zunächst „offline/unbekannt“ und nicht automatisch „entfernt“.
- Die Implementierung muss klären und dokumentieren, wie Monats-Snapshots, Zuordnungsstände und Geräte-Lebenszyklen derzeit gespeichert werden. Keine neue Datenbankstruktur oder Migration ohne Analyse der bestehenden Historien- und Persistenzsemantik.

Technische Prüfaufträge:

1. Für Shelly- und Zigbee-Geräte die tatsächlich verfügbaren Erreichbarkeits-/Verfügbarkeitsinformationen und deren Aktualisierungsverhalten prüfen. Keine Erreichbarkeit aus unverändertem Leistungswert ableiten.
2. Prüfen, ob ein Offline-Status zuverlässig erkannt wird und wann er als veraltet gilt; adapterabhängige Grenzen und mögliche Fehlalarme dokumentieren.
3. Tests für dauerhaft identische, aber regelmäßig bestätigte Messwerte; ausbleibende Übertragungen; explizit offline; Wiederkehr online; bestätigte Geräteentfernung; Monatswechsel; rückwirkende Monatsansicht und erhaltene Historie ergänzen.
4. Sicherstellen, dass Offline-Geräte nicht mit alten Live-Werten in Summen eingehen und dass fehlende Messdaten nicht als echter Nullverbrauch in der Energiehistorie erscheinen.
5. Schreibverhalten und Datenbanklast gering halten: Statuswechsel nur bei tatsächlicher Änderung persistieren, keine hochfrequenten zusätzlichen Polling-Schleifen oder redundanten Monatskopien einführen. Vorher-/Nachher-Messungen und Tests dokumentieren.

Abnahmekriterium: Die aktuelle Monatsansicht zeigt ausschließlich aktive, für den Zeitraum gültige Messstellen mit bestätigten aktuellen Werten. Offline-Geräte sind als offline erkennbar, ihre alten Werte bleiben historisch erhalten, und entfernte Geräte erscheinen nicht mehr als aktive Messstellen in neuen Monatsansichten. Frühere Monate bleiben vollständig rückwirkend einsehbar.

### Datenqualität, Zeit und Unsicherheit

- Messzeitpunkt, letzter State-Wechsel, Kommunikationszeitpunkt und Zeitpunkt des Cache-Lesens getrennt behandeln. Ein frisch gelesener Cache macht einen alten Messwert nicht aktuell.
- Alte, fehlende, nicht erreichbare, zeitlich versetzte oder widersprüchliche Werte sichtbar als unsicher/unbekannt kennzeichnen; keine scheinbar exakten Restwerte aus unpassenden Zeitfenstern errechnen.
- Messwerte, Schätzungen und berechnete Verteilungen eindeutig unterscheiden. Fehlende Messübertragungen nicht durch erfundene Verbrauchsverteilung ersetzen.
- Zählerreset, Adapterneustart, Datenlücken, Tageswechsel, Mitternacht, Zeitzone und Sommer-/Winterzeit in Energie-/kWh-Berechnungen berücksichtigen.
- Unveränderte Zählerstände können für ein beobachtetes Intervall einen Delta-Wert von null bedeuten; fehlende Übertragung bedeutet dagegen unbekannt. Diese Fälle nicht vermischen.

### Kompatibilität, UI und Wartbarkeit

- Unterstützte Node.js-, Betriebssystem-, js-controller- und Admin-Versionen anhand der tatsächlichen package-Metadaten und CI-Matrix prüfen; keine Kompatibilität aus Vermutung behaupten.
- Alle elf unterstützten Sprachen en, de, es, fr, it, nl, pl, pt, ru, uk und zh-cn sowohl für Admin als auch Dashboard prüfen. Fallbacks und Sprachwechsel testen.
- UI-Entscheidungen und verworfene Ansätze mit Grund dokumentieren. Insbesondere unterscheiden: gemergte eigenständige Dashboard-Oberfläche (PR #76) und separate native JSONConfig-Preview (PR #73).
- Bestehende Konfigurationen, Datenpunkte und Historien bei UI- oder Schemaänderungen erhalten. Migrationen müssen nachvollziehbar, rückwärtsverträglich soweit möglich und getestet sein.

### Dokumentationspflicht für technische Entscheidungen

Bei jeder wesentlichen Änderung festhalten: Problem/Auslöser, gewählte Lösung, verworfene Alternativen und Grund, betroffene Dateien/States, erwartete Datenbank- und Ressourcenwirkung, Sicherheitsrisiken, Tests/Messungen mit Zahlen, bekannte Grenzen und Rückfallmöglichkeit.

## Letzter dokumentierter Arbeitsstand

- Handoff-Branch: ai/energy-handoff
- Letzter dokumentierter Commit vor diesem Chronik-Eintrag: fe93b8d563faa07095eb4c9f92ccf2ad86e772ef
- Implementierungsbasis der Meter-/i18n-Änderung: d561843542267202b1cf764fd2a8141c667d0feb
- Actions-Lauf 52261980387 war beim letzten Abruf noch nicht vollständig abgeschlossen; vor Statusaussagen erneut abrufen.
- Produktionsinstanz laut zuvor dokumentiertem Nur-Lese-Abgleich auf Adapter 0.7.0; durch diese Dokumentationsarbeit wurde keine Installation oder Produktionsänderung vorgenommen.
- Nächste Aufgaben bleiben: npm run test:package auf dem exakten Implementierungscommit separat nachweisen; vollständige CI-Matrix abschließen; mehrere zeitlich passende reale Messreihen prüfen; kWh-Randfälle und alle elf Dashboard-Sprachen unabhängig abnehmen; Paketdateiliste kontrollieren und Ausschluss dieser Datei bestätigen.

## Fortlaufende Chronik – Pflicht für jeden weiteren Mitarbeiter

Jeden neuen Arbeitsschritt als datierten Nachtrag ergänzen: Datum/Uhrzeit und Zeitzone; ausführende Rolle/Tool nur soweit sicher bekannt; Branch sowie vollständige Start- und Ergebnis-SHA; Aufgabe und geänderte Dateien; PR/Issue-Link; konkrete Befehle und Testanzahlen; CI-Run-URL mit Status jedes Jobs; Datenbank-/Performance-Messwerte samt Testbedingungen; Ergebnis, Einschränkungen, offene Fehler und nächster Schritt. Frühere Einträge nicht überschreiben. Korrekturen als Nachtrag kennzeichnen. Keine Urheberschaft, Testergebnisse, Merge- oder Release-Status erfinden.

## Herstellerübergreifende automatische Erkennung von Strommessgeräten

### Produktziel

Der Energy Manager soll möglichst viele Strommessgeräte und Energiezähler erkennen, die über ioBroker bereits eingebunden sind. Die Erkennung darf nicht auf die privaten Geräte des Entwicklers oder auf eine kleine, fest codierte Herstellerliste beschränkt sein. Ziel ist, dass ein neuer Nutzer im Idealfall nur noch unklare Zuordnungen bestätigen muss und nicht jeden Mess-Datenpunkt von Hand suchen und konfigurieren muss.

Die Funktion ist ausdrücklich hersteller- und protokollübergreifend zu planen. Beispiele möglicher Quellen (keine abschließende oder garantierte Kompatibilitätsliste):
- Shelly und andere WLAN-/LAN-Energiemessgeräte;
- Homematic und Homematic IP;
- Bosch Smart Home;
- Matter;
- Zigbee-Geräte über z. B. Zigbee2MQTT oder andere ioBroker-Anbindungen;
- Z-Wave;
- Tasmota und MQTT-basierte Geräte;
- Modbus-Zähler, Hutschienen-/Smart Meter und Energiezähler;
- Wechselrichter, Batteriespeicher und weitere Energiesysteme, soweit sie geeignete elektrische Messwerte bereitstellen;
- weitere ioBroker-Adapter und Gerätehersteller, sobald deren Objektstruktur geeignete Messwerte enthält.

Diese Beispiele sind keine Behauptung, dass jedes Modell oder jeder Adapter bereits unterstützt wird. Entscheidend ist, welche Messdaten und Metadaten der jeweilige ioBroker-Adapter tatsächlich bereitstellt.

### Erweiterte Adapter-Erkennung: Stromverbraucher und Messfähigkeit unterscheiden

Die Erkennung soll nicht nur bereits vorhandene Strommessgeräte finden. Sie soll adapterübergreifend auch neu eingebundene Geräte erkennen, die wahrscheinlich elektrische Verbraucher sind, und dem Nutzer eine passende Einrichtung vorschlagen. Dazu ioBroker-Geräte-/Kanal-/State-Metadaten und – soweit vorhanden – Informationen des jeweiligen Adapters auswerten. Keine feste Herstellerliste als Voraussetzung; Adapterprofile dürfen die generische Erkennung ergänzen.

Dabei zwingend drei Fälle unterscheiden:

1. **Messgerät mit Messwerten:** Das Gerät liefert geeignete elektrische Messwerte, z. B. Wirkleistung (W/kW) oder kumulierte Energie (Wh/kWh). Messpunkte können nach Validierung als Strommesser-Kandidat angeboten werden.
2. **Elektrischer Verbraucher ohne eigene Messwerte:** Das Gerät ist anhand seiner Adapter-/Gerätemetadaten wahrscheinlich ein Verbraucher (z. B. Leuchte, Pumpe oder Haushaltsgerät), liefert aber keine eigene Leistung/Energie. Es darf als Verbraucher-Kandidat mit Name, Gerätetyp und möglichem Raum vorgeschlagen werden, aber nicht mit erfundenem Verbrauch in kWh/W in Berechnungen eingehen. Verbrauch kann erst berücksichtigt werden, wenn eine reale Messquelle oder eine ausdrücklich als Schätzung gekennzeichnete, fachlich begründete Methode vorhanden ist.
3. **Unklarer oder nicht elektrischer Kandidat:** Es gibt keine ausreichenden Hinweise auf einen elektrischen Verbraucher oder die Daten sind widersprüchlich. Nicht automatisch kategorisieren oder in Summen aufnehmen; höchstens als unklaren Kandidaten mit Begründung anzeigen oder ignorieren.

Für neue, noch nicht zugeordnete Kandidaten soll die Oberfläche – soweit die vorhandenen Metadaten das erlauben – Vorschläge für Gerätename/Typ, Raum und Gerätekategorie machen. Beispiel: Ein neu eingebundenes Gerät wird als mögliche Pumpe erkannt und der Raum „Wohnzimmer“ aus vorhandener ioBroker-Raumzuordnung vorgeschlagen. Das ist nur ein Vorschlag: Raum und Kategorie müssen bei unzureichender Sicherheit vom Nutzer bestätigt oder korrigiert werden. Keine Raumzuordnung aus bloßen Zufallsbestandteilen einer ID ableiten.

Die Erkennung muss insbesondere:
- vorhandene ioBroker-Funktionen/Räume und Geräte-/Kanalbeziehungen berücksichtigen, soweit diese zuverlässig auslesbar sind;
- Messfähigkeit anhand von Rollen, Einheiten, Datentypen, Objektstruktur und tatsächlichen Zuständen validieren;
- zwischen Gerät, Messkanal, Alias und zugrunde liegendem State unterscheiden, um Duplikate zu vermeiden;
- bereits konfigurierte Strommesser, Verbraucher, Aliase und manuelle Nutzerzuordnungen erkennen und unverändert lassen;
- nur neue, noch nicht zugeordnete Geräte als neue Vorschläge melden; abgelehnte/zurückgestellte Vorschläge nicht bei jedem Scan erneut anzeigen;
- Änderungen an Objektstruktur oder Adaptermetadaten gezielt neu bewerten, ohne bestätigte Nutzerentscheidungen zu überschreiben;
- bei fehlender Messung klar sagen, dass zwar ein möglicher Verbraucher erkannt wurde, aber kein tatsächlicher Stromverbrauch gemessen werden kann.

**Wichtig:** Das Vorhandensein eines Geräts, einer schaltbaren Funktion oder eines Ein-/Aus-States beweist weder eine elektrische Messung noch einen konkreten Verbrauch. Keine pauschalen Wattwerte, Standardverbräuche oder kWh-Werte erfinden. Eine optionale Verbrauchsschätzung wäre eine separate, ausdrücklich gekennzeichnete spätere Funktion und darf gemessene Werte nicht vortäuschen.

### Verbindliche Zuordnungs- und Ersteinrichtungslogik für neue Geräte

Die vorhandene Strommesser-Zuordnung ist der maßgebliche Einstiegspunkt für die Verbrauchserfassung. Wird ein Messpunkt bereits über die bestehende Konfiguration bzw. einen Alias als Strommesser eingebunden, gilt er als zugeordnet und soll vom Energy Manager ohne erneute Einrichtungsabfrage übernommen werden. Die herstellerübergreifende Erkennung ergänzt diesen Weg; sie soll ihn nicht ersetzen und keine zweite konkurrierende Zuordnungslogik schaffen.

Zusätzlich soll der Energy Manager neu eingebundene, geeignete Messgeräte erkennen können, die zwar in ioBroker vorhanden sind, aber noch keinem Strommesser und keiner bestehenden Gerätezuordnung zugeordnet wurden:

- Nur tatsächlich neue bzw. bislang nicht zugeordnete Geräte/Messpunkte als „Neues Gerät erkannt“ anbieten. Bereits zugeordnete Geräte dürfen bei späteren Scans nicht erneut als neu erscheinen.
- Vor dem Anbieten prüfen, ob Gerät, Messpunkt oder Alias bereits in einer bestehenden Zuordnung enthalten ist. Aliase und Original-State dürfen nicht als zwei getrennte Verbraucher angelegt werden, wenn sie dieselbe Messung repräsentieren.
- Für neue Kandidaten eine übersichtliche Ersteinrichtung anbieten. Der Nutzer soll mindestens Raum und passende Gerätekategorie auswählen oder bestätigen können; außerdem soll eine verständliche Bezeichnung möglich sein.
- Vorhandene ioBroker-Metadaten, Geräte-/Kanalnamen, Raumzuordnungen und erkennbare Geräteeigenschaften für automatische Vorschläge nutzen. Eine Kategorie darf automatisch vorgeschlagen werden, wenn die Datenlage eindeutig ist. Raum oder Gerätekategorie niemals aus unsicheren Vermutungen als Tatsache speichern.
- Bei hoher Erkennungssicherheit kann eine vorausgefüllte Zuordnung angeboten werden. Bei mehrdeutigen Fällen muss der Nutzer die passende Kategorie bzw. den Raum auswählen oder den Kandidaten zurückstellen können.
- Der Nutzer muss Vorschläge korrigieren können. Eine bestätigte manuelle Zuordnung hat anschließend Vorrang und darf durch spätere automatische Erkennung nicht überschrieben werden.
- Ein abgelehnter oder zurückgestellter Kandidat darf nicht bei jedem Scan erneut störend abgefragt werden. Erneute Meldung nur bei einer relevanten Änderung, die eine erneute Prüfung rechtfertigt.
- Neue Zuordnungen gelten ab ihrer Einrichtung. Keine rückwirkende Änderung bereits gespeicherter Monatswerte, Historien, Kosten oder früherer Raum-/Gerätegruppenzuordnungen.
- Ein neu erkanntes Gerät darf erst dann in Verbrauchs- und Raum-Summen eingehen, wenn seine Messgröße fachlich geeignet und die Zuordnung ausreichend eindeutig ist. Unvollständige Kandidaten getrennt als ungeklärt anzeigen.
- Die Erkennung und der Einrichtungsdialog dürfen keine Schaltbefehle senden, keine Adapter installieren/aktivieren und keine Fremd-Konfiguration verändern.

**Abgrenzung:** Bereits über die Strommesser-Konfiguration bzw. einen Alias zugeordnete Messpunkte werden direkt übernommen. Die Meldung „Neues Gerät erkannt“ ist ausschließlich für neue, noch nicht zugeordnete Kandidaten gedacht. Damit bleibt die bestehende Bedienlogik maßgeblich; die zusätzliche Erkennung schließt nur die Lücke bei neu eingebundenen, noch nicht eingerichteten Geräten.

### Erkennungsprinzip

- Vorhandene ioBroker-Objekte und deren Metadaten systematisch und möglichst effizient untersuchen: Geräte-/Kanal-/State-Struktur, Namen, IDs, Rollen, Einheiten, Typen, Beschreibungen und vorhandene Geräteinformationen.
- Geeignete Messgrößen erkennen, insbesondere aktuelle Wirkleistung (W/kW), kumulierte Wirkenergie (Wh/kWh), gegebenenfalls Bezug/Einspeisung sowie weitere für Plausibilitätsprüfung hilfreiche elektrische Werte.
- Nicht allein auf Namen oder Herstellerpräfixe vertrauen. Rollen, Einheiten, Datentyp, Objektpfad und Werteverhalten gemeinsam bewerten. Hersteller-/Adapterprofile dürfen die generische Erkennung ergänzen, nicht ersetzen.
- Geräte-/Messpunkt-Zusammenhänge erkennen und Messpunkte sinnvoll gruppieren. Mehrere Phasen, Kanäle, Relais oder Zählerregister eines Geräts nicht unbesehen als getrennte Verbraucher oder doppelte Messung behandeln.
- Erkannte Kandidaten mit Erkennungsgrund und Vertrauensstufe anzeigen. Eindeutige Fälle möglichst automatisch vorschlagen bzw. übernehmen; mehrdeutige Fälle mit einer knappen Bestätigungsfrage klären.
- Bereits vorhandene Nutzerzuordnungen haben Vorrang und dürfen durch einen erneuten Scan nicht überschrieben werden. Nutzerkorrekturen müssen dauerhaft respektiert werden.
- Neue Geräte und nachträglich hinzugefügte Messpunkte erkennen, ohne bestehende Historie oder Zuordnungen rückwirkend zu verändern.
- Nicht unterstützte oder unvollständige Objekte verständlich erklären; keine Messfähigkeit vortäuschen, wenn nur Schaltzustand, Sollwert oder eine nicht-elektrische Messgröße vorliegt.

### Möglichst wenig Bedienaufwand

- Nach erstmaliger Einrichtung automatisch einen Bestand geeigneter Messpunkte ermitteln und verständlich als erkannte Geräte/Kandidaten präsentieren.
- Nur notwendige Rückfragen stellen: etwa ob zwei Messpunkte dasselbe Gerät, Haupt-/Unterzähler oder getrennte Verbraucher darstellen.
- Für eindeutige Standardfälle sinnvolle automatische Zuordnung verwenden; Nutzer kann sie jederzeit prüfen und korrigieren.
- Keine Pflicht, Hersteller, Modell, Datenpunkt-ID, Rolle oder Einheit manuell einzutragen, wenn diese Information zuverlässig aus ioBroker ausgelesen werden kann.
- Scan-Ergebnis, nicht erkannte Geräte und noch offene Bestätigungen übersichtlich darstellen. Keine endlosen Listen irrelevanter technischer States.
- Erkennung bei Adapterstart und bei relevanten Änderungen/neu angelegten Geräten aktualisieren; keine dauernden vollständigen Scans oder unnötigen Timer.

### Datenqualität, Doppelzählung und Sicherheit

- Strommessung, Energiezähler, Einspeisung, Spannung, Stromstärke, Schaltzustand und sonstige Werte fachlich unterscheiden. Nur geeignete Messgrößen in Verbrauchsberechnungen aufnehmen.
- W, kW, Wh und kWh korrekt umrechnen und Plausibilität prüfen. Unbekannte oder widersprüchliche Einheiten nicht erraten.
- Haupt-/Unterzähler, Mehrphasenmessung, Import/Export und verschachtelte Messpunkte erkennen bzw. als ungeklärt markieren. Keine Doppelzählung in Raum-, Geräte- oder Gesamtsummen.
- Kumulative Zählerstände nicht wie Momentanleistung behandeln. Zählerreset, Überlauf, negative Werte, Richtungswechsel, fehlende Übertragung und veraltete Messwerte gesondert behandeln.
- Fehlende oder nicht erreichbare Geräte nicht als gemessene 0 W oder 0 kWh interpretieren.
- Ausschließlich lesend erkennen und auswerten. Keine Geräte schalten, keine Adapter installieren/aktivieren, keine Fremd-Konfiguration ändern und keine zusätzlichen Gerätebefehle senden.
- Keine zusätzlichen hochfrequenten Polling-Abfragen oder Datenbank-Schreibvorgänge nur für die Erkennung. Vorhandene Objekt-/Geräteinformationen und Events nutzen, soweit verfügbar; vollständige Scans gezielt und gedrosselt ausführen.
- Erkennung muss bei vielen Geräten skalieren. Laufzeit, CPU/Speicher, Anzahl gelesener Objekte, Datenbankzugriffe und Eventlistener vor/nach der Umsetzung messen.

### Umsetzungs- und Prüfauftrag

Vor Implementierung die tatsächlichen Objektstrukturen und Fähigkeiten verschiedener ioBroker-Adapter untersuchen. Nicht voraussetzen, dass jedes Gerät dieselben Rollen, Einheiten oder Pfade verwendet. Eine generische Erkennung mit nachvollziehbaren Regeln und optionalen Adapterprofilen entwerfen.

Mindestens testen:
- typische Leistungs- und Energie-State-Varianten mit unterschiedlichen Rollen, Einheiten und Objektpfaden;
- mehrere Hersteller und Adapter sowie generische MQTT-/Modbus-Objekte;
- Geräte mit Leistung, aber ohne Energiezähler und umgekehrt;
- einphasige und mehrphasige Messung;
- Import/Export, bidirektionale Messung und Wechselrichterdaten;
- Haupt-/Unterzähler, Gruppen, doppelte Aliase und mehrfach gespiegelt verfügbare States;
- unklare, fehlende, veraltete, nicht erreichbare und widersprüchliche Daten;
- neue Geräte, geänderte Objektstruktur, Adapterneustart und wiederholte Erkennung;
- Erhalt vorhandener Nutzerzuordnungen und dauerhafte Beachtung manueller Korrekturen;
- große Objektbestände sowie Messung der Datenbank-/Ressourcenlast;
- alle elf unterstützten Sprachen für Erkennungsstatus, Rückfragen und Fehlermeldungen.

**Abnahmekriterium:** Bei unterstützten ioBroker-Objektstrukturen erkennt der Energy Manager geeignete Strommesspunkte herstellerübergreifend mit nachvollziehbarer Sicherheit, gruppiert sie sinnvoll und vermeidet Doppelzählung. Der Nutzer muss nur bei tatsächlich mehrdeutigen Fällen eingreifen. Bestehende Konfiguration und Historie bleiben erhalten; die Erkennung arbeitet rein lesend und erzeugt keine unnötige Polling- oder Datenbanklast.

**Wichtige Abgrenzung:** Diese Anforderung ist eine Produkt-/Entwicklungsanforderung. Sie belegt nicht, dass die Erkennung bereits implementiert ist oder dass alle genannten Hersteller/Modelle unterstützt werden. Jede konkrete Kompatibilitätsaussage benötigt Code-, Adapter- und Testnachweise.

---

## Entwicklungsfahrplan – Intelligente Geräteerkennung und Einrichtung

**Zielbild:** Der Energy Manager soll neue, über beliebige ioBroker-Adapter eingebundene Geräte erkennen, ihre Eigenschaften möglichst zuverlässig verstehen und dem Nutzer eine passende Einrichtung vorschlagen. Der Nutzer soll möglichst wenig manuell suchen und zuordnen müssen. Die bestehende Strommesser-Konfiguration bleibt dabei der maßgebliche Weg für bereits eingerichtete Messpunkte. Die Erkennung ergänzt diesen Weg, ersetzt ihn nicht.

Die Funktion wird stufenweise entwickelt. Jede Stufe muss separat geprüft und abgenommen werden, bevor die nächste darauf aufbaut. Die Reihenfolge ist ein technischer Vorschlag, keine Zusage für eine bestimmte Release-Version.

### Phase 0 – Ist-Zustand und Datenmodell untersuchen

Vor jeder Implementierung:
- Bestehende Geräte-/Strommesser-Konfiguration, Alias-Auflösung, Raum-/Funktionszuordnung, Kategorien und Persistenz vollständig untersuchen.
- Feststellen, wie der Adapter neue ioBroker-Objekte, Geräte und States aktuell erkennen kann und welche Events/Subscriptions bereits vorhanden sind.
- Vorhandene Gerätezuordnungen und manuelle Korrekturen als geschützte Daten identifizieren.
- Prüfen, welche Informationen aus ioBroker-Objekten, Funktionen/Räumen, Geräte-/Kanalmetadaten und Adapter-States zuverlässig verfügbar sind.
- Vorhandene Messwert-, Cache-, Historien- und Verbrauchslogik wiederverwenden. Keine zweite parallele Mess- oder Persistenzpipeline schaffen.
- Vor Umsetzung ein kurzes technisches Konzept mit betroffenen Dateien, Datenpunkten, Datenbankwirkung, Risiken, Rückfallmöglichkeit und Tests dokumentieren.

**Abnahme:** Der tatsächliche Ist-Zustand und die geeigneten Integrationspunkte sind mit Code-Stellen und Datenmodell beschrieben. Noch keine Verhaltensänderung.

### Phase 1 – Vorhandene und neue Messgeräte erkennen

- Vorhandene, bereits als Strommesser konfigurierte Messpunkte und Aliase zuverlässig erkennen und unverändert weiterverwenden.
- Neue, noch nicht zugeordnete ioBroker-Geräte bzw. Messpunkte erkennen, wenn sie neu angelegt oder durch relevante Objektänderungen sichtbar werden.
- Generische Erkennung anhand von Objektstruktur, Rolle, Einheit, Datentyp, Beschreibung, Kanal-/Gerätebeziehungen und tatsächlichen Messwerten entwickeln.
- Adapter-/Herstellerprofile nur ergänzend einsetzen, wenn generische Metadaten nicht ausreichen. Keine feste Herstellerliste als Voraussetzung.
- Leistung (W/kW), Energie (Wh/kWh), Bezug/Einspeisung, Phasenwerte und nicht-elektrische Werte unterscheiden.
- Alias und Original-State als dieselbe Quelle erkennen, wenn sie auf denselben Messwert zeigen; Duplikate vermeiden.
- Erkennungsergebnisse mit Begründung und Vertrauensstufe intern nachvollziehbar machen.

**Abnahme:** Geeignete Messgeräte werden adapterübergreifend als Kandidaten gefunden. Bereits eingerichtete Messpunkte werden nicht erneut als neu gemeldet. Ungeeignete States werden nicht als Strommessung ausgegeben.

### Phase 2 – Elektrische Verbraucher ohne Messwerte erkennen

- Zusätzlich zu Messgeräten auch Geräte erkennen, die wahrscheinlich elektrische Verbraucher sind, aber selbst keine Leistungs-/Energiewerte bereitstellen.
- Gerätekandidaten anhand verlässlicher Adapter- und Geräteinformationen einordnen, beispielsweise als Leuchte, Pumpe oder Haushaltsgerät.
- Strikt zwischen „Gerät ist wahrscheinlich ein Verbraucher“ und „Verbrauch wird tatsächlich gemessen“ unterscheiden.
- Geräte ohne Messwerte dürfen als Gerätekandidat eingerichtet und einem Raum/einer Kategorie zugeordnet werden, aber nicht mit erfundenen Watt- oder kWh-Werten in Verbrauchssummen eingehen.
- Optionale Schätzverbräuche wären eine spätere, getrennte Funktion. Sie müssten ausdrücklich als Schätzung gekennzeichnet und fachlich begründet sein.

**Abnahme:** Verbraucher ohne Messfähigkeit können erkannt und vorgeschlagen werden, ohne dass daraus falsche Messwerte oder Verbrauchssummen entstehen.

### Phase 3 – Vorschläge für neue Geräte und Einrichtungsdialog

Nur Geräte anzeigen, die tatsächlich neu und noch nicht zugeordnet sind. Für jeden Kandidaten einen verständlichen Eintrag „Neues Gerät erkannt“ anbieten.

Mögliche Vorschläge:
- verständlicher Gerätename und erkannter Gerätetyp;
- Raum, bevorzugt aus einer bereits vorhandenen ioBroker-Raum-/Funktionszuordnung;
- Gerätekategorie;
- vorhandene Messpunkte und Messfähigkeit;
- kurze Begründung, warum das Gerät erkannt wurde, sowie Erkennungssicherheit.

Bedienmöglichkeiten:
- Vorschlag übernehmen/bestätigen;
- Raum, Name oder Kategorie ändern;
- Messpunkt bzw. Alias auswählen oder korrigieren, falls mehrere Kandidaten existieren;
- später entscheiden/zurückstellen;
- Kandidat ablehnen.

Unsichere Raum- oder Kategorieerkennung darf nicht stillschweigend als bestätigte Zuordnung gespeichert werden. Bei mehrdeutigen Messpunkten muss eine Rückfrage erfolgen. Bereits abgelehnte oder zurückgestellte Kandidaten dürfen nicht bei jedem Scan erneut störend erscheinen; erneute Meldung nur bei einer relevanten Änderung.

**Abnahme:** Der Nutzer kann einen neuen Kandidaten nachvollziehbar einrichten oder zurückstellen. Vorschläge sind klar von bestätigten Zuordnungen unterscheidbar.

### Phase 4 – Bestätigte Geräte in den Energy Manager übernehmen

- Bestätigte Zuordnungen in die vorhandene Konfigurations- und Berechnungslogik integrieren.
- Messgeräte nur mit validen Messwerten in die Verbrauchsberechnung aufnehmen.
- Verbraucher ohne Messwerte als Geräte-/Inventarinformation führen, nicht als gemessenen Verbrauch.
- Bestehende Haupt-/Unterzähler-, Alias-, Gruppen- und Doppelzählungslogik wiederverwenden.
- Neue Zuordnungen gelten ab dem Einrichtungszeitpunkt. Historische Monatswerte, frühere Raumzuordnungen, Kosten und Verbrauchsdaten nicht rückwirkend verändern.
- Manuelle Änderungen und Bestätigungen dauerhaft speichern und bei späteren Erkennungen respektieren.
- Bei Geräteentfernung, Umbenennung oder Adapterwechsel den Status nachvollziehbar behandeln; nicht allein aus fehlenden Updates auf eine Entfernung schließen.

**Abnahme:** Bestätigte neue Geräte erscheinen korrekt in der aktiven Konfiguration. Bestehende Geräte, Berechnungen und historische Daten bleiben unverändert.

### Phase 5 – Laufende Erkennung, Qualität und Performance

- Neue Geräte und relevante Objektänderungen über vorhandene ioBroker-Events erkennen, soweit zuverlässig möglich.
- Beim Adapterstart einen gezielten Abgleich durchführen, damit während eines Ausfalls oder Neustarts angelegte Geräte nachträglich erkannt werden.
- Keine dauernden vollständigen Objekt-Scans, sekundengenauen Timer oder zusätzlichen hochfrequenten Polling-Abfragen einführen.
- Keine Datenbank-Schreibvorgänge bei jedem Erkennungslauf: nur tatsächliche Status-/Konfigurationsänderungen speichern.
- Erkennung idempotent gestalten: wiederholte Scans und Neustarts erzeugen keine Duplikate, wiederholten Dialoge oder doppelten Zuordnungen.
- Fehlerhafte, veraltete, nicht erreichbare und widersprüchliche Daten sichtbar kennzeichnen; fehlende Werte nicht als Nullverbrauch interpretieren.
- Ressourcenlast mit repräsentativ vielen Geräten messen: Scan-Dauer, CPU, Speicher, Eventlistener, Datenbank-Lese-/Schreibvorgänge und UI-Reaktionszeit.

**Abnahme:** Wiederholte Erkennung bleibt stabil und ressourcenschonend. Bestehende Nutzerentscheidungen bleiben erhalten.

### Phase 6 – Mehrsprachigkeit, Tests und Freigabe

Automatisierte Tests mindestens für:
- mehrere Hersteller und Adapter mit unterschiedlichen Objektstrukturen;
- neue Messgeräte, neue Verbraucher ohne Messwerte und unbekannte Geräte;
- Leistung, Energie, Einheiten, Phasen, Bezug/Einspeisung und Zählerresets;
- Alias und Original-State, doppelte Messpunkte, Haupt-/Unterzähler und Gruppen;
- vorhandene Zuordnungen, manuelle Korrekturen, Ablehnen und Zurückstellen;
- Raum-/Funktionszuordnung vorhanden, fehlend und mehrdeutig;
- Adapterneustart, nachträglich angelegte Geräte, Objektänderung und wiederholte Erkennung;
- fehlende, veraltete, nicht erreichbare und widersprüchliche Werte;
- Erhalt historischer Monatsdaten und keine rückwirkenden Änderungen;
- große Objektbestände und gemessene Datenbank-/Ressourcenlast;
- alle elf unterstützten Sprachen (en, de, es, fr, it, nl, pl, pt, ru, uk, zh-cn).

Vor Freigabe müssen Unit- und Integrationstests, Paketprüfung, UI-Prüfung und – soweit möglich – ein kontrollierter Praxisabgleich getrennt dokumentiert werden. Keine Installation oder Änderung der produktiven Instanz ohne ausdrückliche Freigabe.

### Übergreifende Schutzregeln

1. Die bestehende Strommesser-Zuordnung und bestätigte Nutzerentscheidungen haben Vorrang vor automatischen Vorschlägen.
2. Nur neue und noch nicht zugeordnete Kandidaten lösen eine Ersteinrichtungsanzeige aus.
3. Ein erkannter Verbraucher ist nicht automatisch ein Messgerät. Ohne reale Messquelle gibt es keinen gemessenen Watt-/kWh-Verbrauch.
4. Raum und Kategorie werden nur bei ausreichender Sicherheit automatisch vorgeschlagen; unklare Fälle benötigen Bestätigung.
5. Keine Geräte schalten, keine Adapter installieren/aktivieren und keine Fremd-Konfiguration ändern.
6. Keine historischen Werte oder abgeschlossenen Monatsdaten durch neue Zuordnungen verändern.
7. Keine unnötigen Polling-Abfragen, Vollscans oder Datenbank-Schreibvorgänge.
8. Jede Implementierungsstufe muss mit konkreten Code-, Test- und Performance-Nachweisen dokumentiert werden. Anforderungen und Vorschläge sind nicht mit bereits implementierten Funktionen gleichzusetzen.

## Produktfahrplan und Funktionsanforderungen – Verbraucher-Analyse

**Ziel:** Der Energy Manager soll nicht nur Gesamtwerte anzeigen, sondern Nutzern verständlich zeigen, welche einzelnen Geräte und Gerätegruppen wie viel Strom verbrauchen und wo sich eine Überprüfung zur Kostensenkung lohnen könnte. Dieser Abschnitt ist ein Planungs- und Anforderungskatalog. Die Funktionen gelten nicht als bereits implementiert oder zugesagt. Vor Umsetzung immer den aktuellen Code, vorhandene Datenpunkte und die Persistenzarchitektur prüfen.

### Priorität 1 – Verbraucher-Ranking als eigener Bereich (Zielplanung 0.8.0)

Eine eigene, gut auffindbare Dashboard-Seite **„Verbraucher-Analyse“** bzw. **„Verbraucher-Ranking“** vorsehen. Sie soll die wichtigsten Stromverbraucher sortierbar und nachvollziehbar darstellen.

Erforderliche Zeiträume und Ansichten:
- Aktueller Tag und einzelne Tagesabschnitte.
- Nacht und Tag getrennt; Standard-Nachtfenster zunächst 22:00–06:00 Uhr, aber durch den Nutzer einstellbar. Zeitfenster und Zeitzone müssen eindeutig dokumentiert sein; bei über Mitternacht laufenden Zeitfenstern korrekt dem gewählten Auswertungstag zuordnen.
- Woche, Monat und Jahr; frühere Zeiträume rückwirkend auswählbar.
- Je Zeitraum die Rangfolge nach Energieverbrauch (kWh) und – sofern ein gültiger Tarif vorliegt – nach Kosten (Währung).
- Spitzenreiter gesamt, nachts, tagsüber, in der Woche und im Monat klar hervorheben.
- Pro Gerät mindestens Name, Raum/Gruppe, kWh, Kosten (wenn berechenbar), Anteil am betrachteten Gesamtverbrauch, Datenabdeckung/-qualität und Messstatus anzeigen.
- Sortierung/Filter nach Verbrauch, Kosten, Zeitraum, Raum und Gerätegruppe. Eine Detailansicht je Gerät soll den zeitlichen Verlauf und die verwendeten Messdaten nachvollziehbar machen.
- Eine verständliche Kennzeichnung für fehlende oder unvollständige Messdaten. Geräte mit Ausfällen dürfen nicht fälschlich als sparsamste Verbraucher erscheinen. Bei unzureichender Datenabdeckung Rankingposition als eingeschränkt/unsicher markieren oder aus einem belastbaren Vergleich herausnehmen; niemals fehlende Zeiträume als Nullverbrauch behandeln.
- Geräte und Untergeräte nicht doppelt zählen. Bei Hauptzählern, direkten Unterzählern und verschachtelten Gruppen die vorhandene Meter-Overlap-/Gruppenlogik wiederverwenden. Gruppen- und Gesamtsummen müssen dieselbe Zählsemantik wie die bestehende Verbrauchsberechnung nutzen.

### Priorität 1 – Monatsarchiv und Geräte-Lebenszyklus (Zielplanung 0.8.0)

Die Anforderungen aus „Monatsbezogene Messansicht, Offline- und entfernte Geräte“ sind Bestandteil dieses Fahrplans:
- Frühere Kalendermonate rückwirkend auswählen und vollständig einsehen können.
- Historische Messwerte und damalige Geräte-/Gruppenzuordnungen erhalten.
- Offline-Geräte mit letztem Messwert und Zeitstempel in der Historie bewahren, aber alte Werte nicht als aktuelle Live-Werte oder bestätigten Verbrauch ausgeben.
- Tatsächlich entfernte Geräte aus aktiven/neuen Messansichten herausnehmen, ohne frühere Monate zu verändern.
- Monatswechsel darf keine historischen Daten löschen oder alte Werte in den neuen Monat übernehmen.
- Vor Implementierung vorhandene Persistenz, Monats-Snapshots und Datenbankhistorie analysieren. Keine neue Datenbankstruktur/Migration ohne begründeten Bedarf, Migrations- und Rückfallplan.



### Schutz für zukünftige Vertrags- und Tarifänderungen

**Ziel:** Nutzer müssen einen neuen Stromvertrag bzw. geänderte Tarifbestandteile bereits im Voraus eintragen können. Die neuen Werte dürfen erst ab ihrem ausdrücklich festgelegten Wirksamkeitsdatum in Berechnungen einfließen. Bis dahin gelten unverändert die bisherigen Vertragsbedingungen. Historische Verbrauchs- und Kostenwerte dürfen durch eine zukünftige Änderung nicht rückwirkend umgerechnet oder überschrieben werden.

**Beispiel:** Ein neuer Vertrag wird heute eingetragen und gilt ab 01.01.20XX. Bis zum Ablauf des 31.12.20XX gilt ausschließlich der bisherige Tarif. Ab 00:00 Uhr am 01.01.20XX gilt der neue Tarif. Die alten Preise bleiben für alle davorliegenden Zeiträume erhalten.

#### Zu speichernde Tarifinformationen

- Vertrag/Tarif eindeutig identifizierbar halten; mindestens Gültig-ab-Datum und – falls vorhanden – Gültig-bis-Datum.
- Arbeitspreis (z. B. ct/kWh), Grundpreis (z. B. €/Monat) und weitere tatsächlich unterstützte Preisbestandteile getrennt speichern.
- Preisbestandteile müssen jeweils dem korrekten Gültigkeitszeitraum zugeordnet sein. Ändert sich nur der Arbeitspreis, darf der bisherige Grundpreis nicht versehentlich überschrieben werden; umgekehrt ebenso.
- Währung, Einheiten, Steuerbehandlung und Abrechnungsintervall eindeutig halten. Keine stillschweigende Umrechnung oder Annahme bei unvollständigen Vertragsangaben.
- Bei mehreren aufeinanderfolgenden Änderungen eine lückenlose, nicht überlappende Tarifhistorie sicherstellen. Überschneidungen, fehlende Gültigkeitsdaten oder widersprüchliche Einträge müssen vor dem Speichern verständlich beanstandet werden.
- Eine zukünftige Änderung muss bearbeitbar bzw. stornierbar sein, solange sie noch nicht wirksam ist. Änderungen an bereits vergangenen Zeiträumen dürfen nur bewusst und nachvollziehbar erfolgen; sie müssen als rückwirkende Korrektur erkennbar sein und dürfen nicht unbemerkt die Historie verändern.

#### Wirksamkeit und Berechnung

1. Für jeden Verbrauchs-/Kostenzeitraum den Tarif bestimmen, dessen Gültigkeitsintervall diesen Zeitraum tatsächlich abdeckt.
2. An einem Tarifwechsel den Zeitraum korrekt aufteilen. Verbrauch vor dem Stichtag mit dem alten Arbeitspreis, Verbrauch ab dem Stichtag mit dem neuen Arbeitspreis bewerten.
3. Grundpreis und weitere zeitabhängige Fixkosten zeitanteilig dem jeweiligen Gültigkeitszeitraum zuordnen. Abrechnungslogik und Rundung nachvollziehbar dokumentieren; keine vollen Monatsgrundpreise doppelt berechnen, wenn ein Wechsel mitten im Monat stattfindet.
4. Bei einem Stichtag am Monatsersten muss der Wechsel exakt an der lokalen Tagesgrenze des konfigurierten Standorts/der Instanz wirksam werden. Zeitzone sowie Sommer-/Winterzeit korrekt behandeln.
5. Frühere Monats- und Jahresberichte müssen mit den damals gültigen Tarifbedingungen reproduzierbar bleiben. Eine neue zukünftige Tarifzeile darf abgeschlossene Zeiträume nicht verändern.
6. Bei fehlenden oder widersprüchlichen Tarifdaten Kosten als unbekannt/teilweise berechnet ausweisen; keine Ersatzpreise erfinden.

#### Schutz vor unnötigen Abfragen und Datenbanklast

- Das Eintragen eines zukünftigen Tarifs darf keine zusätzliche hochfrequente Abfrage- oder Polling-Schleife starten.
- Tarifdaten sind Konfiguration/Historie: nur bei tatsächlicher Änderung speichern, nicht in jedem Messzyklus erneut schreiben.
- Solange der Stichtag nicht erreicht ist, bleibt der aktuell anzuwendende Tarif unverändert. Der zukünftige Tarif darf gespeichert und in der Tarifübersicht angezeigt werden, ohne aktuelle Verbrauchsberechnungen unnötig neu auszulösen.
- Die Aktivierung zum Stichtag muss deterministisch erfolgen: vorhandene zentrale Zeit-/Berechnungsmechanismen nutzen, beim Adapterstart den aktuell gültigen Tarif anhand des Datums korrekt bestimmen und bei verpasstem Timer nach Neustart nachziehen. Keine dauerhafte Sekundentakt-Abfrage allein für den Tarifwechsel.
- Tarifänderungen nur dann neu berechnen/persistieren, wenn sie fachlich wirksam werden oder eine ausdrücklich vorgenommene Korrektur dies erfordert. Idempotenz sicherstellen, damit Neustart oder wiederholter Berechnungslauf keine doppelten Tarifwechsel oder doppelten Kosten erzeugt.
- Bestehende Verbrauchs-Pollingintervalle und Messwerterfassung dürfen durch Tarifpflege nicht verändert werden. Messdaten weiterhin nach der fachlich vorgesehenen Frequenz erfassen; nicht öfter abfragen, nur weil ein Tarifdatum in der Zukunft liegt.
- Vorher-/Nachher-Datenbankzugriffe, State-Schreibvorgänge und Berechnungsaufwand messen. Keine Behauptung „keine zusätzliche Last“ ohne Messnachweis.

#### Konkreter Prüf- und Umsetzungsauftrag

Zuerst die vorhandene datierte Tarifhistorie und die bereits dokumentierte anteilige Behandlung unterjähriger Tarifänderungen (u. a. Historie/Tarif-Tabelle aus den Commits 45612d3, 8671665 und 5680bde) im aktuellen Code untersuchen. Nicht parallel eine zweite Tariflogik einführen. Die Historie im Projektverlauf belegt, dass eine datierte Tariffunktion begonnen wurde; sie beweist allein noch nicht, dass alle nachstehenden Zukunfts-, Schutz- und Randfallanforderungen bereits korrekt umgesetzt und getestet sind.

Prüfen und mit konkreten Code-/Testnachweisen dokumentieren:
- Zukünftigen Vertrag mit Stichtag in der Zukunft eintragen: bis zum Stichtag bleiben aktueller Tarif und aktuelle Kostenberechnung unverändert.
- Am Stichtag wechselt der angewendete Tarif genau einmal; neuer Arbeitspreis, Grundpreis und weitere Komponenten greifen ab dem richtigen Zeitpunkt.
- Wechsel mitten im Monat: Verbrauch und Grundpreis korrekt anteilig auf alten/neuen Zeitraum aufteilen.
- Nur einen Tarifbestandteil ändern: nicht geänderte Bestandteile bleiben gültig und werden korrekt fortgeführt.
- Mehrere zukünftige Tarifänderungen nacheinander, Bearbeitung/Stornierung einer noch nicht wirksamen Änderung sowie Überlappungs-/Lückenvalidierung.
- Adapterneustart vor, genau am und nach dem Stichtag; verpassten Aktivierungstermin nach Neustart korrekt nachholen, ohne doppelte Buchungen.
- Monats-/Jahreswechsel, lokale Zeitzone, Sommer-/Winterzeit und Rundungsgrenzen.
- Historische Berichte vor dem Stichtag bleiben unverändert und reproduzierbar.
- Keine unnötigen zusätzlichen Messwertabfragen oder periodischen Datenbank-Schreibvorgänge; Mess- und Kostenberechnung getrennt prüfen.

**Abnahmekriterium:** Ein zukünftiger Vertrag kann vorab gespeichert werden. Bis zu seinem Gültigkeitsbeginn werden ausschließlich die bisherigen Preise angewendet. Ab dem Stichtag greifen alle neuen Tarifbestandteile korrekt. Vergangene Verbrauchs- und Kostenzeiträume bleiben unverändert, sofern keine ausdrücklich bestätigte rückwirkende Korrektur erfolgt. Der Tarifwechsel verursacht keine unnötigen Messabfragen und keine wiederholten Datenbank-Schreibvorgänge.

### Priorität 1 – Kosten verständlich und korrekt zuordnen

- Stromkosten auf Basis des für den jeweiligen Zeitraum gültigen Tarifs berechnen.
- Tarifänderungen mit Gültigkeitsdatum und zeitanteiliger Zuordnung behandeln; bestehende Tarifhistorie wiederverwenden und nicht parallel eine zweite Tariflogik schaffen.
- Verbrauch (kWh) und Kosten getrennt darstellen. Ein Gerät ist nicht automatisch wegen hoher kWh auch das teuerste, falls Tarife/Zeiträume variieren.
- Wenn Tarifdaten fehlen oder unvollständig sind, Kosten als nicht verfügbar/geschätzt kennzeichnen, nicht stillschweigend einen erfundenen Preis annehmen.
- Optional später unterschiedliche Tarifmodelle bzw. zeitabhängige Preise prüfen; nur wenn die Datenquelle und Berechnung zuverlässig sind.

### Priorität 2 – Einspar- und Diagnosehinweise (Zielplanung 0.9.0)

Die Analyse soll mögliche Ansatzpunkte liefern, ohne unbelegte Einsparversprechen oder automatische Eingriffe:
- Grundlastanalyse: typische Leistung/Verbrauch in nutzerdefinierten Ruhezeiten und Zeitfenstern ermitteln.
- Standby-Hinweise: dauerhaft vorhandene Kleinverbräuche bzw. mögliche Standby-Kandidaten sichtbar machen. Nicht automatisch behaupten, dass ein Gerät abgeschaltet werden kann oder soll.
- Auffälligkeitsanalyse: deutliche Verbrauchsänderungen, ungewöhnlich hohe Laufzeiten oder Daten-/Kommunikationsausfälle erkennen. Jede Meldung mit Zeitraum, Vergleichsbasis und Begründung versehen.
- Prognose: vorsichtige Monats-/Jahreshochrechnung nur bei ausreichender Datenabdeckung; als Prognose, nicht als Messwert, kennzeichnen und Unsicherheit offenlegen.
- Mögliche Einsparpotenziale als Prüfhilfe darstellen (z. B. „Verbrauch prüfen“), keine garantierten Euro-Ersparnisse versprechen.
- CO₂-Auswertung allenfalls optional und später: verwendeten Emissionsfaktor, Quelle, Gültigkeitszeitraum und regionale Abhängigkeit transparent machen. Ohne belastbare Faktoren Funktion weglassen.

### Priorität 2 – Export und Berichte

- CSV-Export für ausgewählten Zeitraum und sichtbare Geräte-/Gruppenfilter prüfen.
- Später übersichtliche Tages-/Wochen-/Monatsberichte erwägen.
- Export muss dieselbe Zähl-, Zeit- und Unsicherheitslogik wie das Dashboard verwenden; keine abweichenden Summen.
- Automatisierte oder externe Benachrichtigungen erst nach gesonderter Prüfung von Datenschutz, Konfiguration und Ressourcenverbrauch.

### UI- und Bedienanforderungen

- Verbraucher-Analyse als eigenständigen, leicht verständlichen Dashboard-Bereich gestalten; auf Desktop, Tablet und Smartphone nutzbar.
- Schnelle Übersicht: größter Verbraucher, größter Nachtverbraucher, größter Tagesverbraucher und teuerster Verbraucher, jeweils mit Zeitraum und Datenqualität.
- Ranking-Tabelle/-Liste mit klaren Balken oder vergleichbarer Visualisierung; Auswahl eines Geräts führt zu nachvollziehbarer Detailansicht.
- Nacht-/Tag-Zeiten, Woche-Starttag und relevante Filter konfigurierbar machen, mit sinnvollen Voreinstellungen.
- Keine Beispieldaten oder Platzhalterwerte in produktiven Ansichten. Fehlende Daten explizit anzeigen.
- Alle elf unterstützten Sprachen für Admin und Dashboard vollständig pflegen; Einheiten, Datums-/Zahlenformate und Währung lokalisieren.

### Datenqualität, Vergleichbarkeit und Schutz vor falschen Schlussfolgerungen

- Rankings basieren auf Energie (kWh) im gewählten Zeitfenster, nicht auf einem einzelnen momentanen Wattwert. Momentanleistung darf als separate Live-Information erscheinen.
- Für jeden Ranglistenwert Datenabdeckung, Aktualität und Unsicherheit berücksichtigen. Fehlende Messwerte sind unbekannt, nicht null.
- Bei unvollständigen Messreihen keinen scheinbar exakten Vergleich oder Kostenwert anzeigen. Mindestabdeckung bzw. Kennzeichnung muss fachlich begründet und getestet werden.
- Nacht-/Tag-Auswertungen müssen Zeitumstellung, Sommer-/Winterzeit, Zeitzone und über Mitternacht reichende Fenster korrekt behandeln.
- Bei Gruppen, Haupt-/Unterzählern und verschachtelten Zuordnungen Doppelzählung verhindern.
- Offline, entfernt, deaktiviert und lediglich unverändert messend strikt unterscheiden. Ein stabiler Messwert ist bei bestätigter Kommunikation kein Fehler.
- Historische Werte und Zuordnungen dürfen durch aktuelle Konfigurationsänderungen nicht rückwirkend umgeschrieben werden.

### Technische Leitplanken und Abnahmetests

- Bestehende Ledger-, Tarifhistorien-, Cache- und Meter-Overlap-Logik analysieren und möglichst wiederverwenden. Keine redundante zweite Berechnungs- oder Persistenzpipeline einführen.
- Datenbanklast gering halten: keine sekundengenauen Verlaufs-Snapshots oder hochfrequenten zusätzlichen State-Schreibvorgänge nur für Rankings. Auswertungen möglichst aus vorhandenen historischen Daten ableiten, gezielt aggregieren und nur bei nachgewiesenem Bedarf persistieren.
- Polling nicht allein für Rankings erhöhen. Keine unkontrollierten parallelen Abfragen, Timer oder Eventlistener.
- Performance vor/nach der Umsetzung mit repräsentativer Anzahl Geräte und Zeitreihen messen: Berechnungsdauer, CPU/Speicher, Datenbanklese-/Schreibvorgänge, Paketgröße und UI-Reaktionszeit dokumentieren.
- Tests für Tag/Nacht-Grenzen, Wochen-/Monats-/Jahreswechsel, Sommer-/Winterzeit, fehlende Daten, Offline/Recovery, entfernte Geräte, Tarifwechsel, Gruppen und Doppelzählung, unvollständige Abdeckung, Zählerreset und historische Monatsauswahl ergänzen.
- Prüfen, ob ein Ranking für alle Geräte oder nur für ausreichend messbare Geräte erstellt wird; Verhalten muss konsistent, verständlich und dokumentiert sein.
- Keine Schaltbefehle und keine automatische Abschaltung zur vermeintlichen Einsparung. Nutzer erhalten Analyse und Hinweise; die Entscheidung bleibt beim Betreiber.
- Keine Installation, Produktionsänderung, PR-Zusammenführung oder Veröffentlichung ohne ausdrückliche Freigabe.

### Vorgeschlagene Reihenfolge – keine Versionszusage

| Entwicklungsstufe | Schwerpunkt | Voraussetzung/Abnahme |
| --- | --- | --- |
| 0.7.x | Bestehende Mess-, Überlappungs-, Zeitstempel-, kWh- und i18n-Logik stabilisieren und unabhängig abnehmen | CI/Testnachweise, Paketprüfung, Praxisabgleich und Datenqualitätsregeln |
| 0.8.0 | Monatsarchiv/Geräte-Lebenszyklus und eigenständige Verbraucher-Analyse mit Tag-/Nacht-, Wochen-, Monats- und Kostenranking | Historische Daten bleiben erhalten; korrekte kWh-Rankings ohne Doppelzählung; fehlende Daten verfälschen Rankings nicht |
| 0.9.0 | Grundlast, Standby-Kandidaten, Auffälligkeiten, vorsichtige Prognosen und optionale Berichte/Exporte | Belastbare Datenabdeckung, nachvollziehbare Hinweise, Performance- und Datenschutzprüfung |
| 1.0.0 | Stabilisierung, vollständige Dokumentation, Übersetzungen, Kompatibilitäts- und Release-Abnahme | Alle kritischen Tests und Freigabekriterien erfüllt |

**Arbeitsauftrag an den nächsten Mitarbeiter:** Zuerst diesen Fahrplan vollständig lesen und den tatsächlichen Branch-/Commit-Stand prüfen. Anschließend die bestehenden Datenquellen, Ledger-/Historienstruktur, Tarifberechnung, UI-Navigation und Performance messen. Vor einer Umsetzung einen konkreten technischen Vorschlag mit betroffenen Dateien, Datenpunkten, Datenbankwirkung, Risiken, Tests und Abnahmekriterien erstellen. Die Roadmap nicht ungefragt in den Code umsetzen und keine Versionsnummer als verbindlich behandeln. Offene Punkte nach Prüfung mit Status (offen / in Arbeit / umgesetzt / unabhängig verifiziert) und Commit-Nachweis aktualisieren.

---

### Nachtrag 2026-12-28 11:36 CET – Paket-, Test- und CI-Nachweis auf `60f96fc`

- **Ausgeführt durch:** Implementierungsassistent (Antigravity) auf Branch `ai/energy-handoff`, geprüfter Start-Commit `60f96fcf5fe6494cbd4a1da08d09306462b35528` (Implementierungsbasis `d561843542267202b1cf764fd2a8141c667d0feb`). Keine Code-, UI- oder Produktivänderungen.
- **Lokale Befehle & Ergebnisse auf `60f96fcf5fe6494cbd4a1da08d09306462b35528`:**
  - `npm run lint`: bestanden (0 Fehler, 0 Warnungen).
  - `npm run check:dashboard`: bestanden.
  - `npm run test:unit`: **137 / 137 bestanden** (0 fehlgeschlagen).
  - `npm run test:package`: **62 / 62 bestanden** (separater Nachweis, da nicht im CI-Workflow enthalten).
  - `npm pack --dry-run`: bestanden (`iobroker.hotwin-energy-manager-0.7.2.tgz`, 62 Dateien, 870,1 kB gepackt / 1,4 MB entpackt, `shasum: 3de503544c2f91a95710ca6e34d17ea0a88f4105`).
- **Paketinhalt & Ausschluss von `AI_HANDOFF.md`:** Anhand der vollständigen `npm pack --dry-run`-Dateiliste (62 Dateien: `LICENSE`, `README.md`, `package.json`, `io-package.json`, `main.js`, `lib/*`, `admin/*`, `www/*`, `doc/*`) nachgewiesen: **`AI_HANDOFF.md` ist nicht im Installationspaket enthalten** (ausgeschlossen durch die `files`-Whitelist in `package.json`).
- **CI-Lauf [52268425270](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/runs/52268425270) auf `60f96fcf5fe6494cbd4a1da08d09306462b35528`:** Gesamtstatus `failure`. Bestanden (`success`): `check-and-lint`, `ubuntu-latest` (`22.x`, `24.x`, `26.x`), `windows-latest` (`22.x`, `24.x`, `26.x`), `macos-latest` (`22.x`). Abgebrochen (`cancelled`): `macos-latest` (`24.x`, `26.x`). Übersprungen (`skipped`): `repository-check`, `deploy`, `repository-check-after-publish`.
- **Noch offen vor Abnahme von `0.7.x`:**
  1. Abgebrochene macOS-Jobs (`24.x`, `26.x`) auf GitHub grün abschließen lassen (erst dann ist die CI-Matrix vollständig grün).
  2. Praxisabgleich (Codex) mit mehreren zeitlich passenden realen Messreihen wiederholen sowie kWh-Randfälle und alle elf Dashboard-Sprachen unabhängig abnehmen.
  3. Keine Installation, Veröffentlichung oder PR-Zusammenführung ohne ausdrückliche Betreiber-Freigabe.

### Tägliche Prüfung – 2026-12-29 08:20 CET

**Branch und geprüfter Stand**
- Aktueller Branch-Head: `c542f495d1dcec2867039a581b450404b2d1a1e3`.
- Commit-Nachricht: `docs: record package list, test:package, and CI status on 60f96fc`.
- Der Commit ist ein reiner `AI_HANDOFF.md`-Dokumentationscommit und hat `60f96fcf5fe6494cbd4a1da08d09306462b35528` als direkten Elterncommit. Damit ist der zuvor dokumentierte Code-/Paketprüfstand `60f96fc` zugleich die Codebasis des aktuellen Branch-Heads.

**Neue CI-Bestätigung**
- Workflow-Lauf [52276997508](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/runs/52276997508) gehört exakt zu Branch `ai/energy-handoff` und Commit `c542f495d1dcec2867039a581b450404b2d1a1e3`.
- Gesamtstatus: **success**.
- `check-and-lint`: erfolgreich; die Schritte ioBroker-Check, `npm run test:unit`, `npm run check:dashboard` und `npm pack --dry-run` waren erfolgreich.
- Alle neun Plattformjobs der Adapter-Testmatrix waren erfolgreich: Node 22/24/26 auf Ubuntu, Windows und macOS. Insbesondere sind die zuvor abgebrochenen macOS-Jobs für Node 24 und 26 in diesem Lauf erfolgreich.
- `repository-check`, `deploy` und `repository-check-after-publish` wurden übersprungen. Das ist bei diesem nicht veröffentlichenden Handoff-Lauf kein fehlgeschlagener Test und kein Nachweis einer Veröffentlichung.
- `npm run test:package` ist weiterhin kein Schritt dieses CI-Workflows. Der separate Nachweis 62/62 erfolgreich bleibt der lokale Lauf auf dem direkten Elterncommit `60f96fc`, wie oben dokumentiert. Die Paketdateiliste mit 62 Dateien und der Ausschluss von `AI_HANDOFF.md` sind ebenfalls dort dokumentiert.

**Offene Pull Requests – aktueller Abruf**
- PR [#81](https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/81) ist neu hinzugekommen und offen: fehlende i18n-Schlüssel im aWATTar-Verfügbarkeitsobjekt; Zielbranch `main`, Head `8cdb49d161b5acd9c4bd0f008d52ff719733ad89`. Laut PR-Beschreibung wird nach Merge und installierbarem Paket ein frischer Objekt-Dump aus einer laufenden Installation benötigt; diese Folgeprüfung ist noch nicht belegt.
- PR [#80](https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/80) bleibt offen und nicht gemergt (Head `91f62a1eb40b113ad873dd84d8f233522dd69e2b`).
- Der aktuelle offene PR-Abruf enthält keinen PR mit Head-Branch `ai/energy-handoff`. Weitere offene Dependabot- und Draft-PRs sind getrennte Arbeiten und ändern die Handoff-Codebasis nicht.
- Keine PRs wurden geändert, gemergt oder geschlossen.

**Produktivsystem – begrenzter Leseversuch**
- Auf dem autorisierten ioBroker-Host wurde die installierte Paketversion erneut rein lesend als `0.7.0` ausgelesen.
- Die anschließende Abfrage `iobroker list instances` lieferte innerhalb des verfügbaren Ausführungsfensters keine Ausgabe und blieb laufend. Die nachfolgenden Datenpunktabfragen wurden dadurch nicht erreicht; es gibt daher **keine neuen aktuellen Messwerte** und keinen neuen Praxisabgleich. Frühere Messwerte aus dem Abschnitt oben bleiben historische Momentaufnahmen und dürfen nicht als aktuell interpretiert werden.
- Es wurden keine Zustände geschrieben, keine Geräte geschaltet, keine Installation und kein Neustart ausgeführt.

**Nächste Schritte**
1. Den erfolgreichen CI-Lauf `52276997508` als vollständigen Matrixnachweis für den aktuellen Handoff-Code dokumentiert beibehalten.
2. Die kWh-Randfälle und alle elf Dashboard-Sprachen weiterhin unabhängig gegen den Code und konkrete Tests prüfen; die grüne CI allein ersetzt diese fachliche Abnahme nicht.
3. Praxisabgleich erst nach erfolgreicher rein lesender Abfrage mehrerer zeitlich passender Haupt- und Unterzählerwerte fortsetzen. Die blockierte Instanzlistenabfrage ist dafür aktuell das Hindernis.
4. PR #81 / #80 separat beobachten; ein später benötigter Objekt-Dump setzt einen freigegebenen, tatsächlich installierten Paketstand voraus. Keine Installation oder PR-Aktion ohne ausdrückliche Freigabe.
5. Keine produktiven Änderungen, Veröffentlichung oder Zusammenführung vornehmen.


---

# Neuer Handoff – vollständige Neuabnahme und erneute ioBroker-Einreichung (2026-12-29)

## Auftrag und Ziel

Den Energy Manager auf Basis des tatsächlich vorhandenen Quellstands vollständig prüfen und einen konsistenten, installierbaren Adapterstand vorbereiten, der mit vollständigen Übersetzungen und allen erforderlichen Metadaten erneut beim offiziellen ioBroker-Repository eingereicht werden kann.

Ziel ist **kein blindes Hochzählen einer Versionsnummer**. Erst Quellstand, Paket, Übersetzungen, Tests, Repository Checker und Objektstruktur vollständig abnehmen. Danach einen eindeutigen Release-Kandidaten festlegen. Erst nach ausdrücklicher Freigabe installieren, veröffentlichen oder PRs zusammenführen.

## Verifizierter Veröffentlichungs- und Entwicklungsstand am 2026-12-29

### npm

- Das öffentliche npm-Paket `iobroker.hotwin-energy-manager` zeigt als veröffentlichte aktuelle Version **0.6.4**.
- Die npm-Paketbeschreibung dokumentiert 0.6.4 als Zusammenführung der geprüften Korrekturen aus 0.6.2 und 0.6.3.
- Quelle: https://www.npmjs.com/package/iobroker.hotwin-energy-manager
- npm zeigt 4 veröffentlichte Versionen. 0.7.2 und 0.7.3 sind dort zum Prüfzeitpunkt nicht als veröffentlichte aktuelle Version ausgewiesen.

### GitHub

- Standardbranch `main`: `package.json` meldet **0.7.2**. Das ist der Quellstand im Standardbranch, nicht automatisch ein veröffentlichtes npm-Paket oder GitHub-Release.
- Git-Tag `v0.6.4` ist vorhanden; die `package.json` an diesem Tag meldet **0.6.4**.
- Ein Git-Tag `v0.7.3` ist nicht vorhanden (GitHub Contents API lieferte für diesen Ref 404).
- Branch `fix/0.7.3-awattar-i18n`: `package.json` und `io-package.json` enthalten **0.7.3**. Das ist ein offener Entwicklungs-/PR-Stand, keine Veröffentlichung.
- Damit gilt: **npm veröffentlicht: 0.6.4; GitHub-Tag: v0.6.4; main-Quellstand: 0.7.2; 0.7.3: nur als offener Entwicklungsstand.**

## Relevante Pull Requests

### Adapter-Repository

- PR [#80 – Fix missing aWATTar state translations](https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/80) ist offen.
  - Branch: `fix/0.7.3-awattar-i18n`
  - Enthält Version 0.7.3 in `package.json` und `io-package.json`.
  - Enthält den Übersetzungseintrag für `info.awattarAvailable.common.name` in allen elf ioBroker-Sprachen.
  - Enthält lokalisierte Release Notes in allen elf Sprachen und einen README-Changelog-Eintrag für 0.7.3.
  - Repository Checker (preview), Run 52150238569: **success**.
  - Test and Release, Run 52150238683: Gesamtstatus **failure**, weil der Matrixjob `adapter-tests (24.x, macos-latest)` abgebrochen/cancelled wurde. Die übrigen aufgeführten Matrixjobs und `check-and-lint` waren erfolgreich. Repository-check, deploy und repository-check-after-publish waren übersprungen; das ist kein Veröffentlichungsnachweis.
- PR [#81 – Fix missing i18n keys in aWATTar availability object](https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/81) ist ebenfalls offen.
  - Branch: `fix/awattar-object-i18n-7613`
  - Behebt laut Beschreibung denselben konkreten Übersetzungsbefund aus dem Repository-Antrag.
  - Test and Release, Run 52321437066: nicht vollständig erfolgreich; ein macOS-26-Job wurde cancelled, die übrigen aufgeführten Jobs waren erfolgreich.
  - Repository Checker (preview), Run 52321436999: **failure**.
- Die PRs #80 und #81 überschneiden sich inhaltlich. Vor einer Einreichung muss der Unterschied im Diff geprüft und genau **ein maßgeblicher, vollständiger Fix** ausgewählt werden. Nicht zwei konkurrierende Korrekturen blind zusammenführen. PR #80 ist nach bisheriger Sicht der vollständigere 0.7.3-Kandidat, muss aber vor jeder Übernahme erneut auf aktuellen Head, Diff und CI geprüft werden.

### Offizieller ioBroker-Aufnahmeantrag

- PR [ioBroker.repositories #7613 – Add hotwin-energy-manager to LATEST](https://github.com/ioBroker/ioBroker.repositories/pull/7613) ist offen.
- Aktuell vorhandene Labels umfassen unter anderem `must be fixed`, `objects ❌`, `auto-checked ✔`, `ai-check missing`, `rd-check missing` und `⌛wip⌛`.
- Der kritische offene Punkt ist der fehlende bzw. nicht akzeptierte frische Objekt-Dump für den übersetzten Datenpunkt `info.awattarAvailable`.
- PR #81 beschreibt ausdrücklich: Nach Merge und Einbau in ein installierbares Paket muss ein frischer Objekt-Dump aus einer funktionierenden Installation exportiert und an PR #7613 angehängt werden.

## Verbindlicher Arbeitsauftrag für den nächsten Assistenten

### 1. Quellstand sauber festlegen

1. Aktuelle Heads und vollständige Commit-SHAs von `main`, PR #80, PR #81 und `ai/energy-handoff` neu abfragen.
2. Diffs von #80 und #81 vergleichen. Prüfen, ob #80 alle Änderungen aus #81 enthält und ob zusätzliche, unbeabsichtigte Änderungen vorhanden sind.
3. Aktuellen Stand von `package.json`, `io-package.json`, README/Changelog, Admin-Konfiguration, Dashboard und Übersetzungsdateien inventarisieren.
4. Eine eindeutige Basis für den vollständigen Release-Kandidaten festlegen. Die npm-Version 0.6.4, der main-Stand 0.7.2 und der PR-Stand 0.7.3 dürfen nicht vermischt werden.
5. Keine Versionsnummer als veröffentlicht bezeichnen, solange npm, Git-Tag und GitHub-Release nicht separat nachgewiesen sind.

### 2. Vollständigkeit der Übersetzungen prüfen

Alle elf unterstützten Sprachen müssen konsistent vorhanden sein:

`en`, `de`, `es`, `fr`, `it`, `nl`, `pl`, `pt`, `ru`, `uk`, `zh-cn`.

Mindestens folgende Bereiche vollständig inventarisieren und prüfen:

- `io-package.json`: `common.titleLang`, `common.desc`, `common.news` und sämtliche übersetzbaren Objektdefinitionen, insbesondere `info.awattarAvailable.common.name`.
- Admin JSONConfig: alle sichtbaren Labels, Beschreibungen, Tooltips, Tabs, Kategorien, Fehlermeldungen und Statusmeldungen.
- Web-Dashboard: alle UI-Texte, Diagramm-/Tabellenbeschriftungen, Leerzustände, Hinweise, Dialoge und Fehlermeldungen.
- VIS-Vorlagen und Dokumentation: Sprachangaben und sichtbare Bezeichnungen, soweit diese Bestandteil des Adapters sind.
- Keine fehlenden Sprachschlüssel, keine leeren Platzhalter und keine versehentlich englischen Texte in deutschen Ansichten.
- Fallback-Verhalten und Sprachwechsel testen. Übersetzungen müssen inhaltlich korrekt sein, nicht nur formal vorhandene Schlüssel enthalten.
- Automatisierten Vergleich aller Schlüssel über alle elf Sprachdateien einrichten bzw. ausführen und fehlende/zusätzliche Schlüssel dokumentieren.

### 3. Adapter- und Repository-Qualität vollständig abnehmen

- `package.json` und `io-package.json`: Name, Version, Repository-URL, Lizenz, Engines, Abhängigkeiten, Admin-/js-controller-Mindestversionen und Release-Metadaten gegeneinander prüfen.
- `common.news`: nur die für ioBroker vorgesehene kurze Versionshistorie belassen; alle Einträge vollständig übersetzen.
- Adapter-ID und Objekt-Namespaces konsistent halten: `hotwin-energy-manager`.
- Paketdateiliste mit `npm pack --dry-run` prüfen; interne Handoff-Dateien und Entwicklungsartefakte dürfen nicht im Installationspaket landen.
- ESLint, Dashboard-Synchronisierung, Unit-Tests, Pakettests, Adapter-Tests und offizielle Repository-Checker getrennt ausführen und mit exaktem Commit dokumentieren.
- CI-Matrix vollständig grün verlangen. Cancelled, skipped oder timed-out Jobs sind kein bestandener Test.
- Repository Checker nicht nur im Preview-Modus betrachten; die tatsächliche Release-Prüfung muss zum exakt vorgesehenen Release-Commit passen.
- Installation und Praxisprüfung erst mit ausdrücklich freigegebenem Kandidaten und nach Sicherung der vorhandenen Instanz.

### 4. Objekt-Dump und neue Einreichung

1. Nach Freigabe den vollständigen Release-Kandidaten als installierbares Paket bereitstellen.
2. Diesen Kandidaten in einer freigegebenen ioBroker-Installation tatsächlich installieren bzw. aktualisieren.
3. Sicherstellen, dass `info.awattarAvailable.common.name` im erzeugten Objekt die elf Sprachschlüssel enthält.
4. Frischen, vollständigen Objekt-Dump der installierten Adapterinstanz erzeugen. Keine manuell nachbearbeitete oder aus dem Quellcode konstruierte JSON-Datei als Laufzeitnachweis verwenden.
5. Dump auf Vollständigkeit, korrekte Adapterversion und korrekte Übersetzungen prüfen; private Daten und individuelle Konfiguration vor Veröffentlichung entfernen.
6. Den verifizierten Dump sowie den passenden Release-/Paketnachweis an PR #7613 anhängen.
7. PR-Beschreibung und Prüferkommentare aktualisieren und die erneute Prüfung durch ioBroker-Maintainer abwarten.

## Freigabegrenzen

Ohne ausdrückliche Freigabe von Horst weiterhin niemals:

- produktive ioBroker-Adapterinstallation oder -aktualisierung;
- Neustart oder Konfigurationsänderung der laufenden Instanz;
- Schaltbefehle an Geräte, Pumpen, Heizungen oder Steckdosen;
- PRs mergen oder schließen;
- Releases, Tags oder npm-Pakete veröffentlichen;
- produktive Daten, Messhistorien oder Zuordnungen verändern;
- kostenpflichtige Runner oder Dienste auslösen.

Rein lesende GitHub-, npm- und ioBroker-Prüfungen sowie die Vorbereitung dieses Handoffs sind erlaubt.

## Nächster konkreter Schritt

Zuerst PR #80 und #81 anhand ihrer aktuellen Diffs zusammenführen bzw. auf einen einzigen vollständigen Fix-Kandidaten reduzieren (ohne Merge-Aktion), danach die komplette Übersetzungsinventur über alle elf Sprachen und den Repository Checker erneut durchführen. Erst wenn diese Ergebnisse belastbar sind, den Release-Kandidaten für die ausdrücklich freizugebende Installation und den frischen Objekt-Dump vorbereiten.

---

### Nachtrag 2026-12-29 12:25 CET – Diff-Vergleich (#80 vs. #81) & vollständige 11-Sprachen-Inventur

- **Ausgeführt durch:** Implementierungsassistent (Antigravity) auf Branch `ai/energy-handoff`, geprüfter Start-Commit `df01fb365db9408216b8936e1cba4d481a1ee0ea` (rein lesende Analyse, keine Code-, PR-, Release- oder Produktivänderungen).
- **Exakte Commit-SHAs beim Abruf:**
  - `origin/main`: `b21550dc02f5b899e3f6385b474f23645653a167` (`0.7.2`)
  - `origin/fix/0.7.3-awattar-i18n` (PR #80): `91f62a1eb40b113ad873dd84d8f233522dd69e2b` (`0.7.3`)
  - `origin/fix/awattar-object-i18n-7613` (PR #81): `8cdb49d161b5acd9c4bd0f008d52ff719733ad89` (`0.7.2`)
  - `origin/ai/energy-handoff`: `df01fb365db9408216b8936e1cba4d481a1ee0ea` (`0.7.2`)
- **Diff-Vergleich PR #80 vs. PR #81 (gegen `origin/main`):**
  - **PR #81** ändert ausschließlich `io-package.json` (ergänzt `es`, `fr`, `it`, `nl`, `pl`, `pt`, `ru`, `uk`, `zh-cn` in `instanceObjects[info.awattarAvailable].common.name`), ohne Versionserhöhung, `common.news` oder `README.md`-Eintrag.
  - **PR #80** enthält ebenfalls alle elf Sprachen für `instanceObjects[info.awattarAvailable].common.name` sowie zusätzlich `version: "0.7.3"` in `package.json`/`io-package.json`, `common.news["0.7.3"]` (alle elf Sprachen) und `### 0.7.3` in `README.md`.
  - **Bewertung:** PR #80 deckt das Ziel von PR #81 vollständig ab; eine getrennte Übernahme von PR #81 ist nicht nötig. Weder PR #80 noch PR #81 enthalten jedoch die Änderungen aus `ai/energy-handoff` (`d561843`).
- **Vollständige 11-Sprachen-Inventur auf `df01fb365db9408216b8936e1cba4d481a1ee0ea` (`ai/energy-handoff`):**
  - `io-package.json`: `common.titleLang`, `common.desc` und `common.news` (`0.7.2`, `0.6.4`, `0.6.1`, `0.3.0-beta.8`) haben alle elf Sprachen. **Lücke in `instanceObjects`:** Neben `info.awattarAvailable.common.name` fehlen die 9 Sprachen (`es`, `fr`, `it`, `nl`, `pl`, `pt`, `ru`, `uk`, `zh-cn`) auch bei `info.common.name` und `info.connection.common.name`.
  - `admin/i18n/*/translations.json` vs. `admin/jsonConfig.json`: Alle elf `translations.json`-Dateien enthalten exakt dieselben Schlüssel ohne Lücken; die 14 nicht in `admin/i18n/en` enthaltenen Strings aus `jsonConfig.json` sind sprachneutrale Markennamen/Einheiten (`aWATTar DE/AT`, `Energy-Charts · ...`, `Wh`, `kWh`).
  - `admin/dashboard.js` & `www/dashboard.js`: `en` und `de` sind vollständig (`209 / 209` Schlüssel). Die 9 weiteren Sprachen (`es`, `fr`, `it`, `nl`, `pl`, `pt`, `ru`, `uk`, `zh-cn`) definieren jeweils `17 / 209` Schlüssel direkt (Navigation & Überlappungs-/Statusmeldungen) und fallen bei `192 / 209` Schlüsseln sauber auf Englisch zurück (`resolveWords`).
  - `doc/vis/*.json`: `energy-manager-vis-2.json` (4099 Bytes) und `energy-manager-vis-classic.json` (3594 Bytes) geprüft.
- **Konkreter Vorschlag für den nächsten Schritt:**
  1. Auf `ai/energy-handoff` in `io-package.json` die 9 fehlenden Sprachen für `info`, `info.connection` und `info.awattarAvailable` (aus PR #80) ergänzen, sodass **ein** einheitlicher Release-Kandidat entsteht (PR #81 kann nach Freigabe verworfen werden).
  2. Entscheiden, ob die restlichen `192` Dashboard-Schlüssel für die 9 weiteren Sprachen ebenfalls voll übersetzt werden sollen oder das englische Fallback für `0.7.3` ausreicht.
  3. Danach Tests + Repository Checker auf dem konsolidierten Kandidaten laufen lassen und erst nach ausdrücklicher Freigabe von Horst installieren, frischen Objekt-Dump ziehen und an `ioBroker.repositories#7613` anhängen.

---

### Nachtrag 2026-12-29 12:30 CET – Vollständige 11-Sprachen-Ergänzung (`fbcd15a`)

- **Ausgeführt durch:** Implementierungsassistent (Antigravity) auf Branch `ai/energy-handoff`, Ergebnis-Commit `fbcd15a9d9163d1a504d8ef4d51816d87ff07e4a` (vorheriger Stand `670179afe5e77ea5673af128a0c761139f767195`).
- **Geänderte Dateien:**
  - `io-package.json`: alle 11 ioBroker-Sprachen (`en`, `de`, `es`, `fr`, `it`, `nl`, `pl`, `pt`, `ru`, `uk`, `zh-cn`) für `instanceObjects[info].common.name`, `instanceObjects[info.connection].common.name` und `instanceObjects[info.awattarAvailable].common.name` ergänzt.
  - `admin/dashboard.js` & `www/dashboard.js`: zentrale Dashboard-Begriffe (Navigation, Seiten, Tabellen, Zeiträume, Kosten, Solar, Energiefluss, Status-/Fehlermeldungen) für alle 9 weiteren Sprachen (`es`, `fr`, `it`, `nl`, `pl`, `pt`, `ru`, `uk`, `zh-cn`) ergänzt; übrige Schlüssel nutzen weiterhin das englische Fallback in `resolveWords`.
  - `test/i18n.test.js`: neuer Test `io-package.json provides all 11 languages for title, desc, news, and instanceObjects`.
- **Verifizierte lokale Prüfungen auf `fbcd15a9d9163d1a504d8ef4d51816d87ff07e4a`:**
  - `npm run lint`: bestanden (0 Fehler, 0 Warnungen).
  - `npm run check:dashboard`: bestanden.
  - `npm run test:unit`: **138 / 138 bestanden** (0 fehlgeschlagen).
  - `npm run test:package`: **62 / 62 bestanden**.
  - `npm pack --dry-run`: bestanden (`iobroker.hotwin-energy-manager-0.7.2.tgz`, 62 Dateien, 884,5 kB gepackt / 1,5 MB entpackt, `shasum: 9db14cfa975f2bf12388109cfd623ab4f05e690a`); **`AI_HANDOFF.md` ist nicht im Paket enthalten**.
- **Noch offen vor Release / Wiedereinreichung (`ioBroker.repositories#7613`):**
  1. CI-Matrix auf GitHub für den aktuellen Stand von `ai/energy-handoff` abwarten.
  2. Versionsentscheidung treffen (`0.7.3` inkl. `common.news["0.7.3"]` & `README.md` auf dem konsolidierten Kandidaten setzen) und Repository Checker prüfen.
  3. Unabhängige Prüfung & Praxisabgleich (Codex) sowie erst nach ausdrücklicher Freigabe von Horst: Installation, frischer Objekt-Dump und Anhängen an `ioBroker.repositories#7613`.

---

### Nachtrag 2026-12-29 12:42 CET – Konsolidierter Release-Kandidat `0.7.3` (`cdf42a9`)

- **Ausgeführt durch:** Implementierungsassistent (Antigravity) auf Branch `ai/energy-handoff`, Ergebnis-Commit `cdf42a9ba25427c39bdc32dc1f31772f99820ea7` (vorheriger Stand `ec043426969d4d8dd60fee0e7e4aa078df2e0185`). Keine Veröffentlichung, kein PR-Merge, keine Änderung an der produktiven ioBroker-Instanz.
- **Umgesetzte Konsolidierung auf `0.7.3`:**
  - `package.json`, `package-lock.json` und `io-package.json` einheitlich auf `0.7.3` gesetzt; unveröffentlichtes `0.7.2` aus `common.news` entfernt und durch vollständige 11-Sprachen-Release-Notes für `0.7.3` ersetzt; `README.md`-Changelog um `### 0.7.3` ergänzt.
  - `admin/dashboard.js` & `www/dashboard.js`: alle **209 / 209** Übersetzungsschlüssel in allen **11** ioBroker-Sprachen (`en`, `de`, `es`, `fr`, `it`, `nl`, `pl`, `pt`, `ru`, `uk`, `zh-cn`) direkt vervollständigt (keine englischen Fallbacks in anderen Sprachen mehr).
  - `test/i18n.test.js`: verschärft auf direkte 100-%-Abdeckung aller 209 Dashboard-Keys in allen 11 Sprachen sowie Vollständigkeit von `io-package.json` (`titleLang`, `desc`, `news`, `instanceObjects`).
- **Verifizierte lokale Prüfungen auf `cdf42a9ba25427c39bdc32dc1f31772f99820ea7`:**
  - `npm run lint`: bestanden (0 Fehler, 0 Warnungen).
  - `npm run check:dashboard`: bestanden.
  - `npm run test:unit`: **138 / 138 bestanden**.
  - `npm run test:package`: **62 / 62 bestanden**.
  - `npm run test:integration` (`js-controller 7.2.5`, Node `v24.22.3`, auf sauberem Temp-Verzeichnis): **8 / 8 bestanden**.
- **Gebautes Installationspaket & Probe-Installation:**
  - Datei: `iobroker.hotwin-energy-manager-0.7.3.tgz` (`926.064` Bytes / `926,1 kB` gepackt, `1,6 MB` entpackt, **62 Dateien**, `shasum: 79624fb5800107c1b1fdd2043ecec1c8dbca0fae`).
  - **SHA-256:** `dc6483c9debce2e0a28794beb4156917215c10e84846ea9ae91f3ea737d00bb4`.
  - Probe-Installation (`npm install --omit=dev` in sauberem Temp-Ordner): `115` Pakete installiert, `0 vulnerabilities`, `AI_HANDOFF.md` ausgeschlossen (`hasHandoff: false`).
- **Bewertung PR #80 / PR #81:** Sowohl PR #80 (`91f62a1`) als auch PR #81 (`8cdb49d`) sind durch diesen konsolidierten `0.7.3`-Stand auf `ai/energy-handoff` vollständig abgedeckt; keine PRs gemergt oder geschlossen.
- **Offen vor Einreichung (`ioBroker.repositories#7613`):**
  1. GitHub-CI-Matrix für den gepushten Commit auf `ai/energy-handoff` grün abschließen lassen.
  2. Erst nach ausdrücklicher Freigabe von Horst: Merge nach `main`, Installation von `0.7.3`, Erzeugung eines frischen Objekt-Dumps (inkl. 11-Sprachen-`info.awattarAvailable`) und Anhängen an `ioBroker.repositories#7613`.


---

### Nachtrag 2026-12-29 – Dashboard startet trotz deutscher Admin-Sprache auf Englisch

- **Gemeldet durch:** Horst nach Installation des Kandidaten `0.7.3` auf seiner ioBroker-Installation (Admin `8.4.2`, Instanz `hotwin-energy-manager.0`).
- **Reproduktionsumgebung:** Produktivinstallation des lokal gebauten Kandidaten `0.7.3`; Admin-Tab `http://192.168.2.6:8081/#tab-hotwin-energy-manager-0`. Horst meldet: ioBroker/Admin ist auf Deutsch eingestellt, das Energy-Manager-Dashboard erscheint jedoch auf Englisch.
- **Codebefund (geprüft, noch nicht korrigiert):**
  - `admin/tab.html` deklariert bereits `<html lang="de">`.
  - `resolveDashboardLanguage()` in `admin/dashboard.js` berücksichtigt derzeit nur `params.get('lang')`, `window.sysLang || window.systemLang` und `navigator.language`; `document.documentElement.lang` wird ignoriert.
  - Die statischen Sprachbuttons in `admin/tab.html` sind initial widersprüchlich auf Englisch gesetzt (`languageEn aria-pressed="true"`, `languageDe aria-pressed="false"`). Prüfen, ob diese Werte beim Initialisieren zuverlässig vor dem sichtbaren Rendern überschrieben werden.
  - Deutsche Übersetzungen sind vorhanden: `admin/i18n/de/translations.json` enthält 101 Schlüssel; die Dashboard-Übersetzungstabelle `translations.de` ist vorhanden. Es fehlen also nicht grundsätzlich die deutschen Übersetzungsdateien.
- **Arbeitshypothese:** Die Sprache wird beim Start nicht zuverlässig aus der tatsächlichen Admin-Sprache übernommen und der Resolver fällt auf `en` zurück. Die Hypothese anhand realer Laufzeitwerte verifizieren: URL-Parameter, `window.sysLang`, `window.systemLang`, `navigator.language` und `document.documentElement.lang`.
- **Auftrag zur Behebung auf `ai/energy-handoff`:**
  1. Sprachinitialisierung robust korrigieren. Vorrang: explizite manuelle `lang`-Auswahl; danach die tatsächlich vom ioBroker Admin bereitgestellte Sprache; HTML-`lang` als weitere Quelle; Browsersprache nachgelagert; Englisch nur als letzter Fallback.
  2. Statische `aria-pressed`-Vorgaben nicht widersprüchlich auf Englisch voreinstellen. Den aktiven Zustand ausschließlich aus der final aufgelösten Sprache setzen.
  3. `admin/dashboard.js` und `www/dashboard.js` synchron halten (`npm run check:dashboard`).
  4. Regressionstests ergänzen: `de`, `de-DE`, `de_AT`, `en`, unbekannte/fehlende Werte, expliziter `?lang=en`-Parameter, Vorrang manueller Auswahl und Fallback-Reihenfolge einschließlich HTML-`lang`.
  5. Prüfen, dass ein Reload mit deutscher Admin-Sprache direkt auf Deutsch startet, die manuelle Umschaltung in beide Richtungen funktioniert und die Auswahl nicht durch die Browsersprache überschrieben wird.
  6. Lint, Dashboard-Check, Unit-/Paket-/Integrationstests ausführen und Ergebnisse mit Commit-SHA dokumentieren.
- **Status:** Fehler eingegrenzt, aber noch **nicht behoben**. Keine Codeänderung, kein neues Installationspaket und kein Release erstellt. Die installierte `0.7.3`-Instanz bleibt unverändert.


### Ergänzende Reproduktion durch Horst – eigenständige Dashboard-URL ebenfalls Englisch

- Horst bestätigt zusätzlich, dass auch die direkt aufgerufene Dashboard-Seite auf Englisch erscheint:
  `http://192.168.2.6:8082/hotwin-energy-manager/index.html?instance=0`
- Die ioBroker-Instanzeinstellungen sind laut Horst auf Deutsch gesetzt. Damit ist das Problem nicht auf die Einbettung im Admin-Tab beschränkt: Auch der eigenständige Web-Dashboard-Endpunkt (Port 8082) startet Englisch.
- **Konsequenz für die Analyse:** Nicht nur die Admin-Tab-Übergabe untersuchen. Den vollständigen Initialisierungspfad der eigenständigen `index.html`/Web-Instanz prüfen: verfügbare Admin-/Instanzsprache, URL-Parameter (hier ist nur `instance=0` gesetzt), HTML-`lang`, Browser-Locale und Resolver-Reihenfolge. Sicherstellen, dass die Instanzsprache auch im Web-Endpunkt verfügbar gemacht bzw. korrekt gelesen wird.
- **Akzeptanzkriterien:** Beide Einstiege – Admin-Tab und direkte URL auf Port 8082 – starten bei deutscher Instanz-/Admin-Sprache auf Deutsch. Eine explizite manuelle Sprachwahl (z. B. `?lang=en`) muss weiterhin Vorrang haben und darf nicht beim Reload ungewollt überschrieben werden.

---

### Nachtrag 2026-12-29 20:55 CET – Dashboard-Sprachinitialisierung (Admin-Tab & Web-Endpunkt) behoben (`c3d6d33`)

- **Ausgeführt durch:** Implementierungsassistent (Antigravity) auf Branch `ai/energy-handoff`, Ergebnis-Commit `c3d6d33ea11fcdf555b0d2ab35ffa7ac031d263f` (vorheriger Stand `5c4d60e`). Keine Produktivinstallation, kein Neustart, kein PR-Merge.
- **Ursache & Korrektur:**
  - `admin/tab.html` & `www/index.html`: Widersprüchliche statische Voreinstellung `languageEn aria-pressed="true"` auf `"false"` korrigiert; `translate()` setzt den aktiven Button-Zustand allein anhand der aufgelösten Sprache.
  - `admin/dashboard.js` & `www/dashboard.js`: `initialHtmlLanguage` (`document.documentElement.lang`) wird vor dem ersten `translate()` gesichert. `resolveDashboardLanguage(requested, adminLanguage, htmlLanguage, browserLanguage)` prüft in verbindlicher Reihenfolge: expliziter `?lang=`-Parameter → Admin-/Instanzsprache (`adminConfigLanguage` / `snapshot.language` / `window.sysLang` / `window.systemLang`) → HTML-`lang` → Browsersprache → `'en'` als letzter Fallback. Zusätzlich fragt `onConnect()` (sowohl im Admin-Tab als auch auf dem eigenständigen Web-Endpunkt) `system.config` (`common.language`) per Socket ab, falls keine manuelle Sprache gewählt wurde.
  - `main.js`: Liest beim `start()` zur Absicherung `system.config` (`common.language`), falls `this.language` noch leer ist, damit `snapshot.language` zuverlässig gesetzt ist.
  - `test/dashboard-navigation.test.js` & `test/i18n.test.js`: Regressionstests für `en`, `de-DE`, `de_AT`, `de-CH`, HTML-`lang`-Fallback, `?lang=en`-Vorrang und unbekannte/fehlende Werte ergänzt.
- **Verifizierte lokale Prüfungen auf `c3d6d33ea11fcdf555b0d2ab35ffa7ac031d263f`:**
  - `npm run lint`: bestanden (0 Fehler, 0 Warnungen).
  - `npm run check:dashboard`: bestanden.
  - `npm run test:unit`: **138 / 138 bestanden**.
  - `npm run test:package`: **62 / 62 bestanden**.
  - `npm pack`: `iobroker.hotwin-energy-manager-0.7.3.tgz` (**926.420 Bytes**, **62 Dateien**, `shasum: 6033a3c7f6209f98419ce069fca6d349356c0ffe`, **SHA-256:** `566f3cae56f124eb9b134ecb63c39875abcffc6ecb50c45ae15e51013487e24d`); `AI_HANDOFF.md` ist ausgeschlossen.
- **Offen:** GitHub-CI-Lauf für den neuen Commit abwarten und Praxisprüfung auf Admin-Tab + Web-Endpunkt nach ausdrücklicher Freigabe durch Horst wiederholen.


---

### Nachtrag 2026-12-30 08:05 CET – unabhängige GitHub-Nachprüfung

**Prüfumfang und Referenzstand**
- Branch: `ai/energy-handoff`; die aktuelle Übergabedatei wurde vollständig abgerufen (Blob-SHA `4a26b6dcd9b45ffb25371f83ba5379524eb7b364`).
- Der zuletzt in der Übergabe dokumentierte Code-Commit für die Sprachkorrektur ist `c3d6d33ea11fcdf555b0d2ab35ffa7ac031d263f`. Die nachfolgend genannten Quell-Dateien wurden direkt vom Branch abgerufen; ihre Blob-SHAs sind nicht mit einem lokalen Testlauf gleichzusetzen.
- Keine produktive ioBroker-Abfrage, Installation, Konfigurationsänderung, Neustart oder Geräteaktion wurde ausgeführt.

**Bestätigte Repository-Befunde**
- `package.json` und `io-package.json` auf `ai/energy-handoff` melden beide Version `0.7.3`. `common.news` enthält `0.7.3`, `0.6.4`, `0.6.1` und `0.3.0-beta.8`.
- `admin/dashboard.js` und `www/dashboard.js` sind byte-identisch (beide Blob-SHA `13ca9a5e89adb2fcb010769c08f779b0c99a3f64`). Der Sprachresolver berücksichtigt explizite URL-Sprache, Admin-/Systemsprache, HTML-`lang`, Browsersprache und zuletzt Englisch.
- `admin/tab.html` und `www/index.html` setzen den englischen Sprachbutton nicht mehr statisch als aktiv (`aria-pressed="false"`).
- Der Workflow `.github/workflows/test-and-release.yml` führt bei Push/PR `testing-action-check`, `npm run test:unit`, `npm run check:dashboard`, `npm pack --dry-run` und die Adapter-Testmatrix (Node 22/24/26 auf Ubuntu/Windows/macOS) aus. `npm run test:package` ist dort **nicht ausdrücklich** als eigener Schritt enthalten. Der Repository-Checker-Job läuft nur bei einem Push auf einen Versionstag; ein solcher Tag kann außerdem den Deploy-Job auslösen. Daher wurde kein Tag erstellt oder irgendein Workflow manuell gestartet.
- Die Testdatei `test/dashboard-navigation.test.js` enthält Regressionserwartungen für explizite Sprache, Admin-Locale, HTML-Fallback, Browser-Locale und unbekannte/fehlende Werte. Das ist eine Prüfung der vorhandenen Testquelle, kein Nachweis, dass diese Tests in CI ausgeführt wurden.

**CI – exakt eingeordneter Status**
- Für Commit `c3d6d33ea11fcdf555b0d2ab35ffa7ac031d263f` lieferte die GitHub-Abfrage nach Workflow-Läufen sowohl für das Standardereignis `pull_request` als auch für `push` eine leere Liste.
- Der kombinierte Commit-Status lieferte ebenfalls keine Statuschecks (`statuses: []`).
- Bewertung: Für diesen Commit ist in den abgefragten GitHub-Daten **kein CI-Lauf und kein Statuscheck nachgewiesen**. Die im vorherigen Abschnitt protokollierten lokalen Prüfungen bleiben daher lokale, nicht durch GitHub-CI bestätigte Ergebnisse.

**Pull Requests – aktueller Abruf**
- Adapter-PR [#80](https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/80): offen, nicht gemergt, Head `91f62a1eb40b113ad873dd84d8f233522dd69e2b`, Ziel `main`, mergeable laut GitHub-Metadaten. Enthält den aWATTar-Übersetzungsfix plus Versionswechsel auf 0.7.3 und Release-Notizen.
- Adapter-PR [#81](https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/81): offen, nicht gemergt, Head `8cdb49d161b5acd9c4bd0f008d52ff719733ad89`, Ziel `main`, mergeable laut GitHub-Metadaten. Enthält nur den engeren aWATTar-Objektübersetzungsfix. Der konsolidierte Handoff-Stand 0.7.3 deckt den Inhalt beider PRs laut Quell-/Versionsstand ab; beide PRs wurden nicht verändert.
- Einreichungs-PR [ioBroker.repositories #7613](https://github.com/ioBroker/ioBroker.repositories/pull/7613): weiterhin offen und nicht gemergt; Zielbranch `master`. Der benötigte frische Objekt-Dump aus einer tatsächlich installierten Kandidatenversion ist laut Übergabe weiterhin ausstehend. Die aktuelle Nachprüfung hat keinen solchen Dump erzeugt.

**Offene Punkte und nächste Schritte**
1. Der Nachprüfungsnachtrag wurde auf `ai/energy-handoff` als Dokumentationscommit `b4009b92e03e9d64aded644b5760c37c4a090a07` gespeichert und anschließend durch erneutes Abrufen der Datei bestätigt. Dieser Commit dokumentiert die Prüfung; der zuletzt darin untersuchte Code-Commit bleibt `c3d6d33ea11fcdf555b0d2ab35ffa7ac031d263f`. CI darf nur anhand des tatsächlich geprüften Code-Commits zugeordnet werden.
2. Einen regulären Push-/PR-CI-Lauf für den aktuellen Handoff-Head nachweisen und alle Matrixjobs einschließlich macOS/Node 26 erfolgreich abschließen lassen. Abgebrochene/fehlende Jobs nicht als bestanden werten.
3. `npm run test:package` separat auf genau dem freizugebenden Commit ausführen und protokollieren.
4. Sprachkorrektur auf Admin-Tab und eigenständigem Web-Endpunkt erst nach ausdrücklicher Freigabe auf der Instanz praktisch prüfen. Bis dahin bleibt die Laufzeitkorrektur unbestätigt.
5. Die kWh-/Messfrische-Abnahmekriterien und den Praxisabgleich mit mehreren zeitlich passenden Messreihen weiter offen halten.
6. Erst nach Freigabe eine Kandidateninstallation, den frischen Objekt-Dump und die Ergänzung zu ioBroker.repositories #7613 vorbereiten. Kein Merge, Tag, Release oder npm-Publish ohne ausdrückliche Freigabe.

**Grenze dieser Prüfung:** Alle oben als bestätigt bezeichneten Aussagen stammen aus den aktuell abgerufenen GitHub-Dateien und PR-/CI-Metadaten. Die lokalen Testergebnisse aus früheren Übergaben wurden in diesem Lauf nicht erneut ausgeführt.


---

### Nachtrag 2026-12-30 – Live-Objektprüfung für ioBroker.repositories #7613

- **Produktivinstanz, ausschließlich lesend geprüft:** Host-Bezeichnung `iob`; Adapterinstanz `hotwin-energy-manager.0` aktiviert; `system.adapter.hotwin-energy-manager.0.common.version` und `installedVersion` melden beide `0.7.3`. Der Status-Datenpunkt `hotwin-energy-manager.0.info.connection` meldete bei der Abfrage `true` (acknowledged).
- **Objektbestand:** Die aktuelle JSONL-Objektdatenbank enthält 2.101 Objekte mit IDs unter `hotwin-energy-manager.0.`. Eine lokale Export-Arbeitsdatei wurde unter `/tmp/hotwin-energy-manager.0.json` erstellt (1.244.202 Bytes); Live-State-Felder `val`, `ack`, `q`, `ts` und `lc` wurden bewusst entfernt. Diese Datei wurde noch nicht an GitHub übertragen.
- **Wichtiger Abnahmeblocker – tatsächlich vorhandenes Objekt:** `hotwin-energy-manager.0.info.awattarAvailable.common.name` enthält in der laufenden Objekt-Datenbank weiterhin nur `de` und `en`. Das wurde direkt mit `iobroker object get hotwin-energy-manager.0.info.awattarAvailable` bestätigt. Dagegen enthält die installierte Instanzvorlage `system.adapter.hotwin-energy-manager.0.instanceObjects` für `info.awattarAvailable.common.name` alle elf Sprachen. Die Vorlagenkorrektur ist somit vorhanden, aber das bereits existierende Instanzobjekt wurde in der Live-Datenbank nicht entsprechend aktualisiert.
- **Bewertung:** Ein unveränderter Export der tatsächlichen Laufzeitobjekte würde den früheren E6001-Befund voraussichtlich erneut enthalten. Deshalb wurde kein neuer Dump an ioBroker.repositories #7613 angehängt und kein Kommentar mit einem irreführenden „behoben“-Status veröffentlicht.
- **Nächster Schritt:** Vor dem erneuten Dump muss die Laufzeit-Objektdefinition für `info.awattarAvailable` korrekt aktualisiert werden. Das kann durch eine gezielte, freigegebene Objektänderung oder durch eine Adapterkorrektur mit anschließendem kontrolliertem Update/Neustart erfolgen. Beides verändert die Produktivinstanz und bleibt bis zur ausdrücklichen Freigabe gesperrt. Danach den Dump erneut erzeugen, die elf Sprachschlüssel im exportierten Objekt verifizieren und erst dann an PR #7613 anhängen.
- **Sicherheitsgrenze:** Keine Installation, kein Neustart, keine Objektänderung, keine Geräteaktion und keine Veröffentlichung durchgeführt.


### Nachtrag 2026-12-30 – Laufzeitobjekt korrigiert und neuer Objektdump erstellt

- Nach ausdrücklicher Freigabe wurde ausschließlich `common.name` des bestehenden Objekts `hotwin-energy-manager.0.info.awattarAvailable` anhand der installierten Instanzvorlage aktualisiert. Die ioBroker-CLI meldete „updated successfully“; anschließendes `iobroker object get` bestätigte exakt elf Schlüssel (`de`, `en`, `es`, `fr`, `it`, `nl`, `pl`, `pt`, `ru`, `uk`, `zh-cn`). Andere Objektfelder wurden nicht geändert. Vorheriger Objektstand gesichert unter `/tmp/hotwin-energy-manager.awattarAvailable.before.json`.
- Neuer Export aus der laufenden JSONL-Objektdatenbank: 2.101 Objekte unter `hotwin-energy-manager.0.`; `val` und `ack` wurden zum Schutz privater Mess-/Verbrauchswerte ausgelassen. Der Export enthält die Objektdefinitionen und Metadaten. Keine Zugangsdaten-Schlüsselnamen, privaten IP-Adressen oder E-Mail-Adressen im Export gefunden.
- Exportdatei wurde als GZIP unter `artifacts/hotwin-energy-manager.0-2026-12-30.json.gz` im Branch `ai/energy-handoff` committed. Commit: `e2fc5d0f093b33cdc2934edf69d6b5f248a84ce2`; Blob-SHA: `b234a22b583aa57d317317d074c62843ea4b2d46`; unkomprimierter JSON-SHA256: `e11abc1a5b5643a8e2b739059b7d2e1a5fdf85ee8790267fa9bfb3f77076a0cd`. GZIP-Integrität und JSON-Parsing auf der Instanz erfolgreich geprüft; 2.101 Objekte und elf Sprachschlüssel bestätigt.
- Der Dump ist im Adapter-Repository unter folgender URL verfügbar: https://github.com/hotwin/ioBroker.hotwin-energy-manager/blob/ai/energy-handoff/artifacts/hotwin-energy-manager.0-2026-12-30.json.gz
- **PR-Kommentar nicht veröffentlicht:** Der Versuch, den Link in ioBroker.repositories PR #7613 als Kommentar einzustellen, wurde von GitHub mit HTTP 403 „Resource not accessible by integration“ abgewiesen. Es wurde kein Kommentar vorgetäuscht. Der Dump liegt bereit, muss aber noch über eine GitHub-Sitzung mit Schreibrecht als Datei-Anhang/Link im PR eingereicht werden.
- **Status:** E6001-Ursache im Live-Objekt behoben und neuer Dump erstellt. Automatische Objektprüfung nach dem neuen Dump sowie manuelle Freigabe stehen noch aus. Keine Installation, kein Neustart und keine Veröffentlichung einer Adapterversion durchgeführt.

---

## Nachtrag 2026-12-30 – Arbeitsauftrag: Abschluss 0.7.3 und spätere Roadmap

### Ziel und klare Abgrenzung

Der nächste Implementierungsassistent (insbesondere Antigravity) soll die nachfolgenden Punkte strukturiert abarbeiten. **Zuerst ausschließlich den Release-Kandidaten 0.7.3 abschließen.** Funktionen aus der späteren Roadmap dürfen nicht ungefragt in 0.7.3 hineingezogen werden.

Referenz für den geprüften PR-Kandidaten:
- Repository: https://github.com/hotwin/ioBroker.hotwin-energy-manager
- PR #80: https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/80
- PR #80 Head zum Prüfzeitpunkt: `91f62a1eb40b113ad873dd84d8f233522dd69e2b`
- PR #80 war beim Prüfzeitpunkt offen, nicht gemergt und als mergeable gemeldet.
- PR #80 enthält drei Dateien: `README.md`, `io-package.json`, `package.json`. Es ergänzt die elf Übersetzungen für `info.awattarAvailable.common.name`, die 0.7.3-Release-Notizen und die Versionsnummer.
- PR #81 ist ein überlappender Übersetzungs-PR. Nicht zusätzlich zu PR #80 mergen; vor jeder Entscheidung aktuellen Status und Diffs neu abrufen.

### A. 0.7.3 – noch abzuarbeitende Release-Aufgaben

- [x] **Installationsvoraussetzungen korrigieren:** `README.md`, `doc/de/README.md`, `doc/en/README.md` und `doc/de/SETUP.md` auf `js-controller >= 7.0.7` (gemäß `io-package.json`) angeglichen (`b67cedde479ef19cab8b521e8951f9db90b92ba9`).
- [x] **Deutsche und englische Dokumentation abgleichen:** `README.md`, `doc/de/README.md`, `doc/en/README.md` und `doc/de/SETUP.md` an den `0.7.3`-Stand (`jsonConfig`, 11 Dashboard-Sprachen, 15m/48h-Toleranzen mit Unsicherheits-Hinweis) angepasst.
- [x] **DEVELOPMENT.md aktualisieren:** Aktuellen `0.7.3`-Entwicklungs- und Testablauf ergänzt und historische `0.6.2`/`0.3.0-beta.6`-Abschnitte als historisch gekennzeichnet.
- [x] **doc/RELEASE-VERIFICATION.md prüfen und aktualisieren:** Auf `0.7.3` und die tatsächlichen Workflow-Gates in `.github/workflows/test-and-release.yml` (inkl. Warnung vor Test-Tags) aktualisiert.
- [x] **Screenshots und Versionsbezeichnungen prüfen:** `README.md`, `doc/de/README.md` und `doc/screenshots/0.6.0-beta.8/README.md` kennzeichnen die `0.6.0-beta.8`-Bilder ausdrücklich als historische UI-Beispiele (nicht `0.7.3`).
- [x] **Funktionsumfang gegen Quellcode abgleichen:** Funktionsbeschreibungen (`jsonConfig`, 11 Sprachen, `meter-overlap`, VIS Classic/VIS 2, `js-controller >= 7.0.7`) gegen den `0.7.3`-Code geprüft.
- [x] **Tests nach Dokumentations-/Codeänderungen erneut ausführen:** Auf `b67cedde479ef19cab8b521e8951f9db90b92ba9` lokal bestanden: `npm run lint` (0 Fehler/Warnungen), `npm run check:dashboard`, `npm run test:unit` (138/138), `npm run test:package` (62/62), `npm run test:integration` (8/8 auf Node v24.22.3 / js-controller 7.2.5) und `npm pack --dry-run`.
- [x] **Paketinhalt kontrollieren:** `npm pack --dry-run` liefert 62 Dateien (`iobroker.hotwin-energy-manager-0.7.3.tgz`, 927.0 kB); `AI_HANDOFF.md`, `artifacts/` und lokale `.tgz`-Dateien sind ausgeschlossen.
- [x] **CI für den exakten finalen Commit nachweisen:** GitHub Actions Run `52756669616` (`Test and Release`) auf `c92c1075909d1b2e425c345a22f477ef662fefdf` abgeschlossen (`success`): `check-and-lint` sowie alle 9 Matrix-Jobs (`ubuntu-latest`, `windows-latest`, `macos-latest` × Node `22.x`/`24.x`/`26.x`) erfolgreich (`repository-check`/`deploy` erwartungsgemäß erst bei `v*`-Tag).
- [x] **Repository-Checker erneut prüfen:** In `ioBroker/ioBroker.repositories#7613` meldete der Automated adapter checker (`2026-12-30T11:11:13Z`) `No errors found` (`W0062`, `W4001`, Suggestions) und der Object Structure Check (`2026-12-30T11:12:47Z`) 2.101 Objekte ohne Fehler/Warnungen (`objects ✔`, `auto-checked ✔`).
- [x] **PR #80 abschließend prüfen:** PR #80 (`fix/0.7.3-awattar-i18n`, `91f62a1eb40b113ad873dd84d8f233522dd69e2b`) ist `OPEN`/`MERGEABLE`, seine 3 geänderten Dateien sind in `ai/energy-handoff` bereits enthalten; PR #81 (`8cdb49d161b5acd9c4bd0f008d52ff719733ad89`) überlappt und wird nicht zusätzlich benötigt.
- [ ] **Freigabegrenze:** Kein Merge nach `main`, kein Tag, kein GitHub-Release, kein npm-Publish und keine Produktivinstallation ohne ausdrückliche Freigabe von Horst.

### B. Bereits nachgewiesene Prüfungen zum PR #80-Kandidaten

Die folgenden Angaben beziehen sich ausschließlich auf den oben genannten exakten PR-Head `91f62a1...`, nicht automatisch auf einen späteren Handoff-Branch-Head oder einen anderen Commit:

- GitHub-Workflow `Test and Release`: neun Matrixjobs erfolgreich (Node 22/24/26 auf Ubuntu, Windows und macOS).
- `check-and-lint`: erfolgreich; dokumentierte Schritte umfassen ioBroker-Check, `npm run test:unit`, `npm run check:dashboard` und `npm pack --dry-run`.
- Repository-Checker-Preview: erfolgreich, null ungelöste Findings. Der Checker protokollierte einen noch nicht getaggten Release 0.7.3 sowie erwartete Hinweise, dass 0.7.3 zu diesem Zeitpunkt noch nicht auf npm/latest lag und noch nicht im offiziellen Repository gelistet war.
- `npm run test:package` und `npm run test:integration` waren in diesem konkreten CI-Check-and-lint-Job nicht als eigene Schritte aufgeführt. Sie dürfen für diesen Commit nicht als durch diesen Workflow bestätigt bezeichnet werden. Falls sie separat auf einem passenden Commit ausgeführt wurden, den genauen Commit und die tatsächlichen Ergebnisse gesondert dokumentieren.
- PR #80 war zum Prüfzeitpunkt offen und nicht gemergt. Vor weiteren Schritten Status und Head-SHA neu abrufen.

### C. Bereits vorhandene Funktionen – nicht erneut als fehlend planen

Die Quellcode-Stichprobe auf dem PR-Kandidaten zeigte bereits:
- Verbrauchsvergleiche und Wochentags-/Wochenendvergleiche mit Mindestdatenbasis;
- Erkennung der größten Geräte-Verbrauchstreiber;
- günstigste kommende Preisintervalle sowie zusammenhängende Preisfenster von einer bis vier Stunden;
- Energie-Insights als JSON-Daten für Dashboard/Skripte;
- VIS Classic- und VIS-2-Beispieldateien und Dokumentationshinweise;
- Admin-/Web-Dashboard mit deutscher und englischer UI sowie weiteren Übersetzungen im Projekt.

Diese Stichprobe ist kein vollständiger Funktionstest. Bei Abweichungen gilt der aktuelle Quellcode mit reproduzierbarem Test als maßgeblich.

### D. Spätere Roadmap – ausdrücklich nicht Bestandteil des 0.7.3-Abschlusses

Die folgenden Punkte sollen als eigenständige spätere Arbeitspakete in den Roadmap-Issues bleiben. Vor Implementierung vorhandene Funktionen und Überschneidungen erneut prüfen; keine Doppelentwicklung.

**Lokale Energieanalyse (Issue #20, teilweise abgeschlossen):**
- Standby-Verbrauch und Nachtgrundlast aus lokalen Messdaten erkennen.
- Ungewöhnlichen Verbrauch und dauerhaft laufende Geräte erkennen.
- Mindestdatenbasis, Messlücken und Unsicherheit berücksichtigen.
- Optionale Benachrichtigungen über bereits vorhandene ioBroker-Adapter.
- Keine kostenpflichtige externe KI-API; Analyse lokal und nachvollziehbar.
- Bestehende Verbrauchsvergleiche, Preisfenster und Geräte-Verbrauchstreiber sind bereits vorhanden und sollen nicht nochmals als neue Funktion eingeplant werden.

**Erweiterte Berichte und Dashboard (Issue #22, geplant):**
- Automatische PDF-Monatsberichte.
- Verbrauchs-Heatmap nach Stunde und Wochentag.
- Individuell verschiebbare sowie ein-/ausblendbare Dashboard-Kacheln, soweit nicht bereits umgesetzt.
- Erweiterte konfigurierbare Geräte-Laufzeit-/Verbrauchsanomalien.
- Waschmaschinen-/Trockner-Programmende als Erkennung, keine Defektdiagnose versprechen.
- Vertragslaufzeiten, Kündigungsfristen und Stromrechnungsabgleich.
- Mehrere Standorte, eigene Gerätegruppen und CO₂-Schätzungen mit Quellenangabe.
- VIS Classic und VIS 2 weiter pflegen und versionsspezifisch testen.
- Kein zweites Energiefluss-Dashboard bauen; vorhandene ioBroker-Adapter integrieren statt Funktionen zu duplizieren.

**Langfristiges Daten-/Archivziel (Issue #62):**
- Mehrjährige Stromarchive.
- Sichere Datensicherung und Wiederherstellung.
- Optionale SourceAnalytix-Migration nur nach Prüfung von Einheiten, Zeitstempeln, Preisabdeckung, Vorschau, Sicherung und Wiederholbarkeit; Quelldaten niemals automatisch verändern.
- Überlappende Messstellen und Doppelzählung zuverlässig vermeiden.
- Projektumfang bleibt Strom; keine Gas-/Wasserfunktionen versprechen.

**Versionszuordnung:** Issue #62 nennt 0.8.0 als Ziel für mehrjährige Archive und die Prüfung einer optionalen SourceAnalytix-Migration. PDF-Berichte, Heatmap und weitere Funktionen aus Issue #22 sind nicht alle verbindlich einer konkreten Release-Version zugeordnet. Antigravity soll keine Versionsnummer dafür erfinden; zuerst Roadmap-Issues und Abhängigkeiten aktualisieren und die Arbeit in getrennten PRs planen.

### E. Arbeitsreihenfolge für Antigravity

1. Aktuellen Branch-Head und Status aller relevanten PRs/Issues abrufen; nicht blind von den oben genannten historischen SHAs ausgehen.
2. Abschnitt A vollständig abarbeiten, beginnend mit falschen Mindestanforderungen in den README-Dateien.
3. Jede Änderung in einem eigenen nachvollziehbaren Commit auf dem vorgesehenen Arbeitsbranch sichern.
4. Tests und CI für den finalen Kandidaten-Commit vollständig nachweisen; Testarten und Commit-SHAs präzise dokumentieren.
5. PR #80 gegen den finalen Stand prüfen und die verbleibenden Release-Schritte als Checkliste dokumentieren.
6. Abschnitt D als spätere Arbeitspakete in der Roadmap belassen; dafür keine ungefragten Änderungen am 0.7.3-Release vornehmen.
7. Antigravity aktualisiert diesen Handoff nach jedem abgeschlossenen Arbeitspaket mit Datum/Uhrzeit, Branch, vollständigem Commit-SHA, geänderten Dateien, Tests, CI-Links, Ergebnis und offenen Punkten.

**Verbindliche Grenze:** Dieser Auftrag erlaubt das Aktualisieren der Entwicklungsdokumentation und die Vorbereitung von Änderungen auf dem vorgesehenen Arbeitsbranch. Er erlaubt ausdrücklich weder Merge, Tagging, Veröffentlichung, npm-Publish noch Änderungen an der produktiven ioBroker-Instanz. Dafür ist eine separate ausdrückliche Freigabe erforderlich.

### F. Umsetzung der 0.7.3-Abschlussdokumentation & Verifikation (2026-12-30 14:10 CET)

- **Branch & Commit:** `ai/energy-handoff` (`b67cedde479ef19cab8b521e8951f9db90b92ba9`, zuzüglich dieses Handoff-Commits).
- **Geänderte Dateien:** `README.md`, `DEVELOPMENT.md`, `doc/de/README.md`, `doc/de/SETUP.md`, `doc/en/README.md`, `doc/RELEASE-VERIFICATION.md`, `doc/screenshots/0.6.0-beta.8/README.md`.
- **Lokale Testergebnisse auf `b67cedd`:**
  - `npm.cmd run lint`: bestanden (0 Fehler, 0 Warnungen).
  - `npm.cmd run check:dashboard`: bestanden.
  - `npm.cmd run test:unit`: 138/138 bestanden.
  - `npm.cmd run test:package`: 62/62 bestanden.
  - `npm.cmd run test:integration`: 8/8 bestanden (3m, Node v24.22.3, `js-controller 7.2.5`, nach Bereinigung des Temp-Verzeichnisses).
  - `npm.cmd pack --dry-run`: 62 Dateien (`iobroker.hotwin-energy-manager-0.7.3.tgz`, 927.0 kB; ohne `AI_HANDOFF.md` oder `artifacts/`).
- **Status PR #80 / #81 & `ioBroker.repositories#7613`:**
  - PR #80 (`fix/0.7.3-awattar-i18n`, `91f62a1eb40b113ad873dd84d8f233522dd69e2b`) ist `OPEN`/`MERGEABLE` und in `ai/energy-handoff` bereits abgedeckt; PR #81 überlappt und wird nicht benötigt.
  - `ioBroker/ioBroker.repositories#7613`: `OPEN`, Labels `objects ✔`, `auto-checked ✔`, `must be fixed`, `ai-check missing`, `rd-check missing`, `ai-precheck ?`. Automated adapter checker (`2026-12-30T11:11:13Z`): `No errors found`; Object Structure Check (`2026-12-30T11:12:47Z`): 2.101 Objekte ohne Fehler/Warnungen.
- **CI-Nachweis (`2026-12-30`):** GitHub Actions Run [`52756669616`](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/runs/52756669616) auf `c92c1075909d1b2e425c345a22f477ef662fefdf` ist vollständig grün (`check-and-lint` + alle 9 `adapter-tests`-Matrixjobs = `success`).
- **Offen:** Freigabe durch Horst für Merge von `ai/energy-handoff` nach `main`, Tagging (`v0.7.3`) und Release/Publish (sowie Schließen/Bereinigen der nun abgedeckten PRs #80/#81).

### G. Übergabe-Status 2026-12-30 15:52 CET – 0.7.3 releasefertig vorbereiten

**Geprüfter Stand**
- Arbeitsbranch: `ai/energy-handoff`
- Branch-Head zum Zeitpunkt dieser Prüfung: `edfae3960c619521f36d7bca042a49a558da8b39`
- `package.json` und `io-package.json` führen Version `0.7.3`; `common.news` enthält den 0.7.3-Eintrag.
- Das Arbeitsziel bleibt: 0.7.3 vollständig fertigstellen und dokumentieren, aber noch nicht veröffentlichen.

**GitHub Actions – aktueller Nachweis**
- Workflow [Test and Release – Run 52758712877](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/runs/52758712877), Run 628, Event `push`, Branch `ai/energy-handoff`, Head `edfae3960c619521f36d7bca042a49a558da8b39`, Attempt 3: `completed / success`.
- Erfolgreich: `check-and-lint` sowie alle neun Adapter-Test-Matrixjobs (Ubuntu, Windows und macOS jeweils mit Node 22, 24 und 26).
- `repository-check`, `deploy` und `repository-check-after-publish` wurden übersprungen. Das ist bei diesem normalen Push ohne Release-Tag erwartungsgemäß; es ist kein Nachweis eines erfolgreichen Release-/Publish-Prozesses.
- Der CI-Nachweis gilt exakt für den oben genannten Commit. Die zusätzlichen lokalen Paket-/Integrationstests aus Abschnitt F stammen von `b67cedde479ef19cab8b521e8951f9db90b92ba9` und dürfen nicht als auf `edfae39` erneut ausgeführt ausgegeben werden.

**ioBroker.repositories – Objektprüfung**
- Admission-PR [ioBroker.repositories#7613](https://github.com/ioBroker/ioBroker.repositories/pull/7613) ist beim Abruf weiterhin offen und nicht gemergt.
- Der Live-Objektbefund wurde laut vorangegangenem Prüfprotokoll korrigiert: `info.awattarAvailable.common.name` enthält nun alle elf Sprachschlüssel. Ein neuer Dump mit 2.101 Adapterobjekten wurde erstellt; Live-State-Werte wurden ausgelassen.
- Der komprimierte Dump liegt im Adapter-Repository unter `artifacts/hotwin-energy-manager.0-2026-12-30.json.gz`; Blob-SHA `b234a22b583aa57d317317d074c62843ea4b2d46`. Die Datei ist auf dem Branch vorhanden.
- Der Dump ist noch nicht nachweislich als Anhang/Kommentar in PR #7613 eingereicht. Ein vorheriger Kommentarversuch scheiterte mit HTTP 403. **Nicht behaupten, dass PR #7613 damit bereits aktualisiert wurde.** Nächster Schritt: mit einer berechtigten GitHub-Schreibsitzung den Dump in PR #7613 einreichen und anschließend die automatischen Prüfungen sowie den PR-Status neu kontrollieren.
- Beim letzten dokumentierten Repository-Check wurden keine Adapterfehler und keine Objektstrukturfehler für 2.101 Objekte gemeldet. Die erneute Prüfung nach dem korrigierten Live-Objekt/Dump muss noch bestätigt werden.

**Offene technische Abnahmen – vor Freigabe zwingend**
1. **Dashboard-Sprache:** Sprachkorrektur auf der echten ioBroker-Installation praktisch prüfen: Admin-Tab und eigenständiger Web-Endpunkt starten mit deutscher Admin-/Instanzsprache auf Deutsch; explizite manuelle Sprachwahl (z. B. `?lang=en`) bleibt vorrangig und dauerhaft wirksam. Beide Einstiege, Reload und Umschaltung in beide Richtungen prüfen. Bisher liegt der Codefix und ein lokaler Testnachweis vor, aber kein dokumentierter erfolgreicher Praxistest nach dem Fix.
2. **Messfrische und kWh-Abnahme:** Mit mehreren zeitlich passenden Messreihen prüfen, dass getrennte Zeitstempel korrekt bewertet werden, 15-Minuten-Frische und 15-Minuten-Skew greifen, bis zu 48 Stunden nur als unsicher markierte Überlappung behandelt werden und ein nicht neu bestätigter Nullwert nicht als sicherer Verbrauchswert ausgegeben wird. Grenzfälle, fehlende/verspätete Werte und Doppelzählung dokumentieren. Keine Testdaten als reale Messwerte ausgeben.
3. **Testabdeckung exakt zuordnen:** Für den endgültigen Kandidaten-Commit lokale Befehle `npm run lint`, `npm run check:dashboard`, `npm run test:unit`, `npm run test:package`, `npm run test:integration` und `npm pack --dry-run` ausführen bzw. vorhandene Ergebnisse nur dann übernehmen, wenn Commit-SHA und unveränderte relevante Dateien nachweislich passen. Ergebnisse, Node-Version, js-controller-Version und Commit-SHA festhalten.
4. **Paket-/Releaseprüfung:** Paketdateiliste, Paketgröße, Versionen in `package.json`/`io-package.json`, Release Notes in allen elf Sprachen, README-Changelog und SHA-256 des tatsächlich erzeugten Pakets festhalten. Paket muss `AI_HANDOFF.md`, `artifacts/` und lokale Archive ausschließen.
5. **PR-Konsolidierung:** PR #80 und #81 vor jeder Änderung erneut abrufen. Der Inhalt ist im Handoff-Stand konsolidiert; PR #81 überschneidet sich. Nicht blind beide mergen und nicht ohne Freigabe schließen. Eine saubere spätere PR-/Merge-Strategie dokumentieren.
6. **Offizielle Aufnahme:** PR #7613 nach Einreichung des frischen Dumps erneut prüfen. Statuslabels, Auto-Check, Object Structure Check und erforderliche manuelle Prüfungen dokumentieren. Die Aufnahme in das offizielle Repository ist eine externe Maintainer-Entscheidung und kann nicht durch lokale Tests garantiert werden.

**Erst bei ausdrücklicher Veröffentlichungsfreigabe**
- Merge des freigegebenen 0.7.3-Kandidaten nach `main`.
- Tag `v0.7.3` erstellen; dadurch ausgelöste Repository-Checker-/Deploy-Schritte überwachen.
- GitHub-Release mit geprüftem Paket und SHA-256 erstellen.
- npm-Publish nur nach separater Freigabe und erfolgreicher Release-Prüfung.
- Nach Veröffentlichung Installations-/Repositorystatus prüfen und Ergebnisse dokumentieren.

**Verbindliche Sperren**
- Bis zu einer separaten ausdrücklichen Freigabe von Horst: kein Merge, kein Tag, kein GitHub-Release, kein npm-Publish, keine Produktivinstallation, kein Neustart und keine weiteren Änderungen an der laufenden ioBroker-Instanz.
- Keine Roadmap-Funktionen aus 0.7.4/0.8.0 oder später in 0.7.3 hineinziehen.
- Antigravity soll diesen Abschnitt nach jedem abgeschlossenen Punkt mit Datum/Uhrzeit, Commit-SHA, geänderten Dateien, Test-/CI-Nachweisen und verbleibenden Risiken aktualisieren.

### H. Nachweis auf `ffc1a95` & Klarstellung zu PR #7613 / #80 / #81 (2026-12-30 16:00 CET)

- **Geprüfter Commit:** `ffc1a9511c80353426b6cce591a08ff5d30b438d` (Code- und Paketdateien sind seit `b67cedde479ef19cab8b521e8951f9db90b92ba9` unverändert; `git diff --stat b67cedd..ffc1a95` betrifft ausschließlich `AI_HANDOFF.md`).
- **Lokale Testabdeckung auf `ffc1a95` (Node `v24.22.3`, `js-controller 7.2.5`):**
  - `npm.cmd run lint`: bestanden (0 Fehler, 0 Warnungen).
  - `npm.cmd run check:dashboard`: bestanden.
  - `npm.cmd run test:unit`: 138/138 bestanden (inkl. Szenariotests für getrennte Zeitstempel, 15m-Frische/Skew, 48h-Unsicherheit, unbestätigte `0 kWh`-Intervalle und Doppelzählungsschutz).
  - `npm.cmd run test:package`: 62/62 bestanden.
  - `npm.cmd run test:integration`: 8/8 bestanden (3m23s, sauberer Temp-Controller).
- **Paketprüfung (`npm.cmd pack` auf `ffc1a95`):**
  - Artefakt: `iobroker.hotwin-energy-manager-0.7.3.tgz` (62 Dateien, `927.0 kB` gepackt / `1.7 MB` entpackt).
  - `SHA-256`: `D9DB955F4B20AD25B59FF67E31273588F9EE8579AD4DD1D16F74C92AB2B2DF1C`.
  - Ausschluss bestätigt: `AI_HANDOFF.md`, `artifacts/` und lokale `.tgz`-Dateien sind nicht enthalten.
  - Versionen & Release Notes: `package.json` und `io-package.json` stehen einheitlich auf `0.7.3`; `common.news["0.7.3"]` enthält alle 11 ioBroker-Sprachen; `README.md` und `doc/` sind abgeglichen.
- **Klarstellung `ioBroker/ioBroker.repositories#7613`:**
  - Der frische Dump `hotwin-energy-manager.0.json` (2.101 Objekte) wurde am `2026-12-30T11:03:04Z` von `hotwin` bereits in PR #7613 hochgeladen.
  - Automated adapter checker (`2026-12-30T11:11:13Z`): `No errors found` (nur `W0062`, `W4001`, Suggestions).
  - Object Structure Check (`2026-12-30T11:12:47Z`): 2.101 Objekte geprüft, 0 Fehler/Warnungen (`objects ✔`, `auto-checked ✔`). Offen sind noch die Maintainer-Reviews (`must be fixed`, `ai-precheck ?`, `ai-check missing`, `rd-check missing`).
- **PR-Konsolidierungsstrategie (#80 / #81):**
  - PR #80 (`fix/0.7.3-awattar-i18n`, `91f62a1eb40b113ad873dd84d8f233522dd69e2b`) und PR #81 (`fix/awattar-object-i18n-7613`, `8cdb49d161b5acd9c4bd0f008d52ff719733ad89`) sind vollständig in `ai/energy-handoff` abgedeckt.
  - Empfohlene Reihenfolge nach Freigabe: `ai/energy-handoff` per PR nach `main` mergen; danach PR #80 und PR #81 als durch `ai/energy-handoff` ersetzt schließen (nicht zusätzlich mergen).
- **Verbleibende Praxisabnahmen (nur auf echter ioBroker-Instanz durchführbar):**
  1. Live-Sprachprüfung auf der echten Instanz (Admin-Tab + Web-Endpunkt `/hotwin-energy-manager/index.html`, deutsche Vorgabe, `?lang=en` und Reload/Umschaltung).
  2. Praxistest der Messfrische und unbestätigten Nullwerte mit realen Geräten/Steckdosen im Produktivbetrieb.


## I. Forum-Review Bluefox – offene Bearbeitungspunkte (2026-12-30)

**Quelle:** [ioBroker-Forum – Test-Adapter Energy Manager, Beitrag #26](https://forum.iobroker.net/topic/85923/test-adapter-hotwin-energy-manager/26)

**Ziel:** Die Rückmeldungen von Bluefox systematisch im Adapter abarbeiten. Die folgenden Punkte sind Arbeitsaufträge und dürfen erst nach Codeänderung und nachvollziehbarem Test als erledigt markiert werden.

### I.1 Snapshot und Dashboard-Updates

- Aktueller Befund bei der Vorprüfung: `getSnapshot` über `sendTo` ist vorhanden; zusätzlich existiert `compactDashboardUpdates`. Der Standardwert in `io-package.json` war beim Abruf jedoch `false`.
- Prüfen, ob das Dashboard den Snapshot tatsächlich bedarfsgesteuert abruft und ob unnötige vollständige Snapshot-Schreibvorgänge vermieden werden.
- Kompaktmodus hinsichtlich Datenvollständigkeit, Aktualisierungsintervallen, Neustart und Rückwärtskompatibilität testen.
- Entscheidung über einen geänderten Standardwert erst nach Prüfung der Instanzmigration und der Auswirkungen auf bestehende Nutzer treffen.

### I.2 Consumption-Ledger / Persistenz

- Die Speicherung ist bereits gedrosselt (beim letzten Codeblick mindestens fünf Minuten) und wird beim Stop/Unload erzwungen.
- Weiterhin wird bei Änderungen das vollständige Ledger serialisiert und als JSON-Datenpunkt geschrieben.
- Prüfen, ob eine dateibasierte oder inkrementelle Persistenz sinnvoll und ioBroker-konform ist. Datenverlust bei Absturz, Neustart, Migration und parallelen Schreibvorgängen ausschließen.
- Vor einer Umstellung Speicherformat, Wiederherstellung und Migration mit Regressionstests absichern.

### I.3 Live-Werte in History

- Beim letzten Abruf war `storageInstance` standardmäßig auf `history.0` gesetzt; eine separate Einstellung für Live-History war nicht vorhanden.
- In `lib/daily-history.js`, Funktion `storeLiveHistory`, wurde folgende Bedingung gefunden:
  `if (!Number.isFinite(value) || enabled[fullId]?.enabled)`
- Das Verhalten ist gezielt zu prüfen: Der aktuelle Code überspringt die manuelle Speicherung, wenn der Datenpunkt in der History-Instanz bereits aktiviert ist, und schreibt andernfalls manuell. Das kann zu unerwartetem Logging führen.
- Gewünschtes Verhalten eindeutig festlegen: Tagesarchivierung und Live-Verlaufslogging getrennt konfigurieren; Live-History standardmäßig deaktiviert bzw. nur nach ausdrücklicher Aktivierung schreiben.
- Tests für aktivierte/deaktivierte Datenpunkte, fehlende History-Instanz, Instanzfehler, Duplikate und Stop/Unload ergänzen.

### I.4 Veraltete `display*`-Textdatenpunkte

- Bei der Vorprüfung waren `displayPower`, `displayToday`, `displayMarket`, `displayTariff` und `displayCost` in `main.js` noch vorhanden und wurden im Poll-Zyklus aktualisiert.
- Verwendungen in Dashboard, VIS-Beispielen, Skripten, Dokumentation und bestehenden Instanzen ermitteln.
- Nur nach Kompatibilitätsprüfung entfernen oder durch eine dokumentierte Übergangs-/Deprecation-Lösung ersetzen. Keine bestehende Nutzeroberfläche unbeabsichtigt beschädigen.

### I.5 README / Verbrauch über Datenlücken

- Die Dokumentation muss die aktuelle Berechnung korrekt beschreiben: Verbrauch über längere Messlücken kann anteilig auf Kalendertage verteilt und als Schätzung gekennzeichnet werden.
- Veraltete Aussagen, wonach lange Lücken bzw. Mitternacht grundsätzlich die Berechnungsbasis zurücksetzen, korrigieren.
- Deutsche und englische README sowie weitere betroffene Dokumentationsseiten auf konsistente Aussagen prüfen.

### I.6 Verbindliche Abarbeitung und Nachweise

- [ ] Jeden Punkt gegen den aktuellen Branch-Head prüfen; die oben genannten Codebefunde sind Momentaufnahmen und vor Änderungen neu zu verifizieren.
- [ ] Umsetzung in einem eigenen, nachvollziehbaren Entwicklungs-Commit auf diesem Handoff-Zweig oder einem dafür angelegten Feature-Branch.
- [ ] Regressionstests für Snapshot, Ledger-Wiederherstellung, History-Verhalten und Legacy-Datenpunkte ergänzen.
- [ ] `npm run lint`, `npm run check:dashboard`, `npm run test:unit` und `npm run test:package` ausführen; Ergebnisse mit exakter Commit-SHA dokumentieren.
- [ ] README und Übersetzungen gegen das tatsächliche Verhalten prüfen.
- [ ] Unabhängigen Review des Diffs durchführen, bevor Änderungen als abgeschlossen gelten.

**Status bei Aufnahme:** Alle fünf Punkte sind als offen zur Bearbeitung dokumentiert. Diese Ergänzung ändert noch keinen Adapter-Code und bestätigt keine Behebung. Kein Merge nach `main`, keine Veröffentlichung und keine Produktivinstallation ohne separate ausdrückliche Freigabe von Horst.


## J. Tägliche Prüfung – 2026-12-31 08:48 CET

**Geprüfter Handoff-Stand**
- Branch: `ai/energy-handoff`.
- Branch-Head zum Prüfzeitpunkt: `3c8f076cd02bd47c76b7cefc85220298df2030ab` (Commit vom 2026-12-30 16:02:22 UTC, Nachricht: `docs: add Bluefox forum review items to AI handoff`).
- `AI_HANDOFF.md` wurde vollständig abgerufen und als Arbeitsplan verwendet. Diese Ergänzung dokumentiert nur neue, in diesem Lauf erneut abgerufene Befunde.

**CI für den exakten Handoff-Commit**
- GitHub Actions: [Test and Release – Run 52787033032](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/runs/52787033032).
- Gesamtstatus: `completed / success` für `3c8f076cd02bd47c76b7cefc85220298df2030ab`.
- `check-and-lint`: erfolgreich.
- Alle neun Adapter-Test-Matrixjobs erfolgreich: Node 22, 24 und 26 jeweils auf Ubuntu, Windows und macOS.
- `repository-check`, `deploy` und `repository-check-after-publish`: übersprungen. Der geprüfte Lauf war ein normaler Push und kein Release-Tag-Lauf; daher ist dies erwartungsgemäß und kein Release-/Publish-Nachweis.
- Die Workflow-Datei führt weiterhin `test:unit`, `check:dashboard` und `npm pack --dry-run` in `check-and-lint` aus, jedoch **nicht** `npm run test:package` oder `npm run test:integration`. Diese beiden Testgruppen sind durch diesen CI-Lauf nicht bestätigt.

**ioBroker.repositories PR #7613 – neuer Objektprüfungsnachweis**
- PR: [Add hotwin-energy-manager to LATEST](https://github.com/ioBroker/ioBroker.repositories/pull/7613). Stand beim Abruf: `open`, nicht gemergt; zuletzt aktualisiert am 2026-12-31 07:32:58 UTC.
- Der aktuelle Kommentarverlauf enthält den tatsächlichen GitHub-Dateianhang [hotwin-energy-manager.0.json](https://github.com/user-attachments/files/37007629/hotwin-energy-manager.0.json), eingestellt von `hotwin` am 2026-12-30 11:03:04 UTC. Damit ist der zuvor offene Punkt „Dump nicht nachweislich angehängt“ erledigt.
- Der automatische Object Structure Check vom 2026-12-30 11:12:47 UTC bestätigt **2.101 geprüfte Objekte, keine Fehler und keine Warnungen**. Die PR-Labels enthalten entsprechend `objects ✔` und `auto-checked ✔`.
- Der automatisierte Adapter-Checker vom 2026-12-30 11:11:13 UTC meldet `No errors found`. Er nennt weiterhin Empfehlungen/Warnungen (u. a. W0062 zu optionalen ioBroker-Entwicklungs-/ESLint-Paketen sowie W4001, dass der Adapter noch nicht im LATEST-Katalog gefunden wird; bei vorhandenem Aufnahme-PR soll W4001 ignoriert werden).
- Die aktuellen PR-Labels zeigen `REVIEW pending (by mcm1957)`, `ai-check missing`, `rd-check missing`, `ai-precheck ?` und `⌛wip⌛`. Es liegen weiterhin keine eingereichten PR-Reviews vor. Die automatische Objektprüfung ist bestanden; die manuelle Maintainer-Prüfung ist nicht abgeschlossen.

**Weitere PRs / Abgrenzung**
- Adapter-PR #80 (`Fix missing aWATTar state translations`) und PR #81 (`Fix missing i18n keys in aWATTar availability object`) wurden erneut abgerufen; beide stehen weiterhin auf `open`. Sie sind nicht gemergt. Die bereits dokumentierte Konsolidierungsstrategie bleibt unverändert; keine PR-Aktion wurde ausgeführt.
- Es wurden keine Dateien des Adaptercodes geändert, keine PRs kommentiert oder verändert und keine produktiven ioBroker-Aktionen ausgeführt.

**Nächste Schritte**
1. Auf die ausstehende Maintainer-Prüfung in PR #7613 warten; insbesondere AI-Precheck und Responsive-Design-Prüfung sind noch nicht als erledigt markiert.
2. Falls der Maintainer weitere konkrete Befunde meldet, diese einzeln gegen den aktuellen Commit prüfen und dokumentieren.
3. Die im Abschnitt I genannten Bluefox-Punkte (Snapshot/Kompaktmodus, Ledger-Persistenz, Live-History, Legacy-`display*`-States, README/Datenlücken) bleiben offen und sind unabhängig von der erfolgreichen CI- und Objektstrukturprüfung.
4. `test:package` und `test:integration` für den endgültigen Kandidaten weiterhin separat und commitgenau nachweisen, sofern nicht bereits ein gültiger, identischer Commitnachweis vorliegt.
5. Keine Installation, kein Neustart, keine Geräte-Schaltbefehle, kein Merge und keine Veröffentlichung ohne ausdrückliche Freigabe.


## K. Tägliche Prüfung – 2027-01-01 08:49 CET

**Branch / Commit / Dokumentationsstand**
- Branch: `ai/energy-handoff`.
- Branch-Head zu Beginn: `b3e57e628ff3812a543ff4e3ea474041704528bd` (Commit-Nachricht: `docs: record Dec 31 daily verification results`).
- Die beiden jüngsten Commits `3c8f076cd02bd47c76b7cefc85220298df2030ab` und `b3e57e628ff3812a543ff4e3ea474041704528bd` ändern laut GitHub-Commitdiff ausschließlich `AI_HANDOFF.md`; es wurden keine Adapter-Quelldateien verändert.
- Diese Prüfung hat keine Adapterdateien, Produktivkonfiguration oder Geräte verändert.

**CI – exakter aktueller Handoff-Commit**
- GitHub Actions [Test and Release – Run 52926316279](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/runs/52926316279), Run 641, Event `push`, Branch `ai/energy-handoff`, Head `b3e57e628ff3812a543ff4e3ea474041704528bd`.
- Laufzeitstatus beim Abruf: `completed / success` (erstellt 2026-12-31 07:49:20 UTC, abgeschlossen/aktualisiert 07:58:29 UTC).
- **10 Jobs erfolgreich:** `check-and-lint` plus alle neun Adapter-Test-Matrixjobs (Node 22/24/26 auf Ubuntu, Windows und macOS).
- **3 Jobs übersprungen:** `repository-check`, `deploy` und `repository-check-after-publish`. Der Lauf war ein normaler Push, kein Tag-/Release-Lauf; daraus folgt kein Repository-Checker-, Publish- oder Release-Nachweis.
- Die Workflow-Datei `.github/workflows/test-and-release.yml` wurde auf `ai/energy-handoff` erneut gelesen. `check-and-lint` führt `ioBroker/testing-action-check@v2`, `npm run test:unit`, `npm run check:dashboard` und `npm pack --dry-run` aus. `npm run test:package` und `npm run test:integration` sind nicht Teil dieses Workflows und werden durch Run 52926316279 nicht bestätigt.

**ioBroker.repositories PR #7613 – aktueller Stand**
- [PR #7613 – Add hotwin-energy-manager to LATEST](https://github.com/ioBroker/ioBroker.repositories/pull/7613) ist weiterhin `open` und nicht gemergt; GitHub meldet `updated_at: 2027-01-01T07:46:26Z`.
- Aktuelle Labels: `new at LATEST`, `REVIEW pending (by mcm1957)`, `objects ✔`, `auto-checked ✔`, `31.12.2026`, `ai-check missing`, `rd-check missing`, `⌛wip⌛` und `ai-precheck ?`.
- Die Review-Abfrage enthält weiterhin **keine eingereichten Reviews** und **keine Inline-Review-Threads**. Im Kommentarverlauf gibt es seit dem 2026-12-30 11:12:47 UTC keinen neuen Maintainer-Kommentar.
- Der vorhandene automatische Objektcheck vom 2026-12-30 11:12:47 UTC prüfte 2.101 Objekte und meldete keine Fehler oder Warnungen. Der automatische Adapter-Checker vom 2026-12-30 11:11:13 UTC meldete `No errors found`; die dortigen Hinweise W0062 (optionale Entwicklungs-/ESLint-Pakete) und W4001 (noch nicht in LATEST, bei vorhandenem Aufnahme-PR erwartbar) sowie Vorschläge bleiben von der manuellen Aufnahmeentscheidung getrennt.
- Der echte GitHub-Anhang `hotwin-energy-manager.0.json` ist weiterhin im PR-Kommentar vom 2026-12-30 11:03:04 UTC verlinkt. Die Objektprüfung ist damit nachweislich auf den angehängten Dump gelaufen.
- Ergebnis: Objekt- und automatischer Adaptercheck sind bestanden; Maintainer-, AI-Precheck- und Responsive-Design-Prüfung bleiben offen. Der Adapter ist noch nicht offiziell in LATEST aufgenommen.

**Offene Adapter-Pull-Requests**
- PR [#80](https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/80) (`fix/0.7.3-awattar-i18n`) weiterhin offen, nicht gemergt; Head `91f62a1eb40b113ad873dd84d8f233522dd69e2b`.
- PR [#81](https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/81) (`fix/awattar-object-i18n-7613`) weiterhin offen, nicht gemergt; Head `8cdb49d161b5acd9c4bd0f008d52ff719733ad89`. Inhaltliche Überschneidung mit #80 bleibt bestehen; keine der beiden PRs wurde geändert.
- PR [#82](https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/82) zur Dokumentationsaktualisierung ist ebenfalls offen und nicht gemergt; Head `3cb7b21487804fa3597a3fcbdef33b7b6bc955cb`, Ziel `main`. Er ist von der Handoff-Codebasis getrennt.
- In der aktuellen Liste offener PRs gibt es keinen PR mit Head-Branch `ai/energy-handoff`. Keine PR-Aktion wurde ausgeführt.

**Produktivsystem – ausschließlich lesende Momentaufnahme**
- Gerät `iob` war online. Verwendet wurden nur `iobroker state get` und `iobroker object get`; keine State-Schreibvorgänge, Schaltbefehle, Installationen oder Neustarts.
- `system.adapter.hotwin-energy-manager.0.alive` wurde mit `val: true` gelesen (State-`ts` 2027-01-01 08:48:16.988 CET; `lc` 2026-12-29 22:38:10.760 CET). Die Instanzobjekt-Abfrage zur erneuten Versionsbestätigung wurde nicht erfolgreich abgeschlossen; daher wird hier keine aktuelle Adapterversion behauptet.
- `hotwin-energy-manager.0.info.connection` lieferte `val: true`, der gespeicherte State-Zeitstempel lag jedoch bei 2026-12-29 22:38:35.472 CET. Dieser alte Zeitstempel ist kein frischer Verbindungsnachweis.
- Wohnzimmer Terrarium: Hauptmessstelle `shelly.0.shellyplugsg3#907069423db0#1.Relay0.Power` = **170,3 W**, State-Zeitstempel 2027-01-01 08:47:00.126 CET; Heizungs-Messstelle `zigbee2mqtt.0.0xa4c138f02d255d0b.load_power` = **92 W**, Zeitstempel 08:42:15.595 CET.
- Wohnzimmer Aquarium: Hauptmessstelle `shelly.0.shellyplugsg3#28372f275ee0#1.Relay0.Power` = **67,5 W**, Zeitstempel 2027-01-01 03:03:00.823 CET; Heizstab-Messstelle `zigbee2mqtt.0.0xa4c138c3cb1a3210.load_power` = **52 W**, Zeitstempel 08:25:30.784 CET.
- **Wichtiger neuer Befund:** Beide in der Übergabe genannten Pumpen-Aliasobjekte `alias.0.Räume.Wohnzimmer.Terrarium_Pumpe_1.ELECTRIC_POWER` und `alias.0.Räume.Wohnzimmer.Aquarium_Pumpe.ELECTRIC_POWER` wurden mit `iobroker object get` als nicht vorhanden gemeldet. `iobroker state get` meldete jeweils `Alias ... has no target`. Die Pumpenwerte sind damit aktuell nicht über diese Alias-IDs lesbar.
- Es liegt nur eine Momentaufnahme vor. Beim Aquarium ist der Hauptmesswert mehrere Stunden alt; der Heizstabwert ist älter als das 15-Minuten-Frischefenster. Beim Terrarium fehlt der Pumpenwert. Daher wurde **keine Restleistung berechnet** und kein belastbarer Praxisnachweis für die Überlappungslogik behauptet.
- Die fehlenden Aliasobjekte sind ein Befund, keine Freigabe zur Reparatur. Keine Alias-/Produktivobjekte wurden verändert.

**Nächste Schritte**
1. PR #7613: Maintainer-Prüfung abwarten; insbesondere `ai-check missing`, `rd-check missing` und `ai-precheck ?` sind noch offen. Keine erneute Checker-Auslösung ohne neuen Anlass.
2. Produktionsabgleich: Vor jeder Berechnung zuerst die fehlenden Pumpen-Aliasobjekte bzw. deren aktuelle Zuordnung rein lesend klären. Änderungen an Aliasen oder Geräten nur nach ausdrücklicher Freigabe.
3. Danach mehrere zeitlich passende Haupt-/Unterzähler-Messreihen erfassen. Veraltete Werte, fehlende Pumpenwerte und alte `info.connection`-Zeitstempel nicht als aktuelle Messung behandeln.
4. Die Bluefox-Punkte aus Abschnitt I bleiben offen; der grüne CI-Lauf ersetzt weder diese fachliche Prüfung noch den Live-Sprach-/Dashboard-Praxistest.
5. `test:package` und `test:integration` bleiben separat vom CI-Workflow. Vor einer späteren Freigabe die vorhandenen lokalen Nachweise nur dann übernehmen, wenn die Codebasis seit dem geprüften Commit nachweislich unverändert ist.
6. Keine Produktivänderungen, Installation, Neustarts, Geräte-Schaltbefehle, PR-Merges, Tags oder Veröffentlichungen ohne ausdrückliche Freigabe.

## L. Tägliche Prüfung – 2027-01-02 08:04 CET

**Branch / Commit / Übergabedatei**
- Branch: `ai/energy-handoff`.
- Aktueller Branch-Head zu Beginn: `3615a15c9c1a10091aeacdfcfcb1c17c41f1f656` (`docs: record Jan 1 daily verification results`, 2027-01-01 07:49:31 UTC).
- Die Commit-Dateiliste enthält ausschließlich `AI_HANDOFF.md`; seit dem letzten dokumentierten Lauf wurden keine Adapter-Quelldateien geändert.
- Die aktuelle Übergabedatei wurde vor der Prüfung vollständig abgerufen und als verbindlicher Arbeitsplan verwendet.

**CI – exakter aktueller Handoff-Commit**
- GitHub Actions [Test and Release – Run 53109130554](https://github.com/hotwin/ioBroker.hotwin-energy-manager/actions/runs/53109130554), Run 642, Event `push`, Branch `ai/energy-handoff`, Head `3615a15c9c1a10091aeacdfcfcb1c17c41f1f656`.
- Status: `completed / success`; erstellt 2027-01-01 07:49:34 UTC, zuletzt aktualisiert 07:58:14 UTC.
- 13 Jobs insgesamt: **10 erfolgreich**, **3 übersprungen**, **0 fehlgeschlagen**. Erfolgreich: `check-and-lint` sowie alle neun Adapter-Test-Matrixjobs (Node 22/24/26 auf Ubuntu, Windows und macOS). Übersprungen: `deploy`, `repository-check`, `repository-check-after-publish`.
- Die Workflow-Datei `.github/workflows/test-and-release.yml` auf diesem Branch wurde erneut gelesen. `check-and-lint` führt `ioBroker/testing-action-check@v2`, `npm run test:unit`, `npm run check:dashboard` und `npm pack --dry-run` aus. `npm run test:package` und `npm run test:integration` sind nicht Teil dieses Workflows und werden durch Run 53109130554 nicht bestätigt.
- Die drei übersprungenen Jobs sind kein Nachweis für Repository-Checker, Veröffentlichung oder Release.

**ioBroker.repositories PR #7613**
- [PR #7613 – Add hotwin-energy-manager to LATEST](https://github.com/ioBroker/ioBroker.repositories/pull/7613) ist weiterhin `open`, nicht gemergt; `updated_at` = 2027-01-01 22:27:48 UTC.
- Labels beim Abruf: `new at LATEST`, `REVIEW pending (by mcm1957)`, `objects ✔`, `auto-checked ✔`, `31.12.2026`, `ai-check missing`, `rd-check missing`, `⌛wip⌛`, `ai-precheck ?`.
- Kommentarverlauf: 9 Kommentare; neuester Kommentar weiterhin der automatische Object Structure Check vom 2026-12-30 11:12:47 UTC. Er bestätigt 2.101 geprüfte Objekte und keine Fehler oder Warnungen. Der automatische Adapter-Checker vom 2026-12-30 11:11:13 UTC meldet `No errors found`, aber weiterhin W0062 (optionale Entwicklungs-/ESLint-Pakete) und W4001 (noch nicht in LATEST; laut Checker bei vorhandenem Aufnahme-PR ignorierbar) sowie Vorschläge.
- Eingereichte Reviews: 0. Inline-Review-Threads: 0. Damit ist keine manuelle Maintainer-Freigabe dokumentiert; AI-Precheck und Responsive-Design-Prüfung sind laut Labels weiterhin offen.
- Der echte Objekt-Dump-Anhang vom 2026-12-30 11:03:04 UTC ist weiterhin im PR-Kommentar vorhanden.

**Weitere relevante offene PRs**
- Adapter-PR [#80](https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/80) – aWATTar-Übersetzungen: offen, nicht gemergt; zuletzt aktualisiert 2026-12-28.
- Adapter-PR [#81](https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/81) – Übersetzungen des aWATTar-Verfügbarkeitsobjekts: offen, nicht gemergt; zuletzt aktualisiert 2026-12-28.
- Dokumentations-PR [#82](https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/82) – README/Roadmap/Changelog: offen, nicht gemergt; zuletzt aktualisiert 2026-12-30.
- Native JSONConfig-Preview [#73](https://github.com/hotwin/ioBroker.hotwin-energy-manager/pull/73) bleibt offen und Draft. Keine PR wurde verändert oder zusammengeführt.

**Produktivsystem – ausschließlich lesende Momentaufnahme**
- Gerät `iob` war online. Verwendet wurden ausschließlich `iobroker state get` und `iobroker object get`. Keine State-Schreibvorgänge, Geräte-Schaltbefehle, Installationen oder Neustarts.
- Adapter-Alive: `system.adapter.hotwin-energy-manager.0.alive` = `true`, State-Zeitstempel 2027-01-02 08:03:19 CET. `hotwin-energy-manager.0.info.connection` = `true`, aber dessen State-Zeitstempel ist 2026-12-29 22:38:35 CET und damit kein frischer Verbindungsnachweis. Adapterversion wurde in diesem Lauf nicht erneut bestätigt.
- Terrarium-Hauptmessstelle `shelly.0.shellyplugsg3#907069423db0#1.Relay0.Power`: **75,5 W**, Zeitstempel 2027-01-02 08:03:00 CET. Terrarium-Heizung `zigbee2mqtt.0.0xa4c138f02d255d0b.load_power`: **0 W**, Zeitstempel 08:02:58 CET.
- Das im älteren Handoff genannte Alias `alias.0.Räume.Wohnzimmer.Terrarium_Pumpe_1.ELECTRIC_POWER` ist weiterhin nicht vorhanden bzw. meldet `Alias ... has no target`. **Zusätzlicher neuer Befund:** Ein anders verschachteltes Alias existiert: `alias.0.Räume.Wohnzimmer.Terrarium.Pumpe.ELECTRIC_POWER`. Es zeigt auf `zigbee2mqtt.0.0xa4c138f49dfd8818.load_power`, liefert **7 W**, aber der Zeitstempel ist 2026-12-29 15:26:20 CET und damit deutlich veraltet.
- Aquarium-Hauptmessstelle `shelly.0.shellyplugsg3#28372f275ee0#1.Relay0.Power`: **64,7 W**, Zeitstempel 2027-01-02 03:02:57 CET. Heizstab `zigbee2mqtt.0.0xa4c138c3cb1a3210.load_power`: **53 W**, Zeitstempel 07:52:29 CET.
- Das im älteren Handoff genannte Alias `alias.0.Räume.Wohnzimmer.Aquarium_Pumpe.ELECTRIC_POWER` ist nicht vorhanden bzw. meldet `Alias ... has no target`. **Zusätzlicher neuer Befund:** Ein anders verschachteltes Alias existiert: `alias.0.Räume.Wohnzimmer.Aquarium.Aquarium_Pumpe.ELECTRIC_POWER`. Es zeigt auf `matter.0.controller.6.ElectricalSensor-2.ELECTRIC_POWER`, liefert **7,6 W**, Zeitstempel 2026-12-30 13:34:36 CET und ist damit ebenfalls deutlich veraltet.
- Die alternativen, tatsächlich vorhandenen Pumpen-Aliase sind somit auffindbar, aber ihre letzten Werte sind nicht frisch. Beim Aquarium ist auch der Hauptwert rund fünf Stunden alt. Es wurden deshalb **keine Restleistungen berechnet** und kein Praxisnachweis der aktuellen Überlappungsaufteilung erbracht. Die genaue physische Zuordnung der Geräte bleibt Betreiberbestätigung.
- Kein Dashboard-Abgleich wurde in diesem Lauf durchgeführt. Keine produktiven Objekte, Aliase oder Zustände wurden verändert.

**Nächste Schritte**
1. PR #7613 weiter auf manuelle Maintainer-Prüfung beobachten. Keine erneute Checker-Auslösung ohne neuen Anlass; aktuell keine Reviews oder neuen Kommentare seit 2026-12-30.
2. Pumpen-Messwerte und ihre tatsächliche Zuordnung mit mehreren frischen, zeitlich passenden Messreihen prüfen. Die beiden anders verschachtelten Alias-IDs sind Kandidaten, aber wegen ihrer alten Zeitstempel kein gültiger aktueller Messnachweis.
3. Aquarium-Hauptwert und Pumpenwerte müssen vor einer Restleistungsberechnung frisch und zeitlich passend vorliegen. Terrarium-Hauptwert und Heizung waren in dieser Momentaufnahme frisch, die Pumpe jedoch nicht.
4. Bluefox-Punkte aus Abschnitt I bleiben offen; diese CI-Prüfung ersetzt weder Snapshot-/Ledger-/History-Prüfung noch den Dashboard-/Sprach-Praxistest.
5. `test:package` und `test:integration` bleiben separat nachzuweisen, falls kein bereits vorhandener Nachweis für exakt denselben Code-Commit vorliegt.
6. Keine Produktivänderungen, Installationen, Neustarts, Geräte-Schaltbefehle, PR-Merges, Tags oder Veröffentlichungen ohne ausdrückliche Freigabe.

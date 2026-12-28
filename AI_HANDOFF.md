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

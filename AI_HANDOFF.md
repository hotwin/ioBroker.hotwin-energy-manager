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

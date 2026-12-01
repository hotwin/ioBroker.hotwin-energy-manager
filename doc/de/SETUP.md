# Energy Manager einrichten

## Installation

Bis zur Aufnahme in ein offizielles ioBroker-Repository installiere das veröffentlichte npm-Paket auf dem ioBroker-Host:

```sh
iob url iobroker.hotwin-energy-manager
```

Nach der Aufnahme ist die Installation über **Adapter** im ioBroker Admin möglich.

## Einrichtung

Die Adapterkennung lautet jetzt `hotwin-energy-manager`. ioBroker legt dafür eine neue Instanz an. Bisherige Einstellungen und Verbrauchsdaten bleiben bei der alten Instanz.

1. Lege im ioBroker Admin eine Funktionsaufzählung namens **Strommessung** oder **Energy measurement** an.
2. Füge die numerischen Messdatenpunkte, deren Kanal oder das Gerät hinzu. **W** oder **kW** liefern die Live-Leistung, ein fortlaufender Zähler in **Wh** oder **kWh** liefert den Verbrauch. Lege Leistung und Energie nach Möglichkeit in denselben Kanal.
3. Weise Geräte über die ioBroker-Raumaufzählungen zu. Manuell hinterlegte Raumnamen haben Vorrang. Die automatische Shelly-Erkennung lässt sich in der Instanzkonfiguration abschalten.
4. Aktiviere die Instanz und öffne Energy Manager im Admin-Menü. Optional erreichst du das Dashboard über den Web-Adapter unter `/hotwin-energy-manager/index.html` mit integriertem Socket und aktivierten WebSockets.
5. Hinterlege die Nettobestandteile deines Vertrags und die Mehrwertsteuer in der Instanzkonfiguration. Aktiviere den berechneten Bruttotarif, sobald du die Bestandteile geprüft hast.

Der Adapter speichert Verbrauch anhand fortlaufender Zählerstände. Rücksetzungen, längere Messlücken und Intervalle über Mitternacht setzen den Ausgangswert neu. Die Aufzeichnung beginnt mit der Installation. Geräte mit reiner Leistungsmessung tragen zur Live-Leistung bei. Bei einem Preisintervall- oder Tarifwechsel zwischen Messungen wird der Verbrauch erfasst und bleibt ohne Kostenbewertung. Die Statistik zeigt erfasste variable Kosten und bewertete Kilowattstunden. Monatliche Fixkosten und Abschläge stehen unter Stromvertrag. Vergleiche den verwendeten aWATTar-Spotmarktpreis für Deutschland mit dem Preisindex deines Anbieters.

Schließe überlappende Haupt- oder Unterzähler in den manuellen Energiequellen aus, damit die Summen sie nur einmal enthalten. Geräte mit uneindeutiger Datenpunktstruktur lassen sich ebenfalls manuell zuordnen. Der Adapter behält bis zu 400 Tageswerte in ioBroker.

Wähle für den Hauptzähler separate Leistungs- (W oder kW) und Zählerstandsdatenpunkte (Wh oder kWh). Die Übersicht unterscheidet einen fehlenden Zählerstand von einem ungültigen Messwert. Aktiviere „Nicht zugeordnete Leistung anzeigen“ nur, wenn alle einbezogenen Leistungsmessstellen hinter dem Hauptzähler liegen und sich nicht überschneiden. Die Differenz wird nur bei gültigen, maximal 60 Sekunden alten Leistungsmessungen mit höchstens 30 Sekunden Zeitabstand und ohne doppelte Datenpunkte (einschließlich ioBroker-Aliasen) angezeigt.

`info.connection` zeigt, ob die letzte lokale Erfassungsrunde erfolgreich war. `info.awattarAvailable` zeigt, ob ein aWATTar-Spotpreis für das laufende Intervall vorliegt. Bei einer API-Störung kann ein zwischengespeicherter Preis bis zum Ende seines Intervalls weiter verfügbar sein. Nach Fehlern wartet der Adapter zwischen einer und 15 Minuten bis zum nächsten Abruf.

### Daten aus einer alten Instanz übernehmen

Ab der Entwicklungsversion Beta 9 kopiert der optionale Konsolenbefehl Einstellungen, Tarifdaten, Gerätealiase und den gespeicherten Verbrauch aus einer installierten `energy-manager`-Instanz in eine installierte `hotwin-energy-manager`-Instanz. Vorhandene Tages-, Stunden-, Geräte- und Preisverläufe werden übernommen. Die neue Instanz ermittelt den Zähler-Ausgangswert erneut.

1. Deaktiviere beide Instanzen im ioBroker Admin und warte, bis sie gestoppt sind. Lass die alte Instanz installiert. Verwende das ioBroker-Hostkonto und führe den Befehl aus dem Installationsverzeichnis aus (meist `/opt/iobroker`). Führe die Migration in einem Multihost-System nur auf dem Host der Zielinstanz aus. Lass beide Instanzen deaktiviert und bearbeite ihre Einstellungen während der Übernahme nicht.
2. Starte den Probelauf. Ersetze die jeweilige `0` durch die tatsächliche Instanznummer. Die Ausgabe zeigt die betroffenen Einstellungen, den Verlauf beider Instanzen und bestehende Zieldaten, die ersetzt würden.

   ```bash
   node node_modules/iobroker.hotwin-energy-manager/lib/migrate-legacy.js --from 0 --to 0
   ```

3. Erstelle mit `iobroker backup` ein ioBroker-Backup. Führe dann den folgenden Befehl aus. Wähle für die Sicherungsdatei einen neuen Namen in einem privaten Verzeichnis. Der Befehl sichert beide Instanzen in einer privaten Datei, bevor er das Ziel ändert.

   ```bash
   node node_modules/iobroker.hotwin-energy-manager/lib/migrate-legacy.js --from 0 --to 0 --apply --backup ./energy-migration-backup.json
   ```

   Wenn der Probelauf einen Konflikt meldet, ergänze `--overwrite` nur dann, wenn du die aufgeführten Zieleinstellungen und gegebenenfalls den gesamten Zielverlauf ersetzen möchtest. Verläufe werden als Ganzes kopiert. Der Befehl ändert weder die alte Instanz noch ihre Daten.

4. Aktiviere nach erfolgreicher Übernahme die neue Instanz und überprüfe Vertrag, Gerätealiase und Statistik im Admin. Bewahre die alte Instanz und beide Sicherungen bis zum Abschluss der Prüfung auf.

Meldet der Befehl einen Fehler nach einem Schreibversuch, lass beide Instanzen deaktiviert und wiederhole den Probelauf. Bereits übernommene Einstellungen und identische Verläufe werden beim nächsten Lauf übersprungen. Bewahre die ursprüngliche Sicherung auf und verwende für jeden Schreibversuch einen neuen Dateinamen. Mit dem ioBroker-Backup kannst du den vorherigen Stand der Installation wiederherstellen. Wenn nach einem Prozessabbruch `iobroker-data/.hotwin-energy-manager-migration.lock` zurückbleibt, entferne die Datei erst, wenn du geprüft hast, dass keine Migration mehr läuft.

## Shelly: fehlende Live-Messwerte

Wenn ein erkannter Shelly trotz aktiver Last 0 W oder einen veralteten Schaltzustand liefert, prüfe zuerst die Originaldatenpunkte im Shelly-Adapter und die MQTT-Einstellungen in der Geräte-Weboberfläche. Bei Gen2+ müssen laut Shelly-Adapter-Dokumentation alle RPC-Optionen einschließlich generischer Statusmeldungen aktiviert sein. Der interne MQTT-Broker verwendet standardmäßig Port 1882. Vergleiche Leistung, Schaltzustand und Zähleranstieg am Gerät mit ioBroker. Siehe [MQTT-Dokumentation des Shelly-Adapters](https://github.com/iobroker-community-adapters/ioBroker.shelly/blob/master/docs/de/protocol-mqtt.md).


### Hauptzähler als Gesamtverbrauch

Ist „Nicht zugeordnete Leistung anzeigen“ aktiviert und ein fortlaufender Hauptzähler in Wh/kWh eingerichtet, bestimmt dessen Zuwachs ab Aktivierung den neuen Gesamtverbrauch inklusive nicht zugeordneter Energie. Alle einbezogenen Geräte müssen hinter diesem Zähler liegen; ein reiner Netzbezugszähler ist bei PV-Eigenverbrauch kein Haushaltsverbrauchszähler. Vorherige Aufzeichnungen bleiben erhalten. Bei fehlenden oder nicht vergleichbaren Messwerten wird die Geräteaufteilung als unvollständig markiert. Der Rest wird nur aus vergleichbaren Zählerzuwächsen ermittelt, nicht aus absoluten Zählerständen. Kosten werden nur für bewertbare Tarifintervalle ausgewiesen. Beim Wechsel der Gesamtquelle wird zunächst eine neue Basis gebildet.


### Verbrauchsanalyse

Der zusätzliche Dashboard-Tab wertet höchstens zehn Kalenderjahre einschließlich des laufenden Jahres aus. Der Tagesverlauf nutzt zeitgewichtete Minutenmittelwerte der letzten sieben Tage; Langzeitprofile werden in 15-Minuten-Klassen und Leistungsverteilungen in 100-W-Klassen gespeichert. Fehlende Messzeiten werden nicht als null ergänzt. Monats- und Jahresverbräuche nutzen die vorhandenen Gesamtarchive. Historische Leistungskurven vor Aktivierung werden nicht automatisch importiert. Bei Wechsel der Messquelle beginnt die Lastanalyse neu. Der Tab kann in den Dashboard-Einstellungen kompakt angezeigt oder ausgeblendet werden.


### Geringere Datenbanklast

Live-Messwerte weiterhin als numerische Datenpunkte im normalen Messzyklus. Für die laufende Historie die gewünschten Datenpunkte in ioBroker Admin mit History, InfluxDB oder SQL loggen. Die automatische zusätzliche Live-Aufzeichnung per storeState entfällt; die tägliche Nachtragung bleibt erhalten. Dashboard-Snapshot und Periodenwerte werden minutenweise aktualisiert, Monatsarchive alle fünf Minuten sowie bei Start und Tageswechsel. Unveränderte eigene Datenpunkte werden nicht bei jeder Messung erneut abgefragt. Der vollständige Ledger bleibt vorerst im bisherigen Datenpunkt, um bestehende Migration und Sicherungen nicht zu gefährden.

Die erweiterte Verbrauchsanalyse bündelt Lastprofil, Histogramm, Lastdauerlinie und die 7-Tage-Leistungs-Heatmap in einer Auswahl. Die Heatmap zeigt Mittelwerte der vorhandenen Minutenwerte und keine geschätzten kWh. Die einklappbare Messwertdiagnose nutzt bereits vorhandene Messwerte und gibt Hinweise auf veraltete Daten, Zählerprüfungen, Ledger-Größe und Tagesarchivierung.

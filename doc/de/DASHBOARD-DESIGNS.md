# Dashboard-Designs

Diese Anleitung gilt für die **private Design-Testfassung `0.6.2-beta.3.design.4`**. Sie ist nicht Bestandteil des veröffentlichten npm-Adapters 0.6.1. Die Design-Testfassungen sind vom Fehlerkorrekturzweig für 0.6.2 getrennt.

## Wo stelle ich das Design ein?

- **Instanzen → Energy Manager → Dashboard-Design** speichert die Vorgabe für die Instanz. Das Speichern der Instanzkonfiguration kann einen Adapterneustart auslösen.
- **Darstellung** im Energy-Manager-Dashboard setzt eine Auswahl nur für diesen Browser und diese Instanz, ohne Adapterneustart. **Instanzvorgabe verwenden** entfernt die persönliche Design- und Layout-Auswahl.
- **Erweitert → Kompakte Dashboard-Updates** ist eine technische Option für die Datenbanklast. Sie ist nicht dasselbe wie **Web 2.0 kompakt**.

## Die Ansichten von alt nach neu

| Auswahl | Was man sieht |
| --- | --- |
| Erstes Dashboard (Nov. 2026) | Historischer Aufbau vom 24. November mit drei Kennzahlen, Gerätetabelle und Preisvorschau. Nutzt die Live-Daten des aktuellen Adapters statt des damaligen JSON-Imports. |
| Altes Dashboard (0.6.1) | Die frühere Menüleiste mit direkten Einträgen für Geräte, Räume, Statistik, Preise, Kosten, Vertrag und Updates. Darunter nutzt es die heutige Datenanzeige. |
| Aktuelles Dashboard | Die bisherige Standardansicht mit gruppierter Navigation. |
| Web 2.0 | Eigenes Design mit Linien-Icons, getrennten Kachel- und Akzentfarben, optionaler Seitenleiste und zuschaltbarer Kompaktansicht. |

Hell, dunkel und automatisch sind von der Auswahl des Designs getrennt. Nur Web 2.0 verwendet die frei wählbare Kachel- und Akzentfarbe.

## Web 2.0 und Kompaktansicht

1. **Darstellung → Design → Web 2.0** wählen.
2. **Kompakte Ansicht** einschalten, wenn weniger auf einmal zu sehen sein soll.
3. In der **Übersicht** und unter **Räume** jeweils **Kacheln** oder **Liste** wählen. Beim Aufklappen belegt ein Raum im Kachelraster eine ganze Zeile. Die Geräteliste steht unter dem Raumkopf; geschlossene Nachbarkacheln bleiben klein.
4. Links oder oben navigieren: Die Seitenleiste steht auf breiten Bildschirmen links und klappt auf schmaleren Bildschirmen wieder in die obere Navigation um.
5. Unter **Strompreise** bleibt der aktuelle Brutto-Arbeitspreis sichtbar, wenn die Preisliste geschlossen ist. Stundenverbrauch und Tageskosten der letzten sieben Tage stehen in der Kompaktansicht untereinander. Eine geschlossene Kachel wächst nicht mit der offenen.
6. Geöffnete und geschlossene Abschnitte, Räume und Gerätegruppen werden im Browser gespeichert. Sie bleiben beim Neuladen erhalten. Ein anderer Browser übernimmt sie nicht automatisch.

**Räume nach Gruppen:** Der Energy Manager verwendet vorhandene übergeordnete ioBroker-Raumkategorien. Sind keine vorhanden, bleibt die Ansicht flach. Er legt keine Etagen an und verschiebt keine Geräte. Bei nicht eindeutig zuordenbaren gleichnamigen Räumen wird keine Gruppenzuordnung geraten.

**Ausblenden:** Der frühere Schalter aus den dev.7-Testversionen, um einzelne Bereiche in allen Designs dauerhaft auszublenden, ist in design.4 noch nicht enthalten. Zuklappen ist davon zu unterscheiden: Es ändert nur die Darstellung, nicht die Messung, Kostenberechnung oder Speicherung.

## Testen und melden

- Privates Paket nach einem ioBroker-Backup auf den Testhost kopieren:
  `iobroker url /absoluter/pfad/iobroker.hotwin-energy-manager-0.6.2-beta.3.design.4.tgz hotwin-energy-manager`
- Für einen Layoutfehler bitte Version, Design, Kacheln/Liste, ungefähre Fensterbreite und den aufgeklappten Bereich nennen. Keine privaten Rohdaten mitsenden.
- Den Stand der stabilen Fehlerkorrekturen zeigt [RELEASE-0.6.2.md](../../RELEASE-0.6.2.md). Die Aufnahme in das offizielle ioBroker-Repository ist ein eigener Prozess.

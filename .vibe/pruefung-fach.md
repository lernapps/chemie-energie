# Fachprüfung: Chemie, Sicherheit, Bildrechte (nur Bericht, nichts geändert)

## Schwer
1. `src/components/EnergieAnzeige.ts`, `system()` (Seite system/system-umgebung): Die gestrichelte Grenze (x 100–260, y 60–220) umschließt das ganze Glas samt Wasser (Glas x 140–220, y 100–200). Beschriftung und Satz sagen „System: das Salz … außen Wasser, Glas und Luft“. Das Bild lehrt das Gegenteil; die Pfeile enden zudem außerhalb des Glases (x 132/228). Vorschlag: Salz als Bodensatz/Teilchen zeichnen, Grenze nur darum, Pfeile zwischen Wasser und Salz; Test ergänzen.
2. `exotherm/exotherm-endotherm.yaml`: „**Zu Hause** geht das harmlos so: … Brausepulver“ (en „At home you can do this safely“) steht direkt nach Versuch 1 (Magnesium in Salzsäure, wird warm). „Das“ bezieht sich damit auf den Säureversuch, und Brausepulver wird kälter, nicht wärmer. Vorschlag: hinter Versuch 2 setzen: „Eine harmlose Version von Versuch 2 für zu Hause: Brausepulver in wenig Wasser; das Glas wird etwas kühler.“
3. `system/loesungswaerme.yaml`: „Die Energie kommt aus der Umgebung, hier auch aus dem Wasser“ widerspricht dem Folgesatz „Im Diagramm zählt das gelöste Salz mit Wasser als Ganzes. Das Wasser kühlt ab, weil es die Energie zuerst liefert“ und der App-Festlegung (System = Salz). Als Ganzes gezählt, käme die Energie nicht aus diesem Wasser. Vorschlag: Stufen „Salz“ (mit Wasser-Molekülen) → „gelöste Ionen“, Wasser bleibt Umgebung; Satz „als Ganzes“ streichen.

## Mittel
4. `system/katalysator.yaml`: Braunstein zeigt nur GHS07 („gesundheitsschädlich“). Das belegte SDB (labbox SDS_DE_10324, geöffnet) führt auch H373 und GHS08. Vorschlag: Text „gesundheitsschädlich; kann bei längerer Einwirkung Organe schädigen“, Zeichen GHS08 ergänzen (Komponente kennt es noch nicht).
5. `exotherm-endotherm.yaml`, Versuch 1: nur Brille und GHS02. Die verlinkte Seilnacht-Vorschrift (Salzsäure 10/20 %) verlangt auch Schutzhandschuhe und nennt Haut-/Augen-/Atemwegsreizung (H315, H319, H335; Hedinger-SDB 10 % ebenso). Vorschlag: `handschuhe`, `ghs07` ergänzen; Gas „Wasserstoff“ nennen. (Falls bewusst < 10 %: so schreiben.)
6. `loesungswaerme.yaml`, de: „andere Salze wie Ammoniumnitrat oder auch Harnstoff“. Harnstoff ist kein Salz (en sagt richtig „substances“). Vorschlag: „andere Stoffe“.

## Leicht
7. `loesungswaerme.yaml` „Was du gemessen hast“ und `system-umgebung.yaml` „Erst misst du“: Gemessen wurde nichts, es sind Beispielwerte zum Ansehen. Vorschlag: „Was der Versuch zeigte“.
8. `katalysator.yaml`, `kat-ablauf`: „Berg niedriger“ ist kein zeitlicher Schritt zwischen Zugeben und Sprudeln. Vorschlag: durch „Span flammt auf“ ersetzen.
9. `katalysator.yaml`: GHS05 für H₂O₂ setzt ≥ 8 % voraus (belegt ist ein 30-%-SDB). Ohne Mengen korrekt nach Regel §5; Konzentrationsbereich in belege.md festhalten.
10. `VersuchZeichen.ts`: Herkunft nur „public-domain files of Wikimedia Commons“, ohne Dateinamen/Links. Vorschlag: Dateinamen eintragen.

## In Ordnung (geprüft)
Zahlen der Übungen und SVGs (Thermometer 21→15 und 18→25, Berg 4/7/1, Kurven 3/7/5/1), Alt-Texte dazu; Antwortschlüssel in den Datendateien stichprobenweise; Energiebilanz-Ketten; Richtung exo/endo; GDCh: 40 °C in höchstens fünf Minuten, Eisenpulver H228; Eigene Zeichnungen CC-BY-4.0 angegeben; LICENSE-Zeile; M009 und GHS07 auf Commons gemeinfrei. Keine gefährliche Heimanleitung mit Mengen. Verlinkte URLs erreichbar (einige erst nach 429-Wiederholung bzw. nicht erneut, s. u.).

## Ungeprüft
- ECHA und RiSU nicht geöffnet; SDB von BASF, TU Braunschweig, ITW (Citronensäure), Panreac, winlab, lobachemie nicht nachgeprüft; Linde/H220 nur Suchtreffer laut belege.md. GESTIS nicht benutzt.
- Commons-Lizenz für M004, GHS02, GHS05 (429); „unverändert übernommen“ nicht gegen die Originalpfade verglichen; GHS03 ebenso.
- Inhalte der Wikipedia-Seiten; Erreichbarkeit nach 429 nicht für alle erneut geprüft (u. a. Kerze, Wasserkocher, Solar_cell, Catalytic_converter, Combustion, Aktivierungsenergie).
- Temperaturwerte der Versuche (als Beispielwerte gekennzeichnet). Seiten nicht im Browser angesehen; Befund 1 aus den Koordinaten abgeleitet. Tests/`lernapps check` nicht ausgeführt.

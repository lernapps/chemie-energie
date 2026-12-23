# Energie bei chemischen Reaktionen: erste Fassung

Erklär-App (Deutsch und Englisch) für `chemie/energie`, Issue lernapps/apps#427.

## Was gebaut ist

| Kapitel | Seiten |
|---|---|
| Energie wandelt sich um | Energieformen · Das brauchst du · Energie wird umgewandelt · Die Energie bleibt erhalten |
| Exotherm, endotherm und der Anstoß | Exotherm und endotherm · Das Energiediagramm · Aktivierungsenergie |
| System, Umgebung und Katalysator | System und Umgebung · Das brauchst du · Wärme beim Lösen · Der Katalysator |

9 Lernseiten (eine je Baustein), 2 Wiederholungsseiten, Selbsteinschätzung je Kapitel, Glossar, Content-Guide, README.

Komponenten:

- `EnergieAnzeige` (neu, nur Anzeige): Energiekette, Stufen, Berg, Katalysator, System und Umgebung, Schritt für Schritt.
- `VersuchAnzeige` (C-02, aus `chemie-stoffe` 9bc18a6): Versuche zum Zusehen.
- Ein Test prüft die vier Aufgabengeneratoren mit einem naiven Löser über 67 Seeds.

## Schlussprüfungen

Zwei frische Agenten ohne Vorwissen; Berichte: `.vibe/pruefung-kind.md`, `.vibe/pruefung-fach.md`. Die Korrekturen sind mit
Tests, `lernapps check` und im Browser (360 px, de/en, betroffene Übungen geklickt) geprüft, aber **von keinem frischen
Agenten erneut gegengeprüft** (auch nicht fachlich).

### Fachprüfung (Chemie, Sicherheit, Bildrechte)

| Fund | Änderung |
|---|---|
| schwer: Systembild umschloss Glas samt Wasser | Salz als Bodensatz, Grenze nur darum, Pfeile zwischen Wasser und Salz; Test ergänzt |
| schwer: „Zu Hause“ bezog sich auf den Säureversuch | hinter Versuch 2, als harmlose Version davon |
| schwer: Lösungswärme zählte Wasser zum System | Stufen „festes Salz“ → „gelöstes Salz“, Wasser ist Umgebung, Satz „als Ganzes“ gestrichen |
| mittel: Braunstein ohne H373 | Text ergänzt („kann … Organe schädigen“); **Zeichen GHS08 fehlt**, C-02 kennt es nicht und wird hier nicht geändert |
| mittel: Versuch 1 ohne Handschuhe und Säuregefahr | Handschuhe, GHS07, Gas „Wasserstoff“ genannt |
| mittel: Harnstoff als „Salz“ | „andere Stoffe“ |
| leicht: „gemessen“ bei Beispielwerten | umformuliert |
| leicht: „Berg niedriger“ als Zeitschritt | ersetzt durch „Span flammt auf“ |
| leicht: Konzentrationsbereich H₂O₂ | in `.vibe/belege.md` |
| leicht: Zeichen ohne Commons-Dateinamen | nicht geändert: Datei gehört zu C-02; Dateinamen ungeprüft |

### Prüfung als Kind (de/en, 360 px)

| Fund | Änderung |
|---|---|
| hoch: Systembild, Diagramm beim Lösen | wie oben |
| mittel: nackte Kennungen auf „Das brauchst du“ | nicht geändert: Fund an die Vorlage |
| mittel: pauschale Rückmeldung | eigene Denkanstöße für „beide“/„keines“ und die übrigen Wahlen; bei frei getippten Zahlen ohne bekannten Fehler bleibt der Standardtext der Vorlage |
| mittel: Zuordnung verriet die Lösung | jetzt Mehrfachauswahl „Was gehört zur Umgebung?“ mit gelösten Ionen als Ablenker |
| mittel: Pfeil durch die Beschriftung | Wort steht über der oberen Stufe |
| mittel: Wortbruch in Sortieraufgaben | „Zugeben“ statt „Dazugeben“; der Umbruch selbst ist ein Fund an die Vorlage und kommt bei langen Wörtern weiter vor |
| niedrig: „1 Teile“, „Teile“ unerklärt, Geschichte springt, „20 Teile“ keine Zahl | behoben |

## Entscheidungen

- **Systemgrenze ist eine Festlegung:** System = die reagierenden oder sich lösenden Stoffe; Wasser, Gefäß, Thermometer und
  Luft sind Umgebung. So bleibt „Die Umgebung wird wärmer: Das System gibt Energie ab“ überall gleich anwendbar. Das Issue
  schreibt „System (Reaktionsgefäß)“; die App nennt eine andere Grenze nicht falsch, sondern „nicht die Festlegung dieser App“.
- Magnesium mit Salzsäure und H₂O₂ mit Braunstein werden nur gezeigt, ohne Mengen und Anleitung.
- `.github/workflows/pages.yml`: Job `preview` abgeschaltet (`if: false`), weil Veröffentlichen und Pages für diese
  Arbeit ausgeschlossen sind. `app` prüft weiter, `deploy` (nur `main`) ist unverändert. **Ein Merge nach `main` löst
  `deploy` aus.**
- C-02 wurde nur umformatiert (`vp check --fix`, sonst `checks-pass` rot), inhaltlich nicht geändert.
- GESTIS-Vorfall: Ein Subagent rief die GESTIS-API mit einem nicht für uns ausgestellten Token auf. Die
  Berechtigungsprüfung sperrte das, die Sperre wurde nicht umgangen.
- Gefahren stammen aus offen zugänglichen Sicherheitsdatenblättern (Liste in `.vibe/belege.md`).

## Ungeprüft

- Gefahren nicht gegen ECHA oder RiSU: **ungeprüft**. Aktualität der Datenblätter: **ungeprüft**; Wasserstoff nur als
  Suchtreffer. Mehrere Datenblätter hat die Fachprüfung nicht nachgeprüft.
- Konzentrationen von Salzsäure und H₂O₂: **ungeprüft** (die App nennt keine; die Zeichen setzen 10 % Säure und H₂O₂ ab
  8 % voraus).
- Temperaturen (Beispiel- und Übungswerte): **ungeprüft**. Ammoniumnitrat und Harnstoff in gekauften Kältepacks: nur „oft“.
- Lizenz einiger Zeichen auf Commons (M004, GHS02, GHS03, GHS05) und „unverändert übernommen“: **ungeprüft**.
- Inhalte der Wikipedia-Links, vor allem der englischen: **ungeprüft**.
- Vorlesen, Tutor, Ziehen per Finger, echtes Handy, Dunkelmodus, Desktop-Abbildungen: **ungeprüft**.

## Funde an Vorlage, Werkzeug und Lernlandkarte

- Vorlage: „Das brauchst du“ zeigt Kennungen (`chemie/salze-loesen`) statt Titel.
- Vorlage: `ordering` bricht bei 360 px Wörter mitten durch (schmale Textspalte neben Griff und Pfeilen).
- Vorlage: Rückmeldung ohne passenden Fehler nur „Lies dazu noch einmal auf dieser Seite nach“.
- Vorlage: Zahlen aus Generatoren nehmen eine Einheit nur an, wenn die Aufgabe sie ausdrücklich setzt.
- Werkzeug: Die Medienübersicht meldet bei den eigenen CC-BY-4.0-Zeichnungen den fehlenden Autorennamen, `lernapps check`
  meldet dazu nichts.
- C-02: Das Zeichen GHS08 fehlt; Dateinamen der Commons-Zeichen fehlen.
- Lernlandkarte: Der Strang steht auf „draft“. Sie wurde nicht geändert.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_016Nmpwd7Tm1eyuHcrRNQsYt

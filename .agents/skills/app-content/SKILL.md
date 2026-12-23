---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Energie bei chemischen Reaktionen“, Deutsch (Ausgang) und Englisch. Plan und Auflagen:
`.vibe/plans/01-chemie-energie.md`; Belege: `.vibe/belege.md`.

## Curriculum

Strang `chemie/energie` der Lernlandkarte (https://lernapps.net/apps/map/chemie.json), kein Lehrplan. Keine
Klassenstufe in Titeln, Beschreibungen, Texten oder README.

## Competencies

Format: Baustein · Seite · Übungen. Kapitel = Ordner in `src/`, Reihenfolge in `src/app.yaml` und `chapter.yaml`.

Kapitel `umwandeln` (Energie wandelt sich um):

- Recap `kennzeichen-chemischer-reaktionen` · `das-brauchst-du` · `self-test`
- Ich kann Energieformen unterscheiden (`energieformen-unterscheiden`) · `energieformen` · `temperatur-oder-energie`,
  `formen-zuordnen`, `form-erkennen`, `wo-chemisch`
- Ich kann Energieumwandlungen bei Reaktionen beschreiben (`energieumwandlung-bei-reaktionen`) · `umwandlung` ·
  `umwandlung-zuordnen`, `gartenlampe`, `kerze-kuerzer`, `handwaermer-kette`
- Ich kann erklären, dass Energie erhalten bleibt (`energieerhaltung`) · `erhaltung` · `fehlender-balken`,
  `summe-gleich`, `lagerfeuer`, `handy-warm`, `wohin-die-sieben`, `licht-anteil`

Kapitel `exotherm`:

- Ich kann exotherm und endotherm unterscheiden (`exotherm-und-endotherm`) · `exotherm-endotherm` · `geraet-waehlen`,
  `thermometer-ablesen`, `einordnen`, `beobachtung`
- Ich kann Energiediagramme lesen (`energieschema-lesen`) · `energiediagramm` (Musterseite) · `woher-warm`,
  `diagramm-lesen`, `beschriften`, `diagramm-waehlen`, `zeichnen-schritte`
- Ich kann erklären, warum eine Reaktion einen Anstoß braucht (`aktivierungsenergie`) · `aktivierungsenergie` ·
  `anstoss`, `berg-markieren`, `ea-ablesen`, `ea-endotherm`, `holzstoss`, `methan`

Kapitel `system`:

- Ich kann den Energieaustausch mit der Umgebung beschreiben (`energieaustausch-mit-der-umgebung`) ·
  `system-umgebung` · `vorhersage`, `system-oder-umgebung`, `fluss-richtung`, `grenze`, `aussagen`
- Recap `salze-loesen`, `temperatur-und-reaktionsgeschwindigkeit` · `das-brauchst-du` · zwei `self-test`
- Ich kann erklären, warum sich Lösungen erwärmen oder abkühlen (`energie-beim-loesen-von-salzen`) ·
  `loesungswaerme` · `vorhersage-salz`, `waerme-oder-kalt`, `temperaturaenderung`, `erklaerung`, `pack-waehlen`
- Ich kann die Wirkung eines Katalysators erklären (`katalysator`) · `katalysator` · `kat-frage`,
  `diagramm-vergleichen`, `bleibt-gleich`, `warum-schneller`, `ea-mit-kat`, `kat-energie`,
  `kalter-katalysator`

## Content structure

- Lernseite: Einstieg (holt ab, siehe „Einstiege“; meist mit erster Aufgabe), Beobachten (Versuch),
  Erklären (`definition`, `EnergieAnzeige`), Üben (mindestens vier Übungen, gemischt). Abschnitts-ids `einstieg`,
  `beobachten`, `erklaeren`, `uebung`; `energieformen` nutzt `messen`, `formen`, `uebung`, `umwandlung` und
  `erhaltung` beginnen bei `beobachten`.
- Kapitelende: Abschnitt `rueckblick` (auf den Seiten, die ihn haben).
- Recap-Seite: `recap:` statt `competencies`, „Ich kann“-Satz, kurz, höchstens zwei `self-test`.
- Die Dateien in `src/umwandeln/` sind im JSON-Stil geschrieben (gültiges YAML), die anderen im Blockstil.
- Selbsteinschätzung: `selfAssessment` je `chapter.yaml`, zwei Übungen je Lernseite.

## Einstiege

Welt, Rolle, Ding, Frage, in kleinen Schritten vom Bekannten zum Neuen; geschrieben für jemanden, der die Seite
zufällig öffnet. Die Geschichte: ein Ausflug mit Zelt am Sportplatz, du führst das Notizheft „Wohin geht die Energie?“.

- Erste Lernseite (`energieformen`): führt Ausflug und Notizheft ein, drei bis fünf kurze Sätze.
- Kein Kehrvers: Keine zwei Lernseiten beginnen mit demselben Satz oder Muster. Jede beginnt mit ihrem eigenen Ding
  oder Vorgang (Kerze, Batterielampe, Streichhölzer …) und stellt ihre Frage direkt, ohne „Auf einem Ausflug …“ und
  ohne „Ins Notizheft kommt …“. Ausflug und Notizheft höchstens auf zwei Seiten, die erste eingeschlossen.
- Folgeseiten: kurz, ohne Vorwissen verständlich. „Stell dir vor“ / „Imagine“ steht nur auf der ersten Lernseite.
- `intro` in `src/app.yaml`: zwei, drei kurze Sätze, auch dazu, was man in der App tut.
- Satzbau: ein Gedanke je Satz, höchstens etwa 15 Wörter; ein neues Wort bekommt einen eigenen Satz, keinen Einschub;
  höchstens zwei neue Wörter. Gestrichene Erklärungen wandern dorthin, wo sie gebraucht werden.
- Überschriften des Einstiegs fragen und verraten nichts.
- Neue Dinge und Wörter werden eingeführt, bevor sie benutzt werden. „Danach kannst du …“ steht nach der Welt.
- Gefahrenhinweise bleiben beim Versuch. Der Einstieg verrät kein Ergebnis einer Vermutung.
- Wiederholungsseiten (`recap`) bekommen keine Welt und keine Rolle.

## Terminology

- „du“ / „you“, kurze Sätze. Ausgangsstoffe und Produkte (nicht Edukte), Aktivierungsenergie, System, Umgebung,
  Katalysator; „Vorgang“ für das Lösen eines Salzes (keine „Reaktion“).
- Jedes Fachwort steht genau einmal als `definition` (Glossar), auf der Seite, die es einführt.
- System = die Stoffe, die reagieren oder sich lösen; alles andere ist Umgebung. Das ist eine Festlegung: Eine andere
  Wahl heißt nie „physikalisch falsch“, sondern „nicht die Festlegung dieser App“.
- Chemische Energie nie dem Wachs allein zuschreiben: „Wachs und Sauerstoff zusammen“ (ebenso andere Verbrennungen).
- Zahlen ohne Beleg heißen „ausgedachte Übungswerte“ und rechnen in „Teilen“, nicht in kJ.
- Calciumchlorid immer „wasserfrei“.

## Exercise patterns

- Zwei Gemische A/B vergleichen (`generated`, vier gleich häufige Antworten, Fehler „vertauscht“ als Datenfeld):
  `einordnen` (`data/messungen.yaml`), `diagramm-waehlen` (`data/stufenfaelle.yaml`), `waerme-oder-kalt` und
  `fluss-richtung` (`data/loesungen.yaml`). In der Hälfte der „nur bei“-Fälle startet das kältere Gemisch höher,
  damit „größte Zahl“ nicht zum Ergebnis führt. Test: `src/components/NaiverLoeser.test.ts` (`naiv`, 67 Seeds).
  Eine neue `generated`-Übung kommt in diesen Test (Anzahl dort anpassen).
- Fall → Energieform (`form-erkennen`, `data/energiefaelle.yaml`): Ein Schlagwort vor dem Doppelpunkt führt zur falschen
  Form. Balkenrechnung (`fehlender-balken`), Umkehrrechnung (`licht-anteil`, `data/lichtanteile.yaml`). Jede
  `generated`-Übung hat einen naiven Löser im Test.
- Ablesen (`number` mit `figure` im `material`): `thermometer-ablesen`, `ea-ablesen`, `ea-endotherm`, `ea-mit-kat`,
  `kat-energie`.
- Jedes Kapitel beginnt einfach, aber nicht trivial, und endet mit den schwierigeren Übungen.
- `ordering` mit kurzen Einträgen ohne Zahlen und nur einer sinnvollen Reihenfolge; `matching`, `single-choice`,
  `multiple-choice`, `true-false`. Rückmeldungen nennen Fehler und Weg, nie das Ergebnis.

## Figures

- `EnergieAnzeige` (`src/components/`): `art` kette, stufen, berg, katalysator, system; Beispielzahlen, keine
  Messwerte. `VersuchAnzeige` (aus `chemie-stoffe`, nicht nachbauen oder ändern): Versuche, „nur zusehen“.
- `aktivierungsenergie` zeigt unter „Zwei Beobachtungen“ die Bildfolge `streichholz-folge.svg` (nur Ansehen).
- Wärme, die man aus der Entfernung spürt, ist Strahlung (in der Definition `Strahlungsenergie` erklärt).
- Eigene SVG in `src/images/`, `licence: CC-BY-4.0`; Übungen zeigen Bilder, keine Komponenten. Jedes Bild hat einen
  Alttext; `EnergieAnzeige` trägt die Ebene als Wort.
- Magnesium mit Salzsäure und Wasserstoffperoxid mit Braunstein nur zeigen: keine Mengen, keine Anleitung.

## Sources

Fakten aus den im Plan (Notes „Geprüfte Aussagen“) und in `.vibe/belege.md` genannten Quellen; auf den Seiten
Wikipedia-Links zum Weiterlesen. Gefahren aus offenen Sicherheitsdatenblättern, ECHA oder RiSU; die GESTIS-API und
nicht für uns ausgestellte Zugangsdaten sind tabu. Ungeprüftes steht im PR oder wird gestrichen.

## Adding a chapter or round

1. Baustein in der Karte lesen; Seite als Datei im Kapitelordner anlegen, in `pages` und ggf. `chapters` eintragen.
2. Nach den Mustern oben bauen (Vorbild `src/exotherm/energiediagramm.yaml`); Fachwörter als `definition`, einmal.
3. 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt.
4. `npx vp check --fix`, `npx vp test`, `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

- „endotherm: die Umgebung wird kälter“ nur mit „ohne Heizen“: Manche Reaktionen laufen nur, solange man heizt.
- Keine Übung, die sich aus Schlagwörtern, Reihenfolgewörtern oder einer Liste darüber lösen lässt.

- `ordering` darf nur eine sinnvolle Reihenfolge haben (Lernerprüfung der Musterseite).
- Nie „wird warm, also weniger Energie“ ohne Zwischenschritt: erst Umgebung benennen (Lernerprüfung).
- Höchstens etwa vier kurze Wörter je `ordering`-Eintrag (schmale Spalte bei 360 px).
- Bei A/B-Aufgaben die Startwerte variieren: Sonst lag „größte Zahl“ in etwa der Hälfte der Fälle richtig.

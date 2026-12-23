---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: code
prePushFailures: 0
failedChecks: { checks-pass: 13 }
---

# Plan: chemie-energie, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-23. Explore, Plan, Code, Commit.*

## Goal

Lernende verstehen, dass bei jeder chemischen Reaktion Energie umgewandelt wird, stellen Reaktionen als exotherm oder
endotherm im Energiediagramm dar und erklären, warum eine Reaktion einen Anstoß braucht (Leitidee aus Issue #427).

## Key decisions

- Archetyp `explainer`: Erklärseiten mit Übungen dazwischen (Issue).
- Format 2, `strand: chemie/energie`, `languages: [de, en]`, 3 Kapitel, 9 Bausteine, 9 Lernseiten (eine je Baustein).
- LICENSE: MIT, „Copyright (c) 2026 Oliver Jägle“; eigene Zeichnungen CC-BY-4.0.
- Eigene Komponente `EnergieAnzeige` (nur Anzeige): kein Block zeigt ein Diagramm, das schrittweise wächst.
- Musterseite `exotherm/energiediagramm`: nutzt die eigene Komponente und wartet nicht auf C-02.
- Kein `scope`, kein `open-task` (guess).
- Energiezähler: die Summe hat **immer auch die chemische Energie der Produkte**: chemisch (vorher) = chemisch
  (Produkte) + thermisch + Strahlung. Ohne den Rest-Balken entstünde die Fehlvorstellung „alles wird Wärme“.
- System = die Stoffe, die reagieren oder sich lösen; Umgebung = alles andere, auch Wasser, Gefäß und Thermometer
  (guess: Schulfestlegung; das Issue schreibt „System (Reaktionsgefäß)“).
- „Zu Hause“ nur: Brausepulver in Wasser. Reine Citronensäure nicht (GHS07, H319 und H335).
- Kältepack: die App zeigt ein Modell mit Ammoniumchlorid und sagt, dass gekaufte Packs oft Ammoniumnitrat oder
  Harnstoff enthalten (guess).
- „Wärmekissen“: in Kapitel 1 und 2 ist es der Eisenpulver-Handwärmer (chemische Reaktion). In Kapitel 3 ist es ein
  Beutel, in dem sich Calciumchlorid löst. Das Knick-Kissen mit Natriumacetat ist Kristallisation, keine Reaktion und
  kein Lösen; höchstens als Gegenbeispiel (Quellen: Notes „Geprüfte Aussagen“).
- Auflagen 1–5 des Orchestrators zu Recherche und Plan (Commit ad2fc16), gelten vor dem Plantext:
  1. Regeln §6: kein Push auf `main`, kein Veröffentlichen, keine Pages, kein Katalogeintrag; Ende ist der PR
     `work` → `main`. Die Aufgaben der Phase Commit zu Pages, Veröffentlichen, Listing und Push auf `main` werden mit
     `plan skip "Regeln §6"` übergangen. Nach der Musterseite prüft ein frischer Agent, dann ohne Halt weiter (sein
     Checkpoint ist durch Nachtrag 1 und diese Auflage beantwortet). Zwei frische Schlussprüfungen.
  2. Kapitel 1 beginnt mit einer Messung (C-02: Handwärmer und Thermometer), nicht mit Sortieren.
  3. Systemgrenze ist eine Festlegung: System = reagierende oder sich lösende Stoffe. Die Rückmeldung nennt eine
     andere Wahl nicht physikalisch falsch, sondern „nicht die Festlegung dieser App“. Begründung in den PR.
  4. Chemische Energie nie dem Wachs allein zuschreiben: immer „Wachs und Sauerstoff zusammen“ (ebenso bei anderen
     Verbrennungen).
  5. Magnesium mit Salzsäure und H₂O₂ mit Braunstein nur zeigen: keine Mengen, keine Anleitung.
- Das Lösen eines Salzes heißt „Vorgang“, nicht „Reaktion“ (guess; die Karte nennt es „Lösen eines Salzes“).

## Notes

### Stand der Einrichtung (2026-12-23) — zuerst lesen

- Erledigt: Recherche und Plan genehmigt (Auflagen unter Key decisions), `create`, Grundgerüst (Format 2,
  `chemie/energie`, de+en, ein Platzhalterkapitel `umwandeln`), Komponente `src/components/EnergieAnzeige.*`.
- Als Nächstes: Content-Guide (`.agents/skills/app-content/SKILL.md`), dann die Musterseite.
- C-02 liegt in `src/components/` (siehe „Komponente C-02“): offene Versuchsstellen damit füllen.

### Musterseite gebaut (`src/exotherm/energiediagramm.yaml`) — das übernehmen die übrigen Seiten

- Abschnitte `einstieg` (kurze Notizheft-Szene, erste Aufgabe), `beobachten`, `erklaeren`, `uebung`; vier Übungsarten.
- Versuch: `VersuchAnzeige`, „nur zusehen“ ohne Mengen, Sätze nennen nur Sichtbares, Quelle als Link darunter;
  vereinfachtes Bild wird so benannt.
- Zahlen nur mit Quelle (hier etwa 40 °C: GDCh, Wärmepflaster; 20 °C = angenommene Raumtemperatur). Sonst qualitativ;
  Übungswerte anonymer Gemische heißen „ausgedachte Übungswerte“. Eisenpulver H228 laut derselben Quelle, GESTIS offen.
- Fachwörter als `definition` (Glossar). Richtige Option nicht immer zuerst.
- `generated` mit Datei in `src/data/`, 4 gleich häufige Antworten, Fehler „vertauscht“ als Datenfeld.
- `ordering`: höchstens etwa vier kurze Wörter je Eintrag (bei 360 px schmale Spalte, Fund an die Vorlage, in den PR).
- Offen: Lerner- und Fachprüfung der Musterseite; Hinweis `prerequisites-in-order` verschwindet mit
  `exotherm-endotherm`; Kapitel `exotherm` hat erst diese Seite.

- Lehre aus der Lernerprüfung: `ordering` darf nur eine sinnvolle Reihenfolge haben (kein Schritt, der auch früher geht).
  Nie „wird warm, also weniger Energie“ ohne Zwischenschritt: erst Umgebung benennen, Gemisch wird warm, gibt Wärme ab;
  Temperatur ist nicht chemische Energie. Befunde: `.vibe/pruefung-muster.md`. Belege: `.vibe/belege.md`.
- Kapitel `exotherm` gebaut (3 Seiten); ungeprüft durch Lernende/Fach außer der Musterseite (vor den Fixes).
- Kapitel `umwandeln` gebaut (4 Seiten; `das-brauchst-du` steht nach der Messung, vor `umwandlung`); Lerner- und
  Fachprüfung offen, Content-Guide offen.

### Für den PR

- C-02 neu aus den Vorgaben übernommen (konzepte/komponenten/C-02, Stand `origin/vorgaben` d63e769): nur Formatierung
  geändert (`vp check --fix`).
- `.github/workflows/pages.yml`: entspricht wieder der Vorlage (Job `preview` mit ursprünglicher Bedingung, Fachabnahme).
  Laut Orchestrator schreibt er im privaten Repo ohne Pages nur den Branch `gh-pages`. Pages-Einstellungen und
  Sichtbarkeit nicht angefasst.

- GESTIS: Ein früherer Subagent rief die GESTIS-API mit einem nicht für uns ausgestellten Token auf; die Aktion wurde
  von der Berechtigungsprüfung gesperrt, nicht umgangen. Danach kein API-Aufruf mehr.
- Gefahren aus offenen Sicherheitsdatenblättern (Liste in `.vibe/belege.md`), nicht aus ECHA oder RiSU. Ungeprüft:
  Konzentrationen von Salzsäure und H₂O₂ (die App nennt keine; die Zeichen gelten für 10 % Säure bzw. H₂O₂ ab 8 %);
  Aktualität der Datenblätter; Ammoniumnitrat/Harnstoff in gekauften Kältepacks (nur „oft“).
- Ungeprüft: Temperaturen (Beispiel- oder Übungswerte); die englischen Wikipedia-Links nur auf Erreichbarkeit;
  Lerner- und Fachprüfung von Kapitel 3.

- Naiv-Test (`src/components/NaiverLoeser.test.ts`, 7 Generatoren, 67 Seeds): „größte Zahl“ lag erst in etwa der Hälfte
  richtig; Übungswerte geändert, jetzt ≥70 % falsch. Er liegt in `components/`, weil `src/` nichts anderes zulässt.
- Fachprüfung der Musterseite nicht einzeln gemacht; Teil der Schlussprüfung 2.

- Schlussprüfungen (`.vibe/pruefung-kind.md`, `.vibe/pruefung-fach.md`) eingearbeitet; PR-Text in `.vibe/pr.md`.
  Offen: PR öffnen.

### Befehle (in /home/user/chemie-energie)

- `npm install` (einmal je Container)
- `npx --no -- lernapps plan next | done | skip "<Grund>" | add`
- `npx --no -- lernapps create --archetype explainer` (nur in Phase code)
- dev: `npx vp dev` · nach jeder Seite `npx vp build` · vor jedem Commit `npx vp check --fix`
- test: `npx vp test --passWithNoTests` · check: `npx --no -- lernapps check` (CI nutzt Node 26, hier Node 22)
- Bilder ansehen: `npx vp build && npx --no -- lernapps screenshots`

### Vorgaben und Referenzen

- /home/user/vorgaben/konzepte/epic/regeln.md (gilt vor allem anderen; Nachträge unten lesen)
- /home/user/vorgaben/konzepte/epic/issues/427.md · konzepte/README.md · konzepte/C-02-versuch.md ·
  konzepte/daten/{stoffe.yaml,piktogramme/} (alle unter /home/user/vorgaben)
- Unter `.agents/skills/`: `lernapps-explainer/SKILL.md` und `references/{blocks,exercises,structure,components,rules,runtime}.md`;
  `lernapps-explainer-design/SKILL.md`, `references/{rules,map-rules}.md`;
  `lernapps-content-questions/references/question-types.md`; `lernapps-exercise-patterns/references/{chemistry,figures,page-structures}.md`;
  `lernapps-learner-check`, `lernapps-cli`, `lernapps-github`. Vorbild nach `create`/`npm install`:
  `node_modules/@lernapps/app-templates/explainer/src/`.
- Arbeitsweise: ein Subagent je Kapitel, Komponente und Prüfung; Antworten höchstens zehn Zeilen. Zwei Prüfungen vor
  dem PR (Kind der Zielstufe in beiden Sprachen; Fach, Sicherheit, Bildrechte). Kein Katalogeintrag, kein Merge,
  Lernlandkarte nicht ändern. Funde kommen in den PR.

### Karte (Strang energie, abgerufen 2026-12-23: https://lernapps.net/apps/map/chemie.json)

| Kapitel (Ordner) | Seite (Datei) | Baustein (`competencies`) | braucht |
|---|---|---|---|
| 1 Energie wandelt sich um / Energy changes form (`umwandeln`) | `das-brauchst-du` | `recap: chemie/kennzeichen-chemischer-reaktionen` | – |
| | `energieformen` | `energieformen-unterscheiden` | – |
| | `umwandlung` | `energieumwandlung-bei-reaktionen` | Formen; Kennzeichen (Recap) |
| | `erhaltung` | `energieerhaltung` | Umwandlung |
| 2 Exotherm, endotherm und der Anstoß / Exothermic, endothermic and the push (`exotherm`) | `exotherm-endotherm` | `exotherm-und-endotherm` | Umwandlung |
| | `energiediagramm` | `energieschema-lesen` | exotherm |
| | `aktivierungsenergie` | `aktivierungsenergie` | Diagramm |
| 3 System, Umgebung und Katalysator / System, surroundings and catalyst (`system`) | `das-brauchst-du` | `recap: [chemie/temperatur-und-reaktionsgeschwindigkeit, chemie/salze-loesen]` | – |
| | `system-umgebung` | `energieaustausch-mit-der-umgebung` | exotherm, Erhaltung |
| | `loesungswaerme` | `energie-beim-loesen-von-salzen` | salze-loesen (Recap), exotherm |
| | `katalysator` | `katalysator` | Aktivierungsenergie, Temperatur (Recap) |

Recap-Seiten nennen die „Ich kann“-Sätze: „Ich kann an Beobachtungen erkennen, dass eine chemische Reaktion
abgelaufen ist.“ · „Ich kann erklären, wie eine Änderung der Temperatur die Geschwindigkeit einer Reaktion
beeinflusst.“ · „Ich kann das Lösen eines Salzes in Wasser als Vorgang mit Ionen beschreiben.“ Kurz, ohne Neues,
höchstens zwei Übungen (`self-test` geht).

### Umfang

- Drin: vier Energieformen (chemisch, elektrisch, thermisch, Strahlung), Umwandlung, Erhaltung, exotherm/endotherm,
  qualitatives Energiediagramm, Aktivierungsenergie, System/Umgebung, Lösungswärme, Katalysator.
- Draußen: Reaktionen ohne Energieblick, Redox und galvanisches Element, Lösen als Teilchenvorgang (nur Recap),
  Bindungsenergien, Enthalpie-Rechnung, Temperatureinfluss (nur Recap).
- Fehlvorstellungen als Ablenker: Energie wird verbraucht oder erzeugt; bei endotherm entsteht „Kälte“; Wärme und
  Temperatur sind dasselbe; Anstoß nötig heißt endotherm; Aktivierungsenergie ist die freigesetzte Energie; der
  Katalysator wird verbraucht oder ändert die Höhe der Produkte; Bindungen brechen setzt Energie frei.

### Voraussetzungen je Seite, die die App nicht übt

`umwandeln/das-brauchst-du` wiederholt `kennzeichen-chemischer-reaktionen` (für `umwandlung`); `system/das-brauchst-du`
wiederholt `salze-loesen` (für `loesungswaerme`) und `temperatur-und-reaktionsgeschwindigkeit` (für `katalysator`).
Alle anderen `requires` der Karte übt die App auf einer früheren Seite; `ahead` braucht es nicht.

### Wie Lernende hinkommen (je Baustein: Weg · Fehlvorstellung, die die Rückmeldung fängt)

- `energieformen-unterscheiden`: Alltagsfälle nach „woran merkst du sie?“ sortieren · Wärme und Temperatur seien dasselbe.
- `energieumwandlung-bei-reaktionen`: Kette aus vorher und nachher selbst legen · Energie werde verbraucht.
- `energieerhaltung`: fehlenden Balken aus der Summe berechnen · Energie entstehe beim Verbrennen neu.
- `exotherm-und-endotherm`: Temperatur vorher und nachher ablesen, dann einordnen · bei endotherm entstehe „Kälte“.
- `energieschema-lesen`: aus der Messung die Lage der Produkte ableiten, dann Diagramm wählen und Schritte ordnen ·
  die höhere Stufe sei die wärmere Lösung.
- `aktivierungsenergie`: Berg ab den Ausgangsstoffen abmessen · Anstoß heiße endotherm; Ea sei die freigesetzte Energie.
- `energieaustausch-mit-der-umgebung`: erst System festlegen, dann Pfeil aus der Temperatur der Umgebung schließen ·
  das Gefäß sei das System; Kälte fließe hinein.
- `energie-beim-loesen-von-salzen`: Temperaturänderung messen, Energieabgabe oder -aufnahme folgern; Ionenmodell:
  Ionen aus dem Kristall lösen kostet Energie, Wasser-Moleküle um die Ionen setzen Energie frei; die Bilanz
  entscheidet · Bindungen brechen setze Energie frei.
- `katalysator`: zwei Kurven vergleichen (was ändert sich, was bleibt) · er werde verbraucht oder ändere die Produkte.

### Üben (Muster aus lernapps-exercise-patterns, references/chemistry.md)

Zuordnen (`matching`), aus Messwerten einordnen (`generated` aus Daten), ablesen (`number` mit `figure`), Schritte
ordnen (`ordering`), Aussagen beurteilen (`true-false`, `multiple-choice`), Erklärung wählen (`single-choice`).

### Datenbereich und Sprachen

Vier Energieformen; je Datei etwa 8 bis 12 Fälle (guess). `salze.yaml`: nur Salze mit belegtem Vorzeichen, mindestens
Ammoniumchlorid (kälter), Calciumchlorid wasserfrei (wärmer), Natriumchlorid (kaum); weitere nur mit Quelle. Das
Hexahydrat von Calciumchlorid kühlt: in Daten und Texten immer „wasserfrei“. Deutsch und Englisch vollständig.

### Geprüfte Aussagen (am 2026-12-23 geöffnet)

Karte: https://lernapps.net/apps/map/chemie.json (alle 9 Bausteine, `requires`, Sätze; Status der Karte: draft).
Lehrpläne: nicht nötig (Strang-App). Wikipedia-Seiten (de, CC BY-SA 4.0, nur Fakten):

| Baustein | Quelle (Titel · Adresse unter https://de.wikipedia.org/wiki/) | belegt |
|---|---|---|
| Energieformen | „Energieform“ · Energieform (ersten 100 000 Zeichen) | alle vier Formen stehen in der Tabelle |
| Umwandlung, exotherm | „Exotherme Reaktion“ · Exotherme_Reaktion | gibt Wärme ab; ΔH negativ, endotherm positiv |
| Erhaltung | „Energieerhaltungssatz“ · Energieerhaltungssatz | Gesamtenergie im abgeschlossenen System konstant |
| Diagramm, Aktivierung | „Aktivierungsenergie“ · Aktivierungsenergie | Barriere; Methan/Sauerstoff reagiert erst nach Anstoß |
| System | „Thermodynamisches System“ · Thermodynamisches_System | offen, geschlossen, abgeschlossen |
| Lösungswärme | „Lösungsenthalpie“ · L%C3%B6sungsw%C3%A4rme | Gitterenergie gegen Solvatationsenergie |
| Katalysator | „Katalysator“ · Katalysator | senkt Ea, anderer Weg, nicht verbraucht, ΔH gleich |

Weitere:
- CaCl₂ wasserfrei löst sich exotherm, Hexahydrat kühlt: „Calciumchlorid“ (Wikipedia).
- Temperaturversuch mit Salzen, Gefahren NH₄Cl (H302, H319) und CaCl₂ (H319): IQB, „Temperaturveränderung beim Lösen
  von Salzen“ (Gefährdungsbeurteilung, iqb.hu-berlin.de, Lernaufgaben_Chemie). Vorzeichen auch in `daten/stoffe.yaml`.
  Zahlenwerte für Temperaturen und Lösungsenthalpien: **nicht geprüft**.
- Eisen-Wärmepflaster = Oxidation (Rosten) von Eisen: GDCh, Nachrichten aus der Chemie, Experimentiervorschriften zu
  „Wärmepflaster, im Chemieunterricht nachgebaut“ (archiv.gdch.de/…/waermepflaster.pdf).
- Knick-Wärmekissen = Kristallisation von Natriumacetat: „Wärmekissen“ (Wikipedia).
- MnO₂ als Katalysator, 2 H₂O₂ → 2 H₂O + O₂: „Mangan(IV)-oxid“ (Wikipedia).
- Autoabgaskatalysator: CO und Kohlenwasserstoffe → CO₂ (und H₂O), Stickoxide → N₂; Pt, Pd, Rh: „Fahrzeugkatalysator“.
- Gefahren laut Wikipedia (dort mit GESTIS zitiert): Citronensäure H319, H335; MnO₂ GHS07/08; Salzsäure GHS05/07
  (**Einstufung je Konzentration nicht geprüft**); Magnesiumpulver und -späne entzündlich.
- **Nicht geprüft:** GESTIS selbst; Sofort-Kältepack-Inhalt (nur Suchtreffer: Ammoniumnitrat, Harnstoff);
  Abkühlung bei Natron + Citronensäure (nur Suchtreffer); Wunderkerze; H₂O₂-Konzentration im Versuch.
- serlo.org und Videos: nicht gesucht; die App verlinkt keine Videos.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Genehmigt vom Orchestrator im Auftrag des Menschen (Regeln, Nachtrag 1), mit Auflagen 1–5.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: Issue #427: „Ich verstehe, dass bei jeder chemischen Reaktion Energie umgewandelt wird, kann Reaktionen als
  exotherm oder endotherm im Energiediagramm darstellen und erklären, warum eine Reaktion einen Anstoß braucht.“
- Learners: Chemie, Stufen 7-8 und 9-10 (Issue). Die Stufe steht in keinem Text der App.
- Model and focus: Energiediagramm, das von Kapitel zu Kapitel genauer wird (Issue).
- Hurdles: regeln.md Abschnitt 3; Liste unter Notes „Umfang“.
- Content: Karte, Lehrpläne und Fachliteratur (regeln.md Abschnitt 5); die App schreibt der Assistent.
- Amount: alle 3 Kapitel, 9 Bausteine.
- Languages: Deutsch (Ausgang) und Englisch.
- Look and feel: fixed by the archetype.
- Terms: Schreibweisen aus regeln.md Abschnitt 2; zusätzlich Ausgangsstoffe, Produkte, Aktivierungsenergie,
  System, Umgebung, Katalysator.
- Finding the app: Energie chemische Reaktion, exotherm endotherm, Energiediagramm, Aktivierungsenergie, Katalysator (guess).

Quelle der Antworten ist der Auftrag (Issue #427, regeln.md); nachgefragt wurde nichts.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Genehmigt vom Orchestrator im Auftrag des Menschen (Regeln, Nachtrag 1), mit Auflagen 1–5.

### Content method

Zahlen in `EnergieAnzeige` sind keine Messwerte: Die Seiten nennen sie „Beispielzahlen“ und rechnen in „Teilen“,
nicht in erfundenen kJ, solange kein Wert belegt ist.

#### Seitenbau

Abschnitte (ids auf jeder Lernseite gleich): `einstieg` (Ziel, erste Aufgabe zum Handeln), `beobachten`, `erklaeren`,
`uebung`. Je Seite mindestens vier Übungen, gemischt, höchstens drei Viertel Auswahlaufgaben, eine davon `number`,
`ordering`, `matching` oder `generated`; höchstens 350 Wörter Text. Ebene (Stoff/Teilchen/Formel) als Wort an jedem
Bild. „Das siehst du“ nur Sichtbares, danach „So erklärst du es“. Jedes Kapitel endet mit einem Rückblick.
Geschichte (guess): ein Notizheft „Wohin geht die Energie?“ mit Alltagsfällen (Zeltabend: Kerze, Handwärmer,
Taschenlampe; Sportplatz: Kältepack; Auto: Abgaskatalysator), erzählt als kurze Nachrichten, ohne erfundene Marken.

#### Je Seite: Versuch/Bild · Komponente · Übungen (IDs)

`umwandeln/energieformen` — Kapiteleinstieg ist eine Messung: Handwärmer und Thermometer (**Stelle offen: C-02**);
erst danach Kerze/Wunderkerze (eigene SVG) und das Zuordnen.
- `formen-zuordnen` matching Alltagsfall ↔ Energieform; `form-erkennen` generated aus `src/data/energiefaelle.yaml`;
  `gespeichert` single-choice (wo steckt die Energie vor dem Anzünden?); `formen-wahr` multiple-choice.

`umwandeln/umwandlung` — Kerze, Handwärmer, Batterie; `EnergieAnzeige art="kette"`.
- `kette-ordnen` ordering; `vorher-nachher` matching Vorgang ↔ Umwandlung; `batterie` single-choice;
  `umwandlung-ueben` generated (Fall → entstehende Form, Daten wie oben).

`umwandeln/erhaltung` — `EnergieAnzeige art="kette"` mit Energiezähler; Versuch Handwärmer mit Thermometer
(**Stelle offen: C-02**).
- `rest-berechnen` generated (chemisch vorher = chemisch in den Produkten + thermisch + Strahlung; einen Anteil
  berechnen, in Teilen, ganze Zahlen);
  `summe-lesen` number mit figure; `verbraucht` single-choice; `erhaltung-wahr` true-false.

`exotherm/exotherm-endotherm` — Versuch mit Thermometer: Magnesium in verdünnter Salzsäure (nur zeigen, keine Mengen, keine Anleitung; wird warm), Natron und
Citronensäure in Wasser (wird kalt); „zu Hause“ nur Brausepulver in Wasser. **Stelle offen: C-02**
(`gefaess` reagenzglas/becherglas, `geraete: [thermometer]`; Sicherheit schutzbrille, Gefahren nach GESTIS).
- `geraet-waehlen` single-choice (vor dem Versuch: womit prüfst du?); `thermometer-ablesen` number mit figure
  (Temperatur vorher/nachher); `einordnen` generated aus `src/data/messungen.yaml`; `beobachtung` multiple-choice.

`exotherm/energiediagramm` — **Musterseite**. Messwerttabelle statt Versuch; `EnergieAnzeige art="stufen"`, je einmal
`lage="tiefer"` und `"hoeher"`.
- `diagramm-lesen` single-choice mit figure; `beschriften` matching mit `labelled-figure` (`legend: false`);
  `diagramm-waehlen` generated (Temperaturen → welches Diagramm, ≥4 Antworten); `zeichnen-schritte` ordering
  (Schritte beim Zeichnen, ohne Zahlen in den Optionen).

`exotherm/aktivierungsenergie` — Streichholz reiben (SVG), Wunderkerze; `EnergieAnzeige art="berg"` mit Kugel.
- `berg-markieren` matching mit `labelled-figure` (Pfeile A bis C); `ea-ablesen` number mit figure (Skala in Teilen,
  Ablenker: Höhe ab Produkten oder ab null); `anstoss` single-choice (Anstoß und trotzdem exotherm);
  `ablauf` ordering.

`system/system-umgebung` — Versuch Ammoniumchlorid und Calciumchlorid in Wasser (**Stelle offen: C-02**);
`EnergieAnzeige art="system"`.
- `system-oder-umgebung` matching; `fluss-richtung` generated aus `messungen.yaml` (Richtung des Pfeils);
  `grenze` single-choice; `aussagen` multiple-choice.

`system/loesungswaerme` — Kältepack (Modell) und Wärmebeutel; Recap Ionen; Diagramm aus `art="stufen"`
(Salz + Wasser → Salzlösung).
- `waerme-oder-kalt` generated aus `src/data/salze.yaml` (Temperatur vorher/nachher → Vorzeichen, Pfeil);
  `temperaturaenderung` number; `erklaerung` single-choice; `pack-waehlen` multiple-choice.

`system/katalysator` — Wasserstoffperoxid mit Braunstein, Glimmspan (**Stelle offen: C-02**, nur zeigen, keine
Mengen, keine Anleitung); `EnergieAnzeige art="katalysator"`; Alltagsfall Autoabgaskatalysator.
- `diagramm-vergleichen` single-choice mit figure; `bleibt-gleich` multiple-choice; `ea-mit-kat` number mit figure;
  `kat-oder-nicht` generated; `ablauf` ordering.

Stoffwerte vor Nutzung an der Quelle prüfen; Gefahren aus GESTIS; Temperaturen in `messungen.yaml`/`salze.yaml` sind
plausible Schulwerte mit Quelle. Feedback nennt Fehler und Weg, nie das Ergebnis. Für jedes `generated` den naiven
Löser über 67 Seeds prüfen (falsch ≥70 %, feste Antwort ≤30 %); Ergebnis in den PR. Zahlenfelder und Rest siehe
regeln.md Abschnitt 4.

#### Muster je Baustein (richtig · typisch falsch · Rückmeldung nennt)

| Baustein | Muster, fest / variiert, Daten | richtig · typisch falsch → Rückmeldung |
|---|---|---|
| Energieformen | Fall → Form; fest: vier Formen; variiert: Fall (`energiefaelle.yaml`), z. B. „Kerzenflamme leuchtet“ | Strahlung · thermisch → „Frag: Was macht hell, was macht warm?“ |
| Umwandlung | Kette vorher → nachher; variiert: Vorgang | chemisch → elektrisch (Batterie) · umgekehrt → „Was war vor dem Einschalten schon da?“ |
| Erhaltung | Balkenrechnung; variiert: Werte | fehlender Anteil · alle addiert / chemisch der Produkte vergessen → „Vergleiche die Summen“ |
| Exotherm/endotherm | zwei Temperaturen → Einordnung (`messungen.yaml`) | steigt = exotherm · vertauscht → „Wohin ging die Energie: in die Umgebung oder aus ihr?“ |
| Diagramm | Messung → Diagramm; variiert: Fall, Reihenfolge | Produkte tiefer bei Erwärmung · höher → „Wer Energie abgibt, hat danach weniger“ |
| Aktivierungsenergie | Höhe ablesen; variiert: Skala | Gipfel − Ausgang · Gipfel − Produkt, Gipfel − 0 → „Wo startet die Kugel?“ |
| System/Umgebung | Gegenstand zuordnen, Pfeil bestimmen | Wasser = Umgebung · System → „Festlegung: System ist, was reagiert oder sich löst“ (nicht „physikalisch falsch“) |
| Lösungswärme | Temperaturen → Abgabe/Aufnahme (`salze.yaml`) | wärmer = Abgabe · Aufnahme → „Wer wird warm, System oder Umgebung?“ |
| Katalysator | zwei Kurven vergleichen | Berg niedriger, Stufen gleich · Produkte tiefer, Katalysator weg → „Vergleiche Anfang und Ende beider Kurven“ |

#### Engagement je Seite (Einstieg · Wechsel · Lohn · Geschichte → weiter)

Recap-Seiten: Selbsttest · lesen, antworten · „bereit“ · Notizheft wird aufgeschlagen.

| Seite | Einstieg | Wechsel | Lohn | Geschichte → weiter |
|---|---|---|---|---|
| energieformen | Handwärmer messen | ablesen, Bild, zuordnen | du benennst vier Formen | Nachricht vom Zeltabend → was wird aus was? |
| umwandlung | Kette für die Kerze raten | Kette schalten, ordnen | erste eigene Kette | Kerze, Handwärmer, Taschenlampe → geht etwas verloren? |
| erhaltung | „Ist die Energie weg?“ | Zähler, rechnen, urteilen | Bilanz geht auf; Rückblick Kapitel 1 | Kerze abgebrannt → warm oder kalt? |
| exotherm-endotherm | Messgerät wählen | Versuch, ablesen, einordnen | du entscheidest aus Messwerten | Handwärmer und Kältepack → wie zeichnet man das? |
| energiediagramm | zwei Stufen deuten | schalten, beschriften, ordnen | eigenes Diagramm in Schritten | Skizze ins Notizheft → warum brennt nichts von selbst? |
| aktivierungsenergie | „Warum brennt das Streichholz nicht?“ | Berg schalten, markieren, ablesen | Diagramm mit Berg; Rückblick Kapitel 2 | Zeltabend: Kerze anzünden → wo fließt die Energie hin? |
| system-umgebung | Was gehört zum System? | zuordnen, Pfeil, urteilen | festgelegte Grenze angewendet | Sportplatz: Kältepack → warum wird er kalt? |
| loesungswaerme | Vorhersage wärmer/kälter | messen, rechnen, erklären | zwei Salze gedeutet | Kältepack und Wärmebeutel → geht es auch leichter über den Berg? |
| katalysator | zwei Kurven vergleichen | Versuch ansehen, ablesen, ordnen | das Diagramm ist vollständig; Rückblick | Auto auf der Heimfahrt → Notizheft zugeklappt |

Skizzen: `.vibe/sketches/`.

#### Daten und Bilder

`src/data/{energiefaelle,messungen,salze}.yaml`. Bilder als eigene SVG in `src/images/` (`source: eigene Zeichnung`,
`licence: CC-BY-4.0`); Übungen können keine Komponente zeigen, sie brauchen ein `figure`/`labelled-figure`.

#### Komponente `EnergieAnzeige` (gebaut)

Dateien `src/components/EnergieAnzeige.{vue,ts,test.ts}`. Nur Anzeige (kein `answer`), Bedienung „Zurück“/„Nächster
Schritt“ wie C-02. Block: `type: vue-component`, `component: EnergieAnzeige`, `props`, `nojs` (je Sprache).

```ts
type Anteil = { form: "chemisch" | "thermisch" | "elektrisch" | "strahlung"; name: string; wert: number };
type Teil = "ausgang" | "produkt" | "pfeil" | "berg" | "aktivierung" | "kugel-start" | "kugel-oben"
  | "kugel-ziel" | "katalysator" | "grenze" | "fluss" | "zaehler";
defineProps<{
  art: "kette" | "stufen" | "berg" | "katalysator" | "system";
  ebene: string;                              // Marke, z. B. „Stoff“
  schritte: { satz: string; zeigt: Teil[] }[];
  vorher?: Anteil[]; nachher?: Anteil[];      // kette; Zähler = Summen, müssen gleich sein
  summe?: string; einheit?: string;           // kette: Name des Zählers, Einheit
  zurueck: string; weiter: string;            // Beschriftung der Knöpfe
  achse?: string;                             // „Energie“
  ausgang?: string; produkt?: string;         // Namen der Stufen
  lage?: "tiefer" | "hoeher";                 // Produkte gegenüber Ausgangsstoffen
  aktivierung?: string;                       // Beschriftung der Aktivierungsenergie
  ohneName?: string; mitName?: string;        // katalysator: zwei Kurven (durchgezogen/gestrichelt)
  system?: string; umgebung?: string; richtung?: "abgabe" | "aufnahme";
}>();
```

Alle fünf `art` sind gebaut, mit Tests der Logik; noch auf keiner Seite eingesetzt. Ungeprüft: Vorlesesoftware,
Breite langer Beschriftungen. Zahlen sind Beispielzahlen (`einheit`: „Teile“), keine Messwerte. Regeln aus components.md: `string` ist Lerntext je Sprache, Typen lokal deklarieren, nur
`--page-*`-Farben plus Fachfarben mit zweitem Merkmal (Form/Text), ≤20 kB gzip, Ziele ≥44 px, 360 px, Dunkelmodus,
Satz `aria-live`, keine Überschriften, Test für die Logik (Summen, Teile je `art`).

#### Komponente C-02 `VersuchAnzeige` (fremd, Repo chemie-stoffe)

Übernommen nach `src/components/VersuchAnzeige.{vue,ts,test.ts}` und `VersuchZeichen.ts` (vorgaben aed363b,
chemie-stoffe 9bc18a6); nur vom Formatierer umbrochen, sonst unverändert, nicht nachbauen. Noch auf keiner Seite.

So kommt sie auf eine Seite: Block `type: vue-component`, `component: VersuchAnzeige`, `nojs` (je Sprache) und `props`:
- `gefaess`: `becherglas` | `reagenzglas`
- `geraete`: `brenner`, `thermometer`, `leitfaehigkeit`, `glimmspan`, `kalkwasser`, `knallgas` (max. zwei Messgeräte)
- `sicherheit`: `schutzbrille`, `handschuhe`, `abzug`, `ghs02/03/05/07` oder `[]`
- `schritte`: je `{ satz: {de,en}, inhalt: { fluessig: 0–1, farbe, feststoff, eis, blasen, trueb }, stand: { thermometer: 21, … } }`
- `texte` (je de/en): `bild`, `ebene`, `schritt` (mit `{n}`, `{m}`), `zurueck`, `weiter`, `sicherheit` (Wort je Zeichen),
  dazu die Wörter der Geräte (`thermometer` mit `{t}`, `brennerAn/Aus`, …)
- `skala`: optional `{ von, bis }`
YAML-Beispiel und Gerätetabelle: /home/user/vorgaben/konzepte/komponenten/C-02/README.md, Wörter in `demo/versuche.js`.
Der Satz nennt nur, was man sieht. Waage und Ballon fehlen (#419). GESTIS je Versuch selbst abgleichen.

#### Neues Kapitel oder neue Seite

Ordner mit `chapter.yaml`, Seiten in `pages`, Kapitel in `chapters` von `src/app.yaml`; `competencies` wie in der
Karte; Muster der Musterseite; `npx vp build`, `lernapps check`, Commit.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Komponente EnergieAnzeige (art stufen) und Musterseite exotherm/energiediagramm bauen, wie unter Content method.
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] (skipped: Teil der Schlussprüfung 2) Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Genehmigt vom Orchestrator im Auftrag des Menschen (Regeln, Nachtrag 1, Auflage 1): ohne Halt weiter
- [x] Kapitel 1 umwandeln: Recap und drei Seiten; EnergieAnzeige art kette mit Energiezähler.
- [x] Kapitel 2: exotherm-endotherm und aktivierungsenergie; EnergieAnzeige art berg.
- [x] Kapitel 3 system: Recap und drei Seiten; EnergieAnzeige art system und katalysator.
- [x] VersuchAnzeige (C-02) aus chemie-stoffe übernehmen und offene Versuchsstellen füllen, sobald sie gemeldet ist.
- [x] Auflage 2: Kapitel 1 beginnt mit der Messung (C-02, Handwärmer und Thermometer), nicht mit Sortieren; Stelle offen lassen, bis C-02 in vorgaben ist.
- [x] Auflage 3: Systemgrenze als Festlegung bauen (System = reagierende oder sich lösende Stoffe); Rückmeldungen nennen eine andere Wahl nicht physikalisch falsch; Begründung in den PR.
- [x] Auflage 4: alle Seiten, Übungen, nojs und Komponententexte in de und en prüfen: chemische Energie gehört zu Wachs und Sauerstoff zusammen (ebenso andere Verbrennungen).
- [x] Auflage 5: Magnesium mit Salzsäure und H2O2 mit Braunstein nur zeigen: keine Mengen, keine Anleitung.
- [x] Vor dem PR: GESTIS-Angaben, H-Sätze und alle Zahlenwerte an der Quelle belegen oder streichen; Ergebnis im PR.
- [x] Schlussprüfung 1: ein frischer Agent ohne Vorwissen als Kind der Zielstufe, Deutsch und Englisch; Funde beheben.
- [x] Schlussprüfung 2: ein frischer Agent ohne Vorwissen fachlich (Chemie, Sicherheit, Bildrechte); Funde beheben.
- [ ] Regeln §6: PR work → main mit allen Kapiteln, Funden und Ungeprüftem öffnen. Ende: kein Push auf main, kein Veröffentlichen, keine Pages, kein Katalogeintrag, kein Merge.
<!-- tasks: pages (12 added): the other pages or screens, after the pattern -->
- [ ] Update the content guide so that it describes the app as built (`app-content-matches`).
- [ ] Run `npx --no -- lernapps check` until it passes.
- [ ] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [ ] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [ ] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [ ] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->

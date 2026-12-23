---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: explore
prePushFailures: 0
failedChecks: { checks-pass: 2 }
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
- „Wärmekissen“: in Kapitel 1 und 2 ist es der Eisenpulver-Handwärmer (chemische Reaktion). In Kapitel 3 ist es ein
  Beutel, in dem sich Calciumchlorid löst. Das Knick-Kissen mit Natriumacetat ist Kristallisation, keine Reaktion und
  kein Lösen; höchstens als Gegenbeispiel (guess, fachlich prüfen).
- Das Lösen eines Salzes heißt „Vorgang“, nicht „Reaktion“ (guess, fachlich prüfen).

## Notes

### Stand der Einrichtung (2026-12-23) — zuerst lesen

- Erledigt: `lernapps init`, `update`, `skills --archetype explainer`, LICENSE, Branch `work`, dieser Plan.
- **Offen: `create`.** Es gibt noch kein `src/`. `create` verweigerte mit: „the plan … is in the phase explore: the
  creator must confirm the plan first. Work through Explore and Plan with the creator; the Plan phase ends with phase:
  code, then create the app“. Die zwei Checkpoints (research, Plan) brauchen eine Antwort des Menschen oder eine
  ausdrückliche Freigabe des Auftraggebers. Keine Antwort erfinden. Die übrigen Aufgaben in Explore und Plan sind
  nicht abgehakt: mit `plan next` / `plan done` / `plan skip` abarbeiten, die Inhalte stehen hier schon.
- Darum meldet `lernapps check` jetzt „cannot run vp“ (die Laufzeit kommt erst mit `create` und `npm install`).
- Danach: `create`, `npm install`, in `src/app.yaml` Format 2, `strand: chemie/energie`, `[de, en]` setzen, den
  Platzhalter ersetzen. `create` legt `.agents/skills/app-content/SKILL.md` an und verweigert, wenn es schon da ist
  (darum vorher kein `update` mehr).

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

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [ ] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [ ] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [ ] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [ ] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [ ] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [ ] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [ ] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [ ] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [ ] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [ ] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [ ] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [ ] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [ ] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [ ] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: Issue #427: „Ich verstehe, dass bei jeder chemischen Reaktion Energie umgewandelt wird, kann Reaktionen als
  exotherm oder endotherm im Energiediagramm darstellen und erklären, warum eine Reaktion einen Anstoß braucht.“
- Learners: Chemie, Stufen 7-8 und 9-10 (Issue). Die Stufe steht in keinem Text der App.
- Model and focus: Energiediagramm, das von Kapitel zu Kapitel genauer wird (Issue).
- Hurdles: regeln.md Abschnitt 3; Liste unter Notes „Umfang“.
- Content: du, aus Karte, Lehrplänen und Fachliteratur (regeln.md Abschnitt 5).
- Amount: alle 3 Kapitel, 9 Bausteine.
- Languages: Deutsch (Ausgang) und Englisch.
- Look and feel: fixed by the archetype.
- Terms: Schreibweisen aus regeln.md Abschnitt 2; zusätzlich Ausgangsstoffe, Produkte, Aktivierungsenergie,
  System, Umgebung, Katalysator.
- Finding the app: Energie chemische Reaktion, exotherm endotherm, Energiediagramm, Aktivierungsenergie, Katalysator.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [ ] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [ ] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [ ] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [ ] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [ ] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [ ] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [ ] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.

### Content method

#### Seitenbau

Abschnitte (ids auf jeder Lernseite gleich): `einstieg` (Ziel, erste Aufgabe zum Handeln), `beobachten`, `erklaeren`,
`uebung`. Je Seite mindestens vier Übungen, gemischt, höchstens drei Viertel Auswahlaufgaben, eine davon `number`,
`ordering`, `matching` oder `generated`; höchstens 350 Wörter Text. Ebene (Stoff/Teilchen/Formel) als Wort an jedem
Bild. „Das siehst du“ nur Sichtbares, danach „So erklärst du es“. Jedes Kapitel endet mit einem Rückblick.
Geschichte (guess): ein Notizheft „Wohin geht die Energie?“ mit Alltagsfällen (Zeltabend: Kerze, Handwärmer,
Taschenlampe; Sportplatz: Kältepack; Auto: Abgaskatalysator), erzählt als kurze Nachrichten, ohne erfundene Marken.

#### Je Seite: Versuch/Bild · Komponente · Übungen (IDs)

`umwandeln/energieformen` — Kapiteleinstieg Versuch Kerze/Wunderkerze (eigene SVG; C-02 hat dafür kein Teil).
- `formen-zuordnen` matching Alltagsfall ↔ Energieform; `form-erkennen` generated aus `src/data/energiefaelle.yaml`;
  `gespeichert` single-choice (wo steckt die Energie vor dem Anzünden?); `formen-wahr` multiple-choice.

`umwandeln/umwandlung` — Kerze, Handwärmer, Batterie; `EnergieAnzeige art="kette"`.
- `kette-ordnen` ordering; `vorher-nachher` matching Vorgang ↔ Umwandlung; `batterie` single-choice;
  `umwandlung-ueben` generated (Fall → entstehende Form, Daten wie oben).

`umwandeln/erhaltung` — `EnergieAnzeige art="kette"` mit Energiezähler; Versuch Handwärmer mit Thermometer
(**Stelle offen: C-02**).
- `rest-berechnen` generated (chemisch vorher = thermisch + Strahlung; einen Anteil berechnen, kJ, gerundet auf ganze);
  `summe-lesen` number mit figure; `verbraucht` single-choice; `erhaltung-wahr` true-false.

`exotherm/exotherm-endotherm` — Versuch mit Thermometer: Magnesium in verdünnter Salzsäure (wird warm), Natron und
Zitronensäure in Wasser (wird kalt; harmlos, darf als „zu Hause“ genannt werden). **Stelle offen: C-02**
(`gefaess` reagenzglas/becherglas, `geraete: [thermometer]`; Sicherheit schutzbrille, Gefahren nach GESTIS).
- `geraet-waehlen` single-choice (vor dem Versuch: womit prüfst du?); `thermometer-ablesen` number mit figure
  (Temperatur vorher/nachher); `einordnen` generated aus `src/data/messungen.yaml`; `beobachtung` multiple-choice.

`exotherm/energiediagramm` — **Musterseite**. Messwerttabelle statt Versuch; `EnergieAnzeige art="stufen"`, je einmal
`lage="tiefer"` und `"hoeher"`.
- `diagramm-lesen` single-choice mit figure; `beschriften` matching mit `labelled-figure` (`legend: false`);
  `diagramm-waehlen` generated (Temperaturen → welches Diagramm, ≥4 Antworten); `zeichnen-schritte` ordering
  (Schritte beim Zeichnen, ohne Zahlen in den Optionen).

`exotherm/aktivierungsenergie` — Streichholz reiben (SVG), Wunderkerze; `EnergieAnzeige art="berg"` mit Kugel.
- `berg-markieren` matching mit `labelled-figure` (Pfeile A bis C); `ea-ablesen` number mit figure (Skala in kJ,
  Ablenker: Höhe ab Produkten oder ab null); `anstoss` single-choice (Anstoß und trotzdem exotherm);
  `ablauf` ordering.

`system/system-umgebung` — Versuch Ammoniumchlorid und Calciumchlorid in Wasser (**Stelle offen: C-02**);
`EnergieAnzeige art="system"`.
- `system-oder-umgebung` matching; `fluss-richtung` generated aus `messungen.yaml` (Richtung des Pfeils);
  `grenze` single-choice; `aussagen` multiple-choice.

`system/loesungswaerme` — Kältepack und Wärmebeutel; Recap Ionen; Diagramm aus `art="stufen"`
(Salz + Wasser → Salzlösung).
- `waerme-oder-kalt` generated aus `src/data/salze.yaml` (Temperatur vorher/nachher → Vorzeichen, Pfeil);
  `temperaturaenderung` number; `erklaerung` single-choice; `pack-waehlen` multiple-choice.

`system/katalysator` — Wasserstoffperoxid mit Braunstein, Glimmspan (**Stelle offen: C-02**, nur zeigen, keine
Mengen); `EnergieAnzeige art="katalysator"`; Alltagsfall Autoabgaskatalysator.
- `diagramm-vergleichen` single-choice mit figure; `bleibt-gleich` multiple-choice; `ea-mit-kat` number mit figure;
  `kat-oder-nicht` generated; `ablauf` ordering.

Stoffwerte vor Nutzung an der Quelle prüfen; Gefahren aus GESTIS; Temperaturen in `messungen.yaml`/`salze.yaml` sind
plausible Schulwerte mit Quelle. Feedback nennt Fehler und Weg, nie das Ergebnis. Für jedes `generated` den naiven
Löser über 67 Seeds prüfen (falsch ≥70 %, feste Antwort ≤30 %); Ergebnis in den PR. Zahlenfelder und Rest siehe
regeln.md Abschnitt 4.

#### Daten und Bilder

`src/data/{energiefaelle,messungen,salze}.yaml`. Bilder als eigene SVG in `src/images/` (`source: eigene Zeichnung`,
`licence: CC-BY-4.0`); Übungen können keine Komponente zeigen, sie brauchen ein `figure`/`labelled-figure`.

#### Komponente `EnergieAnzeige` (Entwurf)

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
  achse?: string;                             // „Energie“
  ausgang?: string; produkt?: string;         // Namen der Stufen
  lage?: "tiefer" | "hoeher";                 // Produkte gegenüber Ausgangsstoffen
  aktivierung?: string;                       // Beschriftung der Aktivierungsenergie
  ohneName?: string; mitName?: string;        // katalysator: zwei Kurven (durchgezogen/gestrichelt)
  system?: string; umgebung?: string; richtung?: "abgabe" | "aufnahme";
}>();
```

Ausbaustufen: `kette` → `stufen` → `berg` → `katalysator` → `system`; nur bauen, was die nächste Seite braucht
(Musterseite: `stufen`). Regeln aus components.md: `string` ist Lerntext je Sprache, Typen lokal deklarieren, nur
`--page-*`-Farben plus Fachfarben mit zweitem Merkmal (Form/Text), ≤20 kB gzip, Ziele ≥44 px, 360 px, Dunkelmodus,
Satz `aria-live`, keine Überschriften, Test für die Logik (Summen, Teile je `art`).

#### Komponente C-02 `VersuchAnzeige` (fremd, Repo chemie-stoffe)

Noch nicht da. Nicht nachbauen; Stellen oben offen lassen (Text „Das siehst du“ trägt bis dahin) und im PR listen.
Später nach /home/user/vorgaben/konzepte/komponenten/ bzw. aus `chemie-stoffe` kopieren, Herkunft im Dateikopf.

#### Neues Kapitel oder neue Seite

Ordner mit `chapter.yaml`, Seiten in `pages`, Kapitel in `chapters` von `src/app.yaml`; `competencies` wie in der
Karte; Muster der Musterseite; `npx vp build`, `lernapps check`, Commit.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [ ] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [ ] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [ ] Load skill `lernapps-explainer`.
- [ ] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [ ] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [ ] Komponente EnergieAnzeige (art stufen) und Musterseite exotherm/energiediagramm bauen, wie unter Content method.
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [ ] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [ ] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [ ] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
- [ ] Kapitel 1 umwandeln: Recap und drei Seiten; EnergieAnzeige art kette mit Energiezähler.
- [ ] Kapitel 2: exotherm-endotherm und aktivierungsenergie; EnergieAnzeige art berg.
- [ ] Kapitel 3 system: Recap und drei Seiten; EnergieAnzeige art system und katalysator.
- [ ] VersuchAnzeige (C-02) aus chemie-stoffe übernehmen und offene Versuchsstellen füllen, sobald sie gemeldet ist.
<!-- tasks: pages (4 added): the other pages or screens, after the pattern -->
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

# Prüfung der Lernbarkeit: Energie bei chemischen Reaktionen (#427)

Prüfer: neuer Agent (`fable`), nicht am Bau beteiligt. Stand: Branch `work`, Commit `3a982fd`. Nichts geändert, nichts committet.

Vorgehen: `npm run dev`, Chromium (Playwright), 360 px. Alle 11 Seiten in Reihenfolge gelesen, alle Bildfolgen
durchgeklickt, alle 39 Seitenübungen gelöst: jede Auswahl mit **jeder** falschen Option, jede Mehrfachauswahl mit „alles“
und „nur eine richtige“, jede Zuordnung und Reihenfolge mit zwei falschen Ständen, jede Zahl mit den naheliegenden
falschen Werten; die sechs Generatoren je drei Läufe. Ein Lauf der Selbsteinschätzung (18 Aufgaben). Englisch: alle
Seitentexte gelesen. Die Quelldateien erst danach.

## Urteil je Kapitel

| Kapitel | Urteil |
|---|---|
| 1 · Energie wandelt sich um | **Lernbar, aber zu leicht.** Sprache gut, Fehlvorstellungen („erzeugt“, „verbraucht“, Temperatur = Energie) sitzen in den Ablenkern. Drei Übungen sind Ablesen oder Schlagwort (F1–F3). Zwei von drei Lernseiten haben keine Vorhersage. Kein schwieriger Schluss, kein Rückblick. |
| 2 · Exotherm, endotherm und der Anstoß | **Bestes Kapitel bis zur Mitte, fällt am Ende ab.** „Exotherm und endotherm“ und „Das Energiediagramm“ führen sauber von Messung über Modell zur Übertragung. „Die Aktivierungsenergie“ hat keinen Versuch, erklärt das Reiben nicht als Energiezufuhr und prüft das „Erklären“ nur vor der Erklärung; die letzte Übung löst man aus den Wörtern (F4, F5). |
| 3 · System, Umgebung und Katalysator | **Inhaltlich tragfähig, für 9–10 zu leicht, Schluss trivial.** „Wärme beim Lösen“ ist die stärkste Seite des Kapitels. Dem Katalysator fehlt der Satz, warum ein niedrigerer Berg schneller macht; seine Übungen sind Wiedererkennen, Ablesen und die Schritte des Versuchs aus dem Gedächtnis (F6–F8). Keine Übung des Kapitels verlangt mehr als einen Schritt. |

## Tabelle 1: Lernziel | wo erklärt | wo geübt

iCan aus der Lernlandkarte (`chemie.json`, heute gelesen). ✔ = prüft das Ziel, ○ = nur Ablesen/Schlagwort/Merken.

| Lernziel (iCan) | wo erklärt | wo geübt | Lücke |
|---|---|---|---|
| chemische, elektrische, thermische und Strahlungsenergie unterscheiden | `energieformen`, „Vier Formen“ | `temperatur-oder-energie` ✔, `formen-zuordnen` ○, `form-erkennen` ○ (9 von 12 Fällen), `wo-chemisch` ○ | geübt wird fast nur am Schlagwort; nur „chemisch“ braucht die Seite |
| beschreiben, welche Energieformen bei einer Reaktion ineinander umgewandelt werden | `umwandlung` | `umwandlung-zuordnen` ○ (Liste steht darüber), `gartenlampe` ✔, `kerze-kuerzer` ✔, `handwaermer-kette` ✔ | – |
| erklären, dass Energie weder entsteht noch verschwindet | `erhaltung` | `fehlender-balken` ✔, `summe-gleich` ✔ (ratbar), `lagerfeuer` ✔, `handy-warm` ✔ | „Energieverbrauch im Alltag“ erklärt, nicht geübt (nur gestreift in `handy-warm`) |
| exotherm und endotherm an Messwerten und Beobachtungen unterscheiden | `exotherm-endotherm` | `geraet-waehlen`, `thermometer-ablesen` ✔, `einordnen` ✔, `beobachtung` ✔ | – |
| ein Energieschema lesen und zeichnen | `energiediagramm` | `diagramm-lesen` ✔, `beschriften` ✔, `diagramm-waehlen` ✔, `zeichnen-schritte` ✔ | „zeichnen“ nur als Reihenfolge und Lage der Stufe; vertretbar |
| Aktivierungsenergie am Schema zeigen und **erklären, warum manche Reaktionen erst nach einem Anstoß ablaufen** | `aktivierungsenergie` | zeigen: `berg-markieren` ✔, `ea-ablesen` ✔; erklären: nur `anstoss` (steht **vor** der Erklärung), `ablauf` ○ | **erklärt, nicht geübt:** Erklären nach der Erklärung; „läuft sie, liefert sie selbst die Energie“; Methan-Luft-Gemisch. **verlangt, nicht erklärt:** dass Reiben Wärme liefert (F4) |
| beschreiben, wie ein System Energie mit der Umgebung austauscht | `system-umgebung` | `vorhersage`, `system-oder-umgebung` ✔, `fluss-richtung` ✔, `grenze` ✔ (ratbar), `aussagen` ✔ | **verlangt, nicht erklärt:** „Ionen“ in `system-oder-umgebung`; die Wiederholung dazu kommt erst eine Seite später (F12) |
| erklären, warum sich eine Lösung erwärmt oder abkühlt | `loesungswaerme` | `vorhersage-salz`, `waerme-oder-kalt` ✔, `erklaerung` ✔, `pack-waehlen` ✔, `temperaturaenderung` ○ | `temperaturaenderung` prüft das Ziel nicht (F9) |
| **erklären, wie** ein Katalysator die Aktivierungsenergie senkt **und eine Reaktion beschleunigt** | `katalysator` | `kat-frage` (vor der Erklärung), `diagramm-vergleichen` ○, `ea-mit-kat` ✔ (ablesen), `bleibt-gleich` ✔, `kat-ablauf` ○ | **verlangt, nicht erklärt:** warum niedrigerer Berg = schneller (F6). **erklärt, nicht geübt:** Autokatalysator (im Issue der „Alltagsfall“), „wird nicht verbraucht“ nach der Erklärung |
| Wiederholungen (`kennzeichen-chemischer-reaktionen`, `salze-loesen`, `temperatur-und-reaktionsgeschwindigkeit`) | beide `das-brauchst-du` | je ein Selbsttest | in Ordnung |

Lösung auf derselben Seite: `umwandlung-zuordnen` (wörtlich), `wo-chemisch` (wörtlich aus der Definition),
`diagramm-vergleichen` (gleiche Linienarten wie das Bild darüber), `kat-ablauf` (die vier Schritte des Versuchs).

## Tabelle 2: Schwierigkeit in der Reihenfolge der Seiten

**Kapitel 1**

| Seite · Übung | Stufe | Begründung |
|---|---|---|
| energieformen · `temperatur-oder-energie` | leicht | Trennt Temperatur von Energie, braucht die zwei Definitionen darüber. |
| · `formen-zuordnen` | **trivial** | „heißer Tee“, „Licht“, „Strom“ nennen die Form selbst; nur „Holz und Sauerstoff“ braucht die Seite. |
| · `form-erkennen` (generiert) | **trivial** | 9 von 12 Fällen tragen das Schlagwort („Strom in der Leitung“, „Das Licht eines Lagerfeuers“). |
| · `wo-chemisch` | trivial bis leicht | Beide richtigen Optionen stehen wörtlich in der Definition. |
| umwandlung · `umwandlung-zuordnen` | **trivial** | Die vier Paare stehen als Liste direkt darüber. |
| · `gartenlampe` | mittel | Vier Formen in einer neuen Lage ordnen, Akku als chemische Energie erkennen. |
| · `kerze-kuerzer` | leicht | Fehlvorstellung „verbraucht“; die richtige Option ist als einzige abgewogen formuliert. |
| · `handwaermer-kette` | leicht | Kette der Kerze auf den Handwärmer übertragen. |
| erhaltung · `fehlender-balken` (generiert) | leicht | Eine Rechnung in zwei Schritten, immer dieselbe Form. |
| · `summe-gleich` | leicht | Ja/Nein, zur Hälfte ratbar; verschachtelter Satz. |
| · `lagerfeuer` | leicht | Wiedererkennen der Regel. |
| · `handy-warm` | leicht bis mittel | Neue Lage, zwei richtige Aussagen. |

Verlauf: beginnt mit drei trivialen Übungen, die einzige mittlere steht in der Mitte, **kein schwieriger Schluss**.

**Kapitel 2**

| Seite · Übung | Stufe | Begründung |
|---|---|---|
| exotherm-endotherm · `geraet-waehlen` | leicht | Waage und Stoppuhr scheiden sofort aus; „vorher und nachher“ gegen „nur am Ende“ ist echt. |
| · `thermometer-ablesen` | leicht | Zwei Werte ablesen, Differenz mit Vorzeichen. |
| · `einordnen` (generiert) | leicht bis mittel | Zwei Fälle einzeln prüfen, vier Antworten, Startwert als Falle. |
| · `beobachtung` | mittel | „Kälte“ gegen Energieaufnahme, Umgebung benennen. |
| energiediagramm · `woher-warm` | leicht | Einstieg, mit Kapitel 1 lösbar. |
| · `diagramm-lesen` | leicht | Bild ohne Wörter deuten; Ablenker „heißer“ ist gut. |
| · `beschriften` | leicht | Vier Marken, Wiedergabe des Bildes der Seite. |
| · `diagramm-waehlen` (generiert) | mittel | Messwert → Richtung → Lage der Stufe, zwei Schritte. |
| · `zeichnen-schritte` | mittel | Begründete Reihenfolge („welcher Schritt braucht den anderen“). |
| aktivierungsenergie · `anstoss` | mittel | Vorhersage mit vier glaubhaften Gründen. |
| · `berg-markieren` | leicht | Wiedergabe des Bildes der Seite. |
| · `ea-ablesen` | leicht bis mittel | Gipfel minus Start; „ab null“ und „ab Produkten“ werden erkannt. |
| · `ablauf` | **trivial** | „oben am Berg“, „bergab“, „unten“ ordnen sich von selbst; offen ist nur, dass Reiben zuerst kommt. |

Verlauf: steigt bis `zeichnen-schritte`, danach **Abfall**; das Kapitel endet trivial statt schwierig.

**Kapitel 3**

| Seite · Übung | Stufe | Begründung |
|---|---|---|
| system-umgebung · `vorhersage` | leicht | Nach Kapitel 2 bekannt. |
| · `system-oder-umgebung` | mittel | Gelöste Ionen als Ablenker; fünf Optionen. |
| · `fluss-richtung` (generiert) | leicht | Dieselbe A/B-Aufgabe zum dritten Mal: „wird wärmer“ entscheidet. |
| · `grenze` | leicht | Die richtige Option ist doppelt so lang und als einzige abwägend. |
| · `aussagen` | leicht | Zwei Aussagen stehen fast wörtlich in der Aufgabe; Ablenker aus Kapitel 1. |
| loesungswaerme · `vorhersage-salz` | leicht | Fast dieselbe Frage wie `vorhersage` eine Lernseite zuvor. |
| · `waerme-oder-kalt` (generiert) | mittel | Messwert auf die Bilanz der zwei Schritte beziehen. |
| · `temperaturaenderung` | **trivial für die Stufe** | Zwei Thermometer ablesen wie in Kapitel 2; kein Bezug zur Lösungswärme. |
| · `erklaerung` | mittel | Erklärung wählen; „Bindungen brechen setzt frei“ als Ablenker. |
| · `pack-waehlen` | mittel | Anwendung im Alltag, zwei richtige Aussagen. |
| katalysator · `kat-frage` | leicht bis mittel | Vorhersage; zwei tragfähige Ablenker. |
| · `diagramm-vergleichen` | **trivial** | Gestrichelt = mit Katalysator, wie im Bild darüber; „Beide gleich gut“ ist kein ernsthafter Ablenker. |
| · `ea-mit-kat` | leicht bis mittel | Richtige Kurve wählen, dann Gipfel minus Start. |
| · `bleibt-gleich` | leicht | Steht im letzten Bildsatz („Start und Ziel bleiben gleich“). |
| · `kat-ablauf` | **trivial** | Vier Schritte des gesehenen Versuchs; prüft Merken, nicht den Katalysator. |

Verlauf: kein Anstieg gegenüber Kapitel 2, obwohl die Stufe höher ist; **die App endet mit einer trivialen Übung**.
Über der Zielstufe liegt keine Übung.

## Funde: muss vor dem Merge

**F1 · Triviale Schlagwort-Übungen auf der ersten Seite** · `src/umwandeln/energieformen.yaml` (`formen-zuordnen` Z. 218,
`form-erkennen` Z. 253), `src/data/energiefaelle.yaml`
Beleg: „Strom im Ladekabel“ → elektrisch, „Licht von der Sonne“ → Strahlung, „heißer Tee“ → thermisch. Im Generator
beginnen alle drei elektrischen Fälle mit „Strom“, alle Strahlungsfälle nennen „Licht“/„Leuchten“, zwei thermische
„warm“/„heiß“. Ein Löser nach Schlagwort trifft 8 bis 9 von 12 Fällen. Regeln 4: „Kann man sie ohne die Seite lösen, wird
sie umgebaut“; der 67-Seeds-Test deckt nur die vier A/B-Generatoren ab (`NaiverLoeser.test.ts`, „toHaveLength(4)“),
`form-erkennen` und `fehlender-balken` nicht.
Vorschlag: Fälle, in denen das Schlagwort in die falsche Richtung zeigt oder zwei Formen vorkommen und eine gefragt ist
(„Die Herdplatte glüht rot: das, was du aus zwei Metern im Gesicht spürst“, „Der Akku im Handy, bevor du es
einschaltest“, „Der Draht im Toaster ist heiß: der Draht selbst“). Das Muster von „Sonnenlicht wärmt eine Bank: das
Licht“ auf alle Fälle ausdehnen, `formen-zuordnen` ebenso umstellen, einen Schlagwort-`naiv` für `form-erkennen` in den
Test aufnehmen.

**F2 · `umwandlung-zuordnen` ist Abschreiben** · `src/umwandeln/umwandlung.yaml` Z. 111 und Z. 125
Beleg: Text: „Batterie in Gebrauch: chemisch → elektrisch · Solarzelle: Strahlung → elektrisch · Wasserkocher: elektrisch
→ thermisch · Pflanze bei der Fotosynthese: Strahlung → chemisch“. Übung direkt darunter: Batterie, Solarzelle,
Wasserkocher, Blatt in der Sonne, mit genau diesen vier Antworten. Sie steht auch in der Selbsteinschätzung.
Vorschlag: in der Übung vier neue Fälle (Lagerfeuer, Glühwürmchen oder Knicklicht, Akku beim Laden, Gasherd), oder die
Liste im Text auf zwei Beispiele kürzen.

**F3 · Kapitel 1 hat keinen schwierigen Schluss und keinen Rückblick** · `src/umwandeln/erhaltung.yaml`
Beleg: Die vier Übungen der letzten Seite sind alle einschrittig (Tabelle 2). Kapitel 2 und 3 enden mit „Rückblick“,
Kapitel 1 nicht (Skill `lernapps-explainer-design`: „a chapter ends with a look back“; Nachtrag 3: Ende mit
schwierigeren Übungen).
Vorschlag: `fehlender-balken` um die Umkehrfrage erweitern (thermisch und Strahlung gegeben, gesucht ist, was in den
Produkten bleibt, oder der Wert vorher). Als letzte Übung eine Kette über zwei Umwandlungen mit Begründung, etwa
Taschenlampe: Jemand zählt nachher 3 Teile Licht bei 10 Teilen vorher und sagt „7 Teile sind verbraucht“; gewählt wird
die Erklärung, wo sie sind. Dazu ein Rückblick mit drei Zeilen.

**F4 · Aktivierungsenergie: kein Versuch, Reiben wird nicht als Energiezufuhr erklärt** ·
`src/exotherm/aktivierungsenergie.yaml` Z. 59–82
Beleg: Abschnitt „Zwei Beobachtungen“ ist reiner Text. „Beim Reiben entsteht an der Reibfläche eine sehr empfindliche
Mischung. Sie reagiert sofort und entzündet den Kopf.“ Als Kind frage ich: Was hat das mit Energie zu tun? Die richtige
Antwort in `anstoss` („braucht zuerst Energie, um zu starten“) setzt voraus, dass Reiben Wärme liefert; das steht
nirgends. Regeln 3: „Beobachten vor Erklären“; das Issue nennt Streichholz und Wunderkerze im Labor. Außerdem sagt die
Seite nicht, wo das Bild der Kugel endet (`explainer-learner-start`).
Vorschlag: ein Satz „Reiben macht warm: Diese Wärme ist der Anstoß“; die Mischung an der Reibfläche streichen oder
nachstellen. Wenn C-02 es hergibt, eine Bildfolge (Streichholz liegt, wird gerieben, brennt weiter ohne Reiben), sonst
die Stelle im PR als offen nennen. Ein Satz zur Grenze des Bildes (die Kugel ist ein Bild für die Energie der Stoffe,
im Glas rollt nichts).

**F5 · Kapitel 2 endet trivial; „Erklären“ wird nach der Erklärung nicht geübt** ·
`src/exotherm/aktivierungsenergie.yaml` (`ablauf` Z. 194)
Beleg: `ablauf`: „Du reibst den Kopf › Stoffe oben am Berg › Es geht bergab › Produkte liegen unten“ ordnet sich aus
den Wörtern oben, bergab, unten. Der zweite Teil des Lernziels („erklären, warum … erst nach einem Anstoß“) kommt nur
in `anstoss` vor, vor der Erklärung. Die Sätze „liefert sie oft selbst die Energie für die nächsten Teile“ und das
Methan-Luft-Gemisch werden nie geübt. `ablauf` steht auch in der Selbsteinschätzung.
Vorschlag: `ablauf` ersetzen durch eine Erklär-Aufgabe in neuer Lage als Schluss, etwa „Eine Wunderkerze zündest du nur
an der Spitze an. Warum brennt sie bis unten durch?“ (Ablenker: „die Flamme des Feuerzeugs wandert mit“, „unten ist die
Aktivierungsenergie kleiner“, „exotherme Reaktionen brauchen nur am Anfang Sauerstoff“), dazu eine Aufgabe mit einem
Diagramm einer endothermen Reaktion mit Berg (Ea ablesen; Ablenker „endotherm = hat einen Berg, exotherm = keinen“).

**F6 · Katalysator: Warum macht der niedrigere Berg schneller?** · `src/system/katalysator.yaml` Z. 121–164
Beleg: Definition: „Ein Stoff, der eine Reaktion beschleunigt, indem er die Aktivierungsenergie senkt.“ Bildsatz: „ein
niedrigerer Berg auf anderem Weg“. Das „indem“ wird behauptet, nicht erklärt. Die Wiederholung zwei Seiten davor liefert
den Baustein („stoßen öfter und heftiger zusammen“), die Seite nimmt ihn nicht auf. Das Lernziel heißt „erklären, wie“.
Vorschlag: zwei Sätze nach dem Bild: „Nur Teilchen, die heftig genug zusammenstoßen, kommen über den Berg. Ist der Berg
niedriger, schaffen es bei gleicher Temperatur mehr Teilchen: Die Reaktion läuft schneller.“ Dazu eine Übung, die genau
das wählt (Ablenker: „er macht die Teilchen schneller“, „er liefert Energie“, „er senkt die Stufe der Produkte“).

**F7 · Die App endet mit einer Merk-Aufgabe; Kapitel 3 hat keinen schwierigen Schluss** ·
`src/system/katalysator.yaml` (`kat-ablauf` Z. 260, `diagramm-vergleichen` Z. 169)
Beleg: `kat-ablauf`: „Zugeben › Es sprudelt › Span flammt auf › Rest am Boden“ ist die Bildfolge des Versuchs; über den
Katalysator sagt nur der letzte Eintrag etwas. `diagramm-vergleichen`: Im Bild der Seite ist „mit Katalysator“
gestrichelt, in der Übung ist Kurve 2 gestrichelt; dritte Option „Beide gleich gut“. Der Autokatalysator kommt nur als
Absatz vor, keine Übung.
Vorschlag: In `diagramm-vergleichen` die Linienarten tauschen oder beide durchgezogen zeichnen und nach der Begründung
fragen; dritte Option durch eine Fehlvorstellung ersetzen (Kurve mit tieferem Ziel). `kat-ablauf` ersetzen durch eine
Schlussaufgabe mit mehreren Schritten in neuer Lage, etwa: zwei Kurven mit Skala, gefragt ist erst die insgesamt
freiwerdende Energie mit und ohne Katalysator (gleich), dann eine Aussagenwahl zum Autokatalysator („Nach 100 000 km
ist das Platin noch da: Was folgt daraus?“, „Der kalte Katalysator wirkt kaum: Was fehlt den Teilchen?“).

**F8 · „1 Teile gehen als Strahlung weg“** · `src/umwandeln/erhaltung.yaml` Z. 107 und Z. 113–114
Beleg: gezogen in zwei Läufen: „…, 1 Teile gehen als Strahlung weg, …“; `s` läuft ab 1. Englisch ebenso („1 parts
leave“). Der gleiche Fund der Kindprüfung wurde nur in der Kerzenkette behoben.
Vorschlag: `s` ab 2 ziehen.

## Funde: kann später

**F9 · `temperaturaenderung` prüft das Lernziel nicht** · `src/system/loesungswaerme.yaml` Z. 164
Zwei Thermometer ablesen, wie `thermometer-ablesen` in Kapitel 2, hier auf der Stufe 9–10 und in der
Selbsteinschätzung. Vorschlag: zweite Frage anhängen oder umbauen: abgelesene Änderung → welcher Schritt überwiegt →
welches der beiden Salze des Versuchs könnte es sein.

**F10 · Viermal dieselbe A/B-Aufgabe** · `einordnen`, `diagramm-waehlen`, `fluss-richtung`, `waerme-oder-kalt`
Gleicher Satzbau, gleiche Rückmeldung („Prüfe A und B einzeln …“). Ab dem zweiten Mal entscheidet „wird wärmer“, die
neue Frage ist nur ein Wort Unterschied. In der Selbsteinschätzung stehen vier davon (Aufgaben 8, 9, 14, 15).
Vorschlag: in Kapitel 3 die Lage ändern (ein Fall als Text ohne Zahlen: „Das Glas beschlägt außen“; oder umgekehrt
fragen: Pfeil gegeben, Thermometer gesucht).

**F11 · Richtige Option an der Form erkennbar** · `grenze` (`system-umgebung.yaml` Z. 227), `kerze-kuerzer`
(`umwandlung.yaml` Z. 181), `temperatur-oder-energie`
„Möglich, aber nicht die Festlegung dieser App. Sag zuerst, was du System nennst.“ gegen „Das ist physikalisch falsch.“
Regel `quiz-plausible-options`: gleiche Länge und Form. Vorschlag: Ablenker gleich lang und gleich abwägend („Möglich,
aber dann gibt das System keine Energie mehr ab.“).

**F12 · „Ionen“ vor der Wiederholung** · `src/system/chapter.yaml`, `system-umgebung.yaml` Z. 161
„die gelösten Calcium- und Chlorid-Ionen“ steht auf der ersten Seite des Kapitels, die Wiederholung zu Salzen und Ionen
ist die zweite. Das Issue will die Wiederholung am Kapitelanfang. Vorschlag: `das-brauchst-du` an den Anfang.

**F13 · Keine Vorhersage auf drei Seiten** · `energieformen`, `umwandlung`, `erhaltung`
`umwandlung` und `erhaltung` beginnen mit der Bildfolge, die erste Aufgabe kommt erst unter „Üben“; in `energieformen`
steht sie nach zwei Definitionen. Skill: „Opening: a first task learners act on in the first blocks, before the
explanation“. Vorschlag: je eine Schätzfrage davor („Die Kerze ist abgebrannt: Wo ist die Energie jetzt?“; „10 Teile
vorher: Wie viele zählst du nachher?“).

**F14 · Erhaltung wird mit ausgedachten Zahlen „gezeigt“** · `src/umwandeln/erhaltung.yaml` Z. 14–75
„Zähl nach … Die Zahlen sind ausgedacht.“ Die Summe stimmt, weil sie so gewählt wurde. Vorschlag: ein Satz, dass
Messungen das immer wieder ergeben haben und das Bild diese Regel nur zeigt.

**F15 · Wärme beim Lösen: Teilchenebene ohne Bild** · `src/system/loesungswaerme.yaml` Z. 58–125
„Ebene: Teilchen. Beim Lösen passieren zwei Dinge“ ist Text; das Diagramm darunter trägt „Ebene: Stoffe“. Für mich als
Kind bleibt offen, wie Schritt 2 „Energie freisetzt“, wenn das Wasser doch Umgebung ist. Vorschlag: Bilanz als zwei
Pfeile (hinauf „Trennen“, hinunter „Umhüllen“) im Diagramm oder als eigenes Bild; ein Satz zur Zuordnung.

**F16 · Selbsteinschätzung: Aufgaben, die ihre Seite brauchen oder nichts prüfen** · `src/*/chapter.yaml`
Aufgabe 15 („Schritt 2 (Wasser um die Ionen) … als Schritt 1 kostet“) nennt Schritt 1 nicht; Aufgabe 13 „nach der
Festlegung dieser App“ ist ohne Seite nicht zu wissen; Aufgaben 2, 3, 12 und 16 sind die trivialen aus F1, F2, F5, F9.
Vorschlag: nach den Umbauten neu wählen; in `waerme-oder-kalt` beide Schritte im Aufgabentext nennen.

**F17 · Englisch: kleine Abweichungen**
- `energiediagramm.yaml` Z. 160: „the substances take up energy … **Its** products are higher“ → „Their“.
- Gefäß wechselt: „in a glass“ (Aufgabe), „in the tube“ (Schritt, `exotherm-endotherm.yaml` Z. 92), „Beaker 1“ und „in
  the glass“ auf derselben Seite (`system-umgebung.yaml` Z. 56, 126). Deutsch sagt „Im Glas“, das Bild auf
  `katalysator` zeigt ein Reagenzglas.
- Seitentitel „Heat of dissolving“, Begriff „Heat of solution“.
- `energiefaelle.yaml` Z. 3: deutsch „Sonnenlicht **wärmt** eine Bank: das Licht“, englisch „Sunlight **falls on** a
  bench“: Die Falle fehlt im Englischen.
Sonst entspricht die englische Fassung der deutschen, Satz für Satz.

**F18 · Kleinigkeiten**
- `summe-gleich`: „Wenn eine Kerze brennt und du nur Wärme und Licht zählst, hast du die ganze Energie von vorher.“ ist
  schwer zu lesen. Vorschlag: „Eine Kerze brennt. Wärme und Licht zusammen sind die ganze Energie von vorher.“
- Zahlenfeld: „–6“ mit Halbgeviertstrich wird nicht gelesen („Das lese ich nicht als Zahl“); „-6“, „−6 °C“, „- 6“,
  „-6,0“, „+7 °C“ gehen. Fund an die Vorlage.
- `thermometer-ablesen`: „5“ und „−5“ (einen Teilstrich daneben) bekommen nur den allgemeinen Hinweis.
- Legende im Katalysator-Bild bei 360 px sehr klein.
- Seitenziel („danach kannst du …“) fehlt am Anfang von `umwandlung`, `erhaltung`, `katalysator`
  (`explainer-page-goal`).

## Was gut ist (nicht ändern)

- Rückmeldungen: Jede falsche Option hat einen eigenen Satz, der den Gedanken nennt („Die Höhe steht für Energie der
  Stoffe, nicht für die Temperatur.“, „Du hast ab den Produkten gemessen. Wo startet die Kugel?“). Keine verrät das
  Ergebnis. Die Zahlenfelder erkennen die naheliegenden Fehler.
- Der Schritt „erst wird das Gemisch warm, dann geht die Wärme an die Umgebung, am Ende haben die Stoffe weniger
  Energie“ (`energiediagramm`) nimmt die Fehlvorstellung „warm = viel Energie“ ernst.
- Fehlvorstellungen der Regeln (Teilchen wachsen, Kälte fließt, Energie verschwindet, Bindungen brechen setzt frei)
  sind Ablenker. Schreibweisen aus Abschnitt 2 eingehalten, keine Klassenstufe gefunden.

## Nicht geprüft

- Fachliche Richtigkeit, Sicherheit, Quellen und Links (das war die Fachprüfung); die Systemfestlegung habe ich nur aus
  Sicht des Lernenden gelesen.
- Englisch: nur die Seitentexte gelesen, keine Übung englisch gelöst, englische Rückmeldungen nicht gesehen.
- Desktop (1280 px), Ziehen mit Finger oder Maus (nur Pfeile), Vorlesen, KI-Tutor, Feedback-Modus, Knopf „Lösung“,
  Dunkelmodus, echtes Gerät, Ansicht ohne JavaScript.
- Selbsteinschätzung: ein Lauf der ganzen App (alles leer, 0 von 18), keine Kapitel-Läufe, nicht `?via=tutor`.
- Generatoren: je drei bis sechs gezogene Aufgaben, nicht alle Seeds; `lernapps check` und die Tests nicht ausgeführt.
- Glossar und Medienübersicht nicht gelesen. Von den Bildern nur `aktivierungsenergie` und `katalysator` bei 360 px
  angesehen, die übrigen über ihre Alttexte und Bildsätze.
- Gesperrte Aktionen: keine. `gestis-api.dguv.de` und fremde Zugangsdaten nicht berührt; einziger Netzabruf war
  `https://lernapps.net/apps/map/chemie.json` (200).

## Nachprüfung

Stand: Branch `work`, Commit 2fad715. Geprüft wurden nur F1–F8: die fünf betroffenen Seiten im Browser bei 360 px,
deutsch und englisch, jede geänderte oder neue Übung richtig und mehrfach falsch gelöst, die Generatoren mit 8 bis 14
gezogenen Aufgaben je Sprache; danach die Quellen und der Diff zu 3a982fd. `NaiverLoeser.test.ts` läuft durch (8 Tests).
Kein waagerechtes Scrollen, keine Fehler in der Konsole.

| Fund | behoben | Beleg |
|---|---|---|
| F1 | **ja**, mit neuem Fund N1 | `formen-zuordnen` und alle 12 Fälle von `form-erkennen` fragen nach dem Teil hinter dem Doppelpunkt; das Schlagwort davor führt in die Irre („Ein Toaster läuft mit Strom: das, was der heiße Draht selbst in sich hat“). Schlagwort-Löser `naivForm` im Test, mindestens 70 % falsch. Englisch trägt dieselbe Falle. |
| F2 | **ja** | Übung: Knicklicht, Akku am Ladegerät, Gaskocher, LED-Lampe; keiner der vier Fälle und keine der vier Antworten steht in der Liste darüber. |
| F3 | **ja** | Schluss: `wohin-die-sieben` (Erklärung wählen, jede falsche Option mit eigenem Satz) und `licht-anteil` (zwei Schritte, 15 Datensätze nachgerechnet, alle stimmen); Rückblick mit drei Zeilen. |
| F4 | **teils** | „Reiben macht warm. Diese Wärme ist der Anstoß …“ und „Die Kugel ist nur ein Bild … Im Glas rollt nichts.“ stehen da, der Satz zur empfindlichen Mischung ist weg. Der Abschnitt „Zwei Beobachtungen“ bleibt reiner Text ohne Versuch oder Bildfolge; `.vibe/pr.md` Z. 65 nennt das als offen. |
| F5 | **ja** | `ablauf` entfernt. Nach der Erklärung: `ea-endotherm` (Start 2, Gipfel 6, Ziel 4; 2 und 6 werden erkannt), `holzstoss`, `methan` (zwei richtige Aussagen). Selbsteinschätzung zeigt auf `holzstoss`. |
| F6 | **ja** | Zwei Sätze nach dem Bild („Nur Teilchen, die heftig genug zusammenstoßen …“), Übung `warum-schneller` mit den drei vorgeschlagenen Ablenkern. |
| F7 | **ja** | `kat-ablauf` entfernt. `diagramm-vergleichen`: beide Kurven durchgezogen, Optionen mit Begründung, dritte Option ist die Fehlvorstellung „Produkte tiefer“. Neu `kat-energie` (Start 4, Ziel 1, Antwort 3) und als Schluss `kalter-katalysator` zum Abgaskatalysator. |
| F8 | **ja** | `s` wird ab 2 gezogen (`erhaltung.yaml` Z. 107); in 16 gezogenen Aufgaben kein „1 Teile“ / „1 parts“. |

Neue fachliche Fehler durch die Korrekturen: **keine gefunden.** Streichholz, Lagerfeuer, Methan-Luft-Gemisch,
Abgaskatalysator (kalt/warm, nicht verbraucht) und die drei Diagramme (`berg-endotherm`, `zwei-kurven`, `kat-schluss`:
Zahlen in Bild, Alttext, Lösung und Fehlermeldungen stimmen überein) sind richtig.

### Neue Funde: muss vor dem Merge

**N1 · Wärmestrahlung wird verlangt, aber nie erklärt** · `src/umwandeln/energieformen.yaml` Z. 233 (`formen-zuordnen`),
`src/data/energiefaelle.yaml` Z. 84 (`form-erkennen`)
Beleg: „was vom Kachelofen ohne Berührung und Luftzug ins Gesicht kommt“ und „Die Herdplatte glüht: das, was du aus
der Entfernung im Gesicht spürst“ haben die Lösung Strahlung. Die Seite erklärt Strahlungsenergie nur mit „Licht der
Sonne oder einer Flamme“; „Wärmestrahlung“, „unsichtbar“ oder „Infrarot“ kommt in `src/` nicht vor. Ein Kachelofen
leuchtet nicht: Als Kind wähle ich „thermisch“, die Seite gibt mir recht („Geht sie von warm nach kalt, heißt das
Wärme“). Die Rückmeldung („Ist nach diesem Körper gefragt?“, beim Zuordnen nur „3 von 4“) sagt nicht, warum es
Strahlung ist. Es ist der zweite Eintrag der ersten Übung der App.
Vorschlag: ein Satz in der Definition („Auch die Wärme, die du von der Sonne oder einem heißen Ofen aus der Entfernung
spürst, kommt als Strahlung an. Diese Strahlung siehst du nicht.“) und eine eigene Rückmeldung für „thermisch“ bei
diesen zwei Fällen. Sonst die beiden Fälle durch solche mit Licht ersetzen.

### Neue Funde: kann später

- **N2 · `licht-anteil` ohne Lösungsweg** · `src/umwandeln/erhaltung.yaml`: kein `explanation`; der naheliegende Fehler
  „Rest geteilt durch k“ (15 : 4 = 3,75) bekommt „Lies dazu noch einmal auf dieser Seite nach“, die Seite sagt zum
  Aufteilen aber nichts. Vorschlag: Rechenweg als Erklärung („20 − 8 = 12; 1 Portion Licht und 2 Portionen Wärme sind
  3 Portionen; 12 : 3 = 4“) und ein `mistake` für `(a.v - a.c) / a.k`, wo es ganzzahlig ist.
- **N3 · `kat-energie`, Rückmeldungen** · `src/system/katalysator.yaml`: bei 1 steht „Gefragt ist, was insgesamt übrig
  ist“, die Aufgabe fragt „insgesamt frei“. Bei 4 steht „Du hast vom Gipfel aus gemessen“; 4 ist auch die abgelesene
  Stufe der Ausgangsstoffe. Vorschlag: „frei wird“ und „Das ist eine Höhe oder der Weg vom Gipfel. Gefragt ist der
  Unterschied zwischen Start und Ziel.“
- **N4 · „Fass eine Lampe nach dem Leuchten an.“** · `erhaltung.yaml`, `wohin-die-sieben`: Aufforderung, eine
  möglicherweise heiße Lampe anzufassen; englisch steht „Think of how a lamp feels after shining“. Vorschlag: deutsch
  ebenso („Denk daran, wie sich eine Lampe nach dem Leuchten anfühlt.“).
- **N5 · „das, was in ihren Nährstoffen steckt“** · `energiefaelle.yaml` (Suppe): Die App ordnet chemische Energie
  sonst immer Stoff und Sauerstoff zusammen zu (Wachs, Holz, Benzin). Vorschlag: „in ihren Nährstoffen und dem
  Sauerstoff, den du atmest“ oder den Fall tauschen.
- **N6 · `anstoss` steht weiter vor der Erklärung** (F4/F5): als Vorhersage in Ordnung, das Erklären wird jetzt danach
  geübt. Kein Handlungsbedarf, nur vermerkt.

### In der Nachprüfung nicht geprüft

Alles außerhalb von F1–F8 (F9–F18, die übrigen Seiten, `VersuchAnzeige`, Sicherheitsangaben, Quellen und Links),
`lernapps check`, Desktop, Vorlesen, Dunkelmodus, Selbsteinschätzung als Lauf. Gesperrte Aktionen: keine; kein
Netzabruf nach außen, `gestis-api.dguv.de` und fremde Zugangsdaten nicht berührt.

### Nach der Nachprüfung behoben (nicht erneut geprüft)

F4: eigene Bildfolge `src/images/streichholz-folge.svg`. N1: Satz in der Definition, eigene Rückmeldung für „thermisch“
(beim Zuordnen im Hinweistext). N2: Rechenweg (`steps`) und Fehlerfall. N3, N4, N5: wie vorgeschlagen.

### Zweite Nachprüfung (Commit aa791f7)

Geprüft nur die neuen Korrekturen: im Browser bei 360 px, deutsch und englisch, die neuen Rückmeldungen geklickt, danach
der Diff zu 2fad715. Kein waagerechtes Scrollen. Der einmalige 404 der deutschen Konsole kam nicht wieder: Startseite
und die vier betroffenen Seiten je Sprache geladen, keine Antwort ab Status 400, kein Konsolen- oder Seitenfehler.

| Fund | behoben | Beleg |
|---|---|---|
| N1 | **ja** | Definition: „Auch die Wärme, die du von der Sonne oder einem heißen Ofen aus der Entfernung spürst, kommt als Strahlung an. Diese Strahlung siehst du nicht.“ Herdplatte, Antwort „thermisch“: „Thermisch ist die Energie in der heißen Platte selbst. Gefragt ist, was ohne Berührung bei dir ankommt: Das ist Strahlung, die du nicht siehst.“ Englisch gleich. |
| F4 | **ja** | Bildfolge `streichholz-folge.svg` (1 liegen, 2 reiben, 3 der Kopf brennt, 4 das Holz brennt weiter) vor dem Satz „Reiben macht warm“; bei 360 px 320 × 240, lesbar, Alttext und Bildunterschrift passen zum Bild. |
| N2 | **ja** | „Rest : k“ wird erkannt, ganzzahlig und mit Komma (6 bei 20/8/2; 7,5 bei 35/5/4; englisch 4.5): „Du hast den Rest durch den Faktor geteilt. Licht ist selbst auch eine Portion …“. Nach der Lösung steht der Rechenweg in zwei Schritten. |
| N3 | **ja** | `kat-energie`: 1 → „… was insgesamt frei wird.“; 4 → „Das ist eine Höhe oder der Weg vom Gipfel. Gefragt ist der Unterschied zwischen Start und Ziel.“ |
| N4 | **ja** | „Denk daran, wie sich eine Lampe nach dem Leuchten anfühlt.“ |
| N5 | **ja** | „in ihren Nährstoffen und dem Sauerstoff, den du atmest“ |

Neue fachliche Fehler: keine gefunden. Muss vor dem Merge: nichts.

Kann später:
- `formen-zuordnen`: Wer den Kachelofen „thermisch“ zuordnet, bekommt weiter nur „3 von 4“; der neue Satz zum
  Kachelofen steht erst in der Erklärung nach der Lösung. Die Definition darüber trägt die Aufgabe jetzt.
- `streichholz-folge.svg`, Bild 4: Die Flamme sitzt noch am Kopf, die Unterschrift sagt „das Holz brennt weiter“; das
  Lizenzschild liegt über der Ecke von Bild 4 (verdeckt nichts Wichtiges).
- `licht-anteil`, Rechenweg: „Umgewandelt wurden 20 − 8 Teile“ nennt das Zwischenergebnis (12) nicht.

Nicht geprüft: alles außerhalb dieser Korrekturen, `lernapps check`, Tests, `.agents/skills/app-content/SKILL.md`.
Gesperrte Aktionen: keine; kein Netzabruf nach außen.

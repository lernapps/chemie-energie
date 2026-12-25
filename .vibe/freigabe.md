# Freigabe: chemie-energie (Issue #427)

**Was entsteht:** Eine lernapps-App ist eine kleine, kostenlose Lern-App im Browser (ohne Konto, ohne Tracking), hier
„Energie bei chemischen Reaktionen“ auf Deutsch und Englisch. Sie liegt später in deinem GitHub-Repo mit eigener
Adresse; die GitHub-Technik mache ich am Ende. Details: `.vibe/plans/01-chemie-energie.md`, Skizzen `.vibe/sketches/`.

**Archetyp** `explainer` (Erklärseiten mit Übungen). Strang `chemie/energie`, 3 Kapitel, 9 Bausteine.

| Kapitel | Seiten |
|---|---|
| 1 Energie wandelt sich um | Das brauchst du · Energieformen · Umwandlung · Erhaltung |
| 2 Exotherm, endotherm, Anstoß | Exotherm/endotherm · **Energiediagramm (Musterseite)** · Aktivierungsenergie |
| 3 System, Umgebung, Katalysator | Das brauchst du · System und Umgebung · Lösungswärme · Katalysator |

**Didaktik:** Erst handeln und beobachten, dann erklären. Ein Energiediagramm wächst mit: Kette → zwei Stufen → Berg →
niedrigerer Berg → Systemgrenze (eigene Anzeige-Komponente `EnergieAnzeige`). Je Seite mindestens vier gemischte
Übungen; Ablenker sind typische Fehlvorstellungen. Die App zeigt Versuche nur, sie bewertet keine eigenen Zeichnungen.
**Draußen:** Redox/Galvanik, Bindungsenergien, Enthalpierechnung; Temperatureinfluss und Lösen nur als Wiederholung.

**Meine Entscheidungen (bitte bestätigen oder ändern)**
1. Energiebilanz mit chemischer Energie auch in den Produkten.
2. System = reagierende/sich lösende Stoffe; Wasser und Gefäß sind Umgebung (Issue: „Reaktionsgefäß“).
3. Lösen heißt „Vorgang“; Handwärmer in Kapitel 1–2 = Eisenpulver, in Kapitel 3 = Calciumchlorid-Beutel; das
   Natriumacetat-Knickkissen ist Kristallisation.
4. Kältepack als Modell mit Ammoniumchlorid (gekaufte oft mit Ammoniumnitrat/Harnstoff); zu Hause nur Brausepulver.
5. Rahmengeschichte Notizheft „Wohin geht die Energie?“; Suchwörter im Katalog; kein `scope`, kein `open-task`.
6. LICENSE MIT, © 2026 Oliver Jägle; Zeichnungen CC-BY-4.0.

**Offen / ungeprüft**
- Versuchskomponente C-02 (aus `chemie-stoffe`) fehlt noch; die Stellen bleiben bis dahin offen.
- Nicht geprüft: GESTIS direkt, Zahlenwerte (Temperaturen, Lösungsenthalpien), Säure-Einstufung nach Konzentration,
  H₂O₂-Konzentration, Kältepack-Inhalt, Natron-Citronensäure-Abkühlung, Wunderkerze. Vor dem Bau dieser Seiten prüfen.
- Skizzen nicht gerendert angesehen (kein SVG-Renderer). Lernlandkarte steht auf „draft“.

**Freigabe:** „Recherche passt“ und „Plan und Methode passen“ (oder Änderungen nennen). Die Häkchen der Phase Plan
lassen sich erst nach der ersten Antwort setzen; die Arbeit dafür ist fertig.

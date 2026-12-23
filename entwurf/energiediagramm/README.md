# Entwurf: Energiediagramm (Komponente `EnergieAnzeige`)

Eigenständiger Entwurf, noch kein Teil der App (`lernapps create` wartet auf die Planbestätigung).

- `modell.ts` – Props, Prüfung, sichtbare Teile je Schritt, Formen (viewBox 360); ohne Abhängigkeiten.
- `svg.ts` – Formen als SVG-Text und Stile (nur `--page-*` plus Fachfarben mit eigenem Zeichen).
- `texte.ts` – Beispiel-Props de/en (kJ-Werte erfunden). `demo.html` baut `demo-bauen.ts`.
- Test: `node --experimental-strip-types --test modell.test.ts`
- Demo: `node --experimental-strip-types demo-bauen.ts`, dann `demo.html?lang=en&schritt=letzter`

## Später nach `src/components/` (nach `create`; nur drei Dateien, keine Unterordner)

1. `modell.ts` → `EnergieAnzeige.ts`; `modell.test.ts` → `EnergieAnzeige.test.ts` (auf den Testläufer der App umstellen).
2. `EnergieAnzeige.vue`: `defineProps` mit lokal deklarierten Typen; `bild(props, i)` im Template per `v-for`
   rendern (kein `v-html`, `svg.ts` entfällt); Stile aus `svg.ts` übernehmen; Zurück/Weiter; Satz mit `aria-live`.
3. Texte aus `texte.ts` in die `props` der Seiten; `nojs` je Sprache schreiben. `demo*` und `package.json` entfallen.

## Offen

- Gegenüber dem Planentwurf neu: `summe`, `einheit` (Energiezähler). Texte für Zurück/Weiter brauchen ebenfalls
  Props oder die Texte der Laufzeit.
- Nur zuerst bauen, was die Musterseite braucht (`stufen`).
- Noch ungeprüft: Vorlesesoftware, Breite langer Beschriftungen mit anderen Texten, Größe ≤20 kB gzip.

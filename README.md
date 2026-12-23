# chemie-energie

Lern-App „Energie bei chemischen Reaktionen“ für [lernapps.net](https://lernapps.net), Deutsch und Englisch.

Drei Kapitel: Energie wandelt sich um · Exotherm, endotherm und der Anstoß · System, Umgebung und Katalysator.
Erklärseiten mit Übungen dazwischen und eine Selbsteinschätzung je Kapitel. Die App läuft im Browser und sammelt keine
Daten.

## Entwickeln

```sh
npm install
npx vp dev                      # Vorschau
npx vp test                     # Tests
npx --no -- lernapps check      # Prüfungen
```

Inhalte liegen in `src/`; die Regeln dafür stehen in `.agents/skills/app-content/SKILL.md`.

## Lizenz

Code: MIT (siehe `LICENSE`). Eigene Zeichnungen: CC-BY-4.0.

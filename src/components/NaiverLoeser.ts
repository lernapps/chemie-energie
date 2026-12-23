/**
 * Naiver Löser der `generated`-Übungen: Er antwortet ohne die Seite und greift nach der größten Zahl der Aufgabe.
 * Alle vier Übungen stellen zwei Gemische A (a0 → a1) und B (b0 → b1) zur Wahl.
 */
export interface Aufgabe {
  a0: number;
  a1: number;
  b0: number;
  b1: number;
}

export const naiv = (task: Aufgabe): "nur bei A" | "nur bei B" =>
  Math.max(task.a0, task.a1) >= Math.max(task.b0, task.b1) ? "nur bei A" : "nur bei B";

/** Schlagwort-Löser für „Fall → Energieform“: Das erste Schlagwort im Text entscheidet. */
const SCHLAGWORTE: [RegExp, string][] = [
  [/Strom|Akku|Kabel|Batterie|Windrad/i, "elektrisch"],
  [/Sonne|Licht|leucht|strahl/i, "Strahlung"],
  [/Herd|heiß|warm|Wärme/i, "thermisch"],
  [/Holz|Gas|Benzin|Stoffe|Sauerstoff/i, "chemisch"],
];

export const naivForm = (fall: string): string | undefined =>
  SCHLAGWORTE.map(([wort, form]) => ({ form, stelle: fall.search(wort) }))
    .filter(({ stelle }) => stelle >= 0)
    .sort((a, b) => a.stelle - b.stelle)[0]?.form;

/** Zahlen-Löser: größte Zahl der Aufgabe minus die zweitgrößte, ohne alle Angaben zu verrechnen. */
export const naivZahl = (zahlen: number[]): number => {
  const [a = 0, b = 0] = [...zahlen].sort((x, y) => y - x);
  return a - b;
};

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

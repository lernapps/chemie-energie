// Beispiel-Props je Stufe in beiden Sprachen. Später stehen diese Texte im YAML der Seiten.
// Die kJ-Werte sind erfunden und nur zum Zeichnen da.
import type { Art, Props } from "./modell.ts";

export type Sprache = "de" | "en";

export const bedienung = {
  de: { zurueck: "Zurück", weiter: "Nächster Schritt" },
  en: { zurueck: "Back", weiter: "Next step" },
} as const;

type T = [de: string, en: string];

export function beispiele(s: Sprache): Record<Art, Props> {
  const t = ([de, en]: T) => (s === "de" ? de : en);
  const ebene = t(["Stoff", "Substance"]);
  const diagramm = {
    ebene,
    achse: t(["Energie", "Energy"]),
    ausgang: t(["Ausgangsstoffe", "Reactants"]),
    produkt: t(["Produkte", "Products"]),
    lage: "tiefer" as const,
  };
  const ea = t(["Aktivierungsenergie", "Activation energy"]);
  return {
    kette: {
      art: "kette",
      ebene,
      summe: t(["Summe", "Total"]),
      einheit: "kJ",
      vorher: [{ form: "chemisch", name: t(["chemische Energie", "chemical energy"]), wert: 100 }],
      nachher: [
        { form: "thermisch", name: t(["thermische Energie", "thermal energy"]), wert: 90 },
        { form: "strahlung", name: t(["Strahlung", "radiation"]), wert: 10 },
      ],
      schritte: [
        { satz: t(["Im Wachs steckt chemische Energie.", "The wax stores chemical energy."]), zeigt: ["ausgang"] },
        { satz: t(["Beim Brennen wird sie umgewandelt.", "Burning changes it into other forms."]), zeigt: ["pfeil", "produkt"] },
        { satz: t(["Die Summe bleibt gleich.", "The total stays the same."]), zeigt: ["zaehler"] },
      ],
    },
    stufen: {
      ...diagramm,
      art: "stufen",
      schritte: [
        { satz: t(["Die Ausgangsstoffe haben eine bestimmte Energie.", "The reactants have a certain energy."]), zeigt: ["ausgang"] },
        { satz: t(["Die Produkte liegen tiefer.", "The products lie lower."]), zeigt: ["produkt"] },
        { satz: t(["Die Differenz geht an die Umgebung: exotherm.", "The difference goes to the surroundings: exothermic."]), zeigt: ["pfeil"] },
      ],
    },
    berg: {
      ...diagramm,
      art: "berg",
      aktivierung: ea,
      schritte: [
        { satz: t(["Die Kugel liegt bei den Ausgangsstoffen.", "The ball rests with the reactants."]), zeigt: ["ausgang", "produkt", "berg", "kugel-start"] },
        { satz: t(["Erst ein Anstoß bringt sie auf den Berg.", "Only a push gets it up the hill."]), zeigt: ["aktivierung", "kugel-oben"] },
        { satz: t(["Dann rollt sie zu den Produkten.", "Then it rolls down to the products."]), zeigt: ["pfeil", "kugel-ziel"] },
      ],
    },
    katalysator: {
      ...diagramm,
      art: "katalysator",
      aktivierung: ea,
      ohneName: t(["ohne Katalysator", "without catalyst"]),
      mitName: t(["mit Katalysator", "with catalyst"]),
      schritte: [
        { satz: t(["Ohne Katalysator ist der Berg hoch.", "Without a catalyst the hill is high."]), zeigt: ["ausgang", "produkt", "berg", "aktivierung"] },
        { satz: t(["Mit Katalysator ist der Berg niedriger.", "With a catalyst the hill is lower."]), zeigt: ["katalysator"] },
        { satz: t(["Der Energieunterschied bleibt gleich.", "The energy difference stays the same."]), zeigt: ["pfeil"] },
      ],
    },
    system: {
      art: "system",
      ebene,
      system: t(["System", "System"]),
      umgebung: t(["Umgebung", "Surroundings"]),
      richtung: "abgabe",
      schritte: [
        { satz: t(["Eine gedachte Grenze trennt System und Umgebung.", "An imagined boundary separates system and surroundings."]), zeigt: ["grenze"] },
        { satz: t(["Energie fließt vom System in die Umgebung.", "Energy flows from the system to the surroundings."]), zeigt: ["fluss"] },
      ],
    },
  };
}

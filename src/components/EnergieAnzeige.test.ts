import { expect, test } from "vite-plus/test";
import { bild, fehler, hoehen, sichtbar, type Art, type Props, type Teil } from "./EnergieAnzeige.ts";

// Testdaten; die Zahlen sind Beispielzahlen, keine Messwerte.
const knoepfe = { ebene: "Stoff", zurueck: "Zurück", weiter: "Nächster Schritt" };
const diagramm = {
  ...knoepfe,
  achse: "Energie",
  ausgang: "Ausgangsstoffe",
  produkt: "Produkte",
  lage: "tiefer" as const,
};
const kette = {
  ...knoepfe,
  art: "kette" as const,
  summe: "Summe",
  einheit: "Teile",
  vorher: [{ form: "chemisch" as const, name: "chemische Energie", wert: 10 }],
  nachher: [
    { form: "thermisch" as const, name: "thermische Energie", wert: 9 },
    { form: "strahlung" as const, name: "Strahlung", wert: 1 },
  ],
  schritte: [
    { satz: "Wachs und Sauerstoff haben zusammen chemische Energie.", zeigt: ["ausgang" as const] },
    { satz: "Beim Brennen wird sie umgewandelt.", zeigt: ["pfeil" as const, "produkt" as const] },
    { satz: "Die Summe bleibt gleich.", zeigt: ["zaehler" as const] },
  ],
};
const s = (...zeigt: Teil[]) => ({ satz: "x", zeigt });
const beispiele: Record<Art, Props> = {
  kette,
  stufen: { ...diagramm, art: "stufen", schritte: [s("ausgang"), s("produkt"), s("pfeil")] },
  berg: {
    ...diagramm,
    art: "berg",
    aktivierung: "Aktivierungsenergie",
    schritte: [
      s("ausgang", "produkt", "berg", "kugel-start"),
      s("aktivierung", "kugel-oben"),
      s("pfeil", "kugel-ziel"),
    ],
  },
  katalysator: {
    ...diagramm,
    art: "katalysator",
    aktivierung: "Aktivierungsenergie",
    ohneName: "ohne Katalysator",
    mitName: "mit Katalysator",
    schritte: [s("ausgang", "produkt", "berg", "aktivierung"), s("katalysator"), s("pfeil")],
  },
  system: {
    ...knoepfe,
    art: "system",
    system: "System",
    umgebung: "Umgebung",
    richtung: "abgabe",
    schritte: [s("grenze"), s("fluss")],
  },
};
const arten = Object.keys(beispiele) as Art[];
const teile = (p: Props, i: number) => new Set(bild(p, i).formen.flatMap((f) => (f.teil ? [f.teil] : [])));

test("Alle Arten sind gültig und zeichnen ohne undefined oder NaN", () => {
  for (const a of arten) {
    expect(fehler(beispiele[a])).toEqual([]);
    expect(JSON.stringify(bild(beispiele[a], 9))).not.toMatch(/undefined|NaN/);
  }
});

test("Jeder genannte Teil wird gezeichnet; das Bild wächst", () => {
  for (const a of arten)
    beispiele[a].schritte.forEach((schritt, i) => {
      for (const t of schritt.zeigt) expect(teile(beispiele[a], i)).toContain(t);
      if (i)
        for (const t of teile(beispiele[a], i - 1))
          if (!t.startsWith("kugel")) expect(teile(beispiele[a], i)).toContain(t);
    });
});

test("Von der Kugel ist nur die letzte Lage zu sehen", () => {
  for (const [i, lage] of (["kugel-start", "kugel-oben", "kugel-ziel"] as Teil[]).entries())
    expect([...sichtbar(beispiele.berg, i)].filter((t) => t.startsWith("kugel"))).toEqual([lage]);
});

test("Katalysator: Berg niedriger, aber über beiden Niveaus; Niveaus unverändert", () => {
  for (const lage of ["tiefer", "hoeher"] as const) {
    const h = hoehen(lage);
    expect(h.mit).toBeGreaterThan(h.ohne);
    expect(h.mit).toBeLessThan(Math.min(h.ausgang, h.produkt));
    expect(h.produkt > h.ausgang).toBe(lage === "tiefer");
  }
});

test("Fehler: ungleiche Summen, fehlende Props, fremde Teile", () => {
  expect(fehler({ ...kette, nachher: [{ ...kette.nachher[0]!, wert: 8 }] }).join()).toMatch(/ungleich/);
  const ohneEa = { ...beispiele.berg };
  delete ohneEa.aktivierung;
  expect(fehler(ohneEa).join()).toMatch(/aktivierung fehlt/);
  expect(fehler({ ...beispiele.stufen, schritte: [s("fluss")] }).join()).toMatch(/fluss/);
  expect(() => bild({ ...kette, vorher: [] }, 0)).toThrow();
});

test("Energiefluss kehrt sich mit der Richtung um", () => {
  const ab = bild(beispiele.system, 1).formen;
  const auf = bild({ ...beispiele.system, richtung: "aufnahme" }, 1).formen;
  expect(auf).not.toEqual(ab);
});

test("Systemgrenze liegt im Glas um das Salz; die Pfeile verbinden Wasser und Salz", () => {
  const formen = bild({ ...beispiele.system, richtung: "aufnahme" }, 1).formen;
  const grenze = formen.find((f) => f.klasse === "grenze");
  if (grenze?.typ !== "rechteck") throw new Error("keine Grenze");
  const innen = (x: number, y: number) =>
    x >= grenze.x && x <= grenze.x + grenze.b && y >= grenze.y && y <= grenze.y + grenze.h;
  // Glas: x 100–260, Wasser y 90–212. Die Grenze ist deutlich kleiner als das Wasser.
  expect(grenze.x).toBeGreaterThan(100);
  expect(grenze.x + grenze.b).toBeLessThan(260);
  expect(grenze.y).toBeGreaterThan(150);
  const salz = formen.filter((f) => f.klasse === "salz");
  expect(salz.length).toBeGreaterThan(0);
  for (const s of salz) if (s.typ === "kreis") expect(innen(s.x, s.y)).toBe(true);
  const linien = formen.filter((f) => f.teil === "fluss" && f.klasse === "fluss");
  const spitzen = formen.filter((f) => f.teil === "fluss" && f.klasse === "spitze");
  expect(linien).toHaveLength(2);
  linien.forEach((linie, i) => {
    const spitze = spitzen[i]!;
    if (linie.typ !== "pfad" || spitze.typ !== "pfad") throw new Error("kein Pfad");
    const punkt = (d: string) => d.match(/[\d.]+/g)!.map(Number) as [number, number];
    const [x1, y1] = punkt(linie.d); // Anfang im Wasser
    expect(innen(x1, y1)).toBe(false);
    expect(x1 > 100 && x1 < 260 && y1 > 90).toBe(true);
    expect(innen(...punkt(spitze.d))).toBe(true); // Spitze beim Salz
  });
});

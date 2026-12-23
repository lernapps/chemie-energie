import { test } from "node:test";
import assert from "node:assert/strict";
import { bild, fehler, hoehen, sichtbar, type Art, type Props, type Teil } from "./modell.ts";
import { svg } from "./svg.ts";
import { beispiele } from "./texte.ts";

const de = beispiele("de");
const arten = Object.keys(de) as Art[];
const teile = (p: Props, i: number) => new Set(bild(p, i).formen.flatMap((f) => (f.teil ? [f.teil] : [])));

test("Beispiele beider Sprachen sind gültig und gleich aufgebaut", () => {
  const en = beispiele("en");
  for (const a of arten) {
    assert.deepEqual(fehler(de[a]), []);
    assert.deepEqual(fehler(en[a]), []);
    assert.deepEqual(de[a].schritte.map((s) => s.zeigt), en[a].schritte.map((s) => s.zeigt));
  }
});

test("Jeder genannte Teil wird gezeichnet; das Bild wächst", () => {
  for (const a of arten)
    de[a].schritte.forEach((s, i) => {
      for (const t of s.zeigt) assert.ok(teile(de[a], i).has(t), `${a} ${i} ${t}`);
      if (i) for (const t of teile(de[a], i - 1)) if (!t.startsWith("kugel")) assert.ok(teile(de[a], i).has(t));
    });
});

test("Von der Kugel ist nur die letzte Lage zu sehen", () => {
  for (const [i, lage] of (["kugel-start", "kugel-oben", "kugel-ziel"] as Teil[]).entries())
    assert.deepEqual([...sichtbar(de.berg, i)].filter((t) => t.startsWith("kugel")), [lage]);
});

test("Katalysator: Berg niedriger, aber über beiden Niveaus; Niveaus unverändert", () => {
  for (const lage of ["tiefer", "hoeher"] as const) {
    const h = hoehen(lage);
    assert.ok(h.mit > h.ohne);
    assert.ok(h.mit < Math.min(h.ausgang, h.produkt));
    assert.equal(h.produkt > h.ausgang, lage === "tiefer");
  }
});

test("Fehler: ungleiche Summen, fehlende Props, fremde Teile", () => {
  const k = de.kette;
  assert.match(fehler({ ...k, nachher: [{ ...k.nachher![0], wert: 99 }] }).join(), /ungleich/);
  assert.match(fehler({ ...de.berg, aktivierung: undefined }).join(), /aktivierung fehlt/);
  assert.match(fehler({ ...de.stufen, schritte: [{ satz: "x", zeigt: ["fluss"] }] }).join(), /fluss/);
  assert.throws(() => bild({ ...k, vorher: [] }, 0));
});

test("Energiefluss kehrt sich mit der Richtung um", () => {
  const ab = bild(de.system, 1).formen, auf = bild({ ...de.system, richtung: "aufnahme" }, 1).formen;
  assert.notDeepEqual(ab, auf);
});

test("SVG maskiert Texte, ohne undefined oder NaN", () => {
  for (const a of arten) assert.doesNotMatch(svg(bild(de[a], 9), "x"), /undefined|NaN/);
  assert.match(svg(bild(de.stufen, 0), 'a<"b'), /aria-label="a&lt;&quot;b"/);
});

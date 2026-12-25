/// <reference types="vite-plus/client" />
import { describe, expect, it } from "vite-plus/test";
import { parse } from "yaml";

import { generate } from "../../node_modules/@lernapps/app-templates/runtime/explainer/generated/values.ts";
import messungen from "../data/messungen.yaml?raw";
import loesungen from "../data/loesungen.yaml?raw";
import stufenfaelle from "../data/stufenfaelle.yaml?raw";
import energiediagramm from "../exotherm/energiediagramm.yaml?raw";
import exotherm from "../exotherm/exotherm-endotherm.yaml?raw";
import loesungswaerme from "../system/loesungswaerme.yaml?raw";
import system from "../system/system-umgebung.yaml?raw";
import lichtanteile from "../data/lichtanteile.yaml?raw";
import energiefaelle from "../data/energiefaelle.yaml?raw";
import energieformen from "../umwandeln/energieformen.yaml?raw";
import erhaltung from "../umwandeln/erhaltung.yaml?raw";
import { type Aufgabe, naiv, naivForm, naivZahl } from "./NaiverLoeser.ts";

type Spec = Parameters<typeof generate>[0];
type Fall = Aufgabe & { antwort: { de: string } };

const daten: Record<string, unknown[]> = {
  messungen: parse(messungen),
  loesungen: parse(loesungen),
  stufenfaelle: parse(stufenfaelle),
  energiefaelle: parse(energiefaelle),
  lichtanteile: parse(lichtanteile),
};

const generatoren = (seite: string): Spec[] => {
  const found: Spec[] = [];
  const walk = (node: unknown): void => {
    if (typeof node !== "object" || node === null) return;
    if ((node as { type?: string }).type === "generated") found.push(node as Spec);
    else Object.values(node).forEach(walk);
  };
  walk(parse(seite));
  return found;
};

/** Zahlen zieht die Laufzeit als Brüche mit BigInt; hier zurück in Zahlen. */
const alsZahl = (_key: string, value: unknown): unknown => {
  const bruch = value as { n?: unknown; d?: unknown } | null;
  return typeof bruch?.n === "bigint" && typeof bruch.d === "bigint" ? Number(bruch.n) / Number(bruch.d) : value;
};

const alle = [energiediagramm, exotherm, loesungswaerme, system].flatMap(generatoren);

const weitere = [energieformen, erhaltung].flatMap(generatoren);

describe("generated exercises against naive solvers, 67 seeds", () => {
  it("covers every generator", () => expect([...alle, ...weitere]).toHaveLength(7));

  it.each(alle.map((spec) => [spec.id, spec] as const))("%s", (_id, spec) => {
    const name = (spec.given["m"]!.from as { data: string }).data;
    const faelle = (daten[name] ?? []) as Fall[];
    const antworten: string[] = [];
    let falsch = 0;
    for (let seed = 0; seed < 67; seed++) {
      const task = generate(spec, seed, daten as unknown as Parameters<typeof generate>[2]);
      // Der gezogene Fall: der Eintrag der Datei, dessen vier Werte die Aufgabe zeigt.
      const drawn = JSON.stringify(task.values["m"], alsZahl);
      const gezogen = JSON.parse(drawn) as Aufgabe;
      const fall = faelle.find((candidate) =>
        (["a0", "a1", "b0", "b1"] as const).every((key) => candidate[key] === gezogen[key]),
      );
      expect(fall, drawn).toBeDefined();
      if (fall === undefined) return;
      antworten.push(fall.antwort.de);
      if (naiv(fall) !== fall.antwort.de) falsch++;
    }
    expect(falsch / 67).toBeGreaterThanOrEqual(0.7);
    for (const antwort of new Set(antworten)) {
      expect(antworten.filter((a) => a === antwort).length / 67).toBeLessThanOrEqual(0.3);
    }
  });

  it.each(weitere.map((spec) => [spec.id, spec] as const))("%s", (id, spec) => {
    const antworten: string[] = [];
    let falsch = 0;
    for (let seed = 0; seed < 67; seed++) {
      const task = generate(spec, seed, daten as unknown as Parameters<typeof generate>[2]);
      const werte = JSON.parse(JSON.stringify(task.values, alsZahl)) as Record<string, number> & {
        f: { fall: { texts: { de: string } }; form: { texts: { de: string } } };
        a: { v: number; c: number; k: number; l: number };
      };
      let richtig: string;
      let geraten: string;
      if (id === "form-erkennen") {
        richtig = werte.f.form.texts.de;
        geraten = String(naivForm(werte.f.fall.texts.de));
      } else if (id === "fehlender-balken") {
        const { v = 0, c = 0, s = 0 } = werte;
        richtig = String(v - c - s);
        geraten = String(naivZahl([v, c, s]));
      } else {
        const { v, c, k, l } = werte.a;
        richtig = String(l);
        geraten = String(naivZahl([v, c, k]));
      }
      antworten.push(richtig);
      if (geraten !== richtig) falsch++;
    }
    expect(falsch / 67).toBeGreaterThanOrEqual(0.7);
    for (const antwort of new Set(antworten)) {
      expect(antworten.filter((a) => a === antwort).length / 67).toBeLessThanOrEqual(0.3);
    }
  });
});

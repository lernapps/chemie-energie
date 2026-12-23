// Logik der Komponente EnergieAnzeige: reines Modell ohne Abhängigkeiten.
// Aus den Props und dem Schritt entsteht eine Liste von Formen (viewBox 360 breit).

export type Art = "kette" | "stufen" | "berg" | "katalysator" | "system";
export type Energieform = "chemisch" | "thermisch" | "elektrisch" | "strahlung";
export type Anteil = { form: Energieform; name: string; wert: number };
export type Teil =
  | "ausgang"
  | "produkt"
  | "pfeil"
  | "berg"
  | "aktivierung"
  | "kugel-start"
  | "kugel-oben"
  | "kugel-ziel"
  | "katalysator"
  | "grenze"
  | "fluss"
  | "zaehler";
export type Schritt = { satz: string; zeigt: Teil[] };

export type Props = {
  art: Art;
  ebene: string;
  schritte: Schritt[];
  vorher?: Anteil[] | undefined;
  nachher?: Anteil[] | undefined;
  summe?: string | undefined; // Name des Zählers
  einheit?: string | undefined; // Einheit der Werte, z. B. „Teile“
  einzahl?: string | undefined; // Einheit beim Wert 1, z. B. „Teil“
  zurueck: string; // Beschriftung der Knöpfe
  weiter: string;
  achse?: string | undefined;
  ausgang?: string | undefined;
  produkt?: string | undefined;
  lage?: "tiefer" | "hoeher" | undefined;
  aktivierung?: string | undefined;
  ohneName?: string | undefined;
  mitName?: string | undefined;
  system?: string | undefined;
  umgebung?: string | undefined;
  richtung?: "abgabe" | "aufnahme" | undefined;
};

export type Form = { teil?: Teil | undefined; klasse: string } & (
  | { typ: "text"; x: number; y: number; text: string; anker?: "start" | "middle" | "end"; dreh?: number }
  | { typ: "pfad"; d: string }
  | { typ: "rechteck"; x: number; y: number; b: number; h: number }
  | { typ: "kreis"; x: number; y: number; r: number }
);

export type Bild = { breite: number; hoehe: number; formen: Form[] };

export const summeVon = (a: Anteil[]): number => a.reduce((s, x) => s + x.wert, 0);

const PFLICHT: Record<Art, (keyof Props)[]> = {
  kette: ["vorher", "nachher", "summe", "einheit"],
  stufen: ["achse", "ausgang", "produkt", "lage"],
  berg: ["achse", "ausgang", "produkt", "lage", "aktivierung"],
  katalysator: ["achse", "ausgang", "produkt", "lage", "aktivierung", "ohneName", "mitName"],
  system: ["system", "umgebung", "richtung"],
};

const ERLAUBT: Record<Art, Teil[]> = {
  kette: ["ausgang", "pfeil", "produkt", "zaehler"],
  stufen: ["ausgang", "produkt", "pfeil"],
  berg: ["ausgang", "produkt", "pfeil", "berg", "aktivierung", "kugel-start", "kugel-oben", "kugel-ziel"],
  katalysator: ["ausgang", "produkt", "pfeil", "berg", "aktivierung", "katalysator"],
  system: ["grenze", "fluss"],
};

export function fehler(p: Props): string[] {
  const f: string[] = [];
  for (const k of PFLICHT[p.art]) if (p[k] === undefined) f.push(`${p.art}: ${k} fehlt`);
  if (p.schritte.length === 0) f.push("schritte ist leer");
  for (const s of p.schritte)
    for (const t of s.zeigt) if (!ERLAUBT[p.art].includes(t)) f.push(`${p.art}: Teil ${t} gibt es nicht`);
  if (p.art === "kette" && p.vorher && p.nachher) {
    const alle = [...p.vorher, ...p.nachher];
    if (alle.some((a) => !(a.wert > 0))) f.push("kette: jeder Wert muss größer als 0 sein");
    if (p.vorher.length > 3 || p.nachher.length > 3) f.push("kette: höchstens 3 Anteile je Seite");
    if (Math.abs(summeVon(p.vorher) - summeVon(p.nachher)) > 1e-9) f.push("kette: Summen sind ungleich");
  }
  return f;
}

/** Sichtbare Teile: alles bis zum Schritt i (0-basiert). Von der Kugel gilt nur die letzte Lage. */
export function sichtbar(p: Props, i: number): Set<Teil> {
  const alle = p.schritte.slice(0, i + 1).flatMap((s) => s.zeigt);
  const kugel = alle.filter((t) => t.startsWith("kugel-")).at(-1);
  return new Set(alle.filter((t) => !t.startsWith("kugel-") || t === kugel));
}

/** Höhen (SVG-y, kleiner = mehr Energie). */
export function hoehen(lage: "tiefer" | "hoeher") {
  const [ausgang, produkt] = lage === "tiefer" ? [150, 220] : [220, 150];
  const ohne = Math.min(ausgang, produkt) - 90;
  const mit = Math.min(ausgang, produkt) - 40;
  return { ausgang, produkt, ohne, mit };
}

const text = (
  x: number,
  y: number,
  t: string,
  klasse = "schrift",
  anker: "start" | "middle" | "end" = "middle",
  teil?: Teil,
): Form => ({ typ: "text", x, y, text: t, klasse, anker, teil });
const pfad = (d: string, klasse: string, teil?: Teil): Form => ({ typ: "pfad", d, klasse, teil });

/** Pfeil mit gefüllter Spitze, ohne <marker> (keine IDs, die sich auf einer Seite doppeln). */
export function pfeil(x1: number, y1: number, x2: number, y2: number, teil?: Teil, klasse = "linie"): Form[] {
  const w = Math.atan2(y2 - y1, x2 - x1);
  const ecke = (d: number) => `${(x2 - 10 * Math.cos(w + d)).toFixed(1)} ${(y2 - 10 * Math.sin(w + d)).toFixed(1)}`;
  return [
    pfad(`M${x1} ${y1}L${(x2 - 8 * Math.cos(w)).toFixed(1)} ${(y2 - 8 * Math.sin(w)).toFixed(1)}`, klasse, teil),
    pfad(`M${x2} ${y2}L${ecke(0.45)}L${ecke(-0.45)}Z`, "spitze", teil),
  ];
}

/** Zweites Merkmal neben der Farbe: je Energieform ein eigenes Zeichen. */
function zeichen(form: Energieform, x: number, y: number, teil: Teil): Form {
  const k = `zeichen ${form}`;
  if (form === "chemisch") return { typ: "kreis", x, y, r: 6, klasse: k, teil };
  if (form === "elektrisch") return { typ: "rechteck", x: x - 6, y: y - 6, b: 12, h: 12, klasse: k, teil };
  if (form === "thermisch") return pfad(`M${x} ${y - 7}L${x + 7} ${y + 6}L${x - 7} ${y + 6}Z`, k, teil);
  return pfad(
    `M${x} ${y - 8}L${x + 3} ${y - 3}L${x + 8} ${y}L${x + 3} ${y + 3}L${x} ${y + 8}L${x - 3} ${y + 3}L${x - 8} ${y}L${x - 3} ${y - 3}Z`,
    k,
    teil,
  );
}

function kette(p: Props): Bild {
  const n = Math.max(p.vorher!.length, p.nachher!.length);
  const hoehe = 40 + n * 66 + 40;
  const formen: Form[] = [];
  const spalte = (a: Anteil[], x: number, teil: Teil) => {
    a.forEach((t, i) => {
      const y = 40 + ((n - a.length) * 66) / 2 + i * 66;
      formen.push({ typ: "rechteck", x, y, b: 136, h: 58, klasse: "kasten", teil });
      formen.push(zeichen(t.form, x + 16, y + 18, teil));
      formen.push(
        text(
          x + 76,
          y + 23,
          `${t.wert} ${t.wert === 1 ? (p.einzahl ?? p.einheit) : p.einheit}`,
          "schrift fett",
          "middle",
          teil,
        ),
      );
      formen.push(text(x + 68, y + 46, t.name, "schrift klein", "middle", teil));
    });
    formen.push(
      text(x + 68, hoehe - 14, `${p.summe}: ${summeVon(a)} ${p.einheit}`, "schrift fett", "middle", "zaehler"),
    );
  };
  spalte(p.vorher!, 4, "ausgang");
  formen.push(...pfeil(148, 40 + (n * 66) / 2 - 4, 212, 40 + (n * 66) / 2 - 4, "pfeil"));
  spalte(p.nachher!, 220, "produkt");
  return { breite: 360, hoehe, formen };
}

const AX = 40,
  A_ENDE = 130,
  GIPFEL = 205,
  P_ANF = 280,
  P_ENDE = 350;

export function kurve(ya: number, yp: number, yg: number): string {
  return `M${A_ENDE} ${ya}C${A_ENDE + 35} ${ya} ${GIPFEL - 35} ${yg} ${GIPFEL} ${yg}C${GIPFEL + 35} ${yg} ${P_ANF - 35} ${yp} ${P_ANF} ${yp}`;
}

function diagramm(p: Props): Bild {
  const h = hoehen(p.lage!);
  const kat = p.art === "katalysator";
  const hoehe = kat ? 320 : 270;
  const formen: Form[] = [
    ...pfeil(AX, 250, AX, 20, undefined, "achse"),
    { typ: "text", x: 22, y: 135, text: p.achse!, klasse: "schrift", anker: "middle", dreh: -90 },
    pfad(`M50 ${h.ausgang}H${A_ENDE}`, "niveau", "ausgang"),
    text(90, h.ausgang + 22, p.ausgang!, "schrift klein", "middle", "ausgang"),
    pfad(`M${P_ANF} ${h.produkt}H${P_ENDE}`, "niveau", "produkt"),
    // Liegen die Produkte höher, kommt der Pfeil von unten: Das Wort steht dann über der Stufe (und der Kugel).
    text(
      315,
      p.lage === "hoeher" ? h.produkt - (p.art === "berg" ? 26 : 12) : h.produkt + 22,
      p.produkt!,
      "schrift klein",
      "middle",
      "produkt",
    ),
  ];
  if (p.art !== "stufen") formen.push(pfad(kurve(h.ausgang, h.produkt, h.ohne), "linie", "berg"));
  // Energieumsatz: Hilfslinie auf Höhe der Ausgangsstoffe, Pfeil hinunter oder hinauf zu den Produkten.
  formen.push(pfad(`M${A_ENDE} ${h.ausgang}H340`, "hilfe", "pfeil"));
  formen.push(...pfeil(325, h.ausgang, 325, h.produkt, "pfeil"));
  if (p.art !== "stufen") {
    formen.push(pfad(`M${A_ENDE} ${h.ausgang}H${GIPFEL + 30}`, "hilfe", "aktivierung"));
    formen.push(...pfeil(GIPFEL, h.ausgang, GIPFEL, h.ohne + 2, "aktivierung"));
    formen.push(text(AX + 10, h.ohne - 14, p.aktivierung!, "schrift klein", "start", "aktivierung"));
    formen.push(pfad(`M${AX + 100} ${h.ohne - 8}L${GIPFEL - 4} ${h.ohne + 30}`, "hilfe", "aktivierung"));
  }
  if (kat) {
    formen.push(pfad(kurve(h.ausgang, h.produkt, h.mit), "linie mit", "katalysator"));
    formen.push(...pfeil(GIPFEL + 16, h.ausgang, GIPFEL + 16, h.mit + 2, "katalysator", "linie mit"));
    formen.push(pfad(`M50 282h34`, "linie", "berg"), text(92, 287, p.ohneName!, "schrift klein", "start", "berg"));
    formen.push(
      pfad(`M50 304h34`, "linie mit", "katalysator"),
      text(92, 309, p.mitName!, "schrift klein", "start", "katalysator"),
    );
  }
  const kugel = (x: number, y: number, teil: Teil): Form => ({
    typ: "kreis",
    x,
    y: y - 10,
    r: 9,
    klasse: "kugel",
    teil,
  });
  if (p.art === "berg")
    formen.push(
      kugel(108, h.ausgang, "kugel-start"),
      kugel(GIPFEL, h.ohne, "kugel-oben"),
      kugel(302, h.produkt, "kugel-ziel"),
    );
  return { breite: 360, hoehe, formen };
}

// Das System ist nur das sich lösende Salz; Wasser und Glas liegen außerhalb der Grenze (Umgebung).
function system(p: Props): Bild {
  const aus = p.richtung === "abgabe";
  const formen: Form[] = [
    text(12, 24, p.umgebung!, "schrift fett", "start"),
    pfad("M100 50V200Q100 212 112 212H248Q260 212 260 200V50", "linie"),
    pfad("M101 90H259", "hilfe"),
  ];
  for (const [x, y] of [
    [150, 204],
    [164, 204],
    [178, 204],
    [192, 204],
    [206, 204],
    [157, 193],
    [171, 193],
    [185, 193],
    [199, 193],
    [178, 182],
  ] as const)
    formen.push({ typ: "kreis", x, y, r: 6, klasse: "salz" });
  formen.push(
    { typ: "rechteck", x: 138, y: 170, b: 80, h: 40, klasse: "grenze", teil: "grenze" },
    pfad("M178 210V226", "hilfe", "grenze"),
    text(180, 242, p.system!, "schrift fett", "middle", "grenze"),
  );
  for (const [aussen, innen] of [
    [112, 150],
    [248, 206],
  ] as const)
    formen.push(
      ...(aus ? pfeil(innen, 176, aussen, 128, "fluss", "fluss") : pfeil(aussen, 128, innen, 176, "fluss", "fluss")),
    );
  return { breite: 360, hoehe: 254, formen };
}

/** Alle sichtbaren Formen im Schritt i. Formen ohne `teil` (Achse, Gefäß) sind immer da. */
export function bild(p: Props, i: number): Bild {
  const f = fehler(p);
  if (f.length) throw new Error(f.join("; "));
  const voll = p.art === "kette" ? kette(p) : p.art === "system" ? system(p) : diagramm(p);
  const da = sichtbar(p, Math.max(0, Math.min(i, p.schritte.length - 1)));
  return { ...voll, formen: voll.formen.filter((x) => !x.teil || da.has(x.teil)) };
}

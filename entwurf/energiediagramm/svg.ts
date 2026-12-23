// SVG als Zeichenkette, nur für Demo und Tests. Die Vue-Komponente rendert dieselben Formen im Template.
import type { Bild, Form } from "./modell.ts";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function element(f: Form): string {
  const k = `class="${f.klasse}"${f.teil ? ` data-teil="${f.teil}"` : ""}`;
  switch (f.typ) {
    case "text":
      return `<text ${k} x="${f.x}" y="${f.y}" text-anchor="${f.anker ?? "start"}"${f.dreh ? ` transform="rotate(${f.dreh} ${f.x} ${f.y})"` : ""}>${esc(f.text)}</text>`;
    case "pfad":
      return `<path ${k} d="${f.d}"/>`;
    case "rechteck":
      return `<rect ${k} x="${f.x}" y="${f.y}" width="${f.b}" height="${f.h}" rx="4"/>`;
    case "kreis":
      return `<circle ${k} cx="${f.x}" cy="${f.y}" r="${f.r}"/>`;
  }
}

export function svg(b: Bild, name: string): string {
  return `<svg viewBox="0 0 ${b.breite} ${b.hoehe}" role="img" aria-label="${esc(name)}">${b.formen.map(element).join("")}</svg>`;
}

export const stil = `
svg { display: block; width: 100%; max-width: 30rem; height: auto; }
svg .schrift { fill: var(--page-text); font: 14px system-ui, sans-serif; }
svg .klein { font-size: 13px; }
svg .fett { font-weight: 700; }
svg .linie, svg .achse, svg .niveau, svg .fluss { fill: none; stroke: var(--page-text); stroke-width: 2; }
svg .niveau { stroke-width: 5; }
svg .fluss { stroke-width: 4; }
svg .mit { stroke-dasharray: 7 5; }
svg .hilfe { fill: none; stroke: var(--page-muted); stroke-width: 1.5; stroke-dasharray: 3 4; }
svg .grenze { fill: none; stroke: var(--page-text); stroke-width: 2; stroke-dasharray: 9 6; }
svg .spitze { fill: var(--page-text); }
svg .kasten { fill: var(--page-surface); stroke: var(--page-border); stroke-width: 1.5; }
svg .kugel { fill: var(--page-accent); stroke: var(--page-text); stroke-width: 1.5; }
svg .zeichen { stroke: var(--page-text); stroke-width: 1; }
svg .chemisch { fill: #2e9e5b; }
svg .thermisch { fill: #e0662c; }
svg .elektrisch { fill: #3b78d8; }
svg .strahlung { fill: #d9a900; }
`;

// Schreibt demo.html: node --experimental-strip-types demo-bauen.ts
// URL-Parameter: ?lang=en, ?schritt=letzter
import { writeFileSync } from "node:fs";
import { bild } from "./modell.ts";
import { stil, svg } from "./svg.ts";
import { bedienung, beispiele, type Sprache } from "./texte.ts";

const teil = (s: Sprache) =>
  `<main lang="${s}">${Object.values(beispiele(s))
    .map(
      (p) => `<figure><figcaption>${p.ebene}</figcaption>${p.schritte
        .map((x, i) => `<div class="schritt"${i ? " hidden" : ""}>${svg(bild(p, i), x.satz)}<p>${x.satz}</p></div>`)
        .join("")}<div class="knoepfe"><button type="button" data-d="-1">${bedienung[s].zurueck}</button><button type="button" data-d="1">${bedienung[s].weiter}</button></div></figure>`,
    )
    .join("")}</main>`;

writeFileSync(
  new URL("demo.html", import.meta.url),
  `<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>EnergieAnzeige – Entwurf</title>
<style>
:root { --page-text: #1b1b1f; --page-muted: #5d5d66; --page-background: #fff; --page-surface: #f1f1f4; --page-border: #8a8a93; --page-accent: #f0b429; }
@media (prefers-color-scheme: dark) { :root { --page-text: #ececf0; --page-muted: #a9a9b3; --page-background: #141418; --page-surface: #24242b; --page-border: #75757f; --page-accent: #f0b429; } }
body { margin: 0; padding: 1rem; background: var(--page-background); color: var(--page-text); font: 1rem/1.4 system-ui, sans-serif; }
figure { margin: 0 auto 2rem; max-width: 30rem; }
figcaption { font-size: .875rem; color: var(--page-muted); }
.knoepfe { display: flex; flex-wrap: wrap; gap: .5rem; }
button { min-height: 44px; padding: 0 1rem; font: inherit; color: var(--page-text); background: var(--page-surface); border: 1px solid var(--page-border); border-radius: .375rem; }
button:disabled { opacity: .5; }
${stil}</style></head><body>
${teil("de")}
${teil("en")}
<script>
const q = new URLSearchParams(location.search), lang = q.get("lang") === "en" ? "en" : "de";
document.documentElement.lang = lang;
for (const m of document.querySelectorAll("main")) m.hidden = m.lang !== lang;
for (const f of document.querySelectorAll("figure")) {
  const s = [...f.querySelectorAll(".schritt")], knoepfe = f.querySelectorAll("button");
  s.forEach((x) => x.querySelector("p").setAttribute("aria-live", "polite"));
  let i = q.get("schritt") === "letzter" ? s.length - 1 : 0;
  const zeige = () => { s.forEach((x, j) => (x.hidden = j !== i)); knoepfe[0].disabled = i === 0; knoepfe[1].disabled = i === s.length - 1; };
  for (const k of knoepfe) k.onclick = () => { i += Number(k.dataset.d); zeige(); };
  zeige();
}
</script></body></html>
`,
);

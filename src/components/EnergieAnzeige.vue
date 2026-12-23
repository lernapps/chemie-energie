<script setup lang="ts">
import { computed, ref } from "vue";
import { bild } from "./EnergieAnzeige.ts";

type Art = "kette" | "stufen" | "berg" | "katalysator" | "system";
type Energieform = "chemisch" | "thermisch" | "elektrisch" | "strahlung";
type Anteil = { form: Energieform; name: string; wert: number };
type Teil =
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
type Schritt = { satz: string; zeigt: Teil[] };

const props = defineProps<{
  art: Art;
  ebene: string;
  schritte: Schritt[];
  vorher?: Anteil[];
  nachher?: Anteil[];
  summe?: string; // Name des Zählers
  einheit?: string; // Einheit der Werte, z. B. „Teile“
  einzahl?: string; // Einheit beim Wert 1, z. B. „Teil“
  zurueck: string; // Beschriftung der Knöpfe
  weiter: string;
  achse?: string;
  ausgang?: string;
  produkt?: string;
  lage?: "tiefer" | "hoeher";
  aktivierung?: string;
  ohneName?: string;
  mitName?: string;
  system?: string;
  umgebung?: string;
  richtung?: "abgabe" | "aufnahme";
}>();

const schritt = ref(0);
const letzter = computed(() => props.schritte.length - 1);
const zeichnung = computed(() => bild(props, schritt.value));
// Für Vorlesesoftware: alle Beschriftungen, die gerade im Bild stehen.
const beschreibung = computed(() =>
  [props.ebene, ...zeichnung.value.formen.flatMap((f) => (f.typ === "text" ? [f.text] : []))].join(", "),
);
</script>

<template>
  <div class="energie">
    <p class="ebene">{{ ebene }}</p>
    <svg :viewBox="`0 0 ${zeichnung.breite} ${zeichnung.hoehe}`" role="img" :aria-label="beschreibung">
      <template v-for="(f, i) in zeichnung.formen" :key="i">
        <text
          v-if="f.typ === 'text'"
          :class="f.klasse"
          :data-teil="f.teil"
          :x="f.x"
          :y="f.y"
          :text-anchor="f.anker ?? 'start'"
          :transform="f.dreh ? `rotate(${f.dreh} ${f.x} ${f.y})` : undefined"
        >
          {{ f.text }}
        </text>
        <path v-else-if="f.typ === 'pfad'" :class="f.klasse" :data-teil="f.teil" :d="f.d" />
        <rect
          v-else-if="f.typ === 'rechteck'"
          :class="f.klasse"
          :data-teil="f.teil"
          :x="f.x"
          :y="f.y"
          :width="f.b"
          :height="f.h"
          rx="4"
        />
        <circle v-else :class="f.klasse" :data-teil="f.teil" :cx="f.x" :cy="f.y" :r="f.r" />
      </template>
    </svg>
    <p class="satz" aria-live="polite">{{ schritte[schritt]?.satz }}</p>
    <div class="knoepfe">
      <button type="button" :disabled="schritt === 0" @click="schritt--">{{ zurueck }}</button>
      <button type="button" :disabled="schritt >= letzter" @click="schritt++">{{ weiter }}</button>
    </div>
  </div>
</template>

<style scoped>
.energie {
  max-width: 30rem;
}
.ebene {
  margin: 0;
  font-size: 0.875rem;
  color: var(--page-muted);
}
svg {
  display: block;
  width: 100%;
  height: auto;
}
.knoepfe {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
button {
  min-height: 44px;
  padding: 0 1rem;
  font: inherit;
  color: var(--page-text);
  background: var(--page-surface);
  border: 1px solid var(--page-border);
  border-radius: 0.375rem;
}
button:disabled {
  opacity: 0.5;
}
.schrift {
  fill: var(--page-text);
  font:
    14px system-ui,
    sans-serif;
}
.klein {
  font-size: 13px;
}
.fett {
  font-weight: 700;
}
.linie,
.achse,
.niveau,
.fluss {
  fill: none;
  stroke: var(--page-text);
  stroke-width: 2;
}
.niveau {
  stroke-width: 5;
}
.fluss {
  stroke-width: 4;
}
.mit {
  stroke-dasharray: 7 5;
}
.hilfe {
  fill: none;
  stroke: var(--page-muted);
  stroke-width: 1.5;
  stroke-dasharray: 3 4;
}
.grenze {
  fill: none;
  stroke: var(--page-text);
  stroke-width: 2;
  stroke-dasharray: 9 6;
}
.salz {
  fill: var(--page-surface);
  stroke: var(--page-text);
  stroke-width: 1.5;
}
.spitze {
  fill: var(--page-text);
}
.kasten {
  fill: var(--page-surface);
  stroke: var(--page-border);
  stroke-width: 1.5;
}
.kugel {
  fill: var(--page-accent);
  stroke: var(--page-text);
  stroke-width: 1.5;
}
.zeichen {
  stroke: var(--page-text);
  stroke-width: 1;
}
.chemisch {
  fill: #2e9e5b;
}
.thermisch {
  fill: #e0662c;
}
.elektrisch {
  fill: #3b78d8;
}
.strahlung {
  fill: #d9a900;
}
</style>

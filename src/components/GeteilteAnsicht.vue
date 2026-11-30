<script setup lang="ts">
// Die geteilte Ansicht: links der Quelltext (HTML, auf Wunsch CSS) mit Zeilennummern, Syntaxfarben und einer
// markierten Zeile, rechts die Seite in einem gezeichneten Browserfenster mit dem Seitentitel im Reiter. Die Seite
// entsteht aus dem eigenen Parser in Seite.ts als Vue-Elemente einer festen Liste, nie als HTML aus Text, nur aus dem
// Code aus den Props. Links führen nirgends hin; ein Bild zeigt die Ansicht als Rahmen mit seinem Alternativtext.
// Überschriften der Seite sind keine Überschriften dieser Seite (div mit Klasse), damit die Gliederung stimmt.
import { computed, h, type VNode } from "vue";
import { farben, gestalten, regeln, seite, type Knoten } from "./Seite.ts";

const props = defineProps<{
  /**
   * Der HTML-Quelltext, genau so, wie er gezeigt wird.
   * @code html
   */
  html: string;
  /**
   * Der CSS-Quelltext; leer: kein CSS-Kasten.
   * @code css
   */
  css?: string;
  /** Die Zeile im HTML, die rot markiert wird; 0 oder fehlt: keine. */
  markiert?: number;
  /** Die Zeile im CSS, die rot markiert wird; 0 oder fehlt: keine. */
  markiertCss?: number;
  /** Die Wörter der Ansicht. */
  words: {
    /** Überschrift des HTML-Kastens, z. B. Quelltext (HTML). */
    html: string;
    /** Überschrift des CSS-Kastens. */
    css: string;
    /** Name der Seite für Screenreader, z. B. So zeigt der Browser die Seite. */
    seite: string;
    /** Text im Reiter, wenn die Seite keinen Titel hat. */
    ohneTitel: string;
    /** Vor dem Alternativtext eines Bildes, z. B. Bild. */
    bild: string;
    /** Für Screenreader vor der markierten Zeile, z. B. markiert. */
    markiert: string;
  };
}>();

const html = computed(() => props.html.replace(/\n$/, "").split("\n"));
const css = computed(() => (props.css ?? "").replace(/\n$/, "").split("\n"));
const mitCss = computed(() => (props.css ?? "").trim() !== "");
const page = computed(() => {
  const s = seite(props.html);
  return { titel: s.titel, wurzel: gestalten(s.wurzel, regeln(props.css ?? "")) };
});

const KLASSE: Record<string, string> = { h1: "ga-h1", h2: "ga-h2", h3: "ga-h3", a: "ga-a" };
function knoten(k: Knoten | string, i: number): VNode | string {
  if (typeof k === "string") return k;
  const style = { ...k.stil };
  const kinder = k.kinder.map(knoten);
  if (k.tag === "img")
    return h("span", { key: i, class: "ga-img", style }, `${props.words.bild}: ${k.attrs["alt"] ?? ""}`);
  if (k.tag === "br") return h("br", { key: i });
  // a link is a span (it leads nowhere); headings become divs, so that this page keeps its own outline
  const tag = k.tag === "a" ? "span" : k.tag in KLASSE || k.tag === "div" ? "div" : k.tag;
  return h(tag, { key: i, class: [KLASSE[k.tag], k.attrs["class"]], style }, kinder);
}
/** The lines of a source with numbers, colours and the marked line, as a <pre>; no whitespace of the template. */
const Code = (p: { zeilen: string[]; sprache: "html" | "css"; mark: number; name: string }): VNode =>
  h(
    "pre",
    // a region that may scroll sideways: reachable with the keyboard, named by its caption
    { class: "ga-code", tabindex: 0, role: "region", "aria-label": p.name },
    h(
      "code",
      p.zeilen.map((zeile, n) =>
        h("span", { key: n, class: ["ga-zeile", { "ga-markiert": p.mark === n + 1 }] }, [
          h("span", { class: "ga-nr", "aria-hidden": "true" }, String(n + 1)),
          p.mark === n + 1 ? h("span", { class: "ga-sr" }, `${props.words.markiert}: `) : null,
          ...farben(zeile, p.sprache).map(([art, text], t) => h("span", { key: t, class: `ga-${art}` }, text)),
          // an empty line keeps its height
          zeile === "" ? "\u200b" : null,
        ]),
      ),
    ),
  );
const Seite = (): VNode[] =>
  page.value.wurzel.kinder.map(knoten).map((n) => (typeof n === "string" ? h("span", n) : n));
</script>

<template>
  <div class="ga">
    <div class="ga-quellen">
      <figure class="ga-kasten">
        <figcaption>{{ words.html }}</figcaption>
        <Code :zeilen="html" sprache="html" :mark="markiert ?? 0" :name="words.html" />
      </figure>
      <figure v-if="mitCss" class="ga-kasten">
        <figcaption>{{ words.css }}</figcaption>
        <Code :zeilen="css" sprache="css" :mark="markiertCss ?? 0" :name="words.css" />
      </figure>
    </div>
    <div class="ga-fenster" role="group" :aria-label="words.seite">
      <div class="ga-leiste" aria-hidden="true">
        <span class="ga-reiter">{{ page.titel === "" ? words.ohneTitel : page.titel }}</span>
      </div>
      <div class="ga-seite"><Seite /></div>
    </div>
  </div>
</template>

<style scoped>
.ga {
  display: grid;
  gap: 0.75rem;
  margin: 1rem 0;
}

@media (min-width: 40rem) {
  .ga {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: start;
  }
}

.ga-quellen {
  display: grid;
  gap: 0.75rem;
  min-width: 0;
}

.ga-kasten {
  margin: 0;
  border: 1px solid var(--page-border);
  border-radius: 6px;
  background: var(--page-surface);
  min-width: 0;
}

.ga-kasten figcaption {
  padding: 0.35rem 0.6rem;
  border-bottom: 1px solid var(--page-border);
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--page-muted);
}

.ga-kasten :deep(.ga-code) {
  margin: 0;
  padding: 0.4rem 0;
  overflow-x: auto;
  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--page-text);
}

.ga-kasten :deep(.ga-zeile) {
  display: block;
  padding-right: 0.6rem;
  white-space: pre;
}

.ga-kasten :deep(.ga-nr) {
  display: inline-block;
  width: 2.2rem;
  padding-right: 0.6rem;
  text-align: right;
  color: var(--page-muted);
  user-select: none;
}

.ga-kasten :deep(.ga-markiert) {
  background: var(--page-wrong-background);
  box-shadow: inset 3px 0 0 var(--page-wrong);
}

.ga-kasten :deep(.ga-sr) {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* syntax colours, readable in light and dark; a second mark is the place in the line */
.ga-kasten :deep(.ga-tag),
.ga-kasten :deep(.ga-zeichen) {
  color: #2f5fb3;
}

.ga-kasten :deep(.ga-attr),
.ga-kasten :deep(.ga-eigenschaft) {
  color: #6a4c93;
}

.ga-kasten :deep(.ga-wert) {
  color: #23704a;
}

.ga-kasten :deep(.ga-selektor) {
  color: #2f5fb3;
  font-weight: 600;
}

.ga-kasten :deep(.ga-kommentar) {
  color: var(--page-muted);
  font-style: italic;
}

@media (prefers-color-scheme: dark) {
  .ga-kasten :deep(.ga-tag),
  .ga-kasten :deep(.ga-zeichen),
  .ga-kasten :deep(.ga-selektor) {
    color: #8fb3f0;
  }

  .ga-kasten :deep(.ga-attr),
  .ga-kasten :deep(.ga-eigenschaft) {
    color: #c2a8e8;
  }

  .ga-kasten :deep(.ga-wert) {
    color: #7fd1a3;
  }
}

/* the page: always light, like a page a browser shows without own colours */
.ga-fenster {
  border: 1px solid var(--page-border);
  border-radius: 6px;
  overflow: hidden;
  min-width: 0;
}

.ga-leiste {
  padding: 0.35rem 0.5rem 0;
  background: #dfe6ee;
  border-bottom: 1px solid #b9c3cf;
}

.ga-reiter {
  display: inline-block;
  max-width: 100%;
  padding: 0.25rem 0.75rem;
  overflow: hidden;
  border: 1px solid #b9c3cf;
  border-bottom: none;
  border-radius: 6px 6px 0 0;
  background: #fff;
  color: #1a1a1a;
  font-size: 0.8rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ga-seite {
  padding: 0.5rem 0.75rem 0.75rem;
  background: #fff;
  color: #000;
  font-family: serif;
  font-size: 1rem;
  overflow-wrap: anywhere;
}

.ga-seite :deep(p),
.ga-seite :deep(ul),
.ga-seite :deep(ol) {
  margin: 0.6em 0;
}

.ga-seite :deep(.ga-h1) {
  margin: 0.4em 0;
  font-size: 1.8em;
  font-weight: bold;
}

.ga-seite :deep(.ga-h2) {
  margin: 0.5em 0;
  font-size: 1.4em;
  font-weight: bold;
}

.ga-seite :deep(.ga-h3) {
  margin: 0.6em 0;
  font-size: 1.15em;
  font-weight: bold;
}

.ga-seite :deep(.ga-a) {
  color: #0645ad;
  text-decoration: underline;
}

.ga-seite :deep(.ga-img) {
  display: inline-block;
  min-width: 6rem;
  margin: 0.25rem 0;
  padding: 1rem 0.5rem;
  border: 2px dashed #a4500f;
  background: #fff4ec;
  color: #5a2c08;
  font-family: sans-serif;
  font-size: 0.85rem;
  text-align: center;
}
</style>

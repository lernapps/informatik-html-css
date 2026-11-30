// The logic of GeteilteAnsicht: a small, forgiving parser that turns the app's own HTML (from the props, never from a
// learner) into a tree of elements of a fixed list, a parser for simple CSS rules, the matching of type, class and
// descendant selectors, and the pieces of a line for syntax colours. Nothing here is ever written into the page as
// HTML: the component builds Vue elements from the tree. Pure functions, the same on the server and in the browser.

export interface Knoten {
  tag: string;
  attrs: Record<string, string>;
  kinder: (Knoten | string)[];
  stil: Record<string, string>;
}

/** The elements the view draws; others are left out, their text stays. */
export const TAGS = new Set("h1 h2 h3 p strong em ul ol li a img br span div".split(" "));
const LEER = new Set(["img", "br", "meta", "link"]);
const ATTRS = new Set(["class", "href", "src", "alt"]);
/** The CSS properties the view applies, as in the workshop. */
export const EIGENSCHAFTEN = new Set(
  "color background-color font-size font-weight font-style text-align text-decoration border margin padding width".split(
    " ",
  ),
);
/** An element ends a paragraph that is still open, as in a browser. */
const BLOCK = new Set("h1 h2 h3 p ul ol div".split(" "));

const decode = (t: string): string =>
  t
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, "\u00a0")
    .replace(/&amp;/g, "&");

/** The page of a source: the elements of the body and the text of <title>, forgiving like a browser. */
export function seite(html: string): { titel: string; wurzel: Knoten } {
  const wurzel: Knoten = { tag: "body", attrs: {}, kinder: [], stil: {} };
  const stapel: Knoten[] = [wurzel];
  let titel = "";
  let imTitel = false;
  const re = /<!--[\s\S]*?(?:-->|$)|<!doctype[^>]*>?|<(\/?)([a-zA-Z][a-zA-Z0-9]*)([^<>]*)>?|([^<]+|<)/gi;
  const oben = (): Knoten => stapel[stapel.length - 1] ?? wurzel;
  const schliessen = (tag: string): void => {
    for (let i = stapel.length - 1; i > 0; i--)
      if (stapel[i]?.tag === tag) {
        stapel.length = i;
        return;
      }
  };
  for (const m of html.matchAll(re)) {
    if (m[4] !== undefined) {
      const text = decode(m[4]);
      if (imTitel) titel += text;
      else if (text.trim() !== "") oben().kinder.push(text.replace(/\s+/g, " "));
      continue;
    }
    if (m[2] === undefined) continue;
    const tag = m[2].toLowerCase();
    if (tag === "title") {
      imTitel = m[1] !== "/";
      continue;
    }
    if (m[1] === "/") {
      // an end tag h1 to h3 closes whatever heading is open (a parse error, but the browser does it)
      if (/^h[1-6]$/.test(tag)) {
        const offen = [...stapel].reverse().find((k) => /^h[1-6]$/.test(k.tag));
        if (offen !== undefined) schliessen(offen.tag);
      } else schliessen(tag);
      continue;
    }
    if (!TAGS.has(tag)) continue;
    // a browser closes an open paragraph before a block, and an open list item before the next one
    if (BLOCK.has(tag) && stapel.some((k) => k.tag === "p")) schliessen("p");
    if (tag === "li" && oben().tag === "li") schliessen("li");
    const attrs: Record<string, string> = {};
    for (const a of (m[3] ?? "").matchAll(/([a-zA-Z-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g)) {
      const name = (a[1] ?? "").toLowerCase();
      if (ATTRS.has(name)) attrs[name] = decode(a[2] ?? a[3] ?? a[4] ?? "");
    }
    const k: Knoten = { tag, attrs, kinder: [], stil: {} };
    oben().kinder.push(k);
    if (!LEER.has(tag)) stapel.push(k);
  }
  return { titel: titel.trim(), wurzel };
}

export interface Regel {
  /** Selectors of the rule, each a list of compounds (descendant), e.g. [["li"], ["strong"]]. */
  selektoren: string[][];
  dekl: [string, string][];
}

const SELEKTOR = /^([a-z][a-z0-9]*)?(\.[a-zA-Z_-][\w-]*)*$/;
/** A value the view may apply: no function except rgb()/hsl(), so nothing can load. */
const sicher = (w: string): boolean => !/[;{}:<>"'\\]|url\(|\w+\((?<!rgba?\(|hsla?\()/i.test(w);

/** Rules of simple CSS. Like a browser, a declaration without ":" or with an unknown property is dropped, and a
 * missing ";" runs the declaration on to the next ";", so it and the next one are dropped. */
export function regeln(css: string): Regel[] {
  const out: Regel[] = [];
  const ohne = css.replace(/\/\*[\s\S]*?(?:\*\/|$)/g, "");
  for (const m of ohne.matchAll(/([^{}]+)\{([^{}]*)\}?/g)) {
    const selektoren = (m[1] ?? "")
      .split(",")
      .map((s) => s.trim().split(/\s+/).filter(Boolean))
      .filter((s) => s.length > 0 && s.every((t) => SELEKTOR.test(t)));
    const dekl: [string, string][] = [];
    for (const d of (m[2] ?? "").split(";")) {
      const i = d.indexOf(":");
      if (i < 0) continue;
      const name = d.slice(0, i).trim().toLowerCase();
      const wert = d.slice(i + 1).trim();
      if (EIGENSCHAFTEN.has(name) && wert !== "" && sicher(wert)) dekl.push([name, wert]);
    }
    if (selektoren.length > 0) out.push({ selektoren, dekl });
  }
  return out;
}

const passt = (k: Knoten, teil: string): boolean => {
  const [tag = "", ...klassen] = teil.split(".");
  const eigene = (k.attrs["class"] ?? "").split(/\s+/);
  return (tag === "" || tag === k.tag) && klassen.every((c) => eigene.includes(c));
};

/** Whether a selector (compounds, descendant) finds an element with these ancestors. */
export function trifft(sel: string[], k: Knoten, vorfahren: Knoten[]): boolean {
  if (!passt(k, sel[sel.length - 1] ?? "")) return false;
  let i = sel.length - 2;
  for (let a = vorfahren.length - 1; a >= 0 && i >= 0; a--) {
    const v = vorfahren[a];
    if (v !== undefined && passt(v, sel[i] ?? "")) i--;
  }
  return i < 0;
}

/** The weight of a selector: classes count more than elements (CSS specificity, without ids). */
export const gewicht = (sel: string[]): number =>
  sel.reduce((g, teil) => {
    const [tag = "", ...klassen] = teil.split(".");
    return g + klassen.length * 100 + (tag === "" ? 0 : 1);
  }, 0);

/** Applies the rules to the tree: the heavier selector wins, and of equal ones the later rule (CSS Cascade 4). */
export function gestalten(wurzel: Knoten, rs: Regel[]): Knoten {
  const lauf = (k: Knoten, vorfahren: Knoten[]): void => {
    const treffer: { g: number; i: number; dekl: [string, string][] }[] = [];
    rs.forEach((r, i) => {
      const g = Math.max(-1, ...r.selektoren.filter((sel) => trifft(sel, k, vorfahren)).map(gewicht));
      if (g >= 0) treffer.push({ g, i, dekl: r.dekl });
    });
    treffer.sort((a, b) => a.g - b.g || a.i - b.i);
    for (const t of treffer) for (const [n, w] of t.dekl) k.stil[n] = w;
    for (const c of k.kinder) if (typeof c !== "string") lauf(c, [...vorfahren, k]);
  };
  for (const c of wurzel.kinder) if (typeof c !== "string") lauf(c, []);
  return wurzel;
}

export type Art = "tag" | "attr" | "wert" | "text" | "kommentar" | "selektor" | "eigenschaft" | "zeichen";

/** One line of code as coloured pieces; joined they give the line again. */
export function farben(zeile: string, sprache: "html" | "css"): [Art, string][] {
  const html = /(<!--.*?(?:-->|$))|(<\/?[a-zA-Z!][a-zA-Z0-9]*|\/?>)|(\s+[a-zA-Z-]+)(?=\s*=)|("[^"]*"?)|([^<>"]+|.)/g;
  const css = /(\/\*.*?(?:\*\/|$))|(\s*[a-z-]+)(?=\s*:)|([^{};:]+)(?=\{)|([{};:])|([^{};:]+)/g;
  const arten: Art[] =
    sprache === "html"
      ? ["kommentar", "tag", "attr", "wert", "text"]
      : ["kommentar", "eigenschaft", "selektor", "zeichen", "wert"];
  const out: [Art, string][] = [];
  for (const m of zeile.matchAll(sprache === "html" ? html : css)) {
    const i = m.slice(1).findIndex((g) => g !== undefined);
    out.push([arten[i] ?? "text", m[0]]);
  }
  return out;
}

/** A page described in words, for the text without JavaScript and for tests: one line per element with text. */
export function inWorten(k: Knoten, tiefe = 0): string[] {
  const out: string[] = [];
  for (const c of k.kinder) {
    if (typeof c === "string") continue;
    const text = c.kinder
      .filter((x): x is string => typeof x === "string")
      .join("")
      .trim();
    const zusatz = c.tag === "img" ? ` [${c.attrs["alt"] ?? ""}]` : c.tag === "a" ? ` → ${c.attrs["href"] ?? ""}` : "";
    out.push(`${"  ".repeat(tiefe)}${c.tag}${text === "" ? "" : `: ${text}`}${zusatz}`);
    out.push(...inWorten(c, tiefe + 1));
  }
  return out;
}

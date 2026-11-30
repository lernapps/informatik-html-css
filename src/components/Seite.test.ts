import { expect, test } from "vite-plus/test";
import { farben, gestalten, inWorten, regeln, seite, trifft, type Knoten } from "./Seite.ts";

const schulfest = `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>Schulfest der 9b</title>
</head>
<body>
  <h1>Schulfest der 9b</h1>
  <p class="preis">Waffel <strong>2,50 €</strong></p>
  <ul>
    <li>Saft</li>
    <li>Kuchen</li>
  </ul>
  <a href="flohmarkt.html">Bücherflohmarkt</a>
  <img src="waffel.svg" alt="Eine Waffel">
</body>
</html>`;

test("das Grundgerüst: der Titel steht im Reiter, die Seite zeigt nur den body", () => {
  const s = seite(schulfest);
  expect(s.titel).toBe("Schulfest der 9b");
  expect(inWorten(s.wurzel)).toEqual([
    "h1: Schulfest der 9b",
    "p: Waffel",
    "  strong: 2,50 €",
    "ul",
    "  li: Saft",
    "  li: Kuchen",
    "a: Bücherflohmarkt → flohmarkt.html",
    "img [Eine Waffel]",
  ]);
});

test("Attribute: nur class, href, src und alt; Werte mit und ohne Anführungszeichen", () => {
  const a = seite(`<a href='x.html' onclick="boese()" class=link>X</a>`).wurzel.kinder[0] as Knoten;
  expect(a.attrs).toEqual({ href: "x.html", class: "link" });
});

test("nachsichtig wie ein Browser: offene Elemente, li ohne End-Tag, p vor einer Liste", () => {
  expect(inWorten(seite("<ul><li>Saft<li>Kuchen</ul>").wurzel)).toEqual(["ul", "  li: Saft", "  li: Kuchen"]);
  expect(inWorten(seite("<p>Preise<ul><li>Saft</li></ul>").wurzel)).toEqual(["p: Preise", "ul", "  li: Saft"]);
  expect(inWorten(seite("<h1>Fest").wurzel)).toEqual(["h1: Fest"]);
  // an end tag without its start tag is left out
  expect(inWorten(seite("<p>Fest</strong></p>").wurzel)).toEqual(["p: Fest"]);
});

test("unbekannte Elemente zeigt die Ansicht nicht, ihren Text schon", () => {
  expect(inWorten(seite("<überschrift>Hallo</überschrift><script>x</script>").wurzel)).toEqual([]);
  expect(seite("<blink>Hallo</blink>").wurzel.kinder).toEqual(["Hallo"]);
});

test("CSS: Element-, Klassen- und Nachfahren-Selektor; die spätere Regel gewinnt", () => {
  const w = gestalten(
    seite(schulfest).wurzel,
    regeln("p { color: navy; }\n.preis strong { color: red; }\nli { font-size: 18px; }\nli { font-size: 20px; }"),
  );
  const p = w.kinder[1] as Knoten;
  expect(p.stil).toEqual({ color: "navy" });
  expect((p.kinder[1] as Knoten).stil).toEqual({ color: "red" });
  expect(((w.kinder[2] as Knoten).kinder[0] as Knoten).stil).toEqual({ "font-size": "20px" });
});

test("ein fehlendes Semikolon: diese und die nächste Deklaration fallen weg, wie in CSS Syntax 3", () => {
  expect(regeln("h1 { color: red background-color: yellow; font-size: 20px; }")[0]?.dekl).toEqual([
    ["font-size", "20px"],
  ]);
  // the last declaration before } needs no ;
  expect(regeln("h1 { color: red }")[0]?.dekl).toEqual([["color", "red"]]);
});

test("ohne Doppelpunkt, mit unbekannter Eigenschaft oder ungültigem Selektor fällt etwas weg", () => {
  expect(regeln("h1 { color red; font-size: 20px; }")[0]?.dekl).toEqual([["font-size", "20px"]]);
  expect(regeln("h1 { colour: red; }")[0]?.dekl).toEqual([]);
  expect(regeln("#titel { color: red; }")).toEqual([]);
  // a class without dot is a type selector that finds nothing
  const w = gestalten(seite('<p class="preis">Saft</p>').wurzel, regeln("preis { color: red; }"));
  expect((w.kinder[0] as Knoten).stil).toEqual({});
});

test("nichts kann laden: Werte mit url() oder anderen Funktionen fallen weg, rgb() bleibt", () => {
  expect(regeln("p { background-color: url(x.png); color: rgb(0, 0, 128); }")[0]?.dekl).toEqual([
    ["color", "rgb(0, 0, 128)"],
  ]);
  expect(regeln("p { width: expression(alert(1)); }")[0]?.dekl).toEqual([]);
});

test("Klassen: mehrere Klassen, Groß- und Kleinschreibung zählt", () => {
  const li: Knoten = { tag: "li", attrs: { class: "preis neu" }, kinder: [], stil: {} };
  expect(trifft([".neu"], li, [])).toBe(true);
  expect(trifft(["li.preis.neu"], li, [])).toBe(true);
  expect(trifft([".Preis"], li, [])).toBe(false);
  expect(trifft(["ul", ".preis"], li, [])).toBe(false);
});

test("Syntaxfarben: die Teile ergeben die Zeile wieder", () => {
  for (const zeile of [
    '<a href="flohmarkt.html">Flohmarkt</a>',
    '<img src="waffel.svg" alt="Eine Waffel">',
    "<!-- x -->",
  ]) {
    const teile = farben(zeile, "html");
    expect(teile.map((t) => t[1]).join("")).toBe(zeile);
  }
  expect(farben('<a href="x">', "html").map((t) => t[0])).toEqual(["tag", "attr", "text", "wert", "tag"]);
  const css = farben(".preis { color: red; }", "css");
  expect(css.map((t) => t[1]).join("")).toBe(".preis { color: red; }");
  expect(css[0]).toEqual(["selektor", ".preis "]);
  expect(css.find((t) => t[0] === "eigenschaft")?.[1].trim()).toBe("color");
});

test("ein End-Tag einer anderen Überschrift schließt die offene, wie im Browser", () => {
  expect(inWorten(seite("<h1>Fest</h2><p>Zeit</p>").wurzel)).toEqual(["h1: Fest", "p: Zeit"]);
  // a typo in the end tag leaves h1 open: everything after it is inside
  expect(inWorten(seite("<h1>Fest</hl><p>Zeit</p>").wurzel)).toEqual(["h1: Fest", "  p: Zeit"]);
});

test("Spezifität: eine Klasse wiegt mehr als ein Element, bei Gleichstand gilt die spätere Regel", () => {
  const w = gestalten(
    seite('<span class="preis">2,50 €</span>').wurzel,
    regeln(".preis { color: red; } span { color: blue; }"),
  );
  expect((w.kinder[0] as Knoten).stil).toEqual({ color: "red" });
  const v = gestalten(seite("<span>x</span>").wurzel, regeln("span { color: red; } span { color: blue; }"));
  expect((v.kinder[0] as Knoten).stil).toEqual({ color: "blue" });
});

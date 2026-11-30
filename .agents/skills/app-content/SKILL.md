---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

"Sprachen für den Computer: HTML und CSS", explainer, strand `informatik/sprachen-automaten`, Klasse 9-10, German and
English (`[de, en]`, one page tree each). Epic Informatik lernapps/apps#509, assignment lernapps/apps#504. Writing
and running HTML/CSS happens in the workshop `coding` (https://lernapps.net/coding/, world `html`); this app explains,
lets learners read and interpret code, and links workshop challenges. It never renders foreign HTML.

## Curriculum

- Order and competencies: the learning map https://lernapps.net/apps/map/informatik.json (strand
  `sprachen-automaten`, all five competencies of band 9-10). Source of the map: GI-Bildungsstandards Informatik Sek I
  (2025), doi:10.18420/rec2025_052: SA-1 (Syntax und Semantik, Jg. 5-6, used only for the definition), SA-2 (Relevanz
  formaler Sprachen, 7-10), p. 18; ID-6 (Trennung von Inhalt und Darstellung, z. B. Auszeichnungssprachen, 7-10), p. 16.
- Orientation (opened and quoted in the plan): Hessen, Kerncurriculum Informatik Wahlunterricht Sek I gym. (HKM 2021),
  p. 13 (I2 Syntax und Semantik), p. 16 (Themenfeld Internet und HTML: HTML-Elemente, CSS-Dateien), p. 17
  (barrierefreie Internetseiten → `alt`); NRW, KLP Gym WP Informatik (2023), p. 17 (Syntax/Semantik, syntaktisch
  korrekte Quelltexte in einer Dokumentenbeschreibungssprache). Bayern: no voice.
- Not here: hypertext as a structure (#496 informatik-datenstrukturen), how a page travels through the net (#502
  informatik-internet), copyright of images (#505), programming with algorithms (#495).

## Competencies

| Chapter | Page (file) | Competency (map id) | "Ich kann …" |
|---|---|---|---|
| `regeln` | `regeln/quelltext.yaml` | recap: textbasierte-programmierung | (Recap) was ein Quelltext ist und dass ein Programm ihn genau liest |
| `regeln` | `regeln/syntax-und-semantik.yaml` | syntax-und-semantik | an Beispielen erklären, was Syntax (die Schreibregeln) und Semantik (die Bedeutung) einer formalen Sprache sind. |
| `regeln` | `regeln/syntaxfehler.yaml` | syntaxfehler-finden | Syntaxfehler in einem Quelltext finden, Fehlermeldungen deuten und die Fehler beheben. |
| `webseite` | `webseite/grundgeruest.yaml` | html-grundgeruest | eine einfache Webseite in HTML schreiben und dabei Elemente mit Start- und End-Tags richtig verschachteln. |
| `webseite` | `webseite/attribute-und-links.yaml` (pattern page) | html-attribute-und-links | HTML-Elemente mit Attributen ergänzen, zum Beispiel einen Verweis mit href oder ein Bild mit src einbinden. |
| `webseite` | `webseite/css.yaml`, `webseite/trennen.yaml` | css | das Aussehen einer Webseite mit CSS festlegen und erklären, warum man Inhalt und Darstellung trennt. |

- `hypertext` (prerequisite of html-grundgeruest, practised by informatik-datenstrukturen): a link in the text of
  `webseite/grundgeruest` to https://lernapps.net/apps/map/informatik/c/hypertext/.
- `url-aufbau` (#502) is no prerequisite on the map; `attribute-und-links` links it once for relative and absolute
  addresses.

**Exercises and workshop tasks per page (as built)**

| Page | Exercises (id, type; the first is the required one) | Own challenge (`challenges/`) | Built-in tasks |
|---|---|---|---|
| `regeln/quelltext` | none (recap) | – | – |
| `regeln/syntax-und-semantik` | saetze-sortieren (matching), fehler-einordnen (matching), browser-zeigt-richtig (true-false), syntax-regeln (multiple-choice), bedeutung-waehlen (single-choice) | – | – |
| `regeln/syntaxfehler` | wo-steckt-der-fehler (single-choice), meldung-reparatur (matching), reparieren-reihenfolge (ordering), erste-meldung-weg (true-false), warum-zeigt-der-browser (single-choice) | schulfest-reparieren (3 errors, target picture) | #html-1 |
| `webseite/grundgeruest` | geruest-ordnen (ordering), element-bedeutung (matching), richtig-verschachtelt (single-choice), titel-auf-seite (true-false), was-in-den-head (multiple-choice) | flohmarkt-grundgeruest (document mode) | #html-9, #html-3, #html-4 |
| `webseite/attribute-und-links` | wohin-fuehrt-der-link (single-choice), attribut-bedeutung (matching), fehler-im-attribut (single-choice), richtiger-link (single-choice), link-bauen (ordering), guter-alternativtext (multiple-choice) | schulfest-links | #html-5, #html-6 |
| `webseite/css` | was-wird-blau (multiple-choice), selektor-trifft (matching), semikolon-vorhersage (single-choice), regel-bauen (ordering), ohne-punkt (true-false) | schulfest-gestalten (CSS only) | #html-7, #html-2 |
| `webseite/trennen` | wie-viele-stellen (single-choice), was-macht-welcher-teil (matching), nur-ordentlicher (true-false), wohin-link (single-choice), gruen-machen (ordering) | schulfest-ein-stil (CSS on 2 hidden pages) | #html-8 |

## Content structure

- Sections, same ids on every page: `einstieg` (chat + first task before any explanation), `erklaerung`, `beispiel`
  (GeteilteAnsicht), `uebung` (≥ 4 exercises, the first is the required one), `werkstatt` (links to challenges, then
  a chat line with the next step). Titles say what the section does on that page.
- Each page says near its start what learners will be able to do and how it builds on the page before; ends with the
  next step of the story.
- At most 350 words of text and 350 in tasks/feedback per page; a figure, code or exercise within the first 4 blocks.
- **Story** (fixed, check every page against its neighbours):

| What | Fixed |
|---|---|
| Class | 9b, all 14 years old; Frau Berg is Klassenlehrerin and teaches Informatik |
| Occasion | Schulfest on a Saturday, 14 to 18 Uhr; the 9b runs the Kasse (#494) and builds the web page before it |
| Pages of the story | `index.html` (Schulfest: Programm, Stände), `flohmarkt.html` (Bücherflohmarkt der Schulbibliothek, #498) |
| Stands and prices | Waffel 2,50 €, Saft 1,50 €, Kuchen 2,00 €, Los 1,50 € (all from informatik-tabellen) |
| Programme | 14 Uhr Eröffnung, 15 Uhr Fußballturnier (Tom), 16 Uhr Bücherflohmarkt (Mia), 17:30 Uhr Verlosung |
| Roles | Selin organises the page; Ben writes the first draft (with mistakes); Jona checks in the workshop; Mia Bücherflohmarkt; Ali prices; Lea pictures and alt texts; Tom Fußballturnier |
| Kiko | the robot of `coding` (Informatik-AG), may appear as an image |
| Arc | ch. 1: repair Ben's draft; ch. 2: basic structure → links and images → styled → one style for both pages; end: page goes on the school server |

- **Characters** (never change): Jona (rotblonde kurze Haare #c8642a, grüner Pulli #2e8b57), Selin (dunkelbrauner
  Pferdeschwanz #3b2314, orange Jacke #e07b24), Mia (schwarze Locken, runde Brille, lila Jacke #7b4fb8), Tom (kurze
  dunkelblonde Haare #8a6a3a, dunkelblauer Pulli #1f3a5f), Ben (schwarze kurze Haare, eckige Brille, graue Jacke
  #6b7280), Ali (dunkelbraune Locken #2a1a10, gelber Pulli #e0b324), Lea (lange hellbraune Haare mit Zopf #a0703a,
  türkise Jacke #1b9aaa), Frau Berg (graue kurze Haare #9a9a9a, Brille, petrolfarbener Blazer #24566b). Introduced on
  `regeln/quelltext` (image `klasse-9b.svg`), each again by role where first needed on a page.
- Chat as a `text` block, lines `**Selin:** …`, an empty line between lines.

## Terminology

- Address: "du"; German plain (ISO 24495); English plain, "you". Every term is explained where it first appears **on
  each page** and is in the glossary (one `definition` per term in the app).
- HTML and CSS stay in the original, never translated; the meaning stands beside in de/en.
- Image of the language: **Syntax = Schreib- und Bauregeln** (Rechtschreibung und Satzbau; nesting is Satzbau),
  **Semantik = Bedeutung**. A **Bedeutungsfehler** (semantic error): the code is correctly built but says something
  other than what I mean (not "sinnlos").
- Terms (de | en): formale Sprache | formal language ("Computersprache" only in the title); Auszeichnungssprache |
  markup language; Stylesheet-Sprache | style sheet language (HTML and CSS are no programming languages); Quelltext |
  source code; Syntax | syntax; Semantik | semantics; Syntaxfehler | syntax error; Bedeutungsfehler | semantic error;
  Fehlermeldung | error message; Hausregel der Werkstatt | workshop rule; Element | element; Tag | tag; Start-Tag
  (öffnendes Tag) | opening tag (spec: start tag); End-Tag (schließendes Tag) | closing tag (spec: end tag); Inhalt |
  content; leeres Element | void element (never "self-closing"); verschachteln | nest; Elternelement / Kindelement |
  parent / child element; DOCTYPE | doctype; Grundgerüst | basic structure; head (Kopfbereich, unsichtbar) | head;
  body (Inhaltsbereich) | body; Seitentitel | page title; Überschrift | heading; Attribut, Attributname, Attributwert
  | attribute, attribute name, attribute value; Link (mit `a`) | link; Linkziel / Adresse | link target / address;
  Linktext | link text; Alternativtext | alt text; Stylesheet | stylesheet; CSS-Regel | CSS rule; Selektor | selector;
  Elementselektor | type selector; Klassenselektor | class selector; Klasse | class; Deklaration | declaration;
  CSS-Eigenschaft | property; Wert | value; Trennung von Inhalt und Darstellung | separating content from
  presentation; Webseite / Website | web page / website; Browser | browser.
- Element ≠ Tag: an element is start tag + content + end tag; a tag is only the mark.
- h1–h6 are headings of their sections, chosen by meaning, never by size.
- Honest about the workshop: HTML allows leaving out some end tags (`p`, `li`) and quotation marks; the workshop's
  **Hausregel** asks for them so mistakes can be found safely. Real errors: an attribute in an end tag, an end tag for
  `img`. Browsers and CSS forgive by fixed rules and silently: what the browser shows is not automatically right.
- A missing `;` in CSS: the declaration runs on to the next `;`, so it and the following one are dropped (CSS Syntax 3).
- Basic structure: `<!DOCTYPE html>` and `<title>` required, `<meta charset="utf-8">` practically required, `lang`
  recommended; the tags `html`, `head`, `body` may be left out in HTML (the elements still exist), the workshop's
  document mode asks for them.
- Avoided: product names of browsers; "Kopfzeile" for head (confused with `header`); "Hauptüberschrift der Seite".

## Exercise patterns

- **Sortieren in Kategorien** (syntax-und-semantik, trennen): `matching`, left a sentence or a part, right the
  category (≤ 24 characters). Mistake: meaning confused with look.
- **Fehlerzeile finden** (syntaxfehler, attribute-und-links): `single-choice`, the code as `material` (`code` block),
  options "Zeile n: `…`"; each wrong line has its own `feedback`.
- **Meldung deuten** (syntaxfehler): `matching` of a workshop message (wording as in coding) and the repair.
- **Ordnen** (grundgeruest, syntaxfehler, css): `ordering` of lines or parts, with `hint`.
- **Zuordnen Tag/Attribut/Selektor ↔ Bedeutung** (grundgeruest, attribute-und-links, css): `matching`.
- **Vorhersagen** (css): `single-choice`/`multiple-choice` "Was wird blau?", HTML and CSS as `material`.
- **Bewerten** (attribute-und-links, trennen): `multiple-choice` of good alt texts / reasons, each wrong with reason.
- **Werkstatt-Aufgabe**: a Markdown link in a `text` block of section `werkstatt` to `https://lernapps.net/coding/app/?c=…`
  (de) and `…/coding/en/app/?c=…` (en), plus links to the built-in tasks `…/coding/app/#html-n`.
  - `challenges/<id>.json` (schema `/coding/schemas/challenge.v1.schema.json`, world `html`, `back.url` de/en to the
    page under `/informatik-html-css/`), `challenges/<id>.loesung.json` (`{ html, css }`) and
    `challenges/<id>.falsch-<n>.json` (`{ html, css, meldung }`: a wrong solution derived from the right one and the part
    of the workshop's message it must get, so that every typical mistake has its own message).
  - `node scripts/challenges.ts` (also in `test/challenges.test.ts`): the workshop's check script
    (`scripts/challenge-check.v1.mjs`, a copy) accepts each challenge, its link is ≤ 2000 characters, every link in the
    pages is current and on the page its `back.url` names. `node scripts/challenges.ts --links` prints the links.
  - `CHROMIUM=/opt/pw-browsers/chromium node scripts/challenges-live.ts [<id>]`: opens each challenge in the published
    workshop, types the solution (de and en must pass) and every wrong solution (must fail with its `meldung`). The check
    script cannot check HTML solutions itself; run this after every change of a challenge. A changed challenge changes
    its link: run `--links` and replace the link in the page.
  - Keep in mind: `dom-passt` checks the first expectation that fails, so order expectations from specific to general
    (e.g. `li` before `span.preis`); it cannot check the order of text and image inside an element; `anzahl` means at
    least; a missing `;` before `}` is no error in CSS.
- Every exercise stands alone (also in the self-assessment and on the tutor page): no "oben", no "drück Prüfen", the
  figure as `material`, no answer before the first input. `\$` and `\*` in exercise texts; quote YAML containing `#`.

## Figures

- `GeteilteAnsicht` (component, display only, `src/components/GeteilteAnsicht.vue` + logic `Seite.ts`; props `html`
  (`@code html`), `css` (`@code css`, optional), `markiert`, `markiertCss`, `words`; app-templates ≥ 0.33.0): left the
  source (HTML, optional CSS) with line numbers, syntax colours and an optional marked line; right the page in a drawn
  browser window with the page title in the tab. The page is built by our own small parser from the props into Vue
  elements of a whitelist (h1–h3 p strong em ul ol li a img br span div; attributes class, href, src, alt; CSS
  properties as in the workshop; selectors type, `.class`, descendant; a class outweighs a type, of equal ones the later
  rule wins; an end tag h1–h6 closes any open heading, as in a browser). Links lead nowhere. No `v-html`, no
  `innerHTML`. Stacked below ~40rem. Without JS: the `nojs` text (code block + one sentence on the page). Syntax
  colours: tag blue #2f5fb3, attribute name violet #6a4c93, value green #23704a, marked line red #b3261e background
  #fde8e6.
- `src/images/waffel.svg`: copy from lernapps/coding `public/bilder/` (CC BY 4.0), origin in the file head, viewBox
  widened at the bottom right for the licence badge; used as `material` of `guter-alternativtext`. GeteilteAnsicht shows
  every `img` as a dashed frame with „Bild: <alt>“ (a component imports nothing outside `src/components/`). The workshop
  itself has `waffel.svg`, `saft.svg`, `kuchen.svg`, `los.svg`, `buch.svg`, `kiko.svg`.
- `src/images/klasse-9b.svg`: copy from lernapps/informatik-datenbanken (own drawing, CC BY 4.0), origin in the file
  head, as `labelled-figure` with markers 1 Frau Berg, 2 Jona, 3 Selin, 4 Mia, 5 Tom, 6 Ben, 7 Ali, 8 Lea; names in the
  legend, never in the SVG.
- No translatable text in an SVG. Alt texts say what is seen, never a solution.

## Sources

- GI 2025, HE KC 2021, NRW KLP WP 2023 as under Curriculum (opened, page numbers printed).
- WHATWG HTML Living Standard: https://html.spec.whatwg.org/multipage/syntax.html (DOCTYPE, optional tags,
  attributes, parse errors), semantics.html (`html`, `head`, `title`), dom.html (3.2.1 semantics), sections.html
  (h1–h6), links.html (`href`), images.html and embedded-content.html (`img`, `src`, `alt`).
- W3C: CSS Syntax Level 3 https://www.w3.org/TR/css-syntax-3/ (rules, declarations, error recovery), Selectors Level
  4 https://www.w3.org/TR/selectors-4/ (type, class, descendant), CSS Cascading Level 4.
- English terms: KS3 practice (Oak/NCCE "Website building blocks"); the Programme of Study names no HTML terms.
- MDN only as a second explanation, not relied on for facts.

## Adding a chapter or round

1. Take the competency from the map (strand `sprachen-automaten`), id and "Ich kann …" unchanged; order by `requires`.
2. Add `src/<chapter>/chapter.yaml` and pages with the sections above; continue the story table (no new prices).
3. Exercises from the patterns; GeteilteAnsicht for code and page; a challenge in `challenges/<id>.json` with
   solution and wrong solutions, run `node scripts/challenges.ts` and `node scripts/challenges-live.ts <id>` (HTML solutions are only checked
   live), paste the links from `node scripts/challenges.ts --links`.
4. Glossary entries for new terms (de, en); English tree complete.
5. 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt (heute:
   je Kapitel zwei Schritte; regeln 3 Übungen je Seite, webseite 2 je Seite; nur Übungen, die ohne ihre Seite
   verständlich sind, Code im `material`).
6. `npx --no -- lernapps check`; screenshots at 360 and 1280 px; commit.

## Rules learned from mistakes

- Code that learners search for a mistake: `code` block with `language: plaintext` and line numbers written in, short
  lines (≤ 32 characters); syntax colours give the mistake away (learner check of the pattern page).
- No inline code in prose (`text`), no tags in prose: the build rejects both. Tags go in exercise texts in backticks,
  code in `code` blocks; inline code in options does not wrap, so keep it ≤ 25 characters or put code in `material`.
- Lines in GeteilteAnsicht ≤ 30 characters, else they run out of the box at 360 px and on half a desktop.
- In GeteilteAnsicht a page's `a` is a `span` and headings are `div`s: a `div` inside a `p` broke hydration.
- Styles for elements made by a render function need `:deep()` in the scoped style.
- In YAML `{ de: …, en: … }` with a comma: block style; the formatter turns „2,50“ in a flow map into „2, 50“.
- A wrong solution derived from the right one may be right after all (a missing `;` before `}`): run the live check.
- The workshop task must not accept what a page calls wrong (an alt text like „waffel.svg“): give fixed values where the
  check cannot judge quality, and judge quality in the explainer.
- English pages: values learners judge (alt texts) in English; the school fair page itself stays German.
- Check every broken example against a real browser before writing what it shows: `</h2>` after `<h1>` closes the h1
  (subject review); `</hl>` leaves it open. `<li>…<li>` is no HTML syntax error, only a break of the workshop rule.
- An image right next to a text that says the same gets alt=""; so the waffle picture stands in a paragraph of its own.
- „The later rule wins“ only for equal selectors; a class beats a type (CSS Cascade 4), said on `webseite/css`.
- Workshop tasks: check exact texts where the task names them; add an element without the class to catch a type
  selector (`span` in schulfest-gestalten). Known gap: schulfest-ein-stil accepts `p.hinweis, li.hinweis, h2.hinweis`.

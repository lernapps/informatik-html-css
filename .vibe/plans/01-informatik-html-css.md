---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, null until chosen in Explore. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs, written by the hook.
prePushFailures: 1
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { accessible: 1, checks-pass: 10, explainer-readable-without-js: 1, usable-at-360px: 1 }
---

# Plan: informatik-html-css, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-11-29. Explore, Plan, Code, Commit.*

## Goal

Lernende der Klassen 9 und 10 bauen mit der Klasse 9b die Webseite für das Schulfest: Sie unterscheiden Syntax (die
Rechtschreibung einer Computersprache) und Semantik (ihre Bedeutung), finden und beheben Syntaxfehler, schreiben das
HTML-Grundgerüst mit Attributen und Links und gestalten die Seite mit CSS als zweiter Sprache. Explainer zu
lernapps/apps#504 (Epic lernapps/apps#509); Schreiben und Ausführen in der Werkstatt `coding`, Welt `html`.


## Key decisions

- Archetyp `explainer`: Erklärung, Lese- und Deutungsübungen auf Seiten; Schreiben und Ausführen von HTML/CSS macht
  die Werkstatt `coding` (Welt `html`), verlinkt als Challenge. Vorgabe des Orchestrators (#504). `quiz` fällt weg
  (Seiten müssen erst erklären), `interactive` auch (die Werkstatt ist schon die interaktive App).
- Strang `informatik/sprachen-automaten`, 5 Bausteine der Stufe 9-10, 2 Kapitel `regeln` und `webseite`.
- Sprachen de und en, ein Seitenbaum je Sprache. HTML und CSS stehen im Original, nie übersetzt; die Bedeutung de/en
  daneben. (Auftrag)
- Geschichte als Klassenchat der 9b (alle 14, Figuren aus #498/#494, Bild `klasse-9b.svg`): die 9b baut die Webseite
  für das Schulfest (Kasse aus #494, Bücherflohmarkt der Bibliothek aus #498).
- Rechteinhaber in `LICENSE`: Oliver Jägle.
- `init` lief erst nach Freigabe durch den Menschen (2026-11-30); Recherche und Plan entstanden vorher im Scratchpad
  und sind hier übernommen. app-templates 0.31.0.
- Geschichte und Musterseite vom Orchestrator bestätigt: Schulfest-Seite der 9b; Musterseite
  `webseite/attribute-und-links`. Preise aus #494: Waffel 2,50 €, Saft 1,50 €, Kuchen 2,00 €, Los 1,50 €.
- Kein `scope`: keine `open-task`, kein eigenes Material eines Auftraggebers; der Tutor folgt den Seiten.
- `GeteilteAnsicht` rendert mit eigenem Parser: Die Seite wird auf dem Server vorgerendert, der erste Render muss
  gleich sein, `DOMParser` gibt es dort nicht. Fehlerbeispiele so gewählt, dass Parser und Browser gleich raten.


## Notes

**Strang** `informatik/sprachen-automaten` (https://lernapps.net/apps/map/informatik.json, `explainerFocus: strand`).
Alle fünf Bausteine sind Lücken der Stufe 9-10 (`practisedBy` leer).

**Kapitel `regeln` · Regeln einer Sprache**
- Wiederholung `regeln/quelltext` (recap `textbasierte-programmierung`, Algorithmen 9-10, Schritt 1, von keiner App
  geübt): sehr knapp „Das brauchst du hier“: Ein Quelltext ist Text in einer Computersprache; ein Programm liest ihn
  Zeichen für Zeichen. Keine Übung.
- `regeln/syntax-und-semantik` (syntax-und-semantik, Schritt 2): „Ich kann an Beispielen erklären, was Syntax (die
  Schreibregeln) und Semantik (die Bedeutung) einer formalen Sprache sind.“
- `regeln/syntaxfehler` (syntaxfehler-finden, Schritt 3): „Ich kann Syntaxfehler in einem Quelltext finden,
  Fehlermeldungen deuten und die Fehler beheben.“

**Kapitel `webseite` · Eine Webseite bauen**
- `webseite/grundgeruest` (html-grundgeruest, Schritt 3): „Ich kann eine einfache Webseite in HTML schreiben und dabei
  Elemente mit Start- und End-Tags richtig verschachteln.“ Voraussetzung `hypertext` (#496, informatik-datenstrukturen,
  veröffentlicht): Link im Text auf https://lernapps.net/apps/map/informatik/c/hypertext/.
- `webseite/attribute-und-links` (html-attribute-und-links, Schritt 4): „Ich kann HTML-Elemente mit Attributen
  ergänzen, zum Beispiel einen Verweis mit href oder ein Bild mit src einbinden.“ Bezug zu `url-aufbau` (#502) nur als
  Link, keine Voraussetzung der Karte.
- `webseite/css` und `webseite/trennen` (beide css, Schritt 5): „Ich kann das Aussehen einer Webseite mit CSS
  festlegen und erklären, warum man Inhalt und Darstellung trennt.“ Zwei Seiten: Regeln und Selektoren; warum trennen.

**Werkstatt `coding`, Welt `html` (gelesen im Repo lernapps/coding, Commit 348e2cf, und veröffentlicht)**
- Vorhandene Aufgaben: `#html-1` Rezept reparieren (HTML), `#html-2` Farben reparieren (CSS), `#html-3` Steckbrief,
  `#html-4` Anleitung mit `<ol>`, `#html-5` Link, `#html-6` Bild `kiko.svg`, `#html-7` Seite gestalten, `#html-8` ein
  Stil für viele Seiten (verdeckte Seiten). Ich verlinke sie je Seite und ergänze eigene Schulfest-Challenges.
- Prüfung `syntax-ok` (eigener Prüfer, strenger als HTML: jedes Element wird geschlossen, auch `<p>`, `<li>`; Werte in
  Anführungszeichen) und `dom-passt` (Selektor, Anzahl, Text, Attribut, berechneter Stil; Selektoren Element, `.klasse`,
  `#id`, Nachfahre, `:nth-child`).
- Grenzen: Ohne `dokument: true` steht der Code der Lernenden in `<body>`. Seit coding 83e0fef gibt es den
  Dokument-Modus (`world.config.dokument: true`: DOCTYPE, `<html lang>`, `<head>` mit genau einem `<title>`, `<body>`
  prüfbar; Selektoren `html`, `head title`, `body h1`; nicht mit `bearbeiten: "css"`) und die Piktogramme `waffel.svg`,
  `saft.svg`, `kuchen.svg`, `los.svg`, `buch.svg` (CC BY 4.0, ohne Text) neben `kiko.svg`. `#html-9` „Das Grundgerüst“
  ist schon ein Schulfest-Gerüst. Links öffnen in der Vorschau nicht.
- Prüfskript: Lösung braucht `doms` (DOM-Schnappschüsse); ich erzeuge sie mit Playwright aus der Werkstatt oder baue sie
  nach dem Muster der Lösungen in `src/data/solutions/html-*.json` (ungeprüft, wie genau).

**Quellen (selbst geöffnet)**
- GI: Bildungsstandards Informatik Sek I (2025), doi:10.18420/rec2025_052, S. 18 SA-1 (Syntax, Semantik, 5-6), SA-2
  (Relevanz formaler Sprachen, 7-10); S. 16 ID-6 „nutzen und erläutern das Konzept der Trennung von Inhalt und
  Darstellung (z. B. in Anwendungssoftware, Auszeichnungssprachen)“ (7-10).
  https://www.mnu.de/images/fachbereiche/Informatik/Bildungsstandards_Sek_I_2025__pdf-A_.pdf
- WHATWG HTML Living Standard: 13.1 Writing HTML documents (DOCTYPE „required preamble“, Reihenfolge der Teile,
  „Certain tags can be omitted“, End-Tags von `p`, `li` dürfen fehlen), 4.2.1 `html`, 4.2.2 `title` („exactly one title
  element“ im head, außer srcdoc/höheres Protokoll), Links (`href` „valid URL“, ohne href kein Hyperlink), Embedded
  content (`img`, `src`, `alt`). https://html.spec.whatwg.org/multipage/syntax.html,
  https://html.spec.whatwg.org/multipage/semantics.html, https://html.spec.whatwg.org/multipage/links.html,
  https://html.spec.whatwg.org/multipage/embedded-content.html
- W3C CSS: CSS Syntax Level 3 („A CSS document is a series of style rules … A qualified rule starts with a prelude then
  has a {}-wrapped block containing a sequence of declarations“; Fehlerbehandlung: ungültige Deklaration wird
  übersprungen), Selectors Level 4, CSS Cascading Level 4, CSS Snapshot. https://www.w3.org/TR/css-syntax-3/,
  https://www.w3.org/TR/selectors-4/, https://www.w3.org/TR/css-cascade-4/, https://www.w3.org/TR/CSS/
- MDN nur ergänzend (noch nicht geöffnet).
- HE: Kerncurriculum Informatik Wahlunterricht Sek I gym. (HKM 2021), S. 13 I2 „unterscheiden die Begriffe Syntax und
  Semantik und erläutern sie an Beispielen“; S. 16 Themenfeld Internet und HTML („Syntax und Semantik von
  HTML-Elementen“, „CSS-Dateien“, „implementieren syntaktisch korrekten Quellcode in HTML“, „implementieren CSS-Dateien
  zur Formatierung“); S. 17 „Gestaltung barrierefreier Internetseiten“ (alt-Text).
  https://kultus.hessen.de/sites/kultus.hessen.de/files/2021-08/kch_informatik.pdf
- NRW: KLP Gym WP Informatik (2023), S. 17 „erläutern die Begriffe Syntax und Semantik einer Programmiersprache an
  Beispielen“, „analysieren Quelltexte auf syntaktische Korrektheit“, „erstellen syntaktisch korrekte Quelltexte in einer
  geeigneten Dokumentenbeschreibungssprache“. https://lehrplannavigator.nrw.de/system/files/media/document/file/g9_wpif_klp_2023_06_01.pdf
- BY: keine Stimme (research-informatik.md des Epics).
- Regeln #509 mit Nachträgen 1–7 gelesen (Abschrift lernapps/apps, Branch claude/brave-knuth-602d27,
  `.vibe/regeln-informatik-509.md`).

**Funde für den Orchestrator**
- Karte: `syntax-und-semantik` steht in 9-10; GI 2025 setzt SA-1 (Syntax und Semantik) schon in 5-6. `css` deckt
  zusätzlich GI ID-6 (Strang Daten).
- coding: Pflicht-Grundgerüst und Schulfest-Bilder gemeldet; mit 83e0fef erledigt (Dokument-Modus, Piktogramme).

**Didaktik**: Die Schulfest-Seite der 9b wächst von Seite zu Seite in einer geteilten Ansicht (links Quelltext mit
Zeilennummern und Syntaxfarben, rechts die Seite). Bild der Sprache: Syntax = Rechtschreibung, Semantik = Bedeutung.
Jede Seite hat eine Pflichtübung im Explainer; Schreiben passiert in der Werkstatt (vorhandene Aufgaben plus eigene
Schulfest-Challenges mit `back.url` auf die Seite).

**Wie Lernende hinkommen, und welcher Fehler abgefangen wird** (guess, vor der fachlichen Prüfung)
- syntax-und-semantik: erst deutsche Sätze sortieren (richtig geschrieben und sinnvoll / richtig geschrieben, aber
  sinnlos / falsch geschrieben, aber verständlich), dann dieselbe Frage an HTML/CSS-Schnipseln (`<h1>` für das
  Kleingedruckte: Syntax richtig, Bedeutung falsch; `<p>Waffeln<p>`: Syntax falsch). Fehler: „Was der Browser zeigt,
  ist richtig“; Syntax = Aussehen; Semantik = „ob es klappt“.
- syntaxfehler-finden: Quelltext lesen, Fehlerzeile bestimmen, Werkstatt-Meldung deuten („`</p>` kommt zu früh“ → der
  Fehler steht oft eine Zeile davor), Reparatur wählen; dann in der Werkstatt reparieren. Fehler: Zeile der Meldung =
  Zeile des Fehlers; nur den ersten Fehler beheben; „der Browser zeigt die Seite, also kein Fehler“ (Browser verzeihen).
- html-grundgeruest: Grundgerüst Zeile für Zeile ordnen, Verschachtelung als Kästen ineinander, Tag ↔ Bedeutung
  zuordnen; Seite in der Werkstatt schreiben. Fehler: überkreuzt verschachtelt (`<p><strong>…</p></strong>`);
  `<title>` = Überschrift auf der Seite; `<head>` = Kopfzeile der Seite.
- html-attribute-und-links: Attribut = Name, Gleichheitszeichen, Wert in Anführungszeichen im Start-Tag; `href`,
  `src`, `alt` deuten und ergänzen. Fehler: Attribut ins End-Tag; Anführungszeichen fehlt; Linktext = Adresse;
  `alt` = Titel/Tooltip.
- css (Regeln): Regel lesen (Selektor, Eigenschaft, Wert), Selektor ↔ betroffene Elemente zuordnen, Stil vorhersagen;
  in der Werkstatt gestalten. Fehler: `.klasse` ohne Punkt; Klasse = Element; `;` vergessen (Deklaration fällt weg).
- css (trennen): eine Stildatei für viele Seiten; dieselbe Seite mit zwei Stilen; Gründe wählen (einmal ändern, überall
  gleich; Inhalt für Screenreader/Suche; Druck/Handy). Fehler: „Trennen ist nur ordentlicher“; Farbe im HTML per
  `<font>`/Inline-Stil sei dasselbe.

**Umfang**: HTML-Elemente `html head title meta body h1–h3 p strong em ul ol li a img` und Attribute `href src alt
class lang`; CSS-Eigenschaften der Werkstatt (color, background-color, font-size, font-weight, text-align, border,
margin, padding, width); Selektoren Element, Klasse, Nachfahre (id nur erwähnt). Nicht drin: JavaScript, Formulare,
Tabellen, Layout (flex/grid), Kaskade und Spezifität im Detail (ein Satz „die spätere Regel gewinnt“), Urheberrecht von
Bildern (#505), Hypertext als Struktur (#496), Weg durchs Netz (#502). Sprachen: de und en vollständig.


**Prüfung über die ganze App (fachlich und Lernende, eingearbeitet)**
- Fachlich: `</h2>` schließt nach WHATWG ein offenes `h1` → Bens Tippfehler ist jetzt `</hl>`; fehlendes `</li>` ist
  kein Syntaxfehler → „zwei Syntaxfehler und ein Verstoß gegen die Hausregel“; Spezifität (Klasse vor Element, dann
  Reihenfolge) in Text, Komponente und Tests; `alt=""`, wenn das Bild nur den Text daneben wiederholt; `;` trennt
  Deklarationen; Stil-Link „üblicherweise“ im head; class/span/Nachfahre eingeführt, bevor sie geprüft werden.
- Lernende: Einstieg von syntaxfehler nutzt das offene `strong` (Meldung Zeile 10, Fehler Zeile 9), Zeilennummern auf
  Seite und in der Werkstatt gleich; wiederholte Chat-Zeilen an Seitenwechseln umgeschrieben; Mia kümmert sich um den
  Flohmarkt (Auftrag von Frau Berg); die 9b wird auf syntax-und-semantik kurz vorgestellt; `rel` und „Kopfbereich“
  erklärt; Wiederholungssatz nennt die Kompetenz; in schulfest-ein-stil ist die Farbe der Geschichte grün; Text auf
  grundgeruest gekürzt; Challenges an die neuen Entwürfe angepasst und live geprüft (alle Lösungen grün, alle falschen
  Fassungen rot mit erwarteter Meldung).

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live: at
      their own address, free and public, and once listed as a copy on lernapps.net. Say that the technical part
      (GitHub) comes at the end and that you do it.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and read the learning map of the subject as it says. The creator brings
      the content themselves (material, a word list, the pages): note under "Notes" which competencies of the map it
      covers. Else write the skill's assignment, with its story; the creator's yes answers the topics Content and
      Amount. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says: read the README of each archetype in question, then tell the
      creator in plain words what the chosen one can and cannot do. Write the archetype and its reason under "Key
      decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator zu Recherche #504: Gut, weiter zum Plan. 1. Ja, GeteilteAnsicht mit eigenem Mini-Parser und fester Whitelist (nur Inhalte aus den Props, kein v-html/innerHTML). 2. Ja, Schulfest-Seite der 9b, so wie beschrieben.

### Answers

- Goal: „Ich verstehe, dass Computersprachen feste Regeln (Syntax) und eine Bedeutung (Semantik) haben, und kann damit
  eine eigene Webseite mit HTML und CSS bauen.“ „Baue beide Kapitel (9-10).“ (Auftrag #504)
- Learners: „Prüfer der Lernenden: 9. Klasse, de+en“; „Klasse 9b, alle 14“. (Auftrag)
- Model and focus: „Eine eigene Webseite, die von Kapitel zu Kapitel wächst, mit geteilter Ansicht: links der
  Quelltext, rechts die Seite.“ „Schreiben und Ausführen von HTML/CSS macht die Programmierwerkstatt `coding`.“ (Auftrag)
- Hurdles: „Fehler werden absichtlich eingebaut und gefunden.“ (Auftrag); typische Fehler unter „Wie Lernende
  hinkommen“. (guess, fachliche Prüfung folgt)
- Content: „Erklärungen, Lese- und Deutungsübungen (Fehler im Quelltext finden als Frage, Tag ↔ Bedeutung, Selektor ↔
  betroffene Elemente)“; Texte schreibe ich aus den Quellen. (Auftrag)
- Amount: zwei Kapitel, fünf Bausteine; Werkstatt-Aufgaben zusätzlich zur Pflichtübung. (Auftrag)
- Languages: de und en (Auftrag, Regeln #509).
- Look and feel: fixed by the archetype.
- Terms: „Syntax ist die Rechtschreibung, Semantik die Bedeutung“; „HTML und CSS im Original, Bedeutung de/en
  daneben“. (Auftrag) Begriffe siehe Notes. 
- Finding the app: nicht genannt; Katalogeintrag ist nicht meine Aufgabe (Auftrag). (guess: HTML, CSS, Webseite,
  Syntax, Klasse 9)


## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read. After the yes you work on your own.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja, der Plan für #504 steht so; die Übernahmen vom Fachprüfer sind sehr gut. 1. Musterseite webseite/attribute-und-links, einverstanden. 2. Preise: zuerst in informatik-tabellen schauen und übernehmen.

### Content method

**Seiten** (Abschnitte `einstieg`, `erklaerung`, `beispiel`, `uebung`, `werkstatt`; jede Seite außer der Wiederholung
≥ 4 Übungen, eine davon Pflichtübung; Chat der 9b am Anfang und Ende)

Kapitel `regeln` · Regeln einer Sprache
1. `regeln/quelltext` (recap textbasierte-programmierung, „Das brauchst du hier“): Figuren vorstellen (Bild
   klasse-9b.svg aus #498 als labelled-figure, Legende), Auftrag von Frau Berg: Webseite fürs Schulfest. Kurz: Ein
   Quelltext ist Text in einer Computersprache; ein Programm (Browser, Interpreter) liest ihn Zeichen für Zeichen und
   tut genau, was dasteht. Ein Code-Block mit 3 Zeilen Python-artigem Text? Nein: ein Code-Block mit Bens erster
   HTML-Zeile. Keine Übung (Recap).
2. `regeln/syntax-und-semantik`: Einstieg: drei Chat-Sätze von Ben/Ali sortieren, bevor erklärt wird (matching: richtig
   geschrieben und sinnvoll / richtig geschrieben, aber sinnlos / falsch geschrieben). Erklärung: Syntax = Schreibregeln
   (Rechtschreibung), Semantik = Bedeutung; wo das Bild aufhört: Menschen verstehen auch falsch geschriebene Sätze,
   ein Programm nicht – formale Sprachen haben feste Regeln und eine eindeutige Bedeutung. GeteilteAnsicht: Bens
   Entwurf `<h1>` für alles (Syntax richtig, Bedeutung falsch). Übungen: matching (Pflicht), single-choice
   „Syntax- oder Bedeutungsfehler?“ mit Code als material, true-false „Was der Browser zeigt, ist richtig“,
   multiple-choice „Welche Zeilen haben einen Syntaxfehler?“. Werkstatt: keine eigene Aufgabe.
3. `regeln/syntaxfehler`: Einstieg: Bens Entwurf mit drei Fehlern in der GeteilteAnsicht (Seite sieht seltsam aus);
   erste Frage: Was ist hier falsch? Erklärung: Browser verzeihen und raten; die Werkstatt ist strenger und meldet Zeile
   und Grund; der Fehler steht oft vor der gemeldeten Zeile; einen Fehler nach dem anderen. Übungen: single-choice
   „In welcher Zeile steckt der Fehler?“ (Optionen nennen Zeile und Text), matching Meldung → Reparatur, single-choice
   „Die Meldung nennt Zeile 5 – wo suchst du?“, ordering der Schritte zum Reparieren. Werkstatt: eigene Challenge
   `schulfest-reparieren` (HTML, 3 Fehler, Zielbild), dazu #html-1, #html-2.

Kapitel `webseite` · Eine Webseite bauen
4. `webseite/grundgeruest`: Einstieg: Selin: „Wir fangen sauber an.“ Erste Aufgabe: Zeilen des Grundgerüsts ordnen
   (ordering, Pflicht). Erklärung: Element = Start-Tag, Inhalt, End-Tag; verschachteln wie Kästen ineinander (nie
   überkreuzt); `<!DOCTYPE html>`, `<html lang="de">`, `<head>` mit `<meta charset>` und `<title>` (steht im Tab, nicht
   auf der Seite), `<body>` mit dem, was man sieht; h1–h3, p, ul/ol/li, strong/em. Link zu hypertext (#496).
   GeteilteAnsicht zeigt das Gerüst mit Tab-Titel. Übungen: ordering, matching Tag → Bedeutung, single-choice richtige
   Verschachtelung, true-false `<title>`/`<head>`. Werkstatt: eigene `schulfest-grundgeruest` (h1, Absatz, Liste mit den
   vier Ständen; `title` mit Text, sobald prüfbar: DOCTYPE/head/lang – `TODO(coding)`), dazu #html-3, #html-4.
   Deutungsfrage neben der Bauaufgabe.
5. `webseite/attribute-und-links`: Einstieg: Mia will von der Schulfest-Seite auf die Seite des Bücherflohmarkts
   verlinken; Lea will Kiko (Roboter der Informatik-AG, `coding`) aufs Plakat. Erklärung: Attribut = Name, `=`, Wert in
   Anführungszeichen, im Start-Tag; `href` (Ziel), Linktext (was man klickt), relative Adresse `flohmarkt.html` gegen
   absolute `https://…` (Link zu url-aufbau #502); `img` mit `src` und `alt` (Text für alle, die das Bild nicht sehen;
   HE KC: barrierefrei). Übungen: matching Attribut → Bedeutung, single-choice „Welcher Link führt zum Flohmarkt?“,
   single-choice Fehler im Attribut (Anführungszeichen, im End-Tag), multiple-choice guter alt-Text. Werkstatt: eigene
   `schulfest-links` (Link auf flohmarkt.html, Bild kiko.svg mit alt), dazu #html-5, #html-6.
6. `webseite/css`: Einstieg: Ali: „Die Preise sollen auffallen.“ Erste Aufgabe: Welche Teile der Seite werden mit
   `p { color: navy; }` blau? (multiple-choice mit GeteilteAnsicht als material? nein: Code als material). Erklärung:
   CSS-Regel = Selektor { Eigenschaft: Wert; }; Elementselektor, Klassenselektor `.preis` mit `class="preis"`,
   Nachfahre `li strong`; fehlt `;`, versteht der Browser die Deklaration nicht und überspringt sie (W3C CSS Syntax 3).
   GeteilteAnsicht mit HTML und CSS. Übungen: matching Selektor → betroffene Elemente, multiple-choice „Was trifft
   `.preis`?“, single-choice Stil vorhersagen, ordering Teile einer Regel, single-choice Fehler `;`. Werkstatt: eigene
   `schulfest-gestalten`, dazu #html-7.
7. `webseite/trennen`: Einstieg: Frau Berg: Programm-Seite und Flohmarkt-Seite sollen gleich aussehen; Tom will die
   Farbe ändern – auf wie vielen Stellen? Erklärung: Inhalt im HTML, Aussehen im CSS; eine Stildatei für viele Seiten
   (einmal ändern, überall gleich); dieselbe Seite mit zwei Stilen (GeteilteAnsicht zweimal); Inhalt bleibt lesbar für
   Screenreader, Suche, Handy, Druck. GI ID-6. Übungen: matching Inhalt/Darstellung (Teile sortieren), multiple-choice
   Gründe, single-choice „Was musst du ändern?“, true-false. Werkstatt: eigene `schulfest-ein-stil` (CSS wird auf
   verdeckten Seiten des Schulfests geprüft, Grenzfälle: Element ohne Klasse, Klasse auf anderem Element) = offener
   Wunsch „warum trennen“, dazu #html-8. Rückblick auf die App.

**Engagement je Seite** (Öffnung · Wechsel · Belohnung · Geschichte)
- quelltext: Bild der 9b ansehen · Chat lesen, Code-Block · „Ihr wisst, was ein Quelltext ist“ · Frau Berg gibt den Auftrag Schulfest-Seite.
- syntax-und-semantik: Chat-Sätze sortieren vor der Erklärung · sortieren, Ansicht vergleichen, Fehler einordnen · die 9b weiß, warum Bens Seite „richtig“ aussieht und doch falsch ist · Ben schickt seinen ersten Entwurf.
- syntaxfehler: „Was ist hier falsch?“ an Bens Entwurf · Ansicht, Meldung deuten, Zeile finden, Werkstatt · Bens Entwurf läuft ohne Fehler · Selin: „Jetzt bauen wir sie richtig.“
- grundgeruest: Gerüst-Zeilen ordnen · ordnen, Kästen-Bild, zuordnen, Werkstatt (Flohmarkt-Seite) · Gerüst steht, Titel im Reiter · Mia will auf den Flohmarkt verlinken.
- attribute-und-links: „Wohin führt dieser Link?“ · Ansicht, Fehler im Attribut finden, alt-Texte bewerten, Werkstatt · Link und Bilder sitzen · Ali: „Die Preise sollen auffallen.“
- css: „Was wird blau?“ vorhersagen · vorhersagen, Selektor zuordnen, Regel ordnen, Werkstatt · die Seite ist gestaltet · Frau Berg: zwei Seiten sollen gleich aussehen.
- trennen: „An wie vielen Stellen änderst du die Farbe?“ · sortieren, zwei Stile vergleichen, Gründe wählen, Werkstatt mit verdeckten Seiten · ein Stil für beide Seiten, Seite geht auf den Schulserver · Rückblick auf die App.

**Muster (Patterns)**
- Sortieren in Kategorien (syntax-und-semantik, trennen): `matching` Satz/Teil → Kategorie; Fehler: Bedeutung mit
  Aussehen verwechselt.
- Fehlerzeile finden (syntaxfehler, attribute): `single-choice` mit Code als `material`, Optionen „Zeile n: `…`“;
  jede falsche Zeile mit eigenem Hinweis.
- Meldung deuten (syntaxfehler): `matching` Meldung der Werkstatt → Reparatur (Meldungstexte wörtlich aus coding).
- Ordnen (grundgeruest, syntaxfehler, css): `ordering` von Zeilen oder Teilen; eigener Hinweis.
- Tag/Attribut/Selektor ↔ Bedeutung (grundgeruest, attribute, css): `matching`; rechte Seite ≤ 24 Zeichen.
- Vorhersagen (css): `single-choice`/`multiple-choice` „Was wird blau?“ mit HTML+CSS als material.
- Werkstatt-Aufgabe: Link (Text-Block mit Markdown-Link) auf `/coding/app/?c=…` mit `back.url` zur Seite, je Seite
  eine eigene plus vorhandene; geprüft mit challenge-check.v1.mjs und abgeleiteten falschen Lösungen.
- Kein `generated` nötig (guess); falls Seitenvielfalt fehlt: `generated` „Was trifft der Selektor?“ aus
  `src/data/seiten.yaml` (kleine Seiten, Selektoren) – erst nach der Musterseite entscheiden.

**Komponente**
- `GeteilteAnsicht.vue` (Anzeige, kein Übungsteil): links Quelltext (HTML, optional CSS) mit Zeilennummern,
  Syntaxfarben und optional markierter Zeile; rechts die Seite in einem gezeichneten Browserfenster mit Tab-Titel
  (`<title>`). Die Seite baut ein eigener Mini-Parser aus den Props als Vue-Elemente: Tag-Whitelist (h1–h3 p strong
  em ul ol li a img br span div), Attribute nur class, href (Link führt nirgends hin), alt, src (Bild als
  Platzhalter mit alt-Text oder eigene Bilder der App), CSS-Whitelist wie die Werkstatt (color, background-color,
  font-size, font-weight, font-style, text-align, border, margin, padding, width) mit Selektoren Element, `.klasse`,
  Nachfahre. Kein v-html, kein innerHTML, nur Props. Fehlerhafter Code: der Parser schließt offene Elemente am Ende
  wie ein nachsichtiger Browser (für Kapitel 1: „der Browser rät“). Lernhandlung: Zeile ↔ Teil der Seite zuordnen,
  sehen, wie ein Fehler die Seite verändert, und wie CSS das Aussehen ändert, ohne den Inhalt. Bei 360 px untereinander,
  ab ~40rem nebeneinander. Ohne JS: Quelltext als Code-Block plus Beschreibung der Seite (`nojs`). Größe früh messen;
  wird es eng: Syntaxfarben weg.
- Bilder: klasse-9b.svg (Kopie aus informatik-datenbanken, Herkunft im Kopf), ggf. kiko.svg als Bild in der
  Vorschau (Kopie aus coding, Herkunft).

**Geschichte (Tabelle für den Inhaltsleitfaden)**
| Was | Festlegung |
|---|---|
| Klasse | 9b, alle 14; Frau Berg Klassenlehrerin, unterrichtet Informatik |
| Anlass | Schulfest am Samstag; die 9b macht die Kasse (#494) und baut vorher die Webseite |
| Seiten | `index.html` (Schulfest: Programm, Stände), `flohmarkt.html` (Bücherflohmarkt der Schulbibliothek, #498) |
| Stände/Preise | Waffel 2,50 €, Saft 1,50 €, Kuchen 2,00 €, Los 1,50 € (alle aus #494: datentypen.yaml, bezuege.yaml) |
| Rollen | Selin organisiert die Seite; Ben schreibt den ersten Entwurf (mit Fehlern); Jona prüft in der Werkstatt; Mia Flohmarkt; Ali Preise; Lea Bilder und alt-Texte; Tom Programmpunkt Fußballturnier |
| Kiko | Roboter aus `coding`, als Bild auf der Seite (Informatik-AG) |
| Bogen | K1: Bens Entwurf reparieren; K2: Gerüst → Links/Bild → gestaltet → ein Stil für beide Seiten; Ende: Seite geht auf den Schulserver |

**Code-Aufgaben** (je ein Commit)
- Muster (bestätigt): `webseite/attribute-und-links` vollständig (GeteilteAnsicht, 4–5 Übungen, eigene Challenge mit Prüfskript)
  – zeigt Komponente, Fehlerzeile-Muster, Werkstatt-Link, Chat. (guess, alternativ `regeln/syntaxfehler`)
- Seiten: `regeln/quelltext` mit Bild; `regeln/syntax-und-semantik`; `regeln/syntaxfehler` + Challenge;
  `webseite/grundgeruest` + Challenge; `webseite/css` + Challenge; `webseite/trennen` + Challenge (verdeckte Seiten);
  Selbsteinschätzung je Kapitel; Prüfskript `scripts/challenges.mjs` (Lösungen, abgeleitete falsche Lösungen, Links).

**Nach der Fachprüfung der Kernbegriffe (eingearbeitet)**
- Bild der Sprache: Syntax = Schreib- und Bauregeln (Rechtschreibung und Satzbau), Semantik = Bedeutung. Ein
  Bedeutungsfehler heißt: Der Quelltext ist richtig gebaut, sagt aber etwas anderes, als ich meine (nicht „sinnlos“).
- Fachbegriff „formale Sprache“ (GI); „Computersprache“ nur im Titel. HTML = Auszeichnungssprache, CSS =
  Stylesheet-Sprache, keine Programmiersprachen (eigene Fehlvorstellung).
- Element (Start-Tag + Inhalt + End-Tag) gegen Tag (nur die Markierung) sauber trennen; en: opening/closing tag (KS3),
  einmal „start tag / end tag“; void element (nicht „self-closing“).
- Hausregel der Werkstatt ehrlich: HTML erlaubt, manche End-Tags (p, li) und Anführungszeichen wegzulassen; die
  Werkstatt verlangt sie, damit man Fehler sicher findet. Echte Fehler: Attribut im End-Tag, End-Tag bei img.
- Browser und CSS verzeihen nach festen Regeln und still: Was der Browser zeigt, ist nicht automatisch richtig.
- Fehlendes `;`: die Deklaration läuft bis zum nächsten `;` → diese und die folgende fallen weg (CSS Syntax 3).
- h1–h6 = Überschriften ihrer Abschnitte (nicht nach Größe, nicht „die eine Hauptüberschrift“).
- Grundgerüst: DOCTYPE und title Pflicht, meta charset praktisch Pflicht, lang empfohlen; html/head/body-Tags dürfen
  fehlen (Elemente gibt es trotzdem).
- Weitere Fehlvorstellungen: unbekannte Elemente melden einen Fehler (`<überschrift>`); CSS meldet Fehler; Attribut
  und CSS-Eigenschaft verwechselt (`<p color="red">`); `<link>` sei ein Link; ein Element hat nur eine Klasse /
  `class=".box"`; Groß-/Kleinschreibung bei Klassen; Fehlermeldungszeile = Fehlerzeile; „ist die erste Meldung weg,
  ist alles richtig“.
- Begriffsliste de | en: siehe fachpruefer/ (formale Sprache | formal language, Auszeichnungssprache | markup
  language, Quelltext | source code, Syntax/Semantik, Syntaxfehler | syntax error, Bedeutungsfehler | semantic error,
  Hausregel der Werkstatt | workshop rule, Element, Tag, Start-Tag | opening tag, End-Tag | closing tag, leeres Element
  | void element, verschachteln | nest, Eltern-/Kindelement | parent/child element, DOCTYPE, Grundgerüst | basic
  structure, Seitentitel | page title, Attribut(name/-wert), Link | link, Linkziel | link target, Linktext | link text,
  Alternativtext | alt text, CSS-Regel | CSS rule, Selektor, Elementselektor | type selector, Klassenselektor | class
  selector, Klasse | class, Deklaration, CSS-Eigenschaft | property, Wert | value, Trennung von Inhalt und Darstellung |
  separating content from presentation, Webseite/Website | web page/website, Browser | browser).
Plan bestätigt vom Orchestrator 2026-11-29: Ja, so bauen; Musterseite webseite/attribute-und-links; Preise aus #494.

**Nachtrag coding 83e0fef (2026-11-29)**: Dokument-Modus (`world.config.dokument: true`: DOCTYPE, `<html lang>`,
`<head>` mit genau einem `<title>`, `<body>`; Selektoren `html`, `head title`, `body h1`; nicht mit
`bearbeiten: "css"`), Piktogramme `waffel.svg saft.svg kuchen.svg los.svg buch.svg` (CC BY 4.0, ohne Text).
`TODO(coding)` entfällt. Vorhandene `#html-9` „Das Grundgerüst“ macht schon ein Schulfest-Gerüst (h1, p, waffel.svg):
verlinken auf webseite/grundgeruest; eigene `flohmarkt-grundgeruest` stattdessen: Seite des Bücherflohmarkts von leer
an im Dokument-Modus (title „Bücherflohmarkt“, h1, Liste mit drei Büchern, buch.svg mit alt). Schulfest-Bilder in
`schulfest-links` mit waffel/saft/kuchen/los statt kiko.svg; GeteilteAnsicht zeigt dieselben Piktogramme (Kopien aus
coding, Herkunft im Kopf, CC BY 4.0).

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first, then change every place it holds for
  (`feedback-applied-everywhere`).
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite webseite/attribute-und-links: GeteilteAnsicht (Komponente, Test, nojs), Bilder (Piktogramme aus coding), Chat, 4–5 Übungen mit eigenen Hinweisen, Challenge schulfest-links mit scripts/challenges.mjs (Lösung, abgeleitete falsche Lösungen, Link); zeigt das Muster aller Seiten
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] **Checkpoint:** the pattern page. Load skill `lernapps-learner-check` and do its learner check on the page. Fix
      what it finds. Then show the creator the page and ask whether the others may follow it. Stop and wait. A
      change: change the pattern first.
      Creator: Orchestrator: Musterseite attribute-und-links ist angenommen, die übrigen Seiten folgen diesem Muster. Gut: Fehlerzeile ohne verratende Farben.
- [x] Seite regeln/quelltext (Recap textbasierte-programmierung) mit klasse-9b.svg und Vorstellung der Figuren
- [x] Seite regeln/syntax-und-semantik mit Chat-Sätzen sortieren, GeteilteAnsicht und 4 Übungen
- [x] Seite regeln/syntaxfehler mit Fehlerzeile finden, Meldungen deuten und Challenge schulfest-reparieren (+ #html-1, #html-2)
- [x] Seite webseite/grundgeruest mit Gerüst ordnen, Verschachtelung und Challenge flohmarkt-grundgeruest im Dokument-Modus (+ #html-3, #html-4, #html-9)
- [x] Seite webseite/css mit Vorhersagen, Selektor zuordnen und Challenge schulfest-gestalten (+ #html-7)
- [x] Seite webseite/trennen mit Inhalt/Darstellung, zwei Stilen und Challenge schulfest-ein-stil mit verdeckten Seiten (+ #html-8); Rückblick
<!-- tasks: pages (6 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds and write under "Notes" what you
      fixed.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says. Ask for the repository's name and
      every click only the creator can make, in one message.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Der Orchestrator hat PR #1 gemerged (squash, 71fd2c7).
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: `work` into `main` as one squash commit,
      the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm that the app shows. Never use a derived address.
- [x] (skipped: Katalogeintrag macht der Orchestrator, nicht diese Sitzung (Auftrag #504)) Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [x] (skipped: Kein Push auf main (Auftrag); Plan per PR von increment/plan, der Orchestrator merged) Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

commit; Recherche, Plan, Musterseite und „publish“ bestätigt. Ganze App fachlich und als Lernende geprüft,
Selbsteinschätzung drin. Der Orchestrator hat PR #1 gemerged (71fd2c7), die App ist online unter
http://lernapps.net/informatik-html-css/. Katalogeintrag macht der Orchestrator (Auftrag); der Plan geht per PR von
`increment/plan` nach `main`, nicht per Push.

### Creator turns after the plan

3 (Antworten des Orchestrators als Auftraggeber): Plan bestätigt (Geschichte Schulfest, GeteilteAnsicht mit eigenem
Parser); Musterseite angenommen, die anderen Seiten folgen ihr; Nachträge zu app-templates 0.33 (`@code html`,
umbrechender Inline-Code) und „Veröffentlichen mit beiden Prüfern über die ganze App melden“. Dazu vor dem Plan eine
Erlaubnis für `npx`.

### Where I had to guess

- Typische Fehler der Lernenden je Seite: aus den Quellen geschätzt, dann durch die fachliche Prüfung korrigiert.
- Musterseite `attribute-und-links` statt `syntaxfehler` gewählt (vom Orchestrator angenommen).
- Kein `generated`: die Übungen sind feste Fragen, die Werkstatt liefert das freie Schreiben.
- Hausregel „jedes li und p bekommt ein End-Tag“: in HTML erlaubt wegzulassen; die App verlangt es als Regel der 9b.
- Selbsteinschätzung: zwei Schritte je Kapitel, 14 Aufgaben; Aufgaben mit Bezug auf Bens Entwurf nur mit Material.
- Suchbegriffe für den Eintrag (HTML, CSS, Webseite, Syntax, Klasse 9): nicht gefragt, Eintrag ist nicht mein Auftrag.
- Lücke der Skills: Das Werkstatt-Prüfskript prüft HTML-Lösungen nicht → eigene Live-Prüfung mit Playwright.

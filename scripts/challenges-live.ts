/// <reference types="node" />
// Prüft die HTML-Challenges in der veröffentlichten Werkstatt (lernapps.net/coding), so wie Lernende sie benutzen: Link
// öffnen, Code eintragen, „Prüfen“ drücken, Urteil lesen. Das Prüfskript der Werkstatt (scripts/challenge-check.v1.mjs)
// prüft für die Welt html nur die Challenge selbst, keine Lösung; das geschieht hier.
//
// - challenges/<id>.loesung.json muss bestehen, in beiden Sprachen.
// - Jede challenges/<id>.falsch-<n>.json muss durchfallen, und die Meldung muss den Text in "meldung" enthalten (so
//   bekommt jeder typische Fehler seine eigene Rückmeldung).
//
// Braucht Netz und Chromium. Aufruf: node scripts/challenges-live.ts [<id> …]
// CHROMIUM: Pfad eines Chromium, wenn das von Playwright nicht installiert ist (z. B. /opt/pw-browsers/chromium).
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { chromium, type Page } from "playwright";
import { challenges } from "./challenges.ts";

const DIR = join(import.meta.dirname, "..", "challenges");
type Loesung = { html: string; css: string; meldung?: string };

async function urteil(page: Page, link: string, code: Loesung): Promise<{ ok: boolean; text: string }> {
  await page.goto(link);
  await page.waitForSelector("#code-html");
  if (!(await page.locator("#code-html").evaluate((t: HTMLTextAreaElement) => t.readOnly)))
    await page.fill("#code-html", code.html);
  const css = page.locator("#code-css");
  if ((await css.count()) > 0 && !(await css.evaluate((t: HTMLTextAreaElement) => t.readOnly)))
    await css.fill(code.css);
  await page.waitForTimeout(400);
  await page.locator("button", { hasText: /^(Prüfen|Check)$/ }).click();
  const verdict = page.locator(".verdict").first();
  await verdict.waitFor();
  return {
    ok: (await verdict.getAttribute("class"))?.split(/\s+/).includes("ok") === true,
    text: (await verdict.textContent())?.trim() ?? "",
  };
}

async function main(ids: string[]): Promise<number> {
  const { list, problems } = challenges();
  for (const p of problems) console.error(`✗ ${p}`);
  const path = process.env["CHROMIUM"];
  const browser = await chromium.launch(path === undefined ? {} : { executablePath: path });
  const page = await browser.newPage();
  let fails = problems.length;
  try {
    for (const c of list.filter((x) => ids.length === 0 || ids.includes(x.id))) {
      const read = (n: string): Loesung => JSON.parse(readFileSync(join(DIR, n), "utf8")) as Loesung;
      for (const [lang, link] of [
        ["de", c.de],
        ["en", c.en],
      ] as const) {
        const r = await urteil(page, link, read(`${c.id}.loesung.json`));
        if (!r.ok) {
          fails++;
          console.error(`✗ ${c.id} (${lang}): die Musterlösung fällt durch: ${r.text}`);
        }
      }
      for (const w of readdirSync(DIR)
        .filter((n) => n.startsWith(`${c.id}.falsch-`))
        .sort()) {
        const code = read(w);
        const r = await urteil(page, c.de, code);
        if (r.ok) {
          fails++;
          console.error(`✗ ${w}: besteht, obwohl sie falsch ist`);
        } else if (code.meldung !== undefined && !r.text.includes(code.meldung)) {
          fails++;
          console.error(`✗ ${w}: falsche Meldung „${r.text}“, erwartet „${code.meldung}“`);
        } else console.log(`  ${w}: ${r.text}`);
      }
      console.log(`✓ ${c.id}`);
    }
  } finally {
    await browser.close();
  }
  return fails > 0 ? 1 : 0;
}

process.exitCode = await main(process.argv.slice(2));

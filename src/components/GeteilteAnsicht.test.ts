import { expect, test } from "vite-plus/test";
import quelle from "./GeteilteAnsicht.vue?raw";

// GeteilteAnsicht zeigt nur: Sie gibt keine Antwort ab und schreibt nie HTML aus Text in die Seite.
test("GeteilteAnsicht ist keine Übung", () => {
  expect(quelle).not.toContain("defineEmits");
});

test("GeteilteAnsicht baut die Seite aus Vue-Elementen, nicht aus HTML-Text", () => {
  expect(quelle).not.toMatch(/v-html|innerHTML|DOMParser|srcdoc/);
  expect(quelle).toContain('from "./Seite.ts"');
});

test("Links führen nirgends hin, Überschriften der Seite sind keine Überschriften dieser Seite", () => {
  expect(quelle).not.toMatch(/href:/);
  expect(quelle).toContain('k.tag === "a" ? "span"');
  expect(quelle).toContain('h1: "ga-h1"');
});

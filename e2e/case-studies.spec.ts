import { test, expect } from "@playwright/test";
import { en } from "../lib/locales/en";
import { pt } from "../lib/locales/pt";
import { es } from "../lib/locales/es";
import { fr } from "../lib/locales/fr";
import { zh } from "../lib/locales/zh";
import { projects } from "../lib/site-config";

for (const [lang, dict] of Object.entries({ en, pt, es, fr, zh })) {
  test(`every case study shows its architecture in ${lang}`, async ({ page }) => {
    for (const { id } of projects) {
      const flow = dict.caseFlows[id];
      expect(flow.stages, id).toHaveLength(en.caseFlows[id].stages.length);
      await page.goto(`/case-studies/${id}?lang=${lang}`);
      const diagram = page.getByRole("list", { name: flow.alt });
      for (const node of flow.stages.flatMap((s) => s.nodes)) await expect(diagram).toContainText(node);
      for (const fact of flow.facts ?? []) await expect(page.locator("article")).toContainText(fact.label);
    }
  });
}

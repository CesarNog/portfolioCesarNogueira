import { test, expect } from "@playwright/test";
import { en } from "../lib/locales/en";
import { pt } from "../lib/locales/pt";
import { es } from "../lib/locales/es";
import { fr } from "../lib/locales/fr";
import { zh } from "../lib/locales/zh";
import { finops } from "../lib/site-config";

for (const [lang, dict] of Object.entries({ en, pt, es, fr, zh })) {
  test(`FinOps section is complete in ${lang}`, async ({ page }) => {
    const v = dict.finopsView;
    expect(v.levers).toHaveLength(en.finopsView.levers.length);
    expect(v.phases).toHaveLength(finops.lifecycle.length);

    await page.goto(`/?lang=${lang}`);
    const section = page.locator("#finops");
    await expect(section.getByRole("img", { name: v.chartAlt })).toBeAttached();
    await expect(section).toContainText(v.illustrative);
    for (const lever of v.levers) await expect(section).toContainText(lever.desc);
    for (const phase of v.phases) await expect(section).toContainText(phase.work);
  });
}

test("the lever chart is complete under reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const segments = page.locator("#finops .lever-segment");
  await expect(segments).toHaveCount(4);
  for (const s of await segments.all()) await expect(s).toHaveCSS("opacity", "1");
});

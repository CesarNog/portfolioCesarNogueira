import { test, expect } from "@playwright/test";
import { en } from "../lib/locales/en";
import { pt } from "../lib/locales/pt";
import { es } from "../lib/locales/es";
import { fr } from "../lib/locales/fr";
import { zh } from "../lib/locales/zh";
import { goldenPath, platformProduct } from "../lib/site-config";

for (const [name, dict] of Object.entries({ en, pt, es, fr, zh })) {
  test(`${name} has copy for every golden path step and platform proof`, () => {
    expect(dict.goldenPath.steps).toHaveLength(goldenPath.length);
    expect(dict.platformProduct.items).toHaveLength(platformProduct.length);
  });
}

test("opens on cost feedback and moves with the keyboard", async ({ page }) => {
  await page.goto("/?lang=en");
  const section = page.locator("#golden-path");
  const steps = section.getByRole("button");
  await expect(steps).toHaveCount(goldenPath.length);
  await expect(steps.last()).toHaveAttribute("aria-expanded", "true");

  await expect(async () => {
    await steps.first().focus();
    await page.keyboard.press("Enter");
    await expect(steps.first()).toHaveAttribute("aria-expanded", "true", { timeout: 500 });
  }).toPass();
  await expect(steps.last()).toHaveAttribute("aria-expanded", "false");
  await expect(section.getByText(en.goldenPath.steps[0].desc)).toBeVisible();
  await expect(section.getByText(en.goldenPath.steps[5].desc)).toBeHidden();
});

for (const href of new Set([...goldenPath, ...platformProduct].map((s) => s.href.split("#")[0] || "/"))) {
  test(`golden path link ${href} resolves`, async ({ page }) => {
    expect((await page.goto(href))?.status()).toBe(200);
  });
}

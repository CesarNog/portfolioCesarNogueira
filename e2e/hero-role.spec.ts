import { test, expect } from "@playwright/test";
import { en } from "../lib/locales/en";
import { pt } from "../lib/locales/pt";
import { es } from "../lib/locales/es";
import { fr } from "../lib/locales/fr";
import { zh } from "../lib/locales/zh";

test("the first screen states the role without scrolling", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText(en.hero.roleLine).first()).toBeInViewport({ timeout: 5000 });
});

for (const [lang, dict] of Object.entries({ en, pt, es, fr, zh })) {
  test(`the hero names the role, FinOps and platform in ${lang}`, async ({ page }) => {
    await page.goto(`/?lang=${lang}`);
    await expect(page.locator("#top")).toContainText(dict.hero.roleLine);
  });
}

test("the hero role is visible without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  const role = page.locator("#top").getByText(en.hero.roleLine);
  await expect(role).toBeVisible();
  await expect(role).toHaveCSS("opacity", "1");
  await context.close();
});

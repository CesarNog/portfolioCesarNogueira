import { test, expect } from "@playwright/test";
import { experience, globalPresence } from "../lib/site-config";
import { pt } from "../lib/locales/pt";
import { es } from "../lib/locales/es";
import { fr } from "../lib/locales/fr";
import { zh } from "../lib/locales/zh";

for (const [name, dict] of Object.entries({ pt, es, fr, zh })) {
  test(`${name} translates every role and location in site-config`, () => {
    expect(Object.keys(dict.content!.experience)).toEqual(experience.map((e) => e.company));
    expect(Object.keys(dict.content!.presence)).toEqual(globalPresence.markers.map((m) => m.id));
  });
}

test.describe("browser in Brazilian Portuguese", () => {
  test.use({ locale: "pt-BR" });

  test("gets Portuguese on the first visit", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page.locator("#experience")).toContainText(pt.content!.experience.UP2CLOUD.challenge);
  });

  test("a saved choice beats the browser language", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("site-lang", "fr"));
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  });
});

test.describe("browser in an unsupported language", () => {
  test.use({ locale: "de-DE" });

  test("stays in English", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(1000);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });
});

test("?lang= opens the site in that language and sticks", async ({ page }) => {
  await page.goto("/?lang=es");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await page.goto("/case-studies");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
});

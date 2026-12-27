import { test, expect, Page, Locator } from "@playwright/test";

async function openWith(page: Page, trigger: RegExp, dialog: Locator) {
  const button = page.getByRole("button", { name: trigger }).first();
  await expect(async () => {
    if (!(await dialog.isVisible())) await button.click({ timeout: 1000 });
    await expect(dialog).toBeVisible({ timeout: 500 });
  }).toPass({ timeout: 10000 });
}

test.use({ contextOptions: { reducedMotion: "reduce" } });

test("recruiter panel sits above the site header and closes from its own button", async ({ page }) => {
  await page.goto("/");
  const panel = page.locator("#hiring-assistant-panel");
  await openWith(page, /recruiters/i, panel);
  await panel.getByRole("button", { name: /close/i }).first().click({ timeout: 3000 });
  await expect(panel).toBeHidden();
});

test("scanner sits above the site header and fills in its totals", async ({ page }) => {
  await page.goto("/");
  const scanner = page.locator(".z-scanner[role='dialog']");
  await openWith(page, /evaluate cesar/i, scanner);
  await expect(scanner).toContainText(/8\/8 competencies/i, { timeout: 10000 });
  await scanner.getByRole("button", { name: /close/i }).first().click({ timeout: 3000 });
  await expect(scanner).toBeHidden();
});

test("floating launchers step aside while scrolling down on phones", async ({ page, isMobile }) => {
  test.skip(!isMobile, "phone-only behavior");
  await page.goto("/");
  const launcher = page.getByRole("button", { name: /ask about/i, includeHidden: true });
  await expect(launcher).toHaveCSS("opacity", "1");
  await page.evaluate(() => window.scrollTo({ top: 3000, behavior: "instant" }));
  await expect(launcher).toHaveCSS("opacity", "0");
  await page.evaluate(() => window.scrollTo({ top: 2800, behavior: "instant" }));
  await expect(launcher).toHaveCSS("opacity", "1");
});

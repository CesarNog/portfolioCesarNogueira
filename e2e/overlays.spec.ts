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

test("every language is reachable from the mobile menu", async ({ page, isMobile }) => {
  test.skip(!isMobile, "phone-only layout");
  await page.goto("/");
  const drawer = page.locator("#mobile-nav");
  await openWith(page, /open menu/i, drawer);
  await drawer.locator("button[aria-haspopup='menu']").click();
  const options = drawer.getByRole("menuitemradio");
  await expect(options).toHaveCount(5);
  for (const option of await options.all()) await expect(option).toBeInViewport({ ratio: 1 });
});

for (const lang of ["en", "pt", "es", "fr", "zh"]) {
  test(`header fits at every desktop width in ${lang}`, async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop layout");
    await page.addInitScript((l) => localStorage.setItem("site-lang", l), lang);
    for (const width of [768, 1024, 1280, 1536]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/");
      await expect(page.locator("header a[href='#top']")).toBeVisible();
      await page.waitForTimeout(500);
      const { minGap, right } = await page.evaluate(() => {
        const row = document.querySelector("header > div")!;
        const boxes = [...row.querySelectorAll<HTMLElement>("nav a, :scope > a, :scope > div > *")]
          .filter((el) => el.offsetWidth)
          .map((el) => el.getBoundingClientRect())
          .sort((a, b) => a.x - b.x);
        const gaps = boxes.slice(1).map((b, i) => b.left - boxes[i].right);
        return { minGap: Math.min(...gaps), right: boxes[boxes.length - 1].right };
      });
      expect(right, `controls on-screen at ${width}px`).toBeLessThanOrEqual(width);
      expect(minGap, `no collisions at ${width}px`).toBeGreaterThanOrEqual(4);
    }
  });
}

test("rotating to a wide screen with the menu open does not lock scrolling", async ({ page, isMobile }) => {
  test.skip(isMobile, "resizes a desktop window");
  await page.setViewportSize({ width: 1024, height: 1366 });
  await page.goto("/");
  await openWith(page, /open menu/i, page.locator("#mobile-nav"));
  await expect(page.locator("body")).toHaveCSS("overflow-y", "hidden");
  await page.setViewportSize({ width: 1366, height: 1024 });
  await expect(page.locator("body")).not.toHaveCSS("overflow-y", "hidden");
});

test("launchers return when a phone rotates to a wide viewport", async ({ page, isMobile }) => {
  test.skip(isMobile, "resizes a desktop window");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const launcher = page.getByRole("button", { name: /ask about/i, includeHidden: true });
  await expect(launcher).toHaveCSS("opacity", "1");
  await page.evaluate(() => window.scrollTo({ top: 3000, behavior: "instant" }));
  await expect(launcher).toHaveCSS("opacity", "0");
  await page.setViewportSize({ width: 844, height: 844 });
  await expect(launcher).toHaveCSS("opacity", "1");
});

test("header uses the bundled font, not whatever the OS provides", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("header .font-ui").first()).toHaveCSS("font-family", /^"?Hanken Grotesk/);
});

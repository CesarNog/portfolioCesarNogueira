import { test, expect } from "@playwright/test";

const ROUTES = ["/", "/blog", "/connect", "/case-studies/banking-cloud"];

for (const route of ROUTES) {
  test(`${route} hydrates cleanly and hides nothing under reduced motion`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error" && /hydrat/i.test(m.text())) errors.push(m.text());
    });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    // SVG excluded: the galaxy graph reveals its labels on scroll by design.
    const hidden = () =>
      page.evaluate(() =>
        [...document.querySelectorAll("main [style*='opacity']")]
          .filter((el) => el instanceof HTMLElement)
          .filter((el) => el.style.opacity === "0" && el.textContent?.trim())
          .map((el) => el.textContent!.trim().slice(0, 60)),
      );
    await expect.poll(hidden).toEqual([]);
    expect(errors).toEqual([]);
  });
}

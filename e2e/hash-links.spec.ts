import { test, expect, Page } from "@playwright/test";

async function expectSectionAtTop(page: Page, sectionId: string) {
  const top = () => page.locator(`#${sectionId}`).evaluate((el) => Math.abs(el.getBoundingClientRect().top));
  await expect.poll(top, { timeout: 8000 }).toBeLessThan(120);
  // Must still be there once late layout shifts are done.
  await page.waitForTimeout(1500);
  expect(await top()).toBeLessThan(120);
}

for (const id of ["experience", "contact"]) {
  test(`direct hash URL lands on #${id}`, async ({ page }) => {
    await page.goto(`/#${id}`);
    await expectSectionAtTop(page, id);
  });
}

for (const path of ["/case-studies/banking-cloud", "/blog/governance-before-optimization"]) {
  test(`contact CTA on ${path} lands on the contact section`, async ({ page }) => {
    await page.goto(path, { waitUntil: "networkidle" });
    await page.locator('main a[href="/#contact"]').first().click();
    await page.waitForURL("**/#contact");
    await expectSectionAtTop(page, "contact");
  });
}

test("scrolling away from a hash target is not fought", async ({ page, isMobile }) => {
  test.skip(isMobile, "mouse.wheel is unsupported on mobile");
  await page.goto("/#experience");
  await expectSectionAtTop(page, "experience");
  await page.mouse.wheel(0, 900);
  await page.waitForTimeout(1200);
  const top = await page.locator("#experience").evaluate((el) => el.getBoundingClientRect().top);
  expect(top).toBeLessThan(-500);
});

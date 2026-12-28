import { test, expect } from "@playwright/test";

const SCENE = "canvas[data-engine^='three.js']";

async function reportRenderer(page: import("@playwright/test").Page, name: string) {
  await page.addInitScript((renderer) => {
    const UNMASKED_RENDERER_WEBGL = 0x9246;
    const original = WebGL2RenderingContext.prototype.getParameter;
    WebGL2RenderingContext.prototype.getParameter = function (key) {
      return key === UNMASKED_RENDERER_WEBGL ? renderer : original.call(this, key);
    };
  }, name);
}

test("skips the 3D intro on a software renderer", async ({ page }) => {
  await reportRenderer(page, "ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device), SwiftShader driver)");
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1 })).toBeAttached();
  await expect(page.locator(SCENE)).toHaveCount(0);
});

test("keeps the 3D intro on a real GPU", async ({ page }) => {
  await reportRenderer(page, "ANGLE (Apple, ANGLE Metal Renderer: Apple M2, Unspecified Version)");
  await page.goto("/");
  await expect(page.locator(SCENE)).toHaveCount(1, { timeout: 15_000 });
});

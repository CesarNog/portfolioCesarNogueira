import { test, expect } from "@playwright/test";
import { experience, globalPresence } from "../lib/site-config";
import { pt } from "../lib/locales/pt";
import { es } from "../lib/locales/es";
import { fr } from "../lib/locales/fr";
import { zh } from "../lib/locales/zh";
import { blogPosts } from "../lib/blog-posts";
import { pt as ptBlog } from "../lib/blog-locales/pt";
import { es as esBlog } from "../lib/blog-locales/es";
import { fr as frBlog } from "../lib/blog-locales/fr";
import { zh as zhBlog } from "../lib/blog-locales/zh";

for (const [name, dict] of Object.entries({ pt, es, fr, zh })) {
  test(`${name} translates every role and location in site-config`, () => {
    expect(Object.keys(dict.content!.experience)).toEqual(experience.map((e) => e.company));
    expect(Object.keys(dict.content!.presence)).toEqual(globalPresence.markers.map((m) => m.id));
  });
}

for (const [name, posts] of Object.entries({ pt: ptBlog, es: esBlog, fr: frBlog, zh: zhBlog })) {
  test(`${name} translates every paragraph of every blog post`, () => {
    expect(Object.keys(posts)).toEqual(blogPosts.map((p) => p.slug));
    for (const post of blogPosts) expect(posts[post.slug].body, post.slug).toHaveLength(post.body.length);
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

test("blog posts and /connect follow the chosen language", async ({ page }) => {
  const [post] = blogPosts;
  const translated = ptBlog[post.slug];

  await page.goto("/blog?lang=pt");
  await expect(page.locator("main")).toContainText(translated.title);

  await page.goto(`/blog/${post.slug}`);
  await expect(page.locator("h1")).toHaveText(translated.title);
  await expect(page.locator("article")).toContainText(translated.body[0]);
  await expect(page.locator("article [lang=en]")).toHaveCount(0);

  await page.goto("/connect");
  await expect(page.locator("h1")).toHaveText(pt.connect.title);
  await expect(page.locator("main")).toContainText(pt.connect.steps.claude[1]);
});

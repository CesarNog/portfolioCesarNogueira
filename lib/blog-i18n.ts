"use client";

import { useEffect, useState } from "react";
import type { BlogPost } from "@/lib/blog-posts";
import type { BlogTranslations } from "@/lib/blog-locales/types";
import { useI18n, type Lang } from "@/lib/i18n";

// Full essays, so they stay out of lib/locales: only blog pages load them.
const LOADERS: Record<Exclude<Lang, "en">, () => Promise<BlogTranslations>> = {
  pt: () => import("@/lib/blog-locales/pt").then((m) => m.pt),
  es: () => import("@/lib/blog-locales/es").then((m) => m.es),
  fr: () => import("@/lib/blog-locales/fr").then((m) => m.fr),
  zh: () => import("@/lib/blog-locales/zh").then((m) => m.zh),
};

/**
 * Returns a function that localizes a post. Until the translation loads, or if
 * a post has none, it returns the English text with `textLang: "en"` so the
 * markup can say so.
 */
export function useLocalizePost() {
  const { lang } = useI18n();
  const [loaded, setLoaded] = useState<{ lang: Lang; posts: BlogTranslations } | null>(null);

  useEffect(() => {
    if (lang === "en") return;
    let stale = false;
    LOADERS[lang]().then(
      (posts) => {
        if (!stale) setLoaded({ lang, posts });
      },
      () => {}, // chunk failed to load: stay in English
    );
    return () => {
      stale = true;
    };
  }, [lang]);

  return (post: BlogPost): BlogPost & { textLang?: "en" } => {
    const translation = loaded?.lang === lang ? loaded.posts[post.slug] : undefined;
    return translation ? { ...post, ...translation } : { ...post, textLang: "en" };
  };
}

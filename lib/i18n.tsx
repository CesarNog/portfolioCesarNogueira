"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { en } from "@/lib/locales/en";
import type { Dict } from "@/lib/locales/types";

export type Lang = "en" | "pt" | "es" | "fr" | "zh";
export const LANGS: { code: Lang; label: string; name: string; flag: string }[] = [
  { code: "en", label: "EN", name: "English",       flag: "🇬🇧" },
  { code: "pt", label: "PT", name: "Português (BR)", flag: "🇧🇷" },
  { code: "es", label: "ES", name: "Español",        flag: "🇪🇸" },
  { code: "fr", label: "FR", name: "Français",       flag: "🇫🇷" },
  { code: "zh", label: "中文", name: "中文",           flag: "🇨🇳" },
];

// English is the server-rendered language, so it is the only dictionary in the
// main bundle; the others load on demand.
const LOADERS: Record<Exclude<Lang, "en">, () => Promise<Dict>> = {
  pt: () => import("@/lib/locales/pt").then((m) => m.pt),
  es: () => import("@/lib/locales/es").then((m) => m.es),
  fr: () => import("@/lib/locales/fr").then((m) => m.fr),
  zh: () => import("@/lib/locales/zh").then((m) => m.zh),
};
const loadDict = (l: Lang) => (l === "en" ? Promise.resolve(en) : LOADERS[l]());

type I18nValue = { lang: Lang; setLang: (l: Lang) => void; t: Dict };
const I18nContext = createContext<I18nValue | null>(null);
const KEY = "site-lang";

/** "pt-BR" → "pt"; null when the site has no such language. */
function toLang(tag: string | null): Lang | null {
  const base = tag?.toLowerCase().split("-")[0];
  return LANGS.find((l) => l.code === base)?.code ?? null;
}

/** An explicit ?lang= link wins, then the visitor's saved choice, then the browser. */
function preferredLang(): Lang {
  const linked = toLang(new URLSearchParams(window.location.search).get("lang"));
  if (linked) {
    localStorage.setItem(KEY, linked);
    return linked;
  }
  const saved = toLang(localStorage.getItem(KEY));
  if (saved) return saved;
  for (const tag of navigator.languages) {
    const match = toLang(tag);
    if (match) return match;
  }
  return "en";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [{ lang, t }, setActive] = useState<{ lang: Lang; t: Dict }>({ lang: "en", t: en });
  const requested = useRef<Lang>("en");

  const activate = useCallback((l: Lang) => {
    requested.current = l;
    loadDict(l).then(
      (dict) => {
        // A slower, older request must not override a newer choice.
        if (requested.current === l) setActive({ lang: l, t: dict });
      },
      () => {}, // chunk failed to load: stay on the current language
    );
  }, []);

  useEffect(() => activate(preferredLang()), [activate]);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang === "zh" ? "zh-CN" : lang;
  }, [lang]);

  const setLang = useCallback(
    (l: Lang) => {
      localStorage.setItem(KEY, l);
      activate(l);
    },
    [activate],
  );

  const value = useMemo<I18nValue>(() => ({ lang, setLang, t }), [lang, setLang, t]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) return { lang: "en", setLang: () => {}, t: en };
  return ctx;
}

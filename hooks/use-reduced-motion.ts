"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
const ATTR = "data-reduce-motion";

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", onChange);
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: [ATTR] });
  return () => {
    mql.removeEventListener("change", onChange);
    mo.disconnect();
  };
}

const getSnapshot = () =>
  window.matchMedia(QUERY).matches || document.documentElement.getAttribute(ATTR) === "1";

const getServerSnapshot = () => false;

/**
 * Drop-in for Motion's `useReducedMotion`, which reads matchMedia during the
 * hydrating render: any branch on it then differs from the server HTML and
 * React discards the whole server-rendered page. This one returns the server
 * value while hydrating and flips right after. It also honors the footer's
 * MotionToggle, which Motion's hook knows nothing about.
 *
 * Because the value flips after mount, an element that is server-rendered with
 * a hidden `initial` needs a `key` that includes it (or an `animate` target),
 * otherwise it keeps the hidden inline style forever.
 */
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

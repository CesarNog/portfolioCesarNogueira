"use client";

import { useEffect } from "react";

const SETTLE_MS = 3000;
const USER_INPUT = ["wheel", "touchstart", "keydown", "pointerdown"] as const;

/**
 * Lands /#section links on their section. The browser's own hash scroll is
 * smooth (globals.css) and gets cut short by ScrollTrigger's refresh and by
 * late-mounting sections, stranding the visitor far above the target. Holds
 * the target in place until layout settles or the visitor takes over.
 */
export function HashScroll() {
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return;

    const align = () => target.scrollIntoView({ behavior: "instant", block: "start" });
    align();
    const interval = setInterval(align, 100);
    const stop = () => {
      clearInterval(interval);
      clearTimeout(timeout);
      USER_INPUT.forEach((e) => window.removeEventListener(e, stop));
    };
    const timeout = setTimeout(stop, SETTLE_MS);
    USER_INPUT.forEach((e) => window.addEventListener(e, stop, { passive: true }));
    return stop;
  }, []);

  return null;
}

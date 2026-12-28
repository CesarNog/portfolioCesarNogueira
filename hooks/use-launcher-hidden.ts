"use client";

import { useEffect, useState } from "react";
import { useFooterVisible } from "@/hooks/use-footer-visible";

const JITTER_PX = 8;

/**
 * Whether a floating launcher should get out of the way: over the footer, or
 * on phones while scrolling down, where it would sit on top of body text.
 * Scrolling up brings it back. Never hidden while its own panel is open.
 */
export function useLauncherHidden(panelOpen: boolean) {
  const footerVisible = useFooterVisible();
  const [scrollingDown, setScrollingDown] = useState(false);

  useEffect(() => {
    const phone = window.matchMedia("(max-width: 639px)");
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < JITTER_PX) return;
      setScrollingDown(phone.matches && y > last);
      last = y;
    };
    const onResize = () => !phone.matches && setScrollingDown(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    phone.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      phone.removeEventListener("change", onResize);
    };
  }, []);

  return !panelOpen && (footerVisible || scrollingDown);
}

"use client";

import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { useI18n } from "@/lib/i18n";
import { MotionToggle } from "@/components/motion-toggle";

/** Shared footer — homepage and standalone sub-pages (case studies) both
 * use this so the site chrome stays consistent. */
export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-[var(--color-hairline)] px-6 py-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-4">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-ui text-[13px] text-[var(--color-fg-subtle)]">
            &copy; {new Date().getFullYear()} {siteConfig.name} &middot;{" "}
            <a
              href="https://up2cloud.tech"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[var(--color-fg)]"
            >
              {siteConfig.company}
            </a>
          </p>
          <div className="flex items-center gap-4">
            <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2 text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-fg)]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href={siteConfig.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="p-2 text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-fg)]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg>
            </a>
            <a href={siteConfig.links.x} target="_blank" rel="noreferrer" aria-label="X (Twitter)" className="p-2 text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-fg)]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            {/* MCP badge — mirrors the header's pill treatment (site-header.tsx)
                so the agent-facing endpoint has the same presence here as on
                the homepage. Case-study pages use this shared footer but
                case-study-header.tsx carries no MCP link of its own, so
                without this those pages — exactly the deep, evidence-heavy
                content an agent researching César would fetch — had zero MCP
                affordance. */}
            <Link
              href="/connect"
              aria-label={t.ui.connectMcp}
              className="flex items-center gap-1.5 rounded-md border border-[var(--color-cyan)]/30 px-2 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--color-cyan)] transition-colors hover:border-[var(--color-cyan)]/60 hover:bg-[var(--color-cyan)]/10"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M9 2v6M15 2v6M6 8h12l-1 5a5 5 0 0 1-10 0z" />
                <path d="M12 19v3" />
              </svg>
              MCP
            </Link>
            <MotionToggle />
          </div>
        </div>
        {/* Tech-stack credit — rubenmarcus.dev's footer has the same kind of
            line ("Built with Astro · Svelte · Three.js · GSAP"). Costs
            nothing to be honest about since the stack is already fully
            documented in this repo's own CLAUDE.md — just surfacing it. */}
        <p className="font-mono text-[11px] text-[var(--color-fg-subtle)]">
          {t.ui.builtWith}{" "}Next.js &middot; Tailwind CSS &middot; Motion &middot; Three.js
        </p>
      </div>
    </footer>
  );
}

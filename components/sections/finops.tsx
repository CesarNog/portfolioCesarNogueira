"use client";

import Link from "next/link";
import { Section } from "@/components/sections/section";
import { Reveal } from "@/components/reveal";
import { finops } from "@/lib/site-config";
import { useI18n } from "@/lib/i18n";

export function FinOps() {
  const { t } = useI18n();
  const v = t.finopsView;
  const { remaining } = finops.wasteIndex;
  const leverShare = (100 - remaining) / v.levers.length;

  return (
    <Section
      id="finops"
      title={t.sections.finops.title}
      intro={t.sections.finops.intro}
    >
      <Reveal>
        <figure className="panel accent-orange @container rounded-lg p-5 sm:p-7">
          <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <span className="text-lg font-medium text-[var(--color-fg)]">{v.chartTitle}</span>
            <span className="font-mono text-[11px] text-[var(--color-fg-subtle)]">{v.scale}</span>
          </figcaption>

          <div role="img" aria-label={v.chartAlt} className="mt-6 space-y-3">
            <div className="grid grid-cols-[4.5rem_1fr] items-center gap-3">
              <span className="text-sm text-[var(--color-fg-muted)]">{v.before}</span>
              <div className="flex h-11 items-center rounded-sm bg-[var(--color-surface-3)] px-3 font-mono text-sm text-[var(--color-fg)]">
                100
              </div>
            </div>
            <div className="grid grid-cols-[4.5rem_1fr] items-center gap-3">
              <span className="text-sm text-[var(--color-fg-muted)]">{v.after}</span>
              <div className="flex h-11">
                <div
                  className="flex items-center rounded-l-sm bg-accent px-3 font-mono text-sm font-medium text-[var(--color-surface-0)]"
                  style={{ width: `${remaining}%` }}
                >
                  ~{remaining}
                </div>
                {v.levers.map((lever, i) => (
                  <div
                    key={lever.name}
                    className="lever-segment flex items-center justify-center border border-l-0 border-dashed border-accent font-mono text-[11px] text-accent"
                    style={{ width: `${leverShare}%` }}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <ol className="mt-7 grid gap-x-8 gap-y-5 @lg:grid-cols-2 @3xl:grid-cols-4">
            {v.levers.map((lever, i) => (
              <li key={lever.name} className="flex gap-3 @3xl:block">
                <span className="font-mono text-[11px] leading-6 text-accent" aria-hidden>
                  {i + 1}
                </span>
                <div>
                  <p className="font-medium text-[var(--color-fg)]">{lever.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--color-fg-muted)]">{lever.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-6 border-t border-[var(--color-hairline)] pt-4 text-sm leading-relaxed text-[var(--color-fg-muted)]">
            <strong className="font-medium text-accent">{v.illustrative}</strong> {v.disclosure}
          </p>
        </figure>
      </Reveal>

      <Reveal className="mt-14">
        <div className="accent-orange @container">
          <h3 className="text-lg font-medium text-[var(--color-fg)]">{t.labels.operatingModel}</h3>
          <ol className="mt-6 grid gap-8 @3xl:grid-cols-3 @3xl:gap-0">
            {finops.lifecycle.map((phase, i) => (
              <li
                key={phase.id}
                className="border-t border-[var(--color-hairline-strong)] pt-5 @3xl:pr-8"
              >
                <p className="flex items-center gap-3">
                  <span className="font-display text-2xl text-accent">{v.phases[i].name}</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="rotate-90 text-[var(--color-fg-subtle)] @3xl:rotate-0"
                    aria-hidden
                  >
                    {i < finops.lifecycle.length - 1 ? (
                      <path d="M4 12h16m-6-6 6 6-6 6" />
                    ) : (
                      <path d="M20 12a8 8 0 1 1-2.5-5.8M20 3v4h-4" />
                    )}
                  </svg>
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-fg)]">{v.phases[i].work}</p>
                <ul className="mt-3 space-y-1 text-sm text-[var(--color-fg-muted)]">
                  {phase.pillars.map((p) => (
                    <li key={p}>{t.content?.finopsPillars[p] ?? finops.pillars[p]}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <p className="mt-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 text-sm text-[var(--color-fg-muted)]">
            {v.loop}
            <Link href="/case-studies/finops-automation" className="font-medium text-accent hover:underline">
              {t.caseStudies.readFull}
            </Link>
          </p>
        </div>
      </Reveal>
    </Section>
  );
}

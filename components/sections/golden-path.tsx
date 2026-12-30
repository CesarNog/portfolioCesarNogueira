"use client";

import { useState } from "react";
import Link from "next/link";
import { Section } from "@/components/sections/section";
import { goldenPath } from "@/lib/site-config";
import { useI18n } from "@/lib/i18n";

const LAST = goldenPath.length - 1;

/**
 * Every step is a disclosure in one ordered list, so the diagram is its own
 * text alternative. Narrow containers stack the steps; wide ones lay them out
 * in a row (`contents` lifts each button and panel into the shared grid).
 */
export function GoldenPath() {
  const { t } = useI18n();
  const g = t.goldenPath;
  // Opens on cost feedback: the step that makes this path different.
  const [open, setOpen] = useState(LAST);

  return (
    <Section
      id="golden-path"
      title={t.sections["golden-path"].title}
      intro={t.sections["golden-path"].intro}
    >
      <div className="@container">
        {/* Return line: cost feedback → commit */}
        <div className="golden-loop hidden @3xl:block" aria-hidden>
          <div className="relative accent-orange mx-[8.333%] h-10 rounded-t-lg border border-b-0 border-dashed border-accent">
            <LoopArrow className="absolute -bottom-1 -left-[7px]" />
          </div>
        </div>
        <p className="relative mb-5 text-sm font-medium text-[var(--color-orange)] @3xl:mb-0 @3xl:-mt-[3.1rem] @3xl:pb-8 @3xl:text-center">
          <span className="@3xl:bg-[var(--color-surface-0)] @3xl:px-3">{g.loop}</span>
        </p>

        <div className="relative pr-7 @3xl:pr-0">
          <div className="golden-loop-stacked accent-orange absolute bottom-7 right-0 top-6 w-5 rounded-r-lg border border-l-0 border-dashed border-accent @3xl:hidden" aria-hidden>
            <LoopArrow className="absolute -left-1 -top-[7px] rotate-90" />
          </div>
          <ol className="flex flex-col gap-2 @3xl:grid @3xl:grid-cols-6 @3xl:gap-x-0 @3xl:gap-y-8">
            {goldenPath.map((step, i) => {
              const copy = g.steps[i];
              const active = open === i;
              const accent = i === LAST ? "accent-orange" : "accent-cyan";
              return (
                <li key={step.id} className={`${accent} @3xl:contents`}>
                  <button
                    type="button"
                    aria-expanded={active}
                    aria-controls={`golden-${step.id}`}
                    onClick={() => setOpen(i)}
                    className={`${accent} group relative flex min-h-12 w-full cursor-pointer items-center gap-4 text-left @3xl:row-start-1 @3xl:flex-col @3xl:gap-3 @3xl:text-center`}
                  >
                    {i < LAST && (
                      <span
                        aria-hidden
                        className="absolute left-1/2 top-[17px] hidden h-px w-full bg-[var(--color-hairline-strong)] @3xl:block"
                      />
                    )}
                    <span
                      className={`relative flex size-9 shrink-0 items-center justify-center rounded-full border font-mono text-[13px] transition-colors ${
                        active
                          ? "border-accent bg-accent text-[var(--color-surface-0)]"
                          : "border-[var(--color-hairline-strong)] bg-[var(--color-surface-1)] text-[var(--color-fg-muted)] group-hover:border-accent"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span className={`px-1 text-[15px] font-medium ${active ? "text-accent" : "text-[var(--color-fg)]"}`}>
                      {copy.name}
                    </span>
                  </button>
                  <div
                    id={`golden-${step.id}`}
                    hidden={!active}
                    className={`${accent} panel mb-3 mt-2 rounded-lg p-5 @3xl:col-span-6 @3xl:row-start-2 @3xl:m-0 @3xl:p-7`}
                  >
                    <p className="max-w-2xl text-base leading-relaxed text-[var(--color-fg)]">{copy.desc}</p>
                    <ul aria-label={g.toolsLabel} className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
                      {step.tools.map((tool) => (
                        <li key={tool} className="font-mono text-xs text-[var(--color-fg-muted)]">{tool}</li>
                      ))}
                    </ul>
                    <Link href={step.href} className="mt-5 inline-block py-1 text-sm font-medium text-accent hover:underline">
                      {copy.link} →
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        <p className="mt-6 text-sm text-[var(--color-fg-muted)]">{g.note}</p>
      </div>
    </Section>
  );
}

function LoopArrow({ className }: { className: string }) {
  return (
    <svg width="13" height="9" viewBox="0 0 13 9" className={className}>
      <path d="M0 0h13L6.5 9z" fill="var(--color-orange)" />
    </svg>
  );
}

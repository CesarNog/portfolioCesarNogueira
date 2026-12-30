"use client";

import Link from "next/link";
import { m } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { Reveal } from "@/components/reveal";
import { ArchitectureFlow } from "@/components/architecture-flow";
import { projects } from "@/lib/site-config";
import { blogPosts, DOMAIN_ACCENT_CLASS } from "@/lib/blog-posts";
import { useI18n } from "@/lib/i18n";

type Project = (typeof projects)[number];

export function CaseStudyBody({ project: p }: { project: Project }) {
  const { t } = useI18n();
  const reduce = useReducedMotion();

  const tr = t.projects[p.id];
  const category = tr?.category ?? p.category;
  const title = tr?.title ?? p.title;
  const client = tr?.client ?? p.client;
  const problem = tr?.problem ?? p.problem;
  const architecture = tr?.architecture ?? p.architecture;
  const scale = tr?.scale ?? p.scale;
  const impact = tr?.impact ?? p.impact;
  const outcome = tr?.outcome ?? p.outcome;
  const lessons = tr?.lessons ?? p.lessons;
  const metricLabel = tr?.metricLabel ?? p.metricLabel;
  const facts = t.caseFlows[p.id]?.facts;
  const relatedPost = blogPosts.find((post) => post.relatedCaseStudyId === p.id);

  return (
    <article className={`accent-${p.accent}`}>
      <nav aria-label="Breadcrumb" className="mb-8 font-mono text-[11px] uppercase tracking-wider text-[var(--color-fg-subtle)]">
        <Link href="/" className="transition-colors hover:text-[var(--color-fg)]">{t.palette.home}</Link>
        <span className="mx-2">/</span>
        <Link href="/case-studies" className="transition-colors hover:text-[var(--color-fg)]">{t.caseStudies.title}</Link>
      </nav>
      <Reveal>
        <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
          {category}
        </span>
        <h1 className="font-display mt-4 text-[clamp(2rem,4vw+0.5rem,3.25rem)] leading-[1.1] text-[var(--color-fg)] [text-wrap:balance]">
          {title}
        </h1>
        <p className="mt-3 font-mono text-[13px] text-[var(--color-fg-subtle)]">
          {client} · {scale}
        </p>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="mt-10 flex items-baseline gap-4 border-y border-[var(--color-hairline)] py-6">
          <p className="font-display text-6xl text-accent">{p.metric}</p>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-fg-subtle)]">
            {metricLabel}
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <section className="mt-12">
          <h2 className="text-xl font-medium text-[var(--color-fg)]">{t.labels.problem}</h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--color-fg-muted)]">{problem}</p>
        </section>
      </Reveal>

      <Reveal delay={0.1}>
        <section className="mt-12">
          <h2 className="text-xl font-medium text-[var(--color-fg)]">{t.labels.architecture}</h2>
          <p className="mb-6 mt-3 max-w-2xl text-base leading-relaxed text-[var(--color-fg-muted)]">{architecture}</p>
          <ArchitectureFlow projectId={p.id} />
        </section>
      </Reveal>

      <Reveal delay={0.15}>
        <section className="mt-12 border-t border-[var(--color-hairline)] pt-8">
          <h2 className="text-xl font-medium text-[var(--color-fg)]">
            {facts ? t.caseStudies.measuredResult : t.labels.businessResult}
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--color-fg)]">{outcome}</p>
          {facts && (
            <dl className="mt-6 grid gap-6 sm:grid-cols-3">
              {facts.map((fact) => (
                <div key={fact.label} className="flex flex-col">
                  <dt className="order-2 mt-1 text-sm leading-snug text-[var(--color-fg-muted)]">{fact.label}</dt>
                  <dd className="font-display text-4xl text-accent">{fact.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {impact.map((it) => (
              <li key={it} className="flex items-center gap-2 text-sm text-[var(--color-fg-muted)]">
                <span className="text-[var(--color-ok)]">✓</span>
                {it}
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      {lessons && (
        <Reveal delay={0.2}>
          <div className="mt-10 rounded border border-[var(--color-blue)]/20 bg-[var(--color-blue)]/5 px-5 py-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-blue)]">
              {t.labels.lessons}
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-fg-muted)] italic [text-wrap:pretty]">
              {lessons}
            </p>
          </div>
        </Reveal>
      )}

      <Reveal delay={0.25}>
        <div className="mt-10 flex flex-wrap gap-x-5 gap-y-1">
          {p.tech.map((tech) => (
            <span key={tech} className="font-mono text-[11px] text-[var(--color-fg-subtle)]">
              {tech}
            </span>
          ))}
        </div>
      </Reveal>

      {relatedPost && (
        <Reveal delay={0.28}>
          <div className={`mt-10 border-t border-[var(--color-hairline)] pt-6 ${DOMAIN_ACCENT_CLASS[relatedPost.domain]}`}>
            <Link href={`/blog/${relatedPost.slug}`} className="inline-block text-sm font-medium text-accent">
              {t.blog.readFull}
            </Link>
          </div>
        </Reveal>
      )}

      <Reveal delay={0.3}>
        <div className="mt-16 flex flex-col items-start gap-4 border-t border-[var(--color-hairline)] pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] text-[var(--color-fg-muted)]">
            {t.caseStudies.similarProblem}
          </p>
          <m.div whileTap={reduce ? undefined : { scale: 0.97 }}>
            <Link
              href="/#contact"
              className="inline-flex items-center rounded-md px-6 py-3 text-sm font-medium text-white transition-all hover:opacity-90 hover:-translate-y-px active:translate-y-0"
              style={{ backgroundColor: "var(--color-button-primary)" }}
            >
              {t.caseStudies.letsTalk}
            </Link>
          </m.div>
        </div>
      </Reveal>
    </article>
  );
}

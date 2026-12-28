"use client";

import { useState } from "react";
import { m } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { siteConfig } from "@/lib/site-config";
import { useI18n } from "@/lib/i18n";
import { EASE, DUR } from "@/lib/motion";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const MCP_URL = `${siteConfig.url}/api/mcp`;

const TOOLS = ["get_resume", "list_case_studies", "check_availability", "book_intro"] as const;

function CopyEndpoint() {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(MCP_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable — the URL is still selectable/visible.
    }
  };
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-[var(--color-ok)]/25 bg-[var(--color-ok)]/[0.04] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-fg-subtle)]">
          {t.connect.endpointLabel}
        </p>
        <p className="mt-1 truncate font-mono text-sm text-[var(--color-ok)] sm:text-base">{MCP_URL}</p>
      </div>
      <button
        type="button"
        onClick={onCopy}
        className="inline-flex shrink-0 items-center justify-center rounded-md border border-[var(--color-hairline-strong)] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[var(--color-fg)] transition-colors hover:border-[var(--color-ok)]/50 hover:text-[var(--color-ok)]"
      >
        {copied ? t.connect.copied : t.connect.copy}
      </button>
    </div>
  );
}

function PromptChip({ text }: { text: string }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable — the prompt text is still visible/selectable.
    }
  };
  return (
    <SpotlightCard className="flex items-center justify-between gap-3 rounded-lg border border-[var(--color-hairline)] px-4 py-3">
      <p className="text-[13px] leading-relaxed text-[var(--color-fg)]">&ldquo;{text}&rdquo;</p>
      <button
        type="button"
        onClick={onCopy}
        aria-label={t.connect.copyPrompt}
        className="shrink-0 rounded-md border border-[var(--color-hairline-strong)] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--color-fg-subtle)] transition-colors hover:border-[var(--color-blue)]/50 hover:text-[var(--color-blue)]"
      >
        {copied ? t.connect.copied : t.connect.copy}
      </button>
    </SpotlightCard>
  );
}

export function ConnectBody() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const clients = [
    { name: "Claude", steps: t.connect.steps.claude },
    { name: "ChatGPT", steps: t.connect.steps.chatgpt },
    { name: "Kimi", steps: t.connect.steps.kimi },
    { name: t.connect.anyClient, steps: t.connect.steps.other },
  ];
  const plainEndpoints = [
    { path: "/api/resume.json", desc: t.connect.endpoints.resumeJson },
    { path: "/api/resume.txt", desc: t.connect.endpoints.resumeTxt },
    { path: "/llms.txt", desc: t.connect.endpoints.llms },
    { path: "/AGENTS.md", desc: t.connect.endpoints.agents },
  ];
  const enter = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-40px" },
          transition: { duration: DUR.reveal, delay, ease: EASE.out },
        };

  return (
    <div key={reduce ? "static" : "motion"}>
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-blue)]">
        {t.connect.eyebrow}
      </p>
      <h1 className="gradient-heading mt-3 font-display text-[clamp(2.25rem,4vw+0.5rem,3.75rem)] leading-[1.05] [text-wrap:balance]">
        {t.connect.title}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-fg-muted)] sm:text-[17px]">
        {t.connect.intro}
      </p>

      <m.div {...enter(0.05)} className="mt-8">
        <CopyEndpoint />
      </m.div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {TOOLS.map((name) => (
          <SpotlightCard key={name} className="rounded-lg border border-[var(--color-hairline)] px-4 py-3">
            <p className="font-mono text-xs text-[var(--color-cyan)]">{name}</p>
            <p className="mt-1 text-[13px] leading-relaxed text-[var(--color-fg-muted)]">{t.connect.tools[name]}</p>
          </SpotlightCard>
        ))}
      </div>

      {/* Try asking your agent — copy-paste prompts to sanity-check the
          connector once it's wired up, no need to know the tool names. */}
      <m.div {...enter(0.08)} className="mt-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-fg-subtle)]">
          {t.connect.tryAsking}
        </p>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {t.connect.prompts.map((prompt) => (
            <PromptChip key={prompt} text={prompt} />
          ))}
        </div>
      </m.div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {clients.map((client, i) => (
          <m.div key={i} {...enter(0.1 + i * 0.06)}>
            <SpotlightCard className="panel card-shine card-glow rounded-xl p-6">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-fg-subtle)]">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-2 text-lg font-medium text-[var(--color-fg)]">{client.name}</h2>
              <ol className="mt-3 space-y-2">
                {client.steps.map((step, j) => (
                  <li key={j} className="flex gap-2.5 text-[13px] leading-relaxed text-[var(--color-fg-muted)]">
                    <span className="shrink-0 text-[var(--color-blue)]">{j + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </SpotlightCard>
          </m.div>
        ))}
      </div>

      {/* Plain-HTTP fallback for scripts/curl/agents that don't speak MCP —
          same underlying facts as the four tools above (lib/agent-resume.ts
          is the shared source for both). */}
      <m.div {...enter(0.12)} className="mt-12 border-t border-[var(--color-hairline)] pt-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-fg-subtle)]">
          {t.connect.plainHttp}
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {plainEndpoints.map((e) => (
            <a
              key={e.path}
              href={e.path}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between gap-3 rounded-lg border border-[var(--color-hairline)] px-4 py-2.5 font-mono text-[13px] text-[var(--color-fg-muted)] transition-colors hover:border-[var(--color-hairline-strong)] hover:text-[var(--color-fg)]"
            >
              <span>{e.path}</span>
              <span className="text-[11px] text-[var(--color-fg-subtle)]">{e.desc}</span>
            </a>
          ))}
        </div>
      </m.div>
    </div>
  );
}

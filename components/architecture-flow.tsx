"use client";

import { useI18n } from "@/lib/i18n";

const ARROW = "M4 12h16m-6-6 6 6-6 6";

/** Architecture of a case study, as an ordered list drawn as a diagram. */
export function ArchitectureFlow({ projectId }: { projectId: string }) {
  const { t } = useI18n();
  const flow = t.caseFlows[projectId];
  if (!flow) return null;

  return (
    <div className="@container">
      <ol aria-label={flow.alt} className="flex flex-col @2xl:flex-row">
        {flow.stages.map((stage, i) => (
          <li key={stage.name} className="flex flex-1 flex-col @2xl:flex-row">
            {i > 0 && (
              <Arrow className="mx-auto my-2 shrink-0 rotate-90 @2xl:mx-1.5 @2xl:my-auto @2xl:rotate-0" />
            )}
            <div className="panel flex-1 rounded-lg p-4">
              <p className="text-sm font-medium text-accent">{stage.name}</p>
              <ul className="mt-2.5 space-y-1.5 text-sm leading-snug text-[var(--color-fg)]">
                {stage.nodes.map((node) => (
                  <li key={node}>{node}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** One-line version for cards: stage names only. */
export function ArchitectureFlowSummary({ projectId }: { projectId: string }) {
  const { t } = useI18n();
  const flow = t.caseFlows[projectId];
  if (!flow) return null;

  return (
    <ol aria-label={flow.alt} className="flex flex-wrap items-center gap-y-1 text-[13px] text-[var(--color-fg-muted)]">
      {flow.stages.map((stage, i) => (
        <li key={stage.name} className="flex items-center">
          {i > 0 && <Arrow className="mx-2" />}
          {stage.name}
        </li>
      ))}
    </ol>
  );
}

function Arrow({ className }: { className: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`text-accent ${className}`}
      aria-hidden
    >
      <path d={ARROW} />
    </svg>
  );
}

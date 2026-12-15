"use client";

import { useState } from "react";
import { Check, Copy, AlertTriangle, CheckCircle2, FileCode2, FileText } from "lucide-react";
import { AUDIT_CASE_STUDIES } from "@/data/audits";
import { SpotlightCard } from "@/components/SpotlightCard";

type ArtifactKind = "jsonld" | "llms";
type ViewState = "before" | "after" | "split";

export function AuditComparisonExplorer({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [selectedId, setSelectedId] = useState<string>(AUDIT_CASE_STUDIES[0].id);
  const [artifact, setArtifact] = useState<ArtifactKind>("jsonld");
  const [viewState, setViewState] = useState<ViewState>("split");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const active =
    AUDIT_CASE_STUDIES.find((item) => item.id === selectedId) ??
    AUDIT_CASE_STUDIES[0];

  const beforeText =
    artifact === "jsonld" ? active.beforeJsonLd : active.beforeLlmsTxt;
  const afterText =
    artifact === "jsonld" ? active.afterJsonLd : active.afterLlmsTxt;

  async function handleCopy(label: string, content: string) {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedKey(label);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  }

  return (
    <SpotlightCard className="overflow-hidden">
      {/* Selector Bar */}
      <div className="border-b border-black/[0.06] bg-pearl-100/70 px-4 py-4 sm:px-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Fictionalized industry audit benchmarks"
          >
            {AUDIT_CASE_STUDIES.map((study) => {
              const selected = study.id === active.id;
              return (
                <button
                  key={study.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedId(study.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                    selected
                      ? "border-electric-500 bg-electric-500 text-white shadow-sm"
                      : "border-black/[0.08] bg-white text-ink-600 hover:text-ink-900"
                  }`}
                >
                  {study.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              className="inline-flex rounded-full border border-black/[0.06] bg-white p-1"
              role="group"
              aria-label="Artifact type"
            >
              <button
                type="button"
                onClick={() => setArtifact("jsonld")}
                aria-pressed={artifact === "jsonld"}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  artifact === "jsonld"
                    ? "bg-electric-50 text-electric-500"
                    : "text-ink-600 hover:text-ink-900"
                }`}
              >
                <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                JSON-LD Schema
              </button>
              <button
                type="button"
                onClick={() => setArtifact("llms")}
                aria-pressed={artifact === "llms"}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  artifact === "llms"
                    ? "bg-electric-50 text-electric-500"
                    : "text-ink-600 hover:text-ink-900"
                }`}
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                /llms.txt
              </button>
            </div>

            <div
              className="inline-flex rounded-full border border-black/[0.06] bg-white p-1"
              role="group"
              aria-label="Comparison view"
            >
              {(["before", "after", "split"] as ViewState[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setViewState(mode)}
                  aria-pressed={viewState === mode}
                  className={`rounded-full px-3 py-1 text-xs font-semibold capitalize transition-colors ${
                    viewState === mode
                      ? "bg-ink-900 text-white"
                      : "text-ink-600 hover:text-ink-900"
                  }`}
                >
                  {mode === "split" ? "Side-by-Side" : mode}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Benchmark Metadata */}
      <div className="border-b border-black/[0.06] bg-white px-4 py-4 sm:px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="rounded-full bg-electric-50 px-2.5 py-0.5 font-semibold text-electric-500">
                {active.vertical}
              </span>
              <span className="text-ink-600">{active.location}</span>
              <span className="text-ink-500">&bull;</span>
              <span className="text-ink-600">{active.platform}</span>
            </div>
            <h3 className="mt-2 font-display text-lg font-bold text-ink-900">
              {active.shortTitle}
            </h3>
            <p className="mt-1 max-w-3xl text-sm text-ink-600">
              {active.summary}
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-1.5 rounded-2xl border border-black/[0.06] bg-pearl-100 px-3.5 py-2.5 font-mono text-xs">
            <div className="flex items-center gap-2 text-amber-800">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Before: {active.metrics.beforeIssues}</span>
            </div>
            <div className="flex items-center gap-2 text-verified-text">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>After: {active.metrics.afterErrors} &middot; {active.metrics.llmsAfter}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Diff Code Panes */}
      <div
        className={`grid gap-0 ${
          viewState === "split" ? "lg:grid-cols-2 lg:divide-x lg:divide-black/[0.06]" : "grid-cols-1"
        }`}
      >
        {(viewState === "before" || viewState === "split") && (
          <div className="flex flex-col bg-pearl-100/60">
            <div className="flex items-center justify-between border-b border-black/[0.06] bg-amber-50/90 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-600" />
                <span className="font-mono text-xs font-semibold text-amber-900">
                  BEFORE &mdash; {artifact === "jsonld" ? "Broken / Missing Markup" : "GET /llms.txt (404)"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("before", beforeText)}
                className="inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-white px-2.5 py-1 text-[11px] font-semibold text-ink-900 hover:bg-pearl-100"
              >
                {copiedKey === "before" ? (
                  <>
                    <Check className="h-3 w-3 text-electric-500" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <pre className="code-scroll max-h-[420px] overflow-auto p-4 font-mono text-xs leading-relaxed text-ink-900 sm:p-5">
              <code>{beforeText}</code>
            </pre>
          </div>
        )}

        {(viewState === "after" || viewState === "split") && (
          <div className="flex flex-col bg-white">
            <div className="flex items-center justify-between border-b border-black/[0.06] bg-verified-bg/60 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-verified-text" />
                <span className="font-mono text-xs font-semibold text-verified-text">
                  AFTER &mdash;{" "}
                  {artifact === "jsonld"
                    ? "Our Verified JSON-LD"
                    : "GET /llms.txt (200 OK)"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("after", afterText)}
                className="inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-white px-2.5 py-1 text-[11px] font-semibold text-ink-900 hover:bg-pearl-100"
              >
                {copiedKey === "after" ? (
                  <>
                    <Check className="h-3 w-3 text-electric-500" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <pre className="code-scroll max-h-[420px] overflow-auto p-4 font-mono text-xs leading-relaxed text-ink-900 sm:p-5">
              <code>{afterText}</code>
            </pre>
          </div>
        )}
      </div>

      {/* Signal Breakdown Table */}
      {!compact && (
        <div className="border-t border-black/[0.06] bg-pearl-100/50 p-4 sm:p-6">
          <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-600">
            Signal-by-Signal Engineering Breakdown
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-black/[0.08] text-ink-600">
                  <th className="py-2.5 pr-4 font-semibold">Signal</th>
                  <th className="py-2.5 pr-4 font-semibold text-amber-800">Before Audit</th>
                  <th className="py-2.5 pr-4 font-semibold text-electric-500">What We Deploy</th>
                  <th className="py-2.5 font-semibold">Search Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06]">
                {active.comparisonRows.map((row) => (
                  <tr key={row.signal} className="align-top">
                    <td className="py-3.5 pr-4 font-semibold text-ink-900">
                      {row.signal}
                    </td>
                    <td className="py-3.5 pr-4 text-ink-600">{row.before}</td>
                    <td className="py-3.5 pr-4 text-ink-900">{row.after}</td>
                    <td className="py-3.5 text-ink-600">{row.impact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </SpotlightCard>
  );
}

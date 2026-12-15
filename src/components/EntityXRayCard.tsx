"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, AlertTriangle, CheckCircle2, Code2 } from "lucide-react";
import { AUDIT_CASE_STUDIES } from "@/data/audits";
import { SpotlightCard } from "@/components/SpotlightCard";

export function EntityXRayCard() {
  const [selectedId, setSelectedId] = useState<string>(AUDIT_CASE_STUDIES[0].id);
  const [phase, setPhase] = useState<"before" | "after">("after");
  const [showJson, setShowJson] = useState<boolean>(false);

  const active =
    AUDIT_CASE_STUDIES.find((item) => item.id === selectedId) ??
    AUDIT_CASE_STUDIES[0];

  const isAfter = phase === "after";
  const xray = isAfter ? active.xrayAfter : active.xrayBefore;
  const codeBlock = isAfter ? active.afterJsonLd : active.beforeJsonLd;
  const scorePct = isAfter ? 100 : 24;

  return (
    <SpotlightCard className="p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] pb-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-electric-500">
            AI Entity X-Ray
          </p>
          <p className="mt-0.5 font-display text-sm font-bold text-ink-900">
            {active.shortTitle}
          </p>
        </div>

        <div
          className="inline-flex rounded-full border border-black/[0.06] bg-pearl-100 p-1"
          role="group"
          aria-label="Entity X-Ray state"
        >
          <button
            type="button"
            onClick={() => setPhase("before")}
            aria-pressed={phase === "before"}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
              phase === "before"
                ? "bg-white text-amber-800 shadow-sm"
                : "text-ink-600 hover:text-ink-900"
            }`}
          >
            Before
          </button>
          <button
            type="button"
            onClick={() => setPhase("after")}
            aria-pressed={phase === "after"}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
              phase === "after"
                ? "bg-electric-500 text-white shadow-sm"
                : "text-ink-600 hover:text-ink-900"
            }`}
          >
            After Our Build
          </button>
        </div>
      </div>

      {/* Fictional Benchmark Tabs */}
      <div
        className="mt-4 flex flex-wrap gap-1.5"
        role="tablist"
        aria-label="Select fictional benchmark"
      >
        {AUDIT_CASE_STUDIES.map((study) => {
          const activeTab = study.id === active.id;
          return (
            <button
              key={study.id}
              type="button"
              role="tab"
              aria-selected={activeTab}
              onClick={() => setSelectedId(study.id)}
              className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
                activeTab
                  ? "border-electric-500/30 bg-electric-50 text-electric-500"
                  : "border-black/[0.06] bg-pearl-100 text-ink-600 hover:border-black/[0.14] hover:text-ink-900"
              }`}
            >
              {study.label}
            </button>
          );
        })}
      </div>

      {/* Telemetry Progress Bar */}
      <div className="mt-4 rounded-2xl border border-black/[0.05] bg-pearl-100 p-3.5">
        <div className="flex items-center justify-between font-mono text-[11px]">
          <span className="text-ink-600">Entity Integrity Score</span>
          <span
            className={`font-semibold ${
              isAfter ? "text-verified-text" : "text-amber-700"
            }`}
          >
            {scorePct}% &middot; {isAfter ? "0 Schema Errors" : "Parser Defects"}
          </span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-black/[0.08]">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              isAfter ? "bg-electric-500" : "bg-amber-500"
            }`}
            style={{ width: `${scorePct}%` }}
          />
        </div>
      </div>

      {/* Crawler Readout Grid */}
      <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
        <div className="rounded-2xl border border-black/[0.05] bg-pearl-100/70 p-3.5">
          <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-ink-500">
            Detected Entity @type
          </p>
          <p
            className={`mt-1 font-mono text-xs font-semibold ${
              isAfter ? "text-electric-500" : "text-amber-800"
            }`}
          >
            {xray.detectedType}
          </p>
        </div>

        <div className="rounded-2xl border border-black/[0.05] bg-pearl-100/70 p-3.5">
          <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-ink-500">
            Hours &amp; Location
          </p>
          <p className="mt-1 font-mono text-xs text-ink-900">
            {xray.hoursStatus}
          </p>
        </div>

        <div className="rounded-2xl border border-black/[0.05] bg-pearl-100/70 p-3.5">
          <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-ink-500">
            FAQPage Graph
          </p>
          <p className="mt-1 font-mono text-xs text-ink-900">
            {xray.faqStatus}
          </p>
        </div>

        <div className="rounded-2xl border border-black/[0.05] bg-pearl-100/70 p-3.5">
          <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-ink-500">
            /llms.txt Endpoint
          </p>
          <p
            className={`mt-1 font-mono text-xs font-semibold ${
              isAfter ? "text-verified-text" : "text-amber-800"
            }`}
          >
            {xray.llmsStatus}
          </p>
        </div>
      </div>

      {/* Verdict Bar */}
      <div
        className={`mt-3.5 flex items-center justify-between gap-3 rounded-2xl px-4 py-2.5 text-xs ${
          isAfter
            ? "bg-verified-bg text-verified-text"
            : "border border-amber-200 bg-amber-50 text-amber-900"
        }`}
      >
        <span className="inline-flex items-center gap-2 font-semibold">
          {isAfter ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          {isAfter ? active.crawlerStatusAfter : active.crawlerStatusBefore}
        </span>
        <span className="font-mono text-[11px] font-medium">
          {isAfter ? "Verified" : "Action needed"}
        </span>
      </div>

      {/* Collapsed Optional JSON-LD Drawer */}
      <div className="mt-4 border-t border-black/[0.06] pt-3.5">
        <button
          type="button"
          onClick={() => setShowJson((prev) => !prev)}
          aria-expanded={showJson}
          className="inline-flex w-full items-center justify-between rounded-xl border border-black/[0.07] bg-pearl-100 px-3.5 py-2 text-xs font-medium text-ink-900 transition-colors hover:bg-pearl-200"
        >
          <span className="inline-flex items-center gap-2 font-mono">
            <Code2 className="h-3.5 w-3.5 text-electric-500" aria-hidden="true" />
            Inspect Verified JSON-LD
          </span>
          {showJson ? (
            <ChevronUp className="h-4 w-4 text-ink-600" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4 text-ink-600" aria-hidden="true" />
          )}
        </button>

        {showJson && (
          <pre className="code-scroll mt-3 max-h-60 overflow-auto rounded-2xl border border-black/[0.08] bg-pearl-100 p-4 font-mono text-[11px] leading-relaxed text-ink-900">
            <code>{codeBlock}</code>
          </pre>
        )}
      </div>
    </SpotlightCard>
  );
}

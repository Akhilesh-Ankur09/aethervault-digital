"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckSquare, Square, ArrowRight, ShieldAlert, ShieldCheck } from "lucide-react";
import { SpotlightCard } from "@/components/SpotlightCard";

interface ChecklistItem {
  id: string;
  label: string;
  detail: string;
}

const CHECKS: ChecklistItem[] = [
  {
    id: "subtype",
    label: "Exact Schema.org trade subtype (never generic LocalBusiness or Product)",
    detail:
      "Explicit Dentist, Plumber, LegalService, or HomeAndConstructionBusiness node with a canonical @id.",
  },
  {
    id: "llms",
    label: "Root /llms.txt returns HTTP 200 with verified services and hours",
    detail:
      "Gives LLM crawlers a clean sub-2KB summary without parsing bloated theme scripts.",
  },
  {
    id: "faq",
    label: "FAQPage JSON-LD encodes real client questions and policies",
    detail:
      "Surfaces insurance, consultation, and project process Q&As in structured answer blocks.",
  },
  {
    id: "hours",
    label: "Valid OpeningHoursSpecification & PostalAddress with zero syntax errors",
    detail:
      "Eliminates trailing-comma openingHours strings and missing areaServed definitions.",
  },
  {
    id: "providers",
    label: "Named clinicians, attorneys, or licensed principals linked in schema",
    detail:
      "Connects Person credentials directly to your OfferCatalog services.",
  },
  {
    id: "speed",
    label: "Mobile Largest Contentful Paint (LCP) loads under 2.0 seconds",
    detail:
      "Removes render-blocking scripts and layout shifts that stall mobile visitors.",
  },
];

export function ReadinessChecklist() {
  const [checkedIds, setCheckedIds] = useState<string[]>(["hours"]);

  function toggle(id: string) {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const passed = checkedIds.length;
  const total = CHECKS.length;
  const pct = Math.round((passed / total) * 100);

  const status =
    passed <= 2
      ? {
          title: "High AI-Exclusion Risk",
          tone: "border-amber-200 bg-amber-50 text-amber-950",
          advice:
            "Search crawlers likely skip or misclassify your business. Request our free 2-Point Diagnostic Snapshot so we can pinpoint the exact gaps.",
        }
      : passed <= 4
      ? {
          title: "Incomplete Entity Graph",
          tone: "border-black/[0.06] bg-pearl-100 text-ink-900",
          advice:
            "Core pieces exist, but missing FAQPage, /llms.txt, or trade subtypes leave local queries exposed. Our $199 implementation closes these in 48 hours.",
        }
      : {
          title: "Strong Technical Baseline",
          tone: "border-emerald-200 bg-verified-bg text-verified-text",
          advice:
            "Your domain checks most boxes. Send your URL for a free verification check to confirm zero Schema.org parser warnings.",
        };

  return (
    <SpotlightCard className="p-6 sm:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-xl">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-electric-500">
            6-Point Technical Self-Audit
          </span>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
            How readable is your current site?
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-600">
            Check the signals our team verifies on every live website audit.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-black/[0.06] bg-pearl-100 px-5 py-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
              Readiness Score
            </p>
            <p className="mt-0.5 font-display text-3xl font-bold tracking-tight text-electric-500">
              {pct}%
            </p>
          </div>
          <div className="h-10 w-px bg-black/[0.08]" />
          <div className="text-xs text-ink-600">
            <p className="font-semibold text-ink-900">
              {passed} of {total} verified
            </p>
            <p className="text-ink-500">Entity &amp; speed baseline</p>
          </div>
        </div>
      </div>

      {/* Visual Progress Bar */}
      <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-pearl-200">
        <div
          className="h-full rounded-full bg-electric-500 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {CHECKS.map((item) => {
          const isChecked = checkedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              aria-pressed={isChecked}
              className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
                isChecked
                  ? "border-electric-500/40 bg-electric-50/60"
                  : "border-black/[0.06] bg-pearl-100/70 hover:border-black/[0.14] hover:bg-pearl-100"
              }`}
            >
              {isChecked ? (
                <CheckSquare
                  className="mt-0.5 h-5 w-5 shrink-0 text-electric-500"
                  aria-hidden="true"
                />
              ) : (
                <Square
                  className="mt-0.5 h-5 w-5 shrink-0 text-ink-500"
                  aria-hidden="true"
                />
              )}
              <div>
                <p className="text-sm font-semibold text-ink-900">
                  {item.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-600">
                  {item.detail}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div
        className={`mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border p-4 sm:flex-row sm:items-center ${status.tone}`}
      >
        <div className="flex items-start gap-3">
          {passed >= 5 ? (
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          ) : (
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
          )}
          <div>
            <p className="text-sm font-semibold">{status.title}</p>
            <p className="mt-0.5 text-xs leading-relaxed opacity-85">
              {status.advice}
            </p>
          </div>
        </div>
        <Link
          href="/contact?tier=diagnostic"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-electric-500 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-electric-600"
        >
          Request Free Snapshot
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </SpotlightCard>
  );
}

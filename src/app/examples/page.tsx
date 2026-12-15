import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { AuditComparisonExplorer } from "@/components/AuditComparisonExplorer";
import { ReadinessChecklist } from "@/components/ReadinessChecklist";
import { SpotlightCard } from "@/components/SpotlightCard";

export const metadata: Metadata = {
  title: "Audit Benchmarks",
  description:
    "Interactive Before and After JSON-LD and /llms.txt benchmarks across fictionalized entities plus a 6-point AI-readiness self-audit checklist.",
  alternates: {
    canonical: "/examples",
  },
};

export default function ExamplesPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-5 py-10 sm:px-6 sm:py-14 lg:px-8">
      <SpotlightCard className="p-7 sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-verified-bg px-3 py-1 font-mono text-[11px] font-semibold text-verified-text">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Fictionalized Technical Benchmarks &middot; Zero Invented Reviews
        </div>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-[-0.035em] text-ink-900 sm:text-5xl">
          Before &amp; After: JSON-LD and{" "}
          <code className="font-mono text-3xl text-electric-500 sm:text-4xl">
            /llms.txt
          </code>{" "}
          engineering
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-600 sm:text-lg">
          Inspect the exact markup and crawler defects our engineering team
          resolves across local and regional service websites&mdash;paired
          side-by-side with the 0-error JSON-LD and{" "}
          <code className="font-mono text-sm text-ink-900">/llms.txt</code>{" "}
          endpoints we deploy.
        </p>
      </SpotlightCard>

      <section aria-label="Interactive JSON-LD and llms.txt benchmarks">
        <AuditComparisonExplorer />
      </section>

      <section aria-label="6-point AI readiness checklist">
        <ReadinessChecklist />
      </section>

      <SpotlightCard className="p-7 sm:p-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-ink-900">
              Want us to audit your live domain?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">
              Request our Free Diagnostic Snapshot. We audit your live
              Schema.org markup and root{" "}
              <code className="font-mono text-xs text-ink-900">/llms.txt</code>{" "}
              status and send back a clear 2-point gap report.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/contact?tier=diagnostic"
              className="inline-flex items-center gap-2 rounded-full bg-electric-500 px-5 py-3 text-sm font-semibold text-white hover:bg-electric-600"
            >
              Request Free Snapshot
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center rounded-full border border-black/[0.08] bg-pearl-100 px-5 py-3 text-sm font-semibold text-ink-900 hover:bg-pearl-200"
            >
              Compare Pricing Tiers
            </Link>
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
}

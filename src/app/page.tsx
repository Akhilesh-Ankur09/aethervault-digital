import Link from "next/link";
import { ArrowRight, Code2, Zap, ShieldCheck, CheckCircle2 } from "lucide-react";
import { EntityXRayCard } from "@/components/EntityXRayCard";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { SpotlightCard } from "@/components/SpotlightCard";

const SPRINT_TILES = [
  {
    step: "01",
    icon: Code2,
    title: "Custom JSON-LD Architecture",
    metric: "0 Schema Errors",
    progress: 100,
    description:
      "We audit your live markup and hand-author complete @graph Schema.org entities verified against your published pages.",
  },
  {
    step: "02",
    icon: Zap,
    title: "48-Hour Zero-Downtime Deploy",
    metric: "48h Turnaround",
    progress: 92,
    description:
      "We deploy clean JSON-LD and /llms.txt onto WordPress, Webflow, Squarespace, Wix, or Next.js without disrupting your design.",
  },
  {
    step: "03",
    icon: ShieldCheck,
    title: "Verify Live First, Pay Second",
    metric: "100% Live Proof",
    progress: 100,
    description:
      "You confirm 0-error Schema.org validation and live /llms.txt output on your own domain before paying our $199 flat fee.",
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-5 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* (a) Hero + Interactive AI Entity X-Ray Bento Grid */}
      <section className="grid items-center gap-6 lg:grid-cols-12">
        <SpotlightCard className="p-7 sm:p-10 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-pearl-100 px-3 py-1 font-mono text-[11px] font-semibold text-electric-500">
            <span className="h-1.5 w-1.5 rounded-full bg-electric-500" />
            WORLDWIDE AI-SEARCH ENGINEERING
          </div>

          <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.035em] text-ink-900 sm:text-5xl lg:leading-[1.06]">
            We make local businesses unmistakable to{" "}
            <span className="text-electric-500">AI search.</span>
          </h1>

          <p className="mt-5 text-base leading-relaxed text-ink-600 sm:text-lg">
            We audit, engineer, and deploy 0-error Schema.org JSON-LD, root{" "}
            <code className="rounded-md bg-pearl-100 px-1.5 py-0.5 font-mono text-sm font-medium text-ink-900">
              /llms.txt
            </code>{" "}
            endpoints, and sub-2s websites for local and regional service
            businesses worldwide.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/contact?tier=diagnostic"
              className="inline-flex items-center gap-2 rounded-full bg-electric-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-electric-600"
            >
              Request Free 2-Point Snapshot
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/examples"
              className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-pearl-100 px-5 py-3 text-sm font-semibold text-ink-900 transition-colors hover:bg-pearl-200"
            >
              Inspect Audit Benchmarks
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-black/[0.06] pt-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-verified-bg px-3 py-1 font-mono text-[11px] font-semibold text-verified-text">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              0-Error Schema Validation
            </span>
            <span className="font-mono text-xs text-ink-600">
              North America &middot; UK &middot; EU &middot; AU &middot; UAE &middot; USD
            </span>
          </div>
        </SpotlightCard>

        <div className="lg:col-span-6">
          <EntityXRayCard />
        </div>
      </section>

      {/* (b) Interactive Data-Flow Architecture Diagram */}
      <section aria-label="Architecture pipeline">
        <ArchitectureDiagram />
      </section>

      {/* (c) 3-Tile Engineering Sprint Bento Row */}
      <section aria-label="Engineering sprint workflow">
        <div className="grid gap-6 md:grid-cols-3">
          {SPRINT_TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <SpotlightCard key={tile.step} className="flex flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-electric-50 text-electric-500">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-pearl-100 px-3 py-1 font-mono text-[11px] font-semibold text-ink-600">
                    {tile.step} {"//"} {tile.metric}
                  </span>
                </div>

                <h2 className="mt-5 font-display text-xl font-bold tracking-tight text-ink-900">
                  {tile.title}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-600">
                  {tile.description}
                </p>

                <div className="mt-5 border-t border-black/[0.06] pt-4">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-pearl-200">
                    <div
                      className="h-full rounded-full bg-electric-500"
                      style={{ width: `${tile.progress}%` }}
                    />
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      {/* (d) Compact Benchmarks & Pricing Preview Bento Strip + Principal Sign-off */}
      <section className="grid gap-6 lg:grid-cols-12">
        <SpotlightCard className="flex flex-col justify-between p-7 lg:col-span-4">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-electric-500">
              Fictionalized Benchmarks
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink-900">
              JSON-LD &amp; /llms.txt Diffs
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
              Inspect side-by-side schema repairs and our 6-point AI-readiness
              checklist across 4 clean industry benchmarks.
            </p>
          </div>
          <Link
            href="/examples"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-500 hover:text-electric-600"
          >
            Open Audit Benchmarks
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </SpotlightCard>

        <SpotlightCard className="flex flex-col justify-between p-7 lg:col-span-4">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-electric-500">
              Transparent USD Pricing
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink-900">
              $0 &middot; $199 &middot; $450+
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
              Start with a Free 2-Point Snapshot, deploy 0-error Schema +
              /llms.txt for $199, or rebuild your site from $450+.
            </p>
          </div>
          <Link
            href="/services"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-500 hover:text-electric-600"
          >
            View Services &amp; Pricing
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </SpotlightCard>

        <SpotlightCard className="flex flex-col justify-between bg-pearl-200/70 p-7 lg:col-span-4">
          <div>
            <span className="inline-flex items-center rounded-full bg-verified-bg px-2.5 py-0.5 font-mono text-[11px] font-semibold text-verified-text">
              Principal-Led Execution
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink-900">
              Akhilesh Ankur
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">
              Our engineering team builds and verifies every entity graph
              directly—zero automated guessers or outsourced templates.
            </p>
          </div>
          <Link
            href="/contact?tier=diagnostic"
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-ink-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-black"
          >
            Request Free Audit
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </SpotlightCard>
      </section>
    </div>
  );
}

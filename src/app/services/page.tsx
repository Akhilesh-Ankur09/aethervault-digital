import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PricingTiers } from "@/components/PricingTiers";
import { SpotlightCard } from "@/components/SpotlightCard";
import { AGENCY_FAQS } from "@/data/site";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Worldwide fixed-scope pricing in USD: Diagnostic Snapshot ($0 Free), Schema & llms.txt Implementation ($199 One-Time), and Full AI-Ready Website Rebuild ($450+ One-Time).",
  alternates: {
    canonical: "/services",
  },
};

const PLATFORMS = [
  { name: "WordPress", note: "Header injection & /llms.txt route" },
  { name: "Webflow", note: "Custom head JSON-LD & root asset" },
  { name: "Squarespace", note: "Code injection & clean schema cleanup" },
  { name: "Wix", note: "Custom structured data & meta hygiene" },
  { name: "Shopify", note: "Theme liquid JSON-LD override" },
  { name: "Next.js / Vercel", note: "Native App Router metadata & /llms.txt" },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-5 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Header Bento Card */}
      <SpotlightCard className="p-7 sm:p-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-electric-500">
              Services &amp; Pricing &middot; Worldwide in USD
            </span>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.035em] text-ink-900 sm:text-5xl">
              Fixed-scope engineering. Transparent USD pricing.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-600 sm:text-lg">
              We serve local and regional service businesses across North
              America, the UK, Europe, Australia, the UAE, and beyond—with
              predictable one-time pricing and zero ongoing retainers.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-verified-bg px-3.5 py-1.5 font-mono text-xs font-semibold text-verified-text">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Verify Live First, Pay Second ($199)
          </span>
        </div>
      </SpotlightCard>

      {/* Full 3-Tier Bento Pricing */}
      <section aria-label="Pricing tiers">
        <PricingTiers />
      </section>

      {/* Platform Compatibility Bento Grid */}
      <SpotlightCard className="p-7 sm:p-9">
        <div className="flex flex-col justify-between gap-4 border-b border-black/[0.06] pb-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-electric-500">
              Zero-Downtime Deployment
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
              Supported CMS &amp; codebase platforms
            </h2>
          </div>
          <span className="font-mono text-xs text-ink-600">
            Visual layout untouched on $199 sprints
          </span>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PLATFORMS.map((platform) => (
            <div
              key={platform.name}
              className="rounded-2xl border border-black/[0.06] bg-pearl-100 p-4"
            >
              <p className="font-display text-base font-bold text-ink-900">
                {platform.name}
              </p>
              <p className="mt-1 text-xs text-ink-600">{platform.note}</p>
            </div>
          ))}
        </div>
      </SpotlightCard>

      {/* FAQ Accordion Bento Card */}
      <SpotlightCard className="p-7 sm:p-9">
        <div className="max-w-2xl">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-electric-500">
            Straight Answers
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
            Frequently asked questions
          </h2>
        </div>

        <div className="mt-6 space-y-3">
          {AGENCY_FAQS.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-black/[0.06] bg-pearl-100/80 px-5 py-4"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-semibold text-ink-900 sm:text-base">
                <span>{faq.question}</span>
                <span className="font-mono text-xl font-normal text-electric-500 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-black/[0.06] bg-pearl-100 p-6">
          <div>
            <p className="font-display text-lg font-bold text-ink-900">
              Start with our Free 2-Point Diagnostic Snapshot
            </p>
            <p className="mt-1 text-sm text-ink-600">
              We inspect your live JSON-LD and{" "}
              <code className="font-mono text-xs text-ink-900">/llms.txt</code>{" "}
              at zero cost before you spend a dollar.
            </p>
          </div>
          <Link
            href="/contact?tier=diagnostic"
            className="inline-flex items-center gap-2 rounded-full bg-electric-500 px-5 py-3 text-sm font-semibold text-white hover:bg-electric-600"
          >
            Request Free Snapshot
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </SpotlightCard>
    </div>
  );
}

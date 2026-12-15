import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { PRICING_TIERS } from "@/data/site";
import { SpotlightCard } from "@/components/SpotlightCard";

export function PricingTiers() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {PRICING_TIERS.map((tier) => {
        const isFeatured = Boolean(tier.highlighted);
        return (
          <SpotlightCard
            key={tier.id}
            id={tier.id}
            className={`flex flex-col p-7 ${
              isFeatured ? "ring-2 ring-electric-500/25" : ""
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`inline-flex rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${
                  isFeatured
                    ? "bg-electric-50 text-electric-500"
                    : "bg-pearl-100 text-ink-600"
                }`}
              >
                {tier.badge}
              </span>
              <span className="font-mono text-[11px] text-ink-500">
                {tier.turnaround}
              </span>
            </div>

            <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-ink-900">
              {tier.name}
            </h3>

            <div className="mt-4 flex items-baseline gap-2.5">
              <span className="font-display text-4xl font-bold tracking-tight text-ink-900">
                {tier.price}
              </span>
              <span className="font-mono text-xs text-ink-600">
                {tier.billing}
              </span>
            </div>

            {isFeatured && (
              <span className="mt-3 inline-flex w-fit items-center rounded-full bg-verified-bg px-3 py-1 font-mono text-[11px] font-semibold text-verified-text">
                Verify Live First, Pay Second
              </span>
            )}

            <p className="mt-4 text-sm leading-relaxed text-ink-600">
              {tier.summary}
            </p>

            <ul className="mt-6 flex-1 space-y-3 border-t border-black/[0.06] pt-6">
              {tier.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm">
                  <Check
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      isFeatured ? "text-electric-500" : "text-ink-600"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-ink-900">{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 rounded-2xl border border-black/[0.05] bg-pearl-100 px-3.5 py-2.5 text-xs leading-relaxed text-ink-600">
              <strong className="text-ink-900">Best fit:</strong> {tier.idealFor}
            </p>

            <Link
              href={tier.ctaHref}
              className={`mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
                isFeatured
                  ? "bg-electric-500 text-white hover:bg-electric-600"
                  : "bg-ink-900 text-white hover:bg-black"
              }`}
            >
              {tier.ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </SpotlightCard>
        );
      })}
    </div>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, Clock, ShieldCheck, CheckCircle2 } from "lucide-react";
import { DiagnosticForm } from "@/components/DiagnosticForm";
import { SpotlightCard } from "@/components/SpotlightCard";
import { CONTACT_EMAIL } from "@/data/site";

export const metadata: Metadata = {
  title: "Request Audit",
  description:
    "Request a Free 2-Point Diagnostic Snapshot ($0), $199 Schema & llms.txt Implementation (verify live first, pay second), or $450+ Full AI-Ready Website Rebuild.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-5 py-10 sm:px-6 sm:py-14 lg:px-8">
      <SpotlightCard className="p-7 sm:p-10">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-electric-500">
          Request Audit &middot; Worldwide Intake
        </span>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-[-0.035em] text-ink-900 sm:text-5xl">
          Request your 2-Point Diagnostic Snapshot
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-600 sm:text-lg">
          Share your website URL. Our engineering team audits your live
          Schema.org markup and{" "}
          <code className="font-mono text-sm text-ink-900">/llms.txt</code>{" "}
          visibility and replies within 24 hours.
        </p>
      </SpotlightCard>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Suspense
            fallback={
              <SpotlightCard className="p-8 text-sm text-ink-600">
                Loading diagnostic request form...
              </SpotlightCard>
            }
          >
            <DiagnosticForm />
          </Suspense>
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <SpotlightCard className="p-6">
            <span className="inline-flex rounded-full bg-verified-bg px-3 py-1 font-mono text-[11px] font-semibold text-verified-text">
              Verify-First Guarantee
            </span>
            <h2 className="mt-3 font-display text-xl font-bold text-ink-900">
              How our intake works
            </h2>
            <ul className="mt-4 space-y-4 text-sm text-ink-600">
              <li className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-electric-500"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-ink-900">24-hour snapshot:</strong> We
                  inspect your live domain manually against Schema.org and
                  crawler standards.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-electric-500"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-ink-900">48-hour deploy:</strong> On
                  the $199 USD tier, we write, validate, and ship your JSON-LD
                  and <code className="font-mono text-xs">/llms.txt</code>{" "}
                  within 48 hours.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-verified-text"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-ink-900">Verify live first, pay second:</strong>{" "}
                  Confirm 0 Schema.org errors live on your domain before
                  settling the invoice.
                </span>
              </li>
            </ul>
          </SpotlightCard>

          <SpotlightCard className="bg-pearl-200/70 p-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-electric-500">
              Direct Engineering Inbox
            </p>
            <p className="mt-2 text-sm text-ink-600">
              Prefer sending your URL directly from your email client?
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Free%202-Point%20Diagnostic%20Request`}
              className="mt-4 inline-flex items-center gap-2 font-mono text-xs font-semibold text-electric-500 hover:underline"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {CONTACT_EMAIL}
            </a>
          </SpotlightCard>
        </aside>
      </div>
    </div>
  );
}

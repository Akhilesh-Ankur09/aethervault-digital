"use client";

import { useEffect, useState, FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Mail, Copy, Check, ArrowRight } from "lucide-react";
import { CONTACT_EMAIL } from "@/data/site";
import { SpotlightCard } from "@/components/SpotlightCard";

const TIER_MAP: Record<string, string> = {
  diagnostic: "Diagnostic Snapshot — $0 (Free)",
  implementation: "Schema & llms.txt Implementation — $199 (One-Time)",
  rebuild: "Full AI-Ready Website Rebuild — $450+ (One-Time)",
};

export function DiagnosticForm() {
  const searchParams = useSearchParams();
  const initialTierParam = searchParams.get("tier") ?? "diagnostic";

  const [businessName, setBusinessName] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [email, setEmail] = useState("");
  const [vertical, setVertical] = useState("Medical / Dental / Aesthetic Clinic");
  const [platform, setPlatform] = useState("WordPress");
  const [tier, setTier] = useState(
    TIER_MAP[initialTierParam] ?? TIER_MAP.diagnostic
  );
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedBrief, setSubmittedBrief] = useState<{
    summary: string;
    mailtoUrl: string;
    persisted: boolean;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const param = searchParams.get("tier");
    if (param && TIER_MAP[param]) {
      setTier(TIER_MAP[param]);
    }
  }, [searchParams]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

    if (!businessName.trim() || !websiteUrl.trim() || !email.trim()) {
      setErrorMsg("Please enter your business name, website URL, and work email.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/audit-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName: businessName.trim(),
          websiteUrl: websiteUrl.trim(),
          email: email.trim(),
          vertical,
          platform,
          tier,
          notes: notes.trim(),
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        summary?: string;
        mailtoUrl?: string;
        persisted?: boolean;
      };

      if (!response.ok || !data.ok || !data.summary || !data.mailtoUrl) {
        setErrorMsg(
          data.error ?? "Unable to prepare your request. Please email us directly."
        );
        return;
      }

      setSubmittedBrief({
        summary: data.summary,
        mailtoUrl: data.mailtoUrl,
        persisted: Boolean(data.persisted),
      });
    } catch {
      const fallbackBody = encodeURIComponent(
        `Business: ${businessName}\nWebsite: ${websiteUrl}\nVertical: ${vertical}\nPlatform: ${platform}\nTier: ${tier}\nEmail: ${email}\nNotes: ${notes}`
      );
      setSubmittedBrief({
        summary: `Business: ${businessName}\nWebsite: ${websiteUrl}\nVertical: ${vertical}\nPlatform: ${platform}\nTier: ${tier}\nEmail: ${email}\nNotes: ${notes || "None"}`,
        mailtoUrl: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
          `AetherVault Request: ${businessName} (${tier})`
        )}&body=${fallbackBody}`,
        persisted: false,
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function copySummary() {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(submittedBrief.summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  if (submittedBrief) {
    return (
      <SpotlightCard className="p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-verified-text" />
          <div>
            <h3 className="font-display text-2xl font-bold text-ink-900">
              Audit brief prepared
            </h3>
            <p className="mt-1 text-sm text-ink-600">
              {submittedBrief.persisted
                ? "We received your domain and queued it for engineering review. Our team will inspect your live markup and /llms.txt within 24 hours."
                : "Send your prepared brief via your email client or copy it below so our engineering team can begin your live audit."}
            </p>
          </div>
        </div>

        <pre className="mt-5 overflow-x-auto rounded-2xl border border-black/[0.06] bg-pearl-100 p-4 font-mono text-xs leading-relaxed text-ink-900">
          <code>{submittedBrief.summary}</code>
        </pre>

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={submittedBrief.mailtoUrl}
            className="inline-flex items-center gap-2 rounded-full bg-electric-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-electric-600"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Send via Email Client
          </a>
          <button
            type="button"
            onClick={copySummary}
            className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-pearl-100 px-4 py-3 text-sm font-semibold text-ink-900 hover:bg-pearl-200"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-electric-500" />
                Brief Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Brief
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => setSubmittedBrief(null)}
            className="inline-flex items-center rounded-full px-4 py-3 text-sm font-medium text-ink-600 hover:text-ink-900"
          >
            Edit Details
          </button>
        </div>
      </SpotlightCard>
    );
  }

  return (
    <SpotlightCard className="p-6 sm:p-8">
      <form onSubmit={handleSubmit} noValidate>
        <div className="border-b border-black/[0.06] pb-5">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-electric-500">
            Direct Engineering Intake
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-ink-900">
            Request your audit or implementation
          </h2>
          <p className="mt-1 text-sm text-ink-600">
            Our team reviews your live domain manually and responds within 24
            hours. Worldwide service, priced in USD.
          </p>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
          >
            {errorMsg}
          </div>
        )}

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="businessName"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-600"
            >
              Business or Practice Name *
            </label>
            <input
              id="businessName"
              name="businessName"
              type="text"
              required
              placeholder="e.g., Harborview Dental Group"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="mt-2 w-full rounded-xl border border-black/[0.1] bg-pearl-100/80 px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-500 focus:border-electric-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric-500/20"
            />
          </div>

          <div>
            <label
              htmlFor="websiteUrl"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-600"
            >
              Live Website URL *
            </label>
            <input
              id="websiteUrl"
              name="websiteUrl"
              type="url"
              required
              placeholder="https://harborview-dental.example"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
              className="mt-2 w-full rounded-xl border border-black/[0.1] bg-pearl-100/80 px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-500 focus:border-electric-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric-500/20"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-600"
            >
              Work Email *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="owner@yourcompany.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-xl border border-black/[0.1] bg-pearl-100/80 px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-500 focus:border-electric-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric-500/20"
            />
          </div>

          <div>
            <label
              htmlFor="vertical"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-600"
            >
              Industry Vertical
            </label>
            <select
              id="vertical"
              name="vertical"
              value={vertical}
              onChange={(e) => setVertical(e.target.value)}
              className="mt-2 w-full rounded-xl border border-black/[0.1] bg-pearl-100/80 px-3.5 py-2.5 text-sm text-ink-900 focus:border-electric-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric-500/20"
            >
              <option value="Medical / Dental / Aesthetic Clinic">
                Medical / Dental / Aesthetic Clinic
              </option>
              <option value="Legal Services / Law Firm">
                Legal Services / Law Firm
              </option>
              <option value="Home Remodeling / Design-Build">
                Home Remodeling / Design-Build
              </option>
              <option value="Mechanical / Plumbing / HVAC">
                Mechanical / Plumbing / HVAC
              </option>
              <option value="Other Local or Regional Business">
                Other Local or Regional Business
              </option>
            </select>
          </div>

          <div>
            <label
              htmlFor="tier"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-600"
            >
              Engagement Scope (USD)
            </label>
            <select
              id="tier"
              name="tier"
              value={tier}
              onChange={(e) => setTier(e.target.value)}
              className="mt-2 w-full rounded-xl border border-black/[0.1] bg-pearl-100/80 px-3.5 py-2.5 text-sm text-ink-900 focus:border-electric-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric-500/20"
            >
              {Object.values(TIER_MAP).map((label) => (
                <option key={label} value={label}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="platform"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-600"
            >
              Current Website Platform
            </label>
            <select
              id="platform"
              name="platform"
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="mt-2 w-full rounded-xl border border-black/[0.1] bg-pearl-100/80 px-3.5 py-2.5 text-sm text-ink-900 focus:border-electric-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric-500/20"
            >
              <option value="WordPress">WordPress</option>
              <option value="Webflow">Webflow</option>
              <option value="Squarespace">Squarespace</option>
              <option value="Wix">Wix</option>
              <option value="Shopify">Shopify</option>
              <option value="Next.js / Custom Code">Next.js / Custom Code</option>
              <option value="Not sure">Not sure</option>
            </select>
          </div>
        </div>

        <div className="mt-5">
          <label
            htmlFor="notes"
            className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-600"
          >
            Region, Priority Services, or Notes (Optional)
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={3}
            placeholder="e.g., Operating across Manchester UK / Sydney / Toronto, or replacing a slow legacy site."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="mt-2 w-full rounded-xl border border-black/[0.1] bg-pearl-100/80 px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-500 focus:border-electric-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric-500/20"
          />
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-600">
            Direct response from{" "}
            <span className="font-mono font-medium text-ink-900">
              {CONTACT_EMAIL}
            </span>{" "}
            within 24 hours.
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-full bg-electric-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-electric-600 disabled:opacity-60"
          >
            {submitting ? "Preparing Brief..." : "Submit Audit Request"}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </SpotlightCard>
  );
}

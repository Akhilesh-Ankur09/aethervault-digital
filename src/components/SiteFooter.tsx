import Link from "next/link";
import { CONTACT_EMAIL, NAV_ITEMS } from "@/data/site";
import { BrandMark } from "@/components/BrandMark";

export function SiteFooter() {
  return (
    <footer className="border-t border-black/[0.06] bg-pearl-200 text-ink-600">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark className="h-9 w-9" />
              <div>
                <p className="font-display text-sm tracking-tight">
                  <span className="font-bold text-[#1D1D1F]">AetherVault</span>{" "}
                  <span className="font-semibold text-[#0071E3]">Digital</span>
                </p>
                <p className="text-xs text-ink-600">
                  Worldwide AI-Search Entity &amp; Performance Studio
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-600">
              We engineer 0-error Schema.org JSON-LD, root /llms.txt endpoints,
              and sub-2s websites for local and regional service businesses
              across North America, UK, Europe, Australia, UAE, and beyond.
            </p>
            <p className="mt-4 font-mono text-xs text-ink-600">
              Principal Engineer: Akhilesh Ankur &middot;{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-electric-500 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-500">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-900 transition-colors hover:text-electric-500"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-500">
              Machine-Readable Endpoints
            </p>
            <p className="mt-3 text-xs leading-relaxed text-ink-600">
              We dogfood our own standard (<code className="font-mono">areaServed: Worldwide</code>):
            </p>
            <ul className="mt-3 space-y-2 font-mono text-xs">
              <li>
                <a
                  href="/llms.txt"
                  className="font-medium text-electric-500 underline decoration-electric-500/30 underline-offset-4 hover:text-electric-600"
                >
                  /llms.txt
                </a>{" "}
                <span className="text-ink-500">&mdash; Root entity brief</span>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  className="text-ink-900 underline decoration-black/20 underline-offset-4 hover:text-electric-500"
                >
                  /sitemap.xml
                </a>{" "}
                <span className="text-ink-500">&mdash; Route index</span>
              </li>
              <li>
                <a
                  href="/robots.txt"
                  className="text-ink-900 underline decoration-black/20 underline-offset-4 hover:text-electric-500"
                >
                  /robots.txt
                </a>{" "}
                <span className="text-ink-500">&mdash; Crawler policy</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-black/[0.06] pt-6 text-xs text-ink-500 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} AetherVault Digital. Priced in
            USD. Validated ProfessionalService &amp; FAQPage JSON-LD in head.
          </p>
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/Akhilesh-Ankur09"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink-900"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/akhilesh-ankur-3354712aa"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink-900"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

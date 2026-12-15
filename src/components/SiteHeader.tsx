"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS } from "@/data/site";
import { BrandMark } from "@/components/BrandMark";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-pearl-100/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-xl text-ink-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-500"
          onClick={() => setMobileOpen(false)}
        >
          <BrandMark className="h-9 w-9 transition-transform duration-200 group-hover:scale-[1.04]" />
          <span className="font-display text-sm tracking-tight sm:text-base">
            <span className="font-bold text-[#1D1D1F]">AetherVault</span>{" "}
            <span className="font-semibold text-[#0071E3]">Digital</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-white text-ink-900 shadow-sm ring-1 ring-black/[0.06]"
                    : "text-ink-600 hover:bg-black/[0.04] hover:text-ink-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/contact?tier=diagnostic"
            className="inline-flex items-center gap-1.5 rounded-full bg-electric-500 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-electric-600"
          >
            Free 2-Point Audit
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-xl border border-black/[0.08] bg-white p-2 text-ink-900 md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-black/[0.06] bg-white px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                    isActive
                      ? "bg-pearl-100 text-ink-900"
                      : "text-ink-600 hover:bg-pearl-100/60 hover:text-ink-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact?tier=diagnostic"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-full bg-electric-500 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Request Free 2-Point Snapshot
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

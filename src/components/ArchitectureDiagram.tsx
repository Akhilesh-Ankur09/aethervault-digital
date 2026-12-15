"use client";

import { useState } from "react";
import { SpotlightCard } from "@/components/SpotlightCard";
import { TradeIcon } from "@/components/TradeIcons";

interface PipelineStage {
  id: "source" | "engineering" | "citations";
  step: string;
  title: string;
  subtitle: string;
  metricLabel: string;
  metricValue: string;
  progress: number;
  bullets: string[];
}

const STAGES: PipelineStage[] = [
  {
    id: "source",
    step: "INPUT // 01",
    title: "Your Website",
    subtitle: "WordPress, Webflow, Squarespace, Wix, or Custom",
    metricLabel: "Typical Unoptimized Readability",
    metricValue: "28 / 100",
    progress: 28,
    bullets: [
      "Generic LocalBusiness or misclassified Product tags",
      "Missing or malformed OpeningHours & FAQPage blocks",
      "HTTP 404 on /llms.txt across heavy DOM pages",
    ],
  },
  {
    id: "engineering",
    step: "PROCESS // 02",
    title: "AetherVault Engineering",
    subtitle: "Custom JSON-LD + /llms.txt + Speed Optimization",
    metricLabel: "Schema.org Validation Score",
    metricValue: "0 Errors",
    progress: 100,
    bullets: [
      "We author multi-node @graph JSON-LD from verified site facts",
      "We deploy a clean root /llms.txt summary in < 2 KB",
      "We eliminate render-blocking bloat for sub-2s mobile loads",
    ],
  },
  {
    id: "citations",
    step: "OUTPUT // 03",
    title: "AI Search Citations",
    subtitle: "Google AI Overviews, ChatGPT & Perplexity",
    metricLabel: "Entity Verification Readiness",
    metricValue: "100%",
    progress: 100,
    bullets: [
      "Exact trade subtype, hours, and service area resolved cleanly",
      "Verified FAQs and credentials ready to quote accurately",
      "Consistent indexing across North America, UK, EU, AU & UAE",
    ],
  },
];

const TRADE_BADGES: Array<{
  key: "plumbing" | "dental" | "legal" | "aesthetics" | "design-build";
  label: string;
  schema: string;
}> = [
  { key: "plumbing", label: "Plumbing & HVAC", schema: "Plumber / HVACBusiness" },
  { key: "dental", label: "Dental & Medical", schema: "Dentist / MedicalBusiness" },
  { key: "legal", label: "Law Firms", schema: "LegalService / Attorney" },
  { key: "aesthetics", label: "Aesthetic Clinics", schema: "HealthAndBeautyBusiness" },
  { key: "design-build", label: "Design-Build", schema: "GeneralContractor" },
];

export function ArchitectureDiagram() {
  const [activeId, setActiveId] = useState<PipelineStage["id"]>("engineering");
  const activeStage = STAGES.find((s) => s.id === activeId) ?? STAGES[1];

  return (
    <SpotlightCard className="p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-black/[0.06] pb-6 lg:flex-row lg:items-end">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-electric-500">
            Interactive Data-Flow Architecture
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.03em] text-ink-900 sm:text-3xl">
            How we turn fragmented sites into verified AI entities
          </h2>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-verified-bg px-3 py-1 font-mono text-[11px] font-semibold text-verified-text">
          <span className="h-1.5 w-1.5 rounded-full bg-verified-text" />
          Click or hover a layer to inspect
        </span>
      </div>

      {/* Interactive SVG Pipeline Visualization */}
      <div className="mt-6 rounded-2xl border border-black/[0.06] bg-pearl-100/80 p-4 sm:p-6">
        <svg
          viewBox="0 0 900 180"
          className="hidden h-auto w-full md:block"
          role="img"
          aria-label="AetherVault data-flow architecture from Your Website through Custom JSON-LD, /llms.txt, and Speed Optimization to AI Search Citations"
        >
          {/* Connecting Lines */}
          <line
            x1="255"
            y1="90"
            x2="335"
            y2="90"
            stroke={activeId === "source" ? "#0071E3" : "#CBD5E1"}
            strokeWidth="2.5"
            strokeDasharray="5 5"
          />
          <polygon
            points="335,85 345,90 335,95"
            fill={activeId === "source" ? "#0071E3" : "#94A3B8"}
          />
          <line
            x1="575"
            y1="90"
            x2="655"
            y2="90"
            stroke={activeId === "engineering" || activeId === "citations" ? "#0071E3" : "#CBD5E1"}
            strokeWidth="2.5"
            strokeDasharray="5 5"
          />
          <polygon
            points="655,85 665,90 655,95"
            fill={activeId === "engineering" || activeId === "citations" ? "#0071E3" : "#94A3B8"}
          />

          {/* Node 1: Your Website */}
          <g
            onMouseEnter={() => setActiveId("source")}
            onClick={() => setActiveId("source")}
            className="cursor-pointer"
          >
            <rect
              x="16"
              y="22"
              width="238"
              height="136"
              rx="18"
              fill="#FFFFFF"
              stroke={activeId === "source" ? "#0071E3" : "rgba(0,0,0,0.08)"}
              strokeWidth={activeId === "source" ? "2" : "1"}
            />
            <text x="36" y="54" fontSize="11" fontWeight="600" fill="#6E6E73" fontFamily="monospace">
              {"INPUT // 01"}
            </text>
            <text x="36" y="84" fontSize="18" fontWeight="700" fill="#1D1D1F">
              Your Website
            </text>
            <text x="36" y="108" fontSize="12" fill="#6E6E73">
              HTML DOM, CMS &amp; raw copy
            </text>
            <rect x="36" y="124" width="120" height="20" rx="10" fill="#ECEEF2" />
            <text x="48" y="138" fontSize="10.5" fontWeight="600" fill="#6E6E73" fontFamily="monospace">
              Unstructured Data
            </text>
          </g>

          {/* Node 2: AetherVault Engineering */}
          <g
            onMouseEnter={() => setActiveId("engineering")}
            onClick={() => setActiveId("engineering")}
            className="cursor-pointer"
          >
            <rect
              x="348"
              y="14"
              width="226"
              height="152"
              rx="18"
              fill={activeId === "engineering" ? "#EFF6FF" : "#FFFFFF"}
              stroke={activeId === "engineering" ? "#0071E3" : "rgba(0,0,0,0.08)"}
              strokeWidth={activeId === "engineering" ? "2.2" : "1"}
            />
            <text x="368" y="46" fontSize="11" fontWeight="700" fill="#0071E3" fontFamily="monospace">
              {"AETHERVAULT // 02"}
            </text>
            <text x="368" y="75" fontSize="17" fontWeight="700" fill="#1D1D1F">
              Our Engineering
            </text>
            <text x="368" y="99" fontSize="12" fill="#1D1D1F">
              • Custom @graph JSON-LD
            </text>
            <text x="368" y="118" fontSize="12" fill="#1D1D1F">
              • Root /llms.txt index
            </text>
            <text x="368" y="137" fontSize="12" fill="#1D1D1F">
              • Sub-2s speed fixes
            </text>
          </g>

          {/* Node 3: AI Search Citations */}
          <g
            onMouseEnter={() => setActiveId("citations")}
            onClick={() => setActiveId("citations")}
            className="cursor-pointer"
          >
            <rect
              x="668"
              y="22"
              width="216"
              height="136"
              rx="18"
              fill="#FFFFFF"
              stroke={activeId === "citations" ? "#0071E3" : "rgba(0,0,0,0.08)"}
              strokeWidth={activeId === "citations" ? "2" : "1"}
            />
            <text x="688" y="54" fontSize="11" fontWeight="600" fill="#166534" fontFamily="monospace">
              {"OUTPUT // 03"}
            </text>
            <text x="688" y="84" fontSize="18" fontWeight="700" fill="#1D1D1F">
              AI Citations
            </text>
            <text x="688" y="106" fontSize="12" fill="#6E6E73">
              Google AI Overviews,
            </text>
            <text x="688" y="122" fontSize="12" fill="#6E6E73">
              ChatGPT &amp; Perplexity
            </text>
            <rect x="688" y="130" width="112" height="18" rx="9" fill="#DCFCE7" />
            <text x="700" y="143" fontSize="10" fontWeight="700" fill="#166534" fontFamily="monospace">
              0 Schema Errors
            </text>
          </g>
        </svg>

        {/* Mobile Stage Buttons */}
        <div className="grid gap-2 md:hidden">
          {STAGES.map((stage) => {
            const selected = stage.id === activeId;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveId(stage.id)}
                className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors ${
                  selected
                    ? "border-electric-500 bg-white shadow-sm"
                    : "border-black/[0.06] bg-white/60"
                }`}
              >
                <div>
                  <span className="font-mono text-[10px] font-semibold text-electric-500">
                    {stage.step}
                  </span>
                  <p className="font-display text-sm font-bold text-ink-900">
                    {stage.title}
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold text-ink-600">
                  {stage.metricValue}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Layer Telemetry + Visual Gauges */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-black/[0.06] bg-pearl-100 p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold text-electric-500">
                {activeStage.step}
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-ink-900">
                {activeStage.title} &mdash;{" "}
                <span className="font-normal text-ink-600">
                  {activeStage.subtitle}
                </span>
              </h3>
            </div>
            <span className="rounded-full bg-white px-3 py-1 font-mono text-xs font-semibold text-ink-900 shadow-sm">
              {activeStage.metricValue}
            </span>
          </div>

          <ul className="mt-4 space-y-2.5">
            {activeStage.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-2.5 text-sm text-ink-600"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-500" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {/* Visual Gauge */}
          <div className="mt-5 border-t border-black/[0.06] pt-4">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-ink-600">{activeStage.metricLabel}</span>
              <span className="font-semibold text-ink-900">
                {activeStage.progress}%
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-black/[0.07]">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  activeStage.id === "source" ? "bg-amber-500" : "bg-electric-500"
                }`}
                style={{ width: `${activeStage.progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Custom Vector Vertical Badges */}
        <div className="rounded-2xl border border-black/[0.06] bg-pearl-100 p-5 lg:col-span-5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-600">
            Verified Vertical Subtypes
          </p>
          <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
            {TRADE_BADGES.map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between gap-3 rounded-xl border border-black/[0.05] bg-white px-3.5 py-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-electric-50 text-electric-500">
                    <TradeIcon trade={item.key} className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-semibold text-ink-900">
                    {item.label}
                  </span>
                </div>
                <code className="font-mono text-[10.5px] text-ink-600">
                  {item.schema}
                </code>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}

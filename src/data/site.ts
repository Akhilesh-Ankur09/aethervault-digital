export const SITE_URL = "https://aethervault-digital.vercel.app";
export const CONTACT_EMAIL = "akhilesh.aethervault@gmail.com";

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services & Pricing", href: "/services" },
  { label: "Audit Benchmarks", href: "/examples" },
  { label: "Request Audit", href: "/contact" },
];

export interface PricingTier {
  id: string;
  name: string;
  badge: string;
  price: string;
  billing: string;
  turnaround: string;
  summary: string;
  highlighted?: boolean;
  deliverables: string[];
  idealFor: string;
  ctaLabel: string;
  ctaHref: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "diagnostic-snapshot",
    name: "Diagnostic Snapshot",
    badge: "01 · Entry Audit",
    price: "$0",
    billing: "Free · USD",
    turnaround: "24-hour delivery",
    summary:
      "We audit your live markup and /llms.txt visibility and send a clear 2-point gap report.",
    deliverables: [
      "Manual inspection of your live Schema.org JSON-LD entity graph",
      "Root /llms.txt endpoint check and crawler readability review",
      "Concise 2-point gap report detailing exact syntax or classification defects",
      "Direct engineering recommendation with zero obligation",
    ],
    idealFor:
      "Local and regional business owners worldwide who want concrete technical proof before committing budget.",
    ctaLabel: "Request Free Snapshot",
    ctaHref: "/contact?tier=diagnostic",
  },
  {
    id: "schema-llms-implementation",
    name: "Schema & llms.txt Implementation",
    badge: "02 · Core Sprint",
    price: "$199",
    billing: "One-Time · USD",
    turnaround: "48 hours",
    highlighted: true,
    summary:
      "We write, validate, and deploy 0-error JSON-LD and /llms.txt on your existing site in 48 hours. Verify live first, pay second.",
    deliverables: [
      "We hand-author a complete @graph JSON-LD block tailored to your exact trade subtype",
      "We structure OpeningHoursSpecification, areaServed, practitioners, and OfferCatalog",
      "We encode FAQPage markup strictly from verified answers already on your site",
      "We write and deploy a clean root /llms.txt endpoint for LLM crawlers",
      "Our team validates 0 Schema.org errors before invoicing — verify live first, pay second",
    ],
    idealFor:
      "Clinics, law firms, and service companies worldwide running WordPress, Webflow, Squarespace, Wix, or custom code.",
    ctaLabel: "Book $199 Implementation",
    ctaHref: "/contact?tier=implementation",
  },
  {
    id: "full-rebuild",
    name: "Full AI-Ready Website Rebuild",
    badge: "03 · Ground-Up Build",
    price: "$450+",
    billing: "One-Time · USD",
    turnaround: "7–10 business days",
    summary:
      "We rebuild outdated or slow websites from the ground up with sub-2s mobile performance and built-in entity architecture.",
    deliverables: [
      "We engineer a custom, fast multi-page website targeting sub-2s mobile load speed",
      "We embed per-route JSON-LD entity graphs across service, team, and FAQ routes",
      "We configure clean root /llms.txt, sitemap.xml, canonicals, and Search Console hygiene",
      "We eliminate bloated plugins, render-blocking scripts, and layout shifts",
    ],
    idealFor:
      "Regional service businesses replacing slow legacy templates across North America, UK, Europe, Australia, UAE, and beyond.",
    ctaLabel: "Scope Website Rebuild",
    ctaHref: "/contact?tier=rebuild",
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const AGENCY_FAQS: FAQItem[] = [
  {
    question: "How does AetherVault Digital improve AI search visibility?",
    answer:
      "We audit your live site and engineer its machine-readable foundation by hand. Our team writes 0-error Schema.org JSON-LD for your exact trade subtype, authors a clean /llms.txt endpoint, and removes mobile performance bottlenecks so ChatGPT, Perplexity, and Google read your business accurately.",
  },
  {
    question: "What does 'verify live first, pay second' mean on the $199 tier?",
    answer:
      "We deploy your custom JSON-LD and /llms.txt within 48 hours. You verify the 0-error result yourself in Schema.org Validator or Google Rich Results Test before paying the $199 USD one-time fee.",
  },
  {
    question: "Do you work with businesses outside North America?",
    answer:
      "Yes. We work with local and regional service businesses worldwide — across North America, the UK, Europe, Australia, the UAE, and beyond — with transparent fixed pricing in USD.",
  },
  {
    question: "Do you use automated AI generators to produce client schema?",
    answer:
      "No. Our engineering team manually writes, cross-checks, and validates every entity node against your live pages and Schema.org specifications so no addresses, hours, credentials, or services are ever guessed.",
  },
  {
    question: "Which website platforms do you deploy on?",
    answer:
      "We deploy cleanly across WordPress, Webflow, Squarespace, Wix, Shopify, and custom Next.js or static repositories without changing your visual layout unless you commission a full rebuild.",
  },
  {
    question: "Can you guarantee placement inside ChatGPT or Google AI Overviews?",
    answer:
      "No consultancy can guarantee third-party model rankings. What we guarantee is 0-error Schema.org structured data, a verified /llms.txt endpoint, and fast technical delivery so crawlers never skip or misclassify your business.",
  },
];

export function buildAgencyJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#organization`,
        name: "AetherVault Digital",
        url: `${SITE_URL}/`,
        description:
          "Engineering consultancy that audits, writes, and deploys 0-error Schema.org JSON-LD, root /llms.txt endpoints, and sub-2s websites for local and regional service businesses worldwide.",
        email: CONTACT_EMAIL,
        areaServed: "Worldwide",
        founder: {
          "@type": "Person",
          name: "Akhilesh Ankur",
          jobTitle: "Founder & Principal Engineer",
          sameAs: [
            "https://github.com/Akhilesh-Ankur09",
            "https://www.linkedin.com/in/akhilesh-ankur-3354712aa",
          ],
        },
        knowsAbout: [
          "Schema.org JSON-LD Engineering",
          "llms.txt Endpoint Architecture",
          "Core Web Vitals Optimization",
          "LocalBusiness Entity Graphs",
          "FAQPage Structured Data",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "AI Search Visibility Services",
          itemListElement: [
            {
              "@type": "Offer",
              name: "Diagnostic Snapshot",
              description:
                "We audit your live markup and /llms.txt visibility and send a clear 2-point gap report.",
              price: "0",
              priceCurrency: "USD",
              url: `${SITE_URL}/services#diagnostic-snapshot`,
            },
            {
              "@type": "Offer",
              name: "Schema & llms.txt Implementation",
              description:
                "We write, validate, and deploy 0-error JSON-LD and /llms.txt on your existing site in 48 hours. Verify live first, pay second.",
              price: "199",
              priceCurrency: "USD",
              url: `${SITE_URL}/services#schema-llms-implementation`,
            },
            {
              "@type": "Offer",
              name: "Full AI-Ready Website Rebuild",
              description:
                "We rebuild outdated or slow websites from the ground up with sub-2s mobile performance and built-in entity architecture.",
              priceSpecification: {
                "@type": "PriceSpecification",
                minPrice: "450",
                priceCurrency: "USD",
              },
              url: `${SITE_URL}/services#full-rebuild`,
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "AetherVault Digital",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: AGENCY_FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

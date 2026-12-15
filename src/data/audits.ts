export interface SignalComparisonRow {
  signal: string;
  before: string;
  after: string;
  impact: string;
}

export interface AuditCaseStudy {
  id: string;
  vertical: string;
  label: string;
  shortTitle: string;
  location: string;
  platform: string;
  headlineFailure: string;
  summary: string;
  crawlerStatusBefore: string;
  crawlerStatusAfter: string;
  metrics: {
    beforeIssues: string;
    afterErrors: string;
    llmsBefore: string;
    llmsAfter: string;
  };
  xrayBefore: {
    detectedType: string;
    hoursStatus: string;
    faqStatus: string;
    llmsStatus: string;
  };
  xrayAfter: {
    detectedType: string;
    hoursStatus: string;
    faqStatus: string;
    llmsStatus: string;
  };
  comparisonRows: SignalComparisonRow[];
  beforeJsonLd: string;
  afterJsonLd: string;
  beforeLlmsTxt: string;
  afterLlmsTxt: string;
}

export const AUDIT_CASE_STUDIES: AuditCaseStudy[] = [
  {
    id: "northstar-mechanical",
    vertical: "Home Services",
    label: "Northstar Mechanical",
    shortTitle: "Northstar Mechanical & Plumbing — Springfield",
    location: "Springfield",
    platform: "WordPress",
    headlineFailure: 'Misclassified as @type: "Product" + 404 /llms.txt',
    summary:
      "An active parts-catalog plugin injected @type: Product around the company name while emergency dispatch hours, HVAC licensing, and service towns stayed invisible to crawlers.",
    crawlerStatusBefore: "Misclassified as retail SKU",
    crawlerStatusAfter: "Verified Plumber + HVACBusiness",
    metrics: {
      beforeIssues: 'Misclassified @type: "Product"',
      afterErrors: "0 Schema.org errors",
      llmsBefore: "HTTP 404 Not Found",
      llmsAfter: "HTTP 200 · Services & dispatch indexed",
    },
    xrayBefore: {
      detectedType: '"Product" (misclassified)',
      hoursStatus: "Missing emergency dispatch hours",
      faqStatus: "0 FAQPage entities",
      llmsStatus: "404 Not Found",
    },
    xrayAfter: {
      detectedType: '["Plumber", "HVACBusiness"]',
      hoursStatus: "24/7 OpeningHoursSpecification",
      faqStatus: "FAQPage linked (3 Q&As)",
      llmsStatus: "200 OK · 18-line index",
    },
    comparisonRows: [
      {
        signal: "Entity Classification",
        before: 'Broken "@type": "Product" emitted by a catalog plugin with zero service radius.',
        after: 'We engineered ["Plumber", "HVACBusiness"] with @id, dispatch phone, and Springfield service radius.',
        impact:
          "Stops search engines from reading a licensed mechanical contractor as a retail SKU.",
      },
      {
        signal: "Root /llms.txt Index",
        before: "/llms.txt returned HTTP 404 across heavy WordPress template pages.",
        after: "We authored and deployed /llms.txt mapping emergency plumbing, water heaters, and HVAC repair.",
        impact:
          "Gives answer engines a clean sub-1KB summary of dispatch availability and core trades.",
      },
      {
        signal: "Service & FAQ Graph",
        before: "Emergency rates and service towns existed only in unstructured body copy.",
        after: "We built a linked OfferCatalog and FAQPage node directly from verified site copy.",
        impact:
          "Connects local emergency queries directly to verified service pages.",
      },
    ],
    beforeJsonLd: `{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Northstar Mechanical & Plumbing",
  "description": "",
  "offers": {
    "@type": "Offer",
    "priceCurrency": "USD"
  }
}
/* Issues our team uncovered:
 * 1. Contractor misclassified as a retail "Product"
 * 2. Missing Plumber / HVACBusiness entity types
 * 3. No OpeningHoursSpecification, streetAddress, or areaServed
 * 4. Missing FAQPage and OfferCatalog links
 */`,
    afterJsonLd: `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Plumber", "HVACBusiness"],
      "@id": "https://northstar-mechanical.example/#business",
      "name": "Northstar Mechanical & Plumbing",
      "url": "https://northstar-mechanical.example/",
      "telephone": "+1-555-555-0142",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "410 Elmwood Ave, Suite 100",
        "addressLocality": "Springfield",
        "postalCode": "00001"
      },
      "areaServed": {
        "@type": "City",
        "name": "Springfield"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "00:00",
          "closes": "23:59"
        }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Plumbing & HVAC Services",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "24/7 Emergency Pipe & Drain Repair" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Tankless Water Heater Installation" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "High-Efficiency HVAC Diagnostics" } }
        ]
      }
    }
  ]
}`,
    beforeLlmsTxt: `HTTP/1.1 404 Not Found
Content-Type: text/html; charset=utf-8

<!-- No /llms.txt endpoint found at root.
     Crawlers must parse bloated WordPress theme scripts
     to guess emergency hours and service territories. -->`,
    afterLlmsTxt: `# Northstar Mechanical & Plumbing

> Licensed residential and commercial plumbing and HVAC contractor serving Springfield with 24/7 emergency dispatch.

## Business Details
- **Name**: Northstar Mechanical & Plumbing
- **Address**: 410 Elmwood Ave, Suite 100, Springfield
- **Phone**: (555) 555-0142
- **Hours**: 24/7 Emergency Dispatch (Standard appointments Mon-Sat 7:00 AM - 6:00 PM)

## Core Services
- [Emergency Plumbing](https://northstar-mechanical.example/emergency-plumbing): Burst pipes, sewer line clearing, and leak detection.
- [Water Heaters](https://northstar-mechanical.example/water-heaters): Tankless and conventional replacement.
- [HVAC Service](https://northstar-mechanical.example/hvac): Furnace repair, heat pumps, and seasonal maintenance.`,
  },
  {
    id: "harborview-dental",
    vertical: "Medical & Dental",
    label: "Harborview Dental",
    shortTitle: "Harborview Dental Group — Oakridge",
    location: "Oakridge",
    platform: "Squarespace",
    headlineFailure: 'Broken "openingHours" syntax + 0 FAQPage blocks',
    summary:
      "A multi-doctor dental clinic published detailed new-patient pricing and insurance FAQs, yet its homepage emitted a generic LocalBusiness stub with malformed trailing commas in openingHours.",
    crawlerStatusBefore: "Syntax error in openingHours",
    crawlerStatusAfter: "Verified Dentist + FAQPage",
    metrics: {
      beforeIssues: "Malformed openingHours + 0 FAQPage",
      afterErrors: "0 Schema.org errors",
      llmsBefore: "HTTP 404 Not Found",
      llmsAfter: "HTTP 200 · Doctors & FAQs indexed",
    },
    xrayBefore: {
      detectedType: '"LocalBusiness" (too generic)',
      hoursStatus: 'Syntax error: "...15:00, , "',
      faqStatus: "0 FAQPage blocks",
      llmsStatus: "404 Not Found",
    },
    xrayAfter: {
      detectedType: '["Dentist", "LocalBusiness"]',
      hoursStatus: "Valid OpeningHoursSpecification",
      faqStatus: "FAQPage validated (0 errors)",
      llmsStatus: "200 OK · 5 clinicians indexed",
    },
    comparisonRows: [
      {
        signal: "Dentist Type & Hours Syntax",
        before: 'Generic LocalBusiness with broken "openingHours": "... Fr 07:00-15:00, , " and blank @id.',
        after: 'We authored ["Dentist", "LocalBusiness"] with valid OpeningHoursSpecification and Oakridge areaServed.',
        impact:
          "Eliminates parser errors and qualifies the clinic explicitly for cosmetic and family dentistry queries.",
      },
      {
        signal: "FAQPage Structured Data",
        before: "Published /faq page (insurance plans, new-patient imaging cost) had 0 FAQPage blocks.",
        after: "We encoded a validated FAQPage node preserving exact verified clinic Q&As.",
        impact:
          "Enables AI assistants and Google AI Overviews to quote accurate clinic policies directly.",
      },
      {
        signal: "Root /llms.txt Index",
        before: "/llms.txt returned HTTP 404 Not Found.",
        after: "We shipped /llms.txt indexing cosmetic veneers, aligners, clinician roster, and office hours.",
        impact:
          "Provides crawlers a single authoritative clinic summary instead of fragmented HTML blocks.",
      },
    ],
    beforeJsonLd: `{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Harborview Dental Group",
  "openingHours": "Mo 07:00-16:00, Tu 07:00-16:00, We 07:00-16:00, Th 07:00-16:00, Fr 07:00-15:00, , "
}
/* Issues our team uncovered:
 * 1. Trailing ", , " syntax error in openingHours
 * 2. Generic LocalBusiness instead of ["Dentist", "LocalBusiness"]
 * 3. Missing @id, PostalAddress, and OfferCatalog
 * 4. Zero FAQPage schema despite an active /faq page
 */`,
    afterJsonLd: `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Dentist", "LocalBusiness"],
      "@id": "https://harborview-dental.example/#dentist",
      "name": "Harborview Dental Group",
      "url": "https://harborview-dental.example/",
      "telephone": "+1-555-555-0168",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "220 Oakridge Plaza, Suite 210",
        "addressLocality": "Oakridge",
        "postalCode": "00002"
      },
      "areaServed": {
        "@type": "City",
        "name": "Oakridge"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday"],
          "opens": "07:00",
          "closes": "16:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Friday"],
          "opens": "07:00",
          "closes": "15:00"
        }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Cosmetic & Restorative Dentistry",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Porcelain Veneers & Whitening" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Clear Aligner Orthodontics" } }
        ]
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://harborview-dental.example/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is included in a new patient appointment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "New patient visits include digital imaging, a comprehensive periodontal exam, and a personalized treatment review with transparent cost estimates."
          }
        }
      ]
    }
  ]
}`,
    beforeLlmsTxt: `HTTP/1.1 404 Not Found
Content-Type: text/html; charset=utf-8

<!-- No /llms.txt endpoint found at root.
     Squarespace layout scripts do not expose a unified
     clinician, treatment, and insurance FAQ index. -->`,
    afterLlmsTxt: `# Harborview Dental Group

> Locally-owned cosmetic, restorative, and preventative dental practice in Oakridge.

## Practice Details
- **Name**: Harborview Dental Group
- **Address**: 220 Oakridge Plaza, Suite 210, Oakridge
- **Phone**: (555) 555-0168
- **Hours**: Mon-Thu 7:00 AM - 4:00 PM; Fri 7:00 AM - 3:00 PM; Sat-Sun Closed

## Treatments & Patient Pages
- [Cosmetic Dentistry](https://harborview-dental.example/cosmetic): Porcelain veneers, bonding, and whitening.
- [Clear Aligners](https://harborview-dental.example/aligners): Custom orthodontic treatment.
- [Patient FAQ](https://harborview-dental.example/faq): Insurance billing, scheduling, and new-patient onboarding.`,
  },
  {
    id: "sterling-law",
    vertical: "Legal Services",
    label: "Sterling Family Law",
    shortTitle: "Sterling Family Law — Riverdale",
    location: "Riverdale",
    platform: "Squarespace",
    headlineFailure: "Empty WebSite stub + missing LegalService & FAQPage",
    summary:
      "A boutique family law practice published clear guides on divorce mediation and custody, but its site only shipped a default WebSite schema stub with an empty description string.",
    crawlerStatusBefore: "Empty WebSite stub only",
    crawlerStatusAfter: "Verified LegalService + Attorney",
    metrics: {
      beforeIssues: "Missing LegalService & FAQPage",
      afterErrors: "0 Schema.org errors",
      llmsBefore: "HTTP 404 Not Found",
      llmsAfter: "HTTP 200 · Practice areas indexed",
    },
    xrayBefore: {
      detectedType: '"WebSite" (empty description)',
      hoursStatus: "Missing office hours & phone",
      faqStatus: "0 FAQPage blocks",
      llmsStatus: "404 Not Found",
    },
    xrayAfter: {
      detectedType: '["LegalService", "Attorney"]',
      hoursStatus: "Mon-Fri OpeningHoursSpecification",
      faqStatus: "FAQPage validated (0 errors)",
      llmsStatus: "200 OK · Practice & attorneys mapped",
    },
    comparisonRows: [
      {
        signal: "Law Firm Entity Schema",
        before: 'Default WebSite stub with "description": "" and zero address, telephone, or LegalService type.',
        after: 'We authored ["LegalService", "Attorney"] with @id, Riverdale office address, managing partner, and practice areas.',
        impact:
          "Enables search and AI assistants to resolve high-intent family law queries directly to the firm.",
      },
      {
        signal: "FAQPage Structured Data",
        before: "Published mediation, asset division, and custody FAQs lacked FAQPage JSON-LD.",
        after: "We implemented valid FAQPage JSON-LD grounded strictly in the firm's verified FAQ copy.",
        impact:
          "Lets engines cite accurate firm explanations without hallucinating legal claims.",
      },
      {
        signal: "Root /llms.txt Index",
        before: "/llms.txt returned HTTP 404 Not Found.",
        after: "We deployed /llms.txt detailing attorneys, jurisdiction, mediation services, and consultation paths.",
        impact:
          "Surfaces authoritative firm credentials in a single clean text request.",
      },
    ],
    beforeJsonLd: `{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "url": "https://sterling-familylaw.example",
  "name": "Sterling Family Law",
  "description": ""
}
/* Issues our team uncovered:
 * 1. Only a bare CMS WebSite tag with blank description
 * 2. Missing LegalService / Attorney entity, address, and telephone
 * 3. Missing practice area OfferCatalog and managing partner
 * 4. Zero FAQPage schema for published legal FAQs
 */`,
    afterJsonLd: `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LegalService", "Attorney"],
      "@id": "https://sterling-familylaw.example/#legalservice",
      "name": "Sterling Family Law",
      "url": "https://sterling-familylaw.example/",
      "telephone": "+1-555-555-0184",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "750 Riverfront Pkwy, Suite 400",
        "addressLocality": "Riverdale",
        "postalCode": "00003"
      },
      "areaServed": {
        "@type": "City",
        "name": "Riverdale"
      },
      "founder": {
        "@type": "Person",
        "name": "C. Sterling",
        "jobTitle": "Managing Partner"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Family Law Practice Areas",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Divorce & Asset Division" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Child Custody & Parenting Plans" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Family Mediation & Agreements" } }
        ]
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://sterling-familylaw.example/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Do you offer collaborative divorce and mediation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Sterling Family Law handles both collaborative mediation and contested family court representation tailored to each client's case."
          }
        }
      ]
    }
  ]
}`,
    beforeLlmsTxt: `HTTP/1.1 404 Not Found
Content-Type: text/html; charset=utf-8

<!-- No /llms.txt endpoint found at root.
     Crawlers receive no concise summary of jurisdiction,
     attorney credentials, or family law practice areas. -->`,
    afterLlmsTxt: `# Sterling Family Law

> Boutique family law firm in Riverdale handling divorce, custody, mediation, and prenuptial agreements.

## Firm Details
- **Name**: Sterling Family Law
- **Address**: 750 Riverfront Pkwy, Suite 400, Riverdale
- **Phone**: (555) 555-0184
- **Managing Partner**: C. Sterling

## Practice Areas & Resources
- [Divorce & Asset Division](https://sterling-familylaw.example/divorce): Contested and uncontested dissolution.
- [Custody & Mediation](https://sterling-familylaw.example/mediation): Parenting plans and collaborative settlement.
- [Family Law FAQ](https://sterling-familylaw.example/faq): Consultation process and case timelines.`,
  },
  {
    id: "crestline-design-build",
    vertical: "Home Remodeling",
    label: "Crestline Design-Build",
    shortTitle: "Crestline Design-Build — Maplewood",
    location: "Maplewood",
    platform: "WordPress",
    headlineFailure: "Minimal Organization tag + missing areaServed & FAQPage",
    summary:
      "An architect-led remodeling contractor published clear kitchen and bath investment benchmarks, yet its schema lacked HomeAndConstructionBusiness, target service towns, and FAQPage.",
    crawlerStatusBefore: "Bare Organization stub only",
    crawlerStatusAfter: "Verified GeneralContractor graph",
    metrics: {
      beforeIssues: "Missing contractor type & areaServed",
      afterErrors: "0 Schema.org errors",
      llmsBefore: "HTTP 404 Not Found",
      llmsAfter: "HTTP 200 · Portfolio & FAQs indexed",
    },
    xrayBefore: {
      detectedType: '"Organization" (no trade subtype)',
      hoursStatus: "Missing showroom address & areas",
      faqStatus: "0 FAQPage blocks",
      llmsStatus: "404 Not Found",
    },
    xrayAfter: {
      detectedType: '["HomeAndConstructionBusiness", "GeneralContractor"]',
      hoursStatus: "Address + 4 target communities",
      faqStatus: "FAQPage budget Q&As linked",
      llmsStatus: "200 OK · Architecture & build map",
    },
    comparisonRows: [
      {
        signal: "Contractor Entity Schema",
        before: "Minimal Organization tag lacking address, phone, owner credentials, and contractor subtype.",
        after: 'We authored ["HomeAndConstructionBusiness", "GeneralContractor"] with showroom address and service towns.',
        impact:
          "Signals verified residential remodeling authority for high-intent design-build searches.",
      },
      {
        signal: "Investment & Permitting FAQs",
        before: "Kitchen/bath investment guides and 5-phase permitting timeline had 0 FAQPage markup.",
        after: "We implemented FAQPage JSON-LD surfacing verified budget ranges and build phases.",
        impact:
          "Supplies accurate cost and timeline answers when homeowners ask AI about local remodelers.",
      },
      {
        signal: "Root /llms.txt Index",
        before: "/llms.txt returned HTTP 404 Not Found.",
        after: "We deployed /llms.txt indexing architectural design-build services, showroom address, and service areas.",
        impact:
          "Delivers complete capability metadata in a single lightweight endpoint.",
      },
    ],
    beforeJsonLd: `{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Crestline Design-Build",
  "url": "https://crestline-build.example/"
}
/* Issues our team uncovered:
 * 1. Missing HomeAndConstructionBusiness / GeneralContractor types
 * 2. Missing showroom address, phone, and areaServed towns
 * 3. Missing OfferCatalog for kitchens, baths, and additions
 * 4. Zero FAQPage schema for published remodeling investment FAQs
 */`,
    afterJsonLd: `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["HomeAndConstructionBusiness", "GeneralContractor"],
      "@id": "https://crestline-build.example/#contractor",
      "name": "Crestline Design-Build",
      "url": "https://crestline-build.example/",
      "telephone": "+1-555-555-0196",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "880 Maplewood Way, Suite 120",
        "addressLocality": "Maplewood",
        "postalCode": "00004"
      },
      "areaServed": ["Maplewood", "Oakridge", "Riverdale", "Springfield"],
      "founder": {
        "@type": "Person",
        "name": "R. Vance",
        "jobTitle": "Principal Architect & Builder"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Design-Build Remodeling Services",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Architectural Kitchen Remodeling" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Primary Suite & Bathroom Renovations" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Whole-Home Additions" } }
        ]
      }
    }
  ]
}`,
    beforeLlmsTxt: `HTTP/1.1 404 Not Found
Content-Type: text/html; charset=utf-8

<!-- No /llms.txt endpoint found at root.
     Remodeling portfolios, service areas, and architectural
     leadership stay buried in gallery pages. -->`,
    afterLlmsTxt: `# Crestline Design-Build

> Architect-led residential design-build remodeling firm serving Maplewood and surrounding communities.

## Company Details
- **Name**: Crestline Design-Build
- **Principal**: R. Vance (Registered Architect)
- **Address**: 880 Maplewood Way, Suite 120, Maplewood
- **Phone**: (555) 555-0196

## Remodeling Services
- [Kitchen Remodeling](https://crestline-build.example/kitchens): Custom cabinetry, structural layout changes, and lighting.
- [Bathroom Renovations](https://crestline-build.example/bathrooms): Primary suites and custom tilework.
- [Remodeling FAQ](https://crestline-build.example/faq): Design-build phases, permitting, and investment ranges.`,
  },
];

import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_URL, buildAgencyJsonLd } from "@/data/site";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AetherVault Digital | AI-Search Engineering Studio",
    template: "%s | AetherVault Digital",
  },
  description:
    "We audit, write, and deploy 0-error Schema.org JSON-LD, root /llms.txt endpoints, and sub-2s websites for local and regional service businesses worldwide.",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "KwBh8YRCvU__UsXz3doXYwfviqCP4bJWnr5UAFnFCTM",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "AetherVault Digital | AI-Search Engineering Studio",
    description:
      "We author, validate, and deploy 0-error structured data, /llms.txt, and fast web architecture for service businesses worldwide.",
    siteName: "AetherVault Digital",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const agencySchema = buildAgencyJsonLd();

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(agencySchema) }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-pearl-100 font-sans text-ink-900">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

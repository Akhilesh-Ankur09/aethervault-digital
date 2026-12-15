import { NextResponse } from "next/server";
import { CONTACT_EMAIL } from "@/data/site";

interface AuditRequestPayload {
  businessName?: string;
  websiteUrl?: string;
  email?: string;
  vertical?: string;
  platform?: string;
  tier?: string;
  notes?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AuditRequestPayload;
    const businessName = (body.businessName ?? "").trim();
    const websiteUrl = (body.websiteUrl ?? "").trim();
    const email = (body.email ?? "").trim();
    const vertical = (body.vertical ?? "Local Business").trim();
    const platform = (body.platform ?? "Unspecified").trim();
    const tier = (body.tier ?? "Diagnostic Snapshot — $0 (Free)").trim();
    const notes = (body.notes ?? "").trim();

    if (!businessName || !websiteUrl || !email) {
      return NextResponse.json(
        { ok: false, error: "Business name, website URL, and email are required." },
        { status: 400 }
      );
    }

    const summary = [
      `Practice / Company: ${businessName}`,
      `Website URL: ${websiteUrl}`,
      `Work Email: ${email}`,
      `Vertical: ${vertical}`,
      `Platform: ${platform}`,
      `Requested Scope: ${tier}`,
      `Notes: ${notes || "None provided"}`,
    ].join("\n");

    let persisted = false;
    const supabaseUrl =
      process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (supabaseUrl && serviceKey) {
      try {
        const cleanDomain = websiteUrl
          .replace(/^https?:\/\//i, "")
          .replace(/\/.*$/, "")
          .toLowerCase();

        const res = await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/leads`, {
          method: "POST",
          headers: {
            apikey: serviceKey,
            Authorization: `Bearer ${serviceKey}`,
            "Content-Type": "application/json",
            Prefer: "resolution=ignore-duplicates",
          },
          body: JSON.stringify({
            company_name: businessName,
            domain: cleanDomain,
            contact_email: email,
            source: "storefront_contact",
            status: "pending",
            audit_payload: {
              website_url: websiteUrl,
              vertical,
              platform,
              requested_tier: tier,
              notes,
            },
          }),
        });

        if (res.ok) {
          persisted = true;
        }
      } catch {
        persisted = false;
      }
    }

    const subject = encodeURIComponent(
      `AetherVault Audit Request: ${businessName} (${tier})`
    );
    const mailBody = encodeURIComponent(summary);

    return NextResponse.json({
      ok: true,
      persisted,
      summary,
      mailtoUrl: `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${mailBody}`,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

import { NextResponse } from "next/server";

// Lead capture must always run at request time.
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

type Body = {
  email?: unknown;
  company?: unknown; // honeypot
  location?: unknown;
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const company = typeof body.company === "string" ? body.company : "";
  const location = typeof body.location === "string" ? body.location : "unknown";

  // Honeypot tripped: pretend success, capture nothing.
  if (company) {
    return NextResponse.json({ ok: true, captured: false });
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 422 });
  }

  const apiKey = process.env.KIT_API_KEY;
  const formId = process.env.KIT_FORM_ID;

  // No key wired yet → don't error in front of a live audience.
  // The lead lands in the server logs so it's never silently lost.
  if (!apiKey) {
    console.warn(
      `[subscribe] KIT_API_KEY not set — captured to logs only: ${email} (location=${location})`,
    );
    return NextResponse.json({ ok: true, captured: false });
  }

  try {
    // Kit (ConvertKit) v4. Preferring the form endpoint adds + creates in one call.
    const endpoint = formId
      ? `https://api.kit.com/v4/forms/${formId}/subscribers`
      : `https://api.kit.com/v4/subscribers`;

    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Kit-Api-Key": apiKey,
      },
      body: JSON.stringify({ email_address: email, state: "active" }),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error(
        `[subscribe] Kit responded ${res.status} for ${email}: ${detail}`,
      );
      // Visitor still sees success; lead is recoverable from logs.
      return NextResponse.json({ ok: true, captured: false });
    }

    return NextResponse.json({ ok: true, captured: true });
  } catch (err) {
    console.error(`[subscribe] Kit request failed for ${email}:`, err);
    return NextResponse.json({ ok: true, captured: false });
  }
}

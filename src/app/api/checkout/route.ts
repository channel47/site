import { NextResponse } from "next/server";
import { getSkill } from "@/data/skills";

// Checkout sessions must be created at request time.
export const dynamic = "force-dynamic";

type Body = { slugs?: unknown };

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json(
      { ok: false, error: "bad_request", message: "Invalid request." },
      { status: 400 },
    );
  }

  // Validate + resolve slugs to available, purchasable skills.
  const slugs = Array.isArray(body.slugs)
    ? body.slugs.filter((s): s is string => typeof s === "string")
    : [];

  const items = slugs
    .map((slug) => getSkill(slug))
    .filter(
      (s): s is NonNullable<ReturnType<typeof getSkill>> =>
        Boolean(s) && s!.status === "available",
    );

  if (items.length === 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "empty_cart",
        message: "No purchasable skills in your cart.",
      },
      { status: 400 },
    );
  }

  const apiKey = process.env.STRIPE_SECRET_KEY;

  // No key wired yet → don't 500 in front of a live audience. Tell the caller
  // plainly so the UI can surface a friendly message.
  if (!apiKey) {
    console.warn(
      `[checkout] STRIPE_SECRET_KEY not set — cannot create session for: ${items
        .map((s) => s.slug)
        .join(", ")}`,
    );
    return NextResponse.json(
      {
        ok: false,
        error: "stripe_not_configured",
        message:
          "Payments aren’t live yet. Set STRIPE_SECRET_KEY to enable checkout.",
      },
      { status: 503 },
    );
  }

  try {
    // Imported lazily so the route still builds/serves when stripe isn't needed.
    const { default: Stripe } = await import("stripe");
    const stripe = new Stripe(apiKey);

    const origin =
      request.headers.get("origin") ?? new URL(request.url).origin;

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: items.map((skill) => ({
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: skill.price * 100,
          product_data: {
            name: skill.title,
            description: skill.description,
            metadata: { slug: skill.slug },
          },
        },
      })),
      metadata: { slugs: items.map((s) => s.slug).join(",") },
      success_url: `${origin}/skills?checkout=success`,
      cancel_url: `${origin}/skills?checkout=cancelled`,
    });

    if (!session.url) {
      throw new Error("Stripe returned no checkout URL");
    }

    return NextResponse.json({ ok: true, url: session.url });
  } catch (err) {
    console.error("[checkout] Failed to create Stripe session:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "checkout_failed",
        message: "Couldn’t start checkout. Please try again.",
      },
      { status: 500 },
    );
  }
}

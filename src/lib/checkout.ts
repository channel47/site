// Client-side helper to kick off Stripe Checkout for a set of skill slugs.

export interface CheckoutError {
  message: string;
}

/**
 * Posts the given skill slugs to /api/checkout and redirects to the returned
 * Stripe Checkout URL. Throws with a human-readable message on failure
 * (e.g. Stripe not configured), so callers can surface it inline.
 */
export async function startCheckout(slugs: string[]): Promise<void> {
  const res = await fetch("/api/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ slugs }),
  });

  let data: { ok?: boolean; url?: string; message?: string } = {};
  try {
    data = await res.json();
  } catch {
    // fall through to generic error below
  }

  if (res.ok && data.url) {
    window.location.href = data.url;
    return;
  }

  throw new Error(
    data.message ?? "Checkout isn’t available right now. Please try again.",
  );
}

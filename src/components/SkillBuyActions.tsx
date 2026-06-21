"use client";

import { useState } from "react";
import { useCart } from "@/context/cart";
import { formatPrice } from "@/data/skills";
import { startCheckout } from "@/lib/checkout";

export default function SkillBuyActions({
  slug,
  price,
}: {
  slug: string;
  price: number;
}) {
  const { add, has } = useCart();
  const inCart = has(slug);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");

  async function onBuyNow() {
    setStatus("loading");
    setError("");
    try {
      await startCheckout([slug]);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Checkout failed.");
    }
  }

  return (
    <div className="w-full">
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onBuyNow}
          disabled={status === "loading"}
          className="flex-1 rounded-md bg-accent px-6 py-3.5 text-sm font-semibold tracking-tight text-bg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
        >
          {status === "loading" ? "Starting checkout…" : `Buy now — ${formatPrice(price)}`}
        </button>
        <button
          type="button"
          onClick={() => add(slug)}
          disabled={inCart}
          className="rounded-md border border-line-strong px-6 py-3.5 text-sm font-semibold tracking-tight text-fg transition-colors hover:border-accent hover:text-accent disabled:cursor-default disabled:border-accent/40 disabled:text-accent/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
        >
          {inCart ? "In cart ✓" : "Add to cart"}
        </button>
      </div>
      {status === "error" && (
        <p role="alert" className="mt-3 text-sm leading-relaxed text-accent">
          {error}
        </p>
      )}
    </div>
  );
}

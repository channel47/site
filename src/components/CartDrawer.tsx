"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/cart";
import { getSkill, formatPrice, type Skill } from "@/data/skills";
import { startCheckout } from "@/lib/checkout";

export default function CartDrawer() {
  const { isOpen, close } = useCart();

  // Close on Escape and lock body scroll while open.
  useEffect(() => {
    if (!isOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, close]);

  if (!isOpen) return null;

  // CartPanel mounts fresh on each open, so transient checkout state
  // (loading/error) resets naturally — no reset effect needed.
  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Cart">
      <button
        type="button"
        aria-label="Close cart"
        onClick={close}
        className="absolute inset-0 bg-black/60 [animation:fade-in_180ms_ease-out]"
      />
      <CartPanel onClose={close} />
    </div>
  );
}

function CartPanel({ onClose }: { onClose: () => void }) {
  const { items, remove, clear } = useCart();
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");

  const lineItems = items
    .map((slug) => getSkill(slug))
    .filter((s): s is Skill => Boolean(s));
  const total = lineItems.reduce((sum, s) => sum + s.price, 0);

  async function onCheckout() {
    if (!lineItems.length) return;
    setStatus("loading");
    setError("");
    try {
      await startCheckout(lineItems.map((s) => s.slug));
      // On success the browser navigates away to Stripe.
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Checkout failed.");
    }
  }

  return (
    <div className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-line bg-surface [animation:drawer-in_240ms_cubic-bezier(0.16,1,0.3,1)]">
      <div className="flex items-center justify-between border-b border-line px-6 py-5">
        <h2 className="font-mono text-sm font-semibold tracking-tight">
          Your cart
          {lineItems.length > 0 && (
            <span className="ml-2 text-faint">({lineItems.length})</span>
          )}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close cart"
          className="flex h-8 w-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-card hover:text-fg"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
      </div>

      {lineItems.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
          <p className="text-muted">Your cart is empty.</p>
          <Link
            href="/skills"
            onClick={onClose}
            className="font-mono text-xs tracking-tight text-accent underline-offset-4 hover:underline"
          >
            Browse skills →
          </Link>
        </div>
      ) : (
        <>
          <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
            {lineItems.map((skill) => (
              <li key={skill.slug} className="flex items-start justify-between gap-4 py-5">
                <div className="min-w-0">
                  <Link
                    href={`/skills/${skill.slug}`}
                    onClick={onClose}
                    className="block truncate font-semibold tracking-tight text-fg transition-colors hover:text-accent"
                  >
                    {skill.title}
                  </Link>
                  <p className="mt-0.5 badge text-faint">
                    Lab {String(skill.lab.number).padStart(2, "0")} · {skill.lab.name}
                  </p>
                  <button
                    type="button"
                    onClick={() => remove(skill.slug)}
                    className="mt-2 font-mono text-xs text-faint transition-colors hover:text-accent"
                  >
                    Remove
                  </button>
                </div>
                <span className="font-mono text-sm font-medium text-fg">
                  {formatPrice(skill.price)}
                </span>
              </li>
            ))}
          </ul>

          <div className="border-t border-line px-6 py-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-muted">
                Total
              </span>
              <span className="font-mono text-lg font-semibold text-fg">
                {formatPrice(total)}
              </span>
            </div>

            {status === "error" && (
              <p role="alert" className="mb-3 text-sm leading-relaxed text-accent">
                {error}
              </p>
            )}

            <button
              type="button"
              onClick={onCheckout}
              disabled={status === "loading"}
              className="w-full rounded-md bg-accent px-5 py-3.5 text-sm font-semibold tracking-tight text-bg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              {status === "loading" ? "Starting checkout…" : "Checkout"}
            </button>
            <button
              type="button"
              onClick={clear}
              className="mt-3 w-full font-mono text-xs text-faint transition-colors hover:text-muted"
            >
              Clear cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}

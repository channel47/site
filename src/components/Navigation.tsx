"use client";

import Link from "next/link";
import { useCart } from "@/context/cart";

export default function Navigation() {
  const { count, open } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-md">
      {/* Top hairline accent — carried over from the original design */}
      <div aria-hidden className="h-px w-full bg-accent/60" />

      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-mono text-sm font-semibold tracking-tight text-fg transition-opacity hover:opacity-80"
        >
          channel<span className="text-accent">47</span>
        </Link>

        <div className="flex items-center gap-6 sm:gap-7">
          <Link
            href="/skills"
            className="font-mono text-xs tracking-tight text-muted transition-colors hover:text-fg"
          >
            Skills
          </Link>
          <Link
            href="/#about"
            className="hidden font-mono text-xs tracking-tight text-muted transition-colors hover:text-fg sm:block"
          >
            About
          </Link>

          <button
            type="button"
            onClick={open}
            aria-label={`Open cart${count ? ` (${count} item${count === 1 ? "" : "s"})` : ""}`}
            className="relative flex h-9 w-9 items-center justify-center rounded-md border border-line text-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
          >
            <CartIcon />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 font-mono text-[10px] font-semibold text-bg">
                {count}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}

function CartIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="9" cy="20" r="1" />
      <circle cx="18" cy="20" r="1" />
      <path d="M2.5 3.5h2l2.2 11.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.2L21 7H6" />
    </svg>
  );
}

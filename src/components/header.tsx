import Link from "next/link";
import { site } from "@/content/site";

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-2xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-mono text-sm font-semibold tracking-[0.2em] text-foreground"
        >
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-accent motion-safe:animate-pulse"
          />
          <span>
            CH·47
            <span className="sr-only"> — {site.name}, home</span>
          </span>
        </Link>
        <nav aria-label="Main">
          <ul className="flex items-center gap-5 font-mono text-xs uppercase tracking-widest sm:gap-7">
            <li>
              <Link
                href="/notes"
                className="text-muted transition-colors hover:text-foreground"
              >
                Notes
              </Link>
            </li>
            <li>
              <Link
                href="/#about"
                className="text-muted transition-colors hover:text-foreground"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/#contact"
                className="text-muted transition-colors hover:text-foreground"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Link
              href="/"
              className="font-mono text-sm font-semibold tracking-tight text-fg"
            >
              channel<span className="text-accent">47</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              AI marketing skills for vibe marketers. Built from real DTC
              accounts.
            </p>
          </div>

          <div className="flex gap-12">
            <nav className="flex flex-col gap-2.5">
              <span className="badge mb-1 text-faint">Explore</span>
              <Link
                href="/skills"
                className="text-sm text-muted transition-colors hover:text-fg"
              >
                Skills
              </Link>
              <Link
                href="/advertorial"
                className="text-sm text-muted transition-colors hover:text-fg"
              >
                Advertorial Engine
              </Link>
              <Link
                href="/#about"
                className="text-sm text-muted transition-colors hover:text-fg"
              >
                About
              </Link>
            </nav>

            <nav className="flex flex-col gap-2.5">
              <span className="badge mb-1 text-faint">Elsewhere</span>
              <a
                href="https://x.com/ctrlswing"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted transition-colors hover:text-fg"
              >
                X · @ctrlswing
              </a>
              <a
                href="https://github.com/ctrlswing"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted transition-colors hover:text-fg"
              >
                GitHub · ctrlswing
              </a>
            </nav>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 font-mono text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} channel47</span>
          <span>built by ctrlswing</span>
        </div>
      </div>
    </footer>
  );
}

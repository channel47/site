import { SITE } from "@/lib/site";

export default function DFYSection({
  eyebrow = "Done for you",
  title = "Don’t want to run the skills yourself?",
  body = "The premium path: hand me the brand and I’ll run the whole pipeline — research, angles, advertorial, the works — and deliver the finished assets. Built by a media buyer managing $6M+ in DTC spend, not an agency junior.",
  cta = "Book a call",
}: {
  eyebrow?: string;
  title?: string;
  body?: string;
  cta?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-line-strong bg-surface px-7 py-10 sm:px-10 sm:py-12">
      {/* Soft amber glow in the corner */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="relative max-w-2xl">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h2 className="text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
          {title}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          {body}
        </p>
        <a
          href={SITE.bookACall}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 text-sm font-semibold tracking-tight text-bg transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          {cta}
          <span aria-hidden>→</span>
        </a>
      </div>
    </div>
  );
}

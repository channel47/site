import Link from "next/link";
import { NoteList } from "@/components/note-list";
import { SectionHeading } from "@/components/section-heading";
import { notes } from "@/content/notes";
import { site } from "@/content/site";

export default function Home() {
  const latestNotes = notes.slice(0, 3);

  return (
    <div className="mx-auto max-w-2xl px-6">
      <section className="py-20 sm:py-28">
        <p className="mb-5 flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-accent">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-accent motion-safe:animate-pulse"
          />
          {site.hero.kicker}
        </p>
        <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
          {site.hero.headline}
        </h1>
        <p className="mt-6 max-w-prose text-pretty text-lg leading-relaxed text-muted">
          {site.hero.lede}
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/notes"
            className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
          >
            Read the notes
          </Link>
          <Link
            href="/#about"
            className="rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-faint"
          >
            About the station
          </Link>
        </div>
      </section>

      <section id="about" aria-labelledby="about-heading" className="py-12">
        <SectionHeading number="01" title={site.about.title} id="about-heading" />
        <div className="flex max-w-prose flex-col gap-4 leading-relaxed text-muted">
          {site.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="notes-heading" className="py-12">
        <SectionHeading
          number="02"
          title="Latest transmissions"
          id="notes-heading"
        />
        <NoteList notes={latestNotes} />
        <Link
          href="/notes"
          className="mt-6 inline-block font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-accent"
        >
          All notes →
        </Link>
      </section>

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="py-12 pb-24"
      >
        <SectionHeading
          number="03"
          title={site.contact.title}
          id="contact-heading"
        />
        <p className="max-w-prose leading-relaxed text-muted">
          {site.contact.blurb}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${site.email}`}
            className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
          >
            {site.email}
          </a>
          <a
            href={site.github}
            className="rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-faint"
          >
            GitHub
          </a>
        </div>
      </section>
    </div>
  );
}

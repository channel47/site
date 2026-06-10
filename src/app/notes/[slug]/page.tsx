import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  formatDate,
  getNote,
  notes,
  readingTime,
  type NoteBlock,
} from "@/content/notes";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return notes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) return {};

  return {
    title: note.title,
    description: note.summary,
    alternates: {
      canonical: `/notes/${note.slug}`,
    },
    openGraph: {
      type: "article",
      title: note.title,
      description: note.summary,
      publishedTime: `${note.date}T00:00:00Z`,
      url: `/notes/${note.slug}`,
    },
  };
}

function Block({ block }: { block: NoteBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="mt-10 text-xl font-semibold tracking-tight text-foreground">
          {block.text}
        </h2>
      );
    case "code":
      return (
        <pre className="overflow-x-auto rounded-lg border border-border bg-surface p-4 font-mono text-sm leading-relaxed text-foreground">
          <code>{block.text}</code>
        </pre>
      );
    case "p":
      return <p className="leading-relaxed text-muted">{block.text}</p>;
  }
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();

  return (
    <div className="mx-auto max-w-2xl px-6 py-16 sm:py-20">
      <Link
        href="/notes"
        className="font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-accent"
      >
        ← All notes
      </Link>
      <article className="mt-10">
        <header>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-widest text-faint">
            <time dateTime={note.date}>{formatDate(note.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{readingTime(note)} min read</span>
          </p>
          <h1 className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
            {note.title}
          </h1>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted">
            {note.summary}
          </p>
        </header>
        <hr className="my-8 border-border" />
        <div className="flex flex-col gap-5">
          {note.body.map((block, index) => (
            <Block key={index} block={block} />
          ))}
        </div>
      </article>
      <p className="mt-16 border-t border-border pt-8 font-mono text-xs uppercase tracking-widest text-faint">
        End of transmission
      </p>
    </div>
  );
}

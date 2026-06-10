import Link from "next/link";
import { formatDate, type Note } from "@/content/notes";

export function NoteList({ notes }: { notes: Note[] }) {
  return (
    <ul className="flex flex-col">
      {notes.map((note) => (
        <li key={note.slug} className="border-b border-border">
          <Link
            href={`/notes/${note.slug}`}
            className="group -mx-3 flex flex-col gap-1 rounded-lg px-3 py-5 transition-colors hover:bg-surface"
          >
            <time
              dateTime={note.date}
              className="font-mono text-xs uppercase tracking-widest text-faint"
            >
              {formatDate(note.date)}
            </time>
            <span className="flex items-baseline justify-between gap-4">
              <span className="font-medium text-foreground transition-colors group-hover:text-accent">
                {note.title}
              </span>
              <span
                aria-hidden="true"
                className="font-mono text-sm text-faint transition-all group-hover:translate-x-0.5 group-hover:text-accent"
              >
                →
              </span>
            </span>
            <span className="text-sm leading-relaxed text-muted">
              {note.summary}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

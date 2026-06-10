import type { Metadata } from "next";
import { NoteList } from "@/components/note-list";
import { notes } from "@/content/notes";

export const metadata: Metadata = {
  title: "Notes",
  description:
    "Every transmission from Channel 47 — notes on software, design, and whatever else is on the air.",
  alternates: {
    canonical: "/notes",
  },
};

export default function NotesPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16 sm:py-20">
      <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">
        Transmission log
      </p>
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">
        Notes
      </h1>
      <p className="mt-4 max-w-prose leading-relaxed text-muted">
        Everything broadcast so far, newest first. Some are essays, some are
        sketches — the log keeps them all.
      </p>
      <div className="mt-10">
        <NoteList notes={notes} />
      </div>
    </div>
  );
}

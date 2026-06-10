/**
 * Notes are plain data so adding one is a copy-paste job: append an object
 * here and it appears on the homepage, the notes index, the sitemap, and at
 * /notes/<slug> automatically.
 */
export type NoteBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "code"; text: string };

export type Note = {
  slug: string;
  title: string;
  /** ISO date, e.g. "2026-06-10" */
  date: string;
  summary: string;
  body: NoteBlock[];
};

export const notes: Note[] = [
  {
    slug: "colophon",
    title: "Colophon: how this site is built",
    date: "2026-06-10",
    summary:
      "The full parts list for Channel 47 — framework, styling, typography, and the reasoning behind keeping all of it small.",
    body: [
      {
        type: "p",
        text: "Every station should publish its specs. This site is built with Next.js (App Router) and styled with Tailwind CSS v4 — design tokens are defined once as CSS custom properties and shared between light and dark mode, which the site follows automatically based on your system preference.",
      },
      {
        type: "p",
        text: "Type is set in Geist Sans, with Geist Mono handling the dials and labels: dates, section numbers, navigation. Both are loaded through next/font, so there's no layout shift and no request to a third-party font host.",
      },
      { type: "h2", text: "Content as data" },
      {
        type: "p",
        text: "There's no CMS and no database. Notes live in a single TypeScript file as plain objects, and every page is rendered statically at build time. Publishing a note is one commit:",
      },
      {
        type: "code",
        text: "// src/content/notes.ts\n{\n  slug: \"my-new-note\",\n  title: \"My new note\",\n  date: \"2026-06-11\",\n  summary: \"One sentence on what this is about.\",\n  body: [{ type: \"p\", text: \"Hello.\" }],\n}",
      },
      { type: "h2", text: "What's deliberately missing" },
      {
        type: "p",
        text: "No analytics, no cookies, no comment widgets, no newsletter modal. The whole site ships a few kilobytes of CSS and almost no JavaScript to the browser. If a feature would make the site heavier without making it more readable, it doesn't get built.",
      },
    ],
  },
  {
    slug: "testing-the-signal",
    title: "Hello, world: testing the signal",
    date: "2026-06-10",
    summary:
      "Channel 47 is on the air. What this site is for, and why it exists at all.",
    body: [
      {
        type: "p",
        text: "This is a test of the broadcast system. If you can read this, the signal is getting through.",
      },
      {
        type: "p",
        text: "Channel 47 is a personal site in the old sense: a home page, a place to write things down, an address on the web that belongs to one person rather than a platform. Posts here are called notes because that's the honest word for them — some will be short, some will be half-formed, and that's the point. A note you publish beats an essay you don't.",
      },
      {
        type: "p",
        text: "Expect writing about software and the craft of building it, with occasional detours. The schedule is simple: the station broadcasts when there's something worth saying, and holds a test pattern when there isn't.",
      },
      {
        type: "p",
        text: "Stay tuned.",
      },
    ],
  },
];

export function getNote(slug: string): Note | undefined {
  return notes.find((note) => note.slug === slug);
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function readingTime(note: Note): number {
  const words = note.body
    .map((block) => block.text)
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

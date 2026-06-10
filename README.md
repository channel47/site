# Channel 47

The personal site of Jackson Dean — a small, fast, tracker-free home page with
a notes section. Built with [Next.js](https://nextjs.org) (App Router) and
[Tailwind CSS v4](https://tailwindcss.com), typeset in Geist Sans and Geist
Mono, rendered fully static.

## Development

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # production build
npm run lint
```

## Editing content

All copy lives in two files — no component changes needed for day-to-day
updates:

- **`src/content/site.ts`** — name, tagline, hero/about/contact copy, links,
  and the production URL (`site.url`, used for canonical URLs, Open Graph,
  and the sitemap — update it when the domain changes).
- **`src/content/notes.ts`** — the notes. To publish one, append an object
  with a `slug`, `title`, `date`, `summary`, and a `body` made of `p`, `h2`,
  and `code` blocks. It automatically appears on the homepage, the notes
  index, `/notes/<slug>`, and the sitemap.

## Structure

```
src/
  content/         site config + notes data (edit these)
  components/      header, footer, note list, section headings
  app/
    page.tsx             homepage (hero, about, latest notes, contact)
    notes/page.tsx       notes index
    notes/[slug]/        individual note pages (statically generated)
    not-found.tsx        themed 404
    opengraph-image.tsx  generated social-share image
    icon.tsx             generated favicon
    sitemap.ts           sitemap.xml
    robots.ts            robots.txt
    manifest.ts          web app manifest
```

Design tokens (colors for light/dark mode, fonts) are defined once in
`src/app/globals.css`; the theme follows the visitor's system preference.

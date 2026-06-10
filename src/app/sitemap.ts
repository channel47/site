import type { MetadataRoute } from "next";
import { notes } from "@/content/notes";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const latestNoteDate = notes
    .map((note) => note.date)
    .sort()
    .at(-1);

  return [
    {
      url: site.url,
      lastModified: latestNoteDate,
      priority: 1,
    },
    {
      url: `${site.url}/notes`,
      lastModified: latestNoteDate,
      priority: 0.8,
    },
    ...notes.map((note) => ({
      url: `${site.url}/notes/${note.slug}`,
      lastModified: note.date,
      priority: 0.6,
    })),
  ];
}

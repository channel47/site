/**
 * Central site configuration. All copy, links, and identity live here so the
 * site can be re-worded without touching any component code.
 */
export const site = {
  name: "Channel 47",
  shortName: "CH 47",
  author: "Jackson Dean",
  tagline: "A small broadcast from one corner of the internet",
  description:
    "Channel 47 is the personal site of Jackson Dean — notes on software, design, and whatever else happens to be on the air.",
  // Update this when the site gets its production domain.
  url: "https://jacksondean.me",
  email: "jacksondean.me@gmail.com",
  github: "https://github.com/channel47",
  repo: "https://github.com/channel47/site",

  hero: {
    kicker: "On air — channel 47",
    headline: "A small broadcast from one corner of the internet.",
    lede: "Channel 47 is where Jackson Dean keeps notes on software, design, and whatever else is worth transmitting. No algorithm, no feed — just a station that's on the air when there's something to say.",
  },

  about: {
    title: "Station info",
    paragraphs: [
      "Hi, I'm Jackson. I build things for the web, and this site is the home base for that work — a place to publish notes, test ideas in public, and keep a record that I own outright.",
      "The site itself is deliberately small: a handful of pages, fast everywhere, readable on anything, and kind to your battery. There are no trackers and nothing here is trying to keep you scrolling.",
    ],
  },

  contact: {
    title: "Send a signal",
    blurb:
      "The inbox is always open. If you want to talk shop, point out a mistake in a note, or just say hello, email is the most reliable frequency.",
  },
} as const;

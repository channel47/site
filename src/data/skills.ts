// Skill catalog for the channel47 storefront.
// Single source of truth for marketplace cards, detail pages, and checkout.

export type SkillStatus = "available" | "coming-soon";

export interface Lab {
  /** Lab number, e.g. 1, 2, 3 */
  number: number;
  /** Short lab name shown in badges, e.g. "Research" */
  name: string;
}

export interface Skill {
  /** URL slug — must be unique. */
  slug: string;
  /** Card + page title. */
  title: string;
  /** One-line pitch for cards. */
  description: string;
  /** Fuller pitch for the detail page. */
  longDescription: string;
  /** Which lab this skill ships from. */
  lab: Lab;
  /** Price in whole USD (placeholder until Stripe prices are wired). */
  price: number;
  /** Short keyword tags. */
  tags: string[];
  /** Availability. Coming-soon skills are not purchasable. */
  status: SkillStatus;
  /** Slugs of skills that pair well with this one. */
  complementarySkills: string[];
  /** What the buyer actually gets. */
  includes: string[];
}

// Labs — the three working sessions the available skills came out of.
const LAB_FOUNDATION: Lab = { number: 1, name: "Foundations" };
const LAB_RESEARCH: Lab = { number: 2, name: "Research" };
const LAB_CONVERSION: Lab = { number: 3, name: "Conversion" };
const LAB_LIFECYCLE: Lab = { number: 4, name: "Lifecycle" };
const LAB_ACQUISITION: Lab = { number: 5, name: "Acquisition" };

export const skills: Skill[] = [
  {
    slug: "voice-skill-builder",
    title: "Voice Skill Builder",
    description:
      "Build a custom voice skill from any reference content. The meta-skill that creates skills.",
    longDescription:
      "Point it at a swipe file, a transcript, a competitor's emails — any reference content — and it reverse-engineers the voice into a reusable Claude skill. Every other skill in the catalog was built with this one. Learn it first and you stop renting marketing tools and start minting your own.",
    lab: LAB_FOUNDATION,
    price: 39,
    tags: ["meta-skill", "voice", "foundational"],
    status: "available",
    complementarySkills: ["customer-research", "advertorial-builder"],
    includes: [
      "The Voice Skill Builder skill (SKILL.md + prompts)",
      "Reference-ingestion workflow for any source material",
      "Voice-fingerprint template you can reuse across brands",
      "Worked example: turning a swipe file into a shippable skill",
    ],
  },
  {
    slug: "customer-research",
    title: "Customer Research",
    description:
      "Pull real customer language from Reddit, Amazon, Trustpilot, and forums. Find the words your market actually uses.",
    longDescription:
      "Stop guessing what your customer feels. This skill mines public sources — Reddit threads, Amazon reviews, Trustpilot, niche forums — and pulls back the exact phrases, objections, and desires in your market's own words. The raw material every angle and advertorial is built from.",
    lab: LAB_RESEARCH,
    price: 49,
    tags: ["research", "voice-of-customer", "data"],
    status: "available",
    complementarySkills: ["persona-builder", "angle-generator"],
    includes: [
      "The Customer Research skill",
      "Source playbook: Reddit, Amazon, Trustpilot, forums",
      "Voice-of-customer extraction prompts",
      "Structured output you can feed straight into Persona Builder",
    ],
  },
  {
    slug: "persona-builder",
    title: "Persona Builder",
    description:
      "Transform raw research into detailed buyer personas with psychographics, triggers, and objections.",
    longDescription:
      "Feed it your research and it returns buyer personas built from real data, not marketer fan-fiction. Psychographics, buying triggers, the objections that actually stall the sale — structured so every downstream skill can use them.",
    lab: LAB_RESEARCH,
    price: 49,
    tags: ["personas", "research", "strategy"],
    status: "available",
    complementarySkills: ["customer-research", "angle-generator"],
    includes: [
      "The Persona Builder skill",
      "Persona schema: psychographics, triggers, objections",
      "Research-to-persona transformation prompts",
      "Worked example built from live customer data",
    ],
  },
  {
    slug: "angle-generator",
    title: "Angle Generator",
    description:
      "Generate and rank advertising angles from your research and personas. Find the hook that converts.",
    longDescription:
      "Turns research and personas into scored advertising angles across categories, then ranks them so you test the winner first. The difference between throwing creative at the wall and knowing which hook earns the click.",
    lab: LAB_RESEARCH,
    price: 49,
    tags: ["angles", "creative", "strategy"],
    status: "available",
    complementarySkills: ["persona-builder", "advertorial-builder"],
    includes: [
      "The Angle Generator skill",
      "8-category angle framework with scoring",
      "Ranking rubric to prioritize what to test",
      "Hand-off format for the Advertorial Builder",
    ],
  },
  {
    slug: "advertorial-builder",
    title: "Advertorial Builder",
    description:
      "Turn a winning angle into a ready-to-ship presell page. The full advertorial, built.",
    longDescription:
      "The payoff. Hand it a winning angle and it builds the full advertorial — the presell page that earns the sale before it asks for it. Structure, hooks, proof, and CTA, written from your research. This is the part the free plugins don't include.",
    lab: LAB_CONVERSION,
    price: 79,
    tags: ["advertorial", "presell", "conversion"],
    status: "available",
    complementarySkills: ["angle-generator", "customer-research"],
    includes: [
      "The Advertorial Builder skill",
      "Full presell-page structure (hook → proof → CTA)",
      "Section-by-section generation + critique prompts",
      "Annotated example advertorial you can model",
    ],
  },

  // ── Coming soon ──────────────────────────────────────────────
  {
    slug: "email-marketing",
    title: "Email Marketing",
    description:
      "Lifecycle flows and broadcasts built from your research — welcome, nurture, win-back, the whole sequence.",
    longDescription:
      "Lifecycle email built on the same voice-of-customer foundation: welcome series, nurture, abandoned-cart, win-back. Coming soon.",
    lab: LAB_LIFECYCLE,
    price: 59,
    tags: ["email", "lifecycle", "retention"],
    status: "coming-soon",
    complementarySkills: ["customer-research", "persona-builder"],
    includes: [],
  },
  {
    slug: "google-ads",
    title: "Google Ads",
    description:
      "PMax-first campaign architecture and daily optimization, codified from a $6M+ account.",
    longDescription:
      "Account structure, tCPA cadence, and the optimization frameworks from a PMax-heavy account spending $6M+. Coming soon.",
    lab: LAB_ACQUISITION,
    price: 79,
    tags: ["google-ads", "pmax", "acquisition"],
    status: "coming-soon",
    complementarySkills: ["angle-generator", "advertorial-builder"],
    includes: [],
  },
  {
    slug: "static-ad-creative",
    title: "Static Ad Creative",
    description:
      "Turn winning angles into scroll-stopping static ad concepts, copy, and layout direction.",
    longDescription:
      "Concepts, hook copy, and layout direction for static ads — built straight from your angles. Coming soon.",
    lab: LAB_CONVERSION,
    price: 49,
    tags: ["creative", "static-ads", "design"],
    status: "coming-soon",
    complementarySkills: ["angle-generator", "advertorial-builder"],
    includes: [],
  },
];

// ── Helpers ────────────────────────────────────────────────────

const skillBySlug = new Map(skills.map((s) => [s.slug, s]));

export function getSkill(slug: string): Skill | undefined {
  return skillBySlug.get(slug);
}

export function getAvailableSkills(): Skill[] {
  return skills.filter((s) => s.status === "available");
}

export function getComingSoonSkills(): Skill[] {
  return skills.filter((s) => s.status === "coming-soon");
}

/** Resolve complementary slugs to full skills, dropping any that don't resolve. */
export function getComplementarySkills(skill: Skill): Skill[] {
  return skill.complementarySkills
    .map((slug) => skillBySlug.get(slug))
    .filter((s): s is Skill => Boolean(s));
}

/** Skills grouped by lab, in lab-number order. */
export function getSkillsByLab(): { lab: Lab; skills: Skill[] }[] {
  const groups = new Map<number, { lab: Lab; skills: Skill[] }>();
  for (const skill of skills) {
    const existing = groups.get(skill.lab.number);
    if (existing) existing.skills.push(skill);
    else groups.set(skill.lab.number, { lab: skill.lab, skills: [skill] });
  }
  return [...groups.values()].sort((a, b) => a.lab.number - b.lab.number);
}

/** Format a whole-dollar price as a display string. */
export function formatPrice(price: number): string {
  return `$${price}`;
}

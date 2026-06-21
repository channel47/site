import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SkillCard from "@/components/SkillCard";
import SkillBuyActions from "@/components/SkillBuyActions";
import DFYSection from "@/components/DFYSection";
import {
  getSkill,
  getComplementarySkills,
  getAvailableSkills,
  formatPrice,
  skills,
} from "@/data/skills";

export function generateStaticParams() {
  return skills.map((skill) => ({ slug: skill.slug }));
}

export async function generateMetadata(
  props: PageProps<"/skills/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const skill = getSkill(slug);
  if (!skill) return { title: "Skill not found — channel47" };

  const title = `${skill.title} — channel47`;
  return {
    title,
    description: skill.description,
    openGraph: {
      title,
      description: skill.description,
      url: `https://channel47.dev/skills/${skill.slug}`,
      siteName: "channel47",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: skill.description,
      creator: "@ctrlswing",
    },
  };
}

export default async function SkillDetailPage(
  props: PageProps<"/skills/[slug]">,
) {
  const { slug } = await props.params;
  const skill = getSkill(slug);
  if (!skill) notFound();

  const available = skill.status === "available";
  const complementary = getComplementarySkills(skill).filter(
    (s) => s.status === "available",
  );
  // Fallback so the "works well with" row is never empty.
  const related =
    complementary.length > 0
      ? complementary
      : getAvailableSkills().filter((s) => s.slug !== skill.slug).slice(0, 3);

  const labTag = `Lab ${String(skill.lab.number).padStart(2, "0")} · ${skill.lab.name}`;

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-4xl px-6 pt-12 pb-20 sm:pt-16">
        {/* Back link */}
        <Link
          href="/skills"
          className="inline-flex items-center gap-1.5 font-mono text-xs tracking-tight text-muted transition-colors hover:text-accent"
        >
          <span aria-hidden>←</span> Back to all skills
        </Link>

        {/* Header */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span className="badge text-accent/80">{labTag}</span>
          {!available && (
            <span className="badge rounded-full border border-line-strong px-2 py-0.5 text-faint">
              Coming soon
            </span>
          )}
          {skill.tags.map((tag) => (
            <span key={tag} className="badge text-faint">
              {tag}
            </span>
          ))}
        </div>

        <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
          {skill.title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          {skill.longDescription}
        </p>

        {/* Buy box */}
        <div className="mt-9 max-w-2xl rounded-xl border border-line-strong bg-surface p-6 sm:p-7">
          {available ? (
            <>
              <div className="mb-5 flex items-baseline gap-3">
                <span className="text-3xl font-semibold tracking-tight text-fg">
                  {formatPrice(skill.price)}
                </span>
                <span className="font-mono text-xs text-faint">
                  one-time · yours to keep
                </span>
              </div>
              <SkillBuyActions slug={skill.slug} price={skill.price} />
              <p className="mt-4 font-mono text-xs leading-relaxed text-faint">
                Instant download after checkout. Runs inside Claude — no API
                keys, no infrastructure.
              </p>
            </>
          ) : (
            <div>
              <p className="text-lg font-semibold tracking-tight text-fg">
                Not shipped yet.
              </p>
              <p className="mt-2 leading-relaxed text-muted">
                This skill is on the roadmap. Get on the list and you’ll be first
                to know when it drops.
              </p>
              <Link
                href="/#about"
                className="mt-5 inline-block font-mono text-xs tracking-tight text-accent underline-offset-4 hover:underline"
              >
                Join the list →
              </Link>
            </div>
          )}
        </div>

        {/* What's included */}
        {skill.includes.length > 0 && (
          <div className="mt-16 max-w-2xl">
            <p className="eyebrow mb-6">What’s included</p>
            <ul className="space-y-4">
              {skill.includes.map((item) => (
                <li key={item} className="flex gap-3.5">
                  <span aria-hidden className="mt-1 text-accent">
                    ✓
                  </span>
                  <span className="leading-relaxed text-muted">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Works well with */}
      {related.length > 0 && (
        <section className="border-t border-line">
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
            <p className="eyebrow mb-8">Works well with</p>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((s) => (
                <SkillCard key={s.slug} skill={s} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* DFY branch */}
      <section className="border-t border-line bg-surface/30">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <DFYSection
            eyebrow="Done for you"
            title={`Want ${skill.title} done for you?`}
            body="Skip the build entirely. Hand me the brand and I’ll run this — and the rest of the pipeline — end to end, then deliver the finished assets. One call to scope it."
          />
        </div>
      </section>
    </main>
  );
}

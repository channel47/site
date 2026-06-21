import type { Metadata } from "next";
import SkillGrid from "@/components/SkillGrid";
import DFYSection from "@/components/DFYSection";
import { getSkillsByLab } from "@/data/skills";

export const metadata: Metadata = {
  title: "Skills — channel47",
  description:
    "The full catalog of AI marketing skills for vibe marketers — customer research, personas, angles, advertorials, and more. Built from real DTC accounts.",
  openGraph: {
    title: "Skills — channel47",
    description:
      "The full catalog of AI marketing skills for vibe marketers. Built from real DTC accounts.",
    url: "https://channel47.dev/skills",
    siteName: "channel47",
    type: "website",
  },
};

export default function SkillsPage() {
  const labs = getSkillsByLab();

  return (
    <main className="flex-1">
      {/* Header */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-10 sm:pt-20">
        <p className="eyebrow mb-5">The catalog</p>
        <h1 className="max-w-2xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
          Every skill, organized by lab.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          Each lab is a working session that produced a set of skills. Start with
          Foundations, or jump straight to the one you need.
        </p>
      </section>

      {/* Labs */}
      <section className="mx-auto max-w-6xl px-6 pb-8">
        <div className="space-y-16">
          {labs.map(({ lab, skills }) => (
            <div key={lab.number}>
              <div className="mb-7 flex items-baseline gap-4 border-b border-line pb-4">
                <span className="font-mono text-sm tabular-nums text-accent">
                  Lab {String(lab.number).padStart(2, "0")}
                </span>
                <h2 className="text-xl font-semibold tracking-tight">
                  {lab.name}
                </h2>
                <span className="ml-auto font-mono text-xs text-faint">
                  {skills.length} skill{skills.length === 1 ? "" : "s"}
                </span>
              </div>
              <SkillGrid skills={skills} />
            </div>
          ))}
        </div>
      </section>

      {/* DFY */}
      <section className="mt-8 border-t border-line bg-surface/30">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <DFYSection
            title="Rather skip the catalog entirely?"
            body="If you’d sooner have the whole pipeline run for you and just receive the finished assets, that’s the done-for-you path. One call and I’ll scope it."
          />
        </div>
      </section>
    </main>
  );
}

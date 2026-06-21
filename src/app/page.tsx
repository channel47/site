import Link from "next/link";
import SignupForm from "@/components/SignupForm";
import SkillGrid from "@/components/SkillGrid";
import DFYSection from "@/components/DFYSection";
import { getAvailableSkills } from "@/data/skills";

export default function Home() {
  const featured = getAvailableSkills();

  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-16 sm:pt-28">
        <p className="eyebrow mb-5">AI marketing skills · open-source roots</p>
        <h1 className="max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
          Skills for vibe marketers.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          channel47 is where you get AI-powered marketing skills that run inside
          Claude — research, angles, advertorials — plus a done-for-you option
          when you’d rather have it handled. Buy a skill, install it, ship the
          work the same day.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
          <Link
            href="/skills"
            className="rounded-md bg-accent px-6 py-3.5 text-sm font-semibold tracking-tight text-bg transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            Browse all skills
          </Link>
          <a
            href="#dfy"
            className="font-mono text-sm text-muted underline-offset-4 transition-colors hover:text-accent hover:underline"
          >
            Or have it done for you →
          </a>
        </div>
      </section>

      {/* Featured skills */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow mb-4">Featured skills</p>
              <h2 className="text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                Pick a skill. Install it. Ship.
              </h2>
            </div>
            <Link
              href="/skills"
              className="hidden whitespace-nowrap font-mono text-xs tracking-tight text-muted underline-offset-4 transition-colors hover:text-accent hover:underline sm:block"
            >
              View all →
            </Link>
          </div>

          <SkillGrid skills={featured} />

          <div className="mt-8 sm:hidden">
            <Link
              href="/skills"
              className="font-mono text-xs tracking-tight text-accent underline-offset-4 hover:underline"
            >
              View all skills →
            </Link>
          </div>
        </div>
      </section>

      {/* DFY services */}
      <section id="dfy" className="scroll-mt-24 border-t border-line bg-surface/30">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <DFYSection />
        </div>
      </section>

      {/* Social proof / about */}
      <section id="about" className="scroll-mt-24 border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <p className="eyebrow mb-8">Why trust this</p>
          <div className="grid gap-10 sm:grid-cols-3">
            <div>
              <p className="font-mono text-3xl font-semibold tracking-tight text-accent">
                3.2k+
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                vibe marketers following along and running the open-source
                plugins.
              </p>
            </div>
            <div>
              <p className="font-mono text-3xl font-semibold tracking-tight text-accent">
                $6M+
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                in DTC ad spend managed by Jackson, the practitioner these skills
                are built from.
              </p>
            </div>
            <div>
              <p className="font-mono text-3xl font-semibold tracking-tight text-accent">
                MIT
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                the research pipeline underneath is free and open-source. The
                paid skills are the layer that ships the work.
              </p>
            </div>
          </div>
          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted">
            I’m Jackson. These aren’t course theories — every skill is pulled
            from real accounts and real DTC spend. The free plugins prove the
            method; the paid skills are the parts that turn research into
            finished, shippable work.
          </p>
        </div>
      </section>

      {/* Email capture */}
      <section className="border-t border-line bg-surface/30">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <div className="max-w-xl">
            <p className="eyebrow mb-5">Not ready to buy?</p>
            <h2 className="text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
              Get on the list.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              New skills, the open-source plugins, and the occasional teardown —
              straight to your inbox. No funnel, no spam.
            </p>
            <div className="mt-8">
              <SignupForm location="home-footer" buttonText="Keep me posted" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

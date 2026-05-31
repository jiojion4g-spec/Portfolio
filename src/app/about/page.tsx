import type { Metadata } from "next";
import Link from "next/link";
import { profile, education, experience, languages } from "@/content/profile";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "About",
  description:
    "Shubhrajyoti Sarkar — Bachelor of Planning at SPA New Delhi. Education, experience, interests, and career goals in urban and regional planning.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A planner shaped by maps, surveys, and the field."
        intro={profile.positioning}
      />

      {/* Story */}
      <section className="border-b border-line py-24 sm:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="eyebrow">The story</span>
            </Reveal>
          </div>
          <div className="lg:col-span-8 space-y-6 text-[17px] leading-relaxed text-ink-soft">
            <Reveal>
              <p>
                I grew up in Nagaon, Assam — a region that knows flooding intimately — and that
                proximity to water, risk, and resilience runs through much of my work. I am
                completing my Bachelor of Planning at the School of Planning and Architecture, New
                Delhi, where I have built a practice around one idea: planning decisions should be
                grounded in spatial evidence.
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <p>
                Across studio, competition, and internship work I have moved between scales — from a
                single intersection at the Sahibabad RRTS to a four-district regional plan in Tamil
                Nadu. The common thread is method: GIS-based spatial analysis, primary surveys,
                quantitative economics, and statutory policy review, translated into recommendations
                that hold up under scrutiny.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                My thesis — a ward-level Urban Flood Resilience Index for Guwahati — brought these
                threads together and won first position at NOSPlan Dristi 2026. With an AIR of 39 in
                GATE 2026, I am now looking toward research, consulting, and graduate study in
                climate resilience, infrastructure, and public policy.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="border-b border-line py-24 sm:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Education" title="Academic foundation" />
          <div className="mt-12 border-t border-line">
            {education.map((e, i) => (
              <Reveal key={e.institution + i} delay={i * 0.05}>
                <article className="grid gap-4 border-b border-line py-7 sm:grid-cols-12 sm:items-baseline">
                  <div className="sm:col-span-3">
                    <span className="font-mono text-sm text-accent">{e.period}</span>
                  </div>
                  <div className="sm:col-span-6">
                    <h3 className="font-serif text-xl font-light text-ink">{e.institution}</h3>
                    <p className="mt-1 text-[15px] text-ink-soft">{e.qualification}</p>
                    {e.note && <p className="mt-1 text-sm text-muted">{e.note}</p>}
                  </div>
                  <div className="sm:col-span-3 sm:text-right">
                    <span className="font-mono text-sm text-ink">{e.result}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="border-b border-line bg-paper-2 py-24 sm:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Experience" title="Field & professional work" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {experience.map((x, i) => (
              <Reveal key={x.org} delay={i * 0.08}>
                <article className="flex h-full flex-col border border-line bg-paper p-7">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-label text-muted">
                    <span>{x.role}</span>
                    <span>{x.period}</span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-light leading-snug text-ink">{x.org}</h3>
                  <p className="mt-1 text-sm text-accent">{x.project} · {x.location}</p>
                  <ul className="mt-5 space-y-3">
                    {x.points.map((p) => (
                      <li key={p} className="flex gap-3 text-[14px] leading-relaxed text-ink-soft">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interests + Goals + Languages */}
      <section className="py-24 sm:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-2">
          <Reveal>
            <div>
              <span className="eyebrow">Focus &amp; interests</span>
              <h3 className="display-2 mt-4">What I want to work on.</h3>
              <ul className="mt-8 space-y-4">
                {[
                  "Climate resilience & blue-green infrastructure",
                  "GIS-based spatial analysis & decision tools",
                  "Regional & economic planning",
                  "Housing, land use, and transit-oriented development",
                  "Public policy & urban governance",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-4 border-b border-line pb-4 text-[16px] text-ink-soft">
                    <span className="font-mono text-xs text-accent">→</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex h-full flex-col gap-8">
              <div className="border border-line bg-ink p-8 text-paper">
                <span className="eyebrow text-accent-soft">Career goals</span>
                <div className="mt-5 flex flex-wrap gap-2">
                  {profile.goals.map((g) => (
                    <span key={g} className="border border-line-dark px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-paper/80">
                      {g}
                    </span>
                  ))}
                </div>
              </div>
              <div className="border border-line p-8">
                <span className="eyebrow">Languages</span>
                <div className="mt-5 flex flex-wrap gap-2">
                  {languages.map((l) => (
                    <span key={l} className="border border-line px-3 py-1.5 text-[14px] text-ink-soft">
                      {l}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                href="/resume"
                className="link-underline inline-flex items-center font-mono text-xs uppercase tracking-label text-accent"
              >
                See the full résumé →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

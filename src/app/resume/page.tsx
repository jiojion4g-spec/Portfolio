import type { Metadata } from "next";
import Link from "next/link";
import {
  profile,
  education,
  experience,
  skillGroups,
  achievements,
  languages,
} from "@/content/profile";
import { projects } from "@/content/projects";
import Reveal from "@/components/ui/Reveal";
import ResumeActions from "@/components/ui/ResumeActions";

export const metadata: Metadata = {
  title: "Résumé",
  description:
    "Interactive résumé of Shubhrajyoti Sarkar — Bachelor of Planning, SPA New Delhi. Education, experience, skills, selected projects, and achievements.",
};

// A compact, document-style résumé that reads from the same source of truth
// as the rest of the site. Designed to print cleanly to PDF.
export default function ResumePage() {
  const selected = projects.filter((p) => p.featured || p.type === "Competition").slice(0, 5);

  return (
    <section className="relative pt-32 pb-24 sm:pt-40">
      <div className="map-grid pointer-events-none absolute inset-x-0 top-0 h-64 opacity-30 print:hidden" />

      <div className="container-page relative max-w-4xl">
        {/* Masthead */}
        <Reveal>
          <header className="flex flex-col gap-8 border-b border-line pb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-accent" />
                <span className="eyebrow">Résumé</span>
              </div>
              <h1 className="mt-5 font-serif text-5xl font-light tracking-tightest text-ink sm:text-6xl">
                {profile.name}
              </h1>
              <p className="mt-3 text-lg text-ink-soft">{profile.role}</p>
              <p className="mt-1 text-sm text-muted">{profile.tagline}</p>
            </div>
            <ResumeActions />
          </header>
        </Reveal>

        {/* Contact line */}
        <Reveal delay={0.05}>
          <div className="flex flex-wrap gap-x-8 gap-y-2 border-b border-line py-5 font-mono text-[12px] text-ink-soft">
            <span>{profile.location}</span>
            <a href={`mailto:${profile.email}`} className="link-underline">
              {profile.email}
            </a>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="link-underline">
              {profile.phone}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline text-accent">
              LinkedIn
            </a>
          </div>
        </Reveal>

        {/* Summary */}
        <ResumeBlock label="Profile" delay={0.05}>
          <p className="max-w-prose text-[15px] leading-relaxed text-ink-soft">{profile.summary}</p>
        </ResumeBlock>

        {/* Education */}
        <ResumeBlock label="Education">
          <div className="space-y-5">
            {education.map((e) => (
              <div key={e.institution + e.period} className="grid gap-1 sm:grid-cols-12 sm:items-baseline">
                <span className="font-mono text-[12px] text-accent sm:col-span-3">{e.period}</span>
                <div className="sm:col-span-6">
                  <p className="font-serif text-lg font-light text-ink">{e.institution}</p>
                  <p className="text-[14px] text-ink-soft">{e.qualification}</p>
                </div>
                <span className="font-mono text-[12px] text-ink sm:col-span-3 sm:text-right">{e.result}</span>
              </div>
            ))}
          </div>
        </ResumeBlock>

        {/* Experience */}
        <ResumeBlock label="Experience">
          <div className="space-y-7">
            {experience.map((x) => (
              <div key={x.org}>
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <p className="font-serif text-lg font-light text-ink">
                    {x.role} · {x.org}
                  </p>
                  <span className="font-mono text-[12px] text-muted">{x.period}</span>
                </div>
                <p className="mt-0.5 text-[13px] text-accent">{x.project} · {x.location}</p>
                <ul className="mt-3 space-y-2">
                  {x.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[14px] leading-relaxed text-ink-soft">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ResumeBlock>

        {/* Selected projects */}
        <ResumeBlock label="Selected projects">
          <div className="space-y-4">
            {selected.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="group block border-b border-line pb-4 last:border-0"
              >
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <p className="font-serif text-lg font-light text-ink transition-colors group-hover:text-accent">
                    {p.title}
                  </p>
                  <span className="font-mono text-[12px] text-muted">{p.year}</span>
                </div>
                <p className="mt-1 max-w-prose text-[14px] leading-relaxed text-ink-soft">{p.summary}</p>
              </Link>
            ))}
          </div>
        </ResumeBlock>

        {/* Skills */}
        <ResumeBlock label="Skills & tools">
          <div className="grid gap-6 sm:grid-cols-2">
            {skillGroups.map((g) => (
              <div key={g.label}>
                <p className="font-mono text-[11px] uppercase tracking-label text-muted">{g.label}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">{g.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </ResumeBlock>

        {/* Achievements */}
        <ResumeBlock label="Achievements & leadership">
          <div className="space-y-4">
            {achievements.map((a) => (
              <div key={a.title} className="grid gap-1 sm:grid-cols-12 sm:items-baseline">
                <span className="font-mono text-[12px] text-accent sm:col-span-2">{a.year}</span>
                <div className="sm:col-span-10">
                  <p className="text-[15px] font-medium text-ink">{a.title}</p>
                  <p className="mt-0.5 text-[14px] leading-relaxed text-ink-soft">{a.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </ResumeBlock>

        {/* Languages */}
        <ResumeBlock label="Languages">
          <p className="text-[14px] text-ink-soft">{languages.join(" · ")}</p>
        </ResumeBlock>
      </div>
    </section>
  );
}

function ResumeBlock({
  label,
  children,
  delay = 0,
}: {
  label: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <Reveal delay={delay}>
      <div className="grid gap-5 border-b border-line py-9 sm:grid-cols-12 sm:gap-8">
        <div className="sm:col-span-3">
          <h2 className="eyebrow-muted">{label}</h2>
        </div>
        <div className="sm:col-span-9">{children}</div>
      </div>
    </Reveal>
  );
}

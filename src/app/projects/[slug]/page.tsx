import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects, getProject } from "@/content/projects";
import ProjectVisual from "@/components/visuals/ProjectVisual";
import Reveal from "@/components/ui/Reveal";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary },
  };
}

function Block({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-line py-14 sm:py-16">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <span className="eyebrow">{label}</span>
            <h2 className="mt-3 font-serif text-2xl font-light leading-snug text-ink sm:text-[1.7rem]">
              {title}
            </h2>
          </Reveal>
        </div>
        <div className="lg:col-span-8">
          <Reveal delay={0.05}>{children}</Reveal>
        </div>
      </div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-4">
      {items.map((it, i) => (
        <li key={i} className="flex gap-4 text-[16px] leading-relaxed text-ink-soft">
          <span className="mt-1 font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <article>
      {/* Hero */}
      <header className="relative overflow-hidden border-b border-line pt-32 sm:pt-40">
        <div className="container-page">
          <Link
            href="/projects"
            className="link-underline inline-flex items-center gap-2 font-mono text-xs uppercase tracking-label text-muted hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" /> All work
          </Link>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-ink px-2.5 py-1 font-mono text-[10px] uppercase tracking-label text-paper">
                  {project.type}
                </span>
                <span className="border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-label text-ink-soft">
                  {project.group}
                </span>
                {project.featured && (
                  <span className="bg-clay px-2.5 py-1 font-mono text-[10px] uppercase tracking-label text-paper">
                    Featured
                  </span>
                )}
              </div>
              <h1 className="display-1 mt-6 text-balance">{project.title}</h1>
              <p className="lede mt-5 max-w-xl">{project.subtitle}</p>
            </div>

            <div className="lg:col-span-5">
              <dl className="grid grid-cols-2 gap-px border border-line bg-line">
                {[
                  ["Year", project.year],
                  ["Location", project.location],
                  ["Role", project.role],
                  ["Type", project.type],
                ].map(([k, v]) => (
                  <div key={k} className="bg-paper px-4 py-4">
                    <dt className="font-mono text-[10px] uppercase tracking-label text-muted">{k}</dt>
                    <dd className="mt-1.5 text-[13px] leading-snug text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Key visual */}
        <div className="container-page mt-12">
          <div className="aspect-[16/8] w-full overflow-hidden border border-line">
            <ProjectVisual variant={project.visual} className="h-full w-full" />
          </div>
        </div>

        {/* Metrics */}
        <div className="container-page mt-px">
          <dl className="grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">
            {project.metrics.map((m) => (
              <div key={m.label} className="bg-paper px-5 py-6">
                <dt className="font-serif text-3xl font-light text-accent">{m.value}</dt>
                <dd className="mt-2 font-mono text-[10px] uppercase leading-relaxed tracking-wider text-muted">
                  {m.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* Overview */}
      <section className="container-page py-16 sm:py-20">
        <Reveal>
          <p className="max-w-4xl font-serif text-2xl font-light leading-snug text-ink sm:text-[2rem] sm:leading-[1.3]">
            {project.overview}
          </p>
        </Reveal>
      </section>

      <div className="container-page">
        <Block label="Context" title="The brief & the gap">
          <p className="max-w-prose text-[16px] leading-relaxed text-ink-soft">{project.context}</p>
        </Block>

        <Block label="Objectives" title="What the work set out to do">
          <List items={project.objectives} />
        </Block>

        <Block label="Methodology" title="How it was done">
          <List items={project.methodology} />
        </Block>

        <Block label="Analysis" title="What the data showed">
          <List items={project.analysis} />
        </Block>

        <Block label="Outcomes" title="Results & recommendations">
          <List items={project.outcomes} />
        </Block>

        <Block label="Tools & skills" title="What it took">
          <div className="space-y-8">
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-label text-muted">Tools</p>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((t) => (
                  <span key={t} className="bg-ink px-3 py-1.5 font-mono text-[11px] text-paper">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-label text-muted">Skills demonstrated</p>
              <div className="flex flex-wrap gap-2">
                {project.skills.map((s) => (
                  <span key={s} className="border border-line px-3 py-1.5 text-[14px] text-ink-soft">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Block>
      </div>

      {/* Next project */}
      <Link
        href={`/projects/${next.slug}`}
        className="group block border-t border-line bg-paper-2 py-16 transition-colors duration-500 hover:bg-ink"
      >
        <div className="container-page flex items-center justify-between gap-6">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-label text-muted transition-colors group-hover:text-paper/50">
              Next project
            </span>
            <p className="mt-3 font-serif text-3xl font-light text-ink transition-colors duration-500 group-hover:text-paper sm:text-4xl">
              {next.title}
            </p>
          </div>
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-all duration-500 group-hover:border-paper group-hover:text-paper">
            <ArrowRight className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </article>
  );
}

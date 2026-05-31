import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeatured } from "@/content/projects";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";

export default function FeaturedProjects() {
  const featured = getFeatured();
  return (
    <section className="border-t border-line bg-paper-2 py-24 sm:py-32">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Selected work" index="02" title="Projects that show how I think." />
          <Link
            href="/projects"
            className="link-underline group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-label text-ink-soft hover:text-accent"
          >
            All work
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

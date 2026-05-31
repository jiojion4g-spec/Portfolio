"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import ProjectVisual from "@/components/visuals/ProjectVisual";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="group flex h-full flex-col overflow-hidden border border-line bg-paper transition-colors duration-500 hover:border-accent"
      >
        {/* Visual */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <div className="absolute inset-0 transition-transform duration-[900ms] ease-smooth group-hover:scale-[1.04]">
            <ProjectVisual variant={project.visual} className="h-full w-full" />
          </div>
          <div className="absolute left-0 top-0 m-4 flex items-center gap-2">
            <span className="bg-ink px-2.5 py-1 font-mono text-[10px] uppercase tracking-label text-paper">
              {project.type}
            </span>
            {project.featured && (
              <span className="bg-clay px-2.5 py-1 font-mono text-[10px] uppercase tracking-label text-paper">
                Featured
              </span>
            )}
          </div>
          <div className="absolute bottom-0 right-0 m-4 flex h-9 w-9 items-center justify-center rounded-full bg-paper text-ink opacity-0 transition-all duration-500 group-hover:opacity-100">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col gap-3 border-t border-line p-6">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-label text-muted">
            <span>{project.group}</span>
            <span>{project.year}</span>
          </div>
          <h3 className="font-serif text-2xl font-light leading-tight tracking-tight text-ink transition-colors duration-300 group-hover:text-accent">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-ink-soft">{project.summary}</p>
          <div className="mt-auto flex flex-wrap gap-2 pt-3">
            {project.tools.slice(0, 3).map((t) => (
              <span key={t} className="border border-line px-2 py-0.5 font-mono text-[10px] text-muted">
                {t}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

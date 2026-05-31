"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects, projectGroupOrder, type ProjectGroup } from "@/content/projects";
import ProjectCard from "@/components/ui/ProjectCard";

const ALL = "All work";

export default function ProjectsExplorer() {
  const [filter, setFilter] = useState<string>(ALL);

  // Only show groups that actually contain projects
  const groups = useMemo(
    () => projectGroupOrder.filter((g) => projects.some((p) => p.group === g)),
    []
  );

  const filtered = useMemo(() => {
    if (filter === ALL) return projects;
    return projects.filter((p) => p.group === (filter as ProjectGroup));
  }, [filter]);

  const chips = [ALL, ...groups];

  return (
    <div>
      {/* Filter bar */}
      <div className="sticky top-16 z-30 -mx-6 mb-12 border-y border-line bg-paper/90 px-6 py-4 backdrop-blur-md sm:top-20 sm:mx-0 sm:rounded-none">
        <div className="flex flex-wrap items-center gap-2">
          {chips.map((c) => {
            const active = filter === c;
            const count = c === ALL ? projects.length : projects.filter((p) => p.group === c).length;
            return (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`group inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors duration-300 ${
                  active
                    ? "border-ink bg-ink text-paper"
                    : "border-line text-ink-soft hover:border-accent hover:text-accent"
                }`}
              >
                {c}
                <span className={active ? "text-paper/60" : "text-muted"}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard project={p} index={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

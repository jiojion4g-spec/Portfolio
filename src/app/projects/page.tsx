import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ProjectsExplorer from "@/components/sections/ProjectsExplorer";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected urban and regional planning projects by Shubhrajyoti Sarkar — flood resilience, crowd management, regional economics, housing, transport, and governance.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Selected work · 2023–2026"
        title="Nine projects across scale and method."
        intro="From a single intersection to a four-district region — studio, competition, thesis, and internship work, each grounded in spatial evidence."
      />
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <ProjectsExplorer />
        </div>
      </section>
    </>
  );
}

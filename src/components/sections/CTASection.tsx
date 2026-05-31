import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import Reveal from "@/components/ui/Reveal";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden border-t border-line py-28 sm:py-36">
      <div className="map-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full border border-line" />
      <div className="container-page relative text-center">
        <Reveal>
          <span className="eyebrow">Let&apos;s build something measurable</span>
          <h2 className="display-1 mx-auto mt-6 max-w-4xl text-balance">
            Have a project, role, or programme in mind?
          </h2>
          <p className="lede mx-auto mt-7 max-w-xl">
            I&apos;m open to research and planning internships, urban consulting and GIS roles, and
            graduate study — in India and internationally.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 bg-ink px-8 py-4 font-mono text-xs uppercase tracking-label text-paper transition-colors duration-300 hover:bg-accent"
            >
              Get in touch
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href={profile.cvPath}
              className="link-underline inline-flex items-center font-mono text-xs uppercase tracking-label text-ink-soft hover:text-ink"
            >
              Download CV
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

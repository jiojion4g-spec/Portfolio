import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line-dark bg-ink text-paper">
      <div className="container-page py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow text-accent-soft">Open to opportunities</p>
            <p className="mt-5 max-w-md font-serif text-2xl font-light leading-snug text-paper sm:text-3xl">
              Looking for research, planning, GIS, or consulting roles — and graduate study.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="link-underline mt-7 inline-flex items-center gap-2 font-mono text-sm text-paper"
            >
              {profile.email}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-6">
            <div>
              <p className="eyebrow-muted">Navigate</p>
              <ul className="mt-5 space-y-3">
                {[
                  ["/about", "About"],
                  ["/projects", "Work"],
                  ["/resume", "Résumé"],
                  ["/contact", "Contact"],
                ].map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="link-underline text-sm text-paper/80 hover:text-paper">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow-muted">Elsewhere</p>
              <ul className="mt-5 space-y-3">
                <li>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline text-sm text-paper/80 hover:text-paper">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={`mailto:${profile.email}`} className="link-underline text-sm text-paper/80 hover:text-paper">
                    Email
                  </a>
                </li>
                <li>
                  <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="link-underline text-sm text-paper/80 hover:text-paper">
                    {profile.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 select-none overflow-hidden">
          <p className="font-serif font-light leading-none tracking-tightest text-paper/[0.07]" style={{ fontSize: "clamp(3rem, 16vw, 14rem)" }}>
            Sarkar
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-line-dark pt-8 font-mono text-[11px] uppercase tracking-label text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <span>© {year} Shubhrajyoti Sarkar</span>
          <span>Urban & Regional Planning · SPA New Delhi</span>
        </div>
      </div>
    </footer>
  );
}

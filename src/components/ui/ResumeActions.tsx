"use client";

import { Download, Printer } from "lucide-react";
import { profile } from "@/content/profile";

export default function ResumeActions() {
  return (
    <div className="flex flex-wrap items-center gap-3 print:hidden">
      <a
        href={profile.cvPath}
        download
        className="group inline-flex items-center gap-2 bg-ink px-5 py-3 font-mono text-[11px] uppercase tracking-label text-paper transition-colors hover:bg-accent"
      >
        <Download className="h-3.5 w-3.5" />
        Download CV
      </a>
      <button
        type="button"
        onClick={() => window.print()}
        className="group inline-flex items-center gap-2 border border-line px-5 py-3 font-mono text-[11px] uppercase tracking-label text-ink-soft transition-colors hover:border-accent hover:text-accent"
      >
        <Printer className="h-3.5 w-3.5" />
        Print / Save PDF
      </button>
    </div>
  );
}

import { skillGroups } from "@/content/profile";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function SkillsSnapshot() {
  return (
    <section className="border-t border-line py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Capabilities"
          index="03"
          title="A planner's toolkit — spatial, quantitative, and communicative."
        />

        <div className="mt-14 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.label} delay={(i % 3) * 0.06}>
              <div className="flex h-full flex-col bg-paper p-7">
                <div className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <h3 className="font-mono text-xs uppercase tracking-label text-ink">{g.label}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <li
                      key={item}
                      className="border border-line px-3 py-1.5 text-[13px] text-ink-soft transition-colors duration-300 hover:border-accent hover:text-accent"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

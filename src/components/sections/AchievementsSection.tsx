import { achievements } from "@/content/profile";
import Reveal from "@/components/ui/Reveal";

export default function AchievementsSection() {
  return (
    <section className="border-t border-line-dark bg-ink py-24 text-paper sm:py-32">
      <div className="container-page">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-paper/50">04</span>
            <span className="h-px w-8 bg-line-dark" />
            <span className="eyebrow text-accent-soft">Recognition</span>
          </div>
          <h2 className="display-2 mt-4 max-w-3xl text-paper">
            Tested in competition, recognised nationally.
          </h2>
        </Reveal>

        <div className="mt-14 border-t border-line-dark">
          {achievements.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.04}>
              <article className="group grid gap-4 border-b border-line-dark py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                <div className="sm:col-span-2">
                  <span className="font-mono text-sm text-accent-soft">{a.year}</span>
                </div>
                <div className="sm:col-span-4">
                  <h3 className="font-serif text-xl font-light leading-snug text-paper sm:text-2xl">
                    {a.title}
                  </h3>
                  <span className="mt-2 inline-block font-mono text-[10px] uppercase tracking-label text-paper/40">
                    {a.kind}
                  </span>
                </div>
                <div className="sm:col-span-6">
                  <p className="text-[15px] leading-relaxed text-paper/70">{a.detail}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

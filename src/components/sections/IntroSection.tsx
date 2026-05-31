import { profile } from "@/content/profile";
import Reveal from "@/components/ui/Reveal";

export default function IntroSection() {
  return (
    <section className="border-t border-line py-24 sm:py-32">
      <div className="container-page grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-muted">01</span>
              <span className="h-px w-8 bg-line" />
              <span className="eyebrow">Profile</span>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <Reveal>
            <p className="font-serif text-2xl font-light leading-snug text-ink sm:text-[2rem] sm:leading-[1.25]">
              {profile.summary}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2">
              {profile.pillars.map((p, i) => (
                <li key={p} className="flex items-baseline gap-4 bg-paper px-6 py-5">
                  <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[15px] leading-snug text-ink-soft">{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

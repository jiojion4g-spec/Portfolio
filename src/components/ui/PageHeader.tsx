import Reveal from "@/components/ui/Reveal";

interface Props {
  eyebrow: string;
  title: string;
  intro?: string;
}

export default function PageHeader({ eyebrow, title, intro }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-line pt-36 pb-16 sm:pt-44 sm:pb-20">
      <div className="map-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="container-page relative">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-accent" />
            <span className="eyebrow">{eyebrow}</span>
          </div>
          <h1 className="display-1 mt-6 max-w-4xl text-balance">{title}</h1>
          {intro && <p className="lede mt-7 max-w-2xl text-pretty">{intro}</p>}
        </Reveal>
      </div>
    </section>
  );
}

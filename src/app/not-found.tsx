import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden pt-32">
      <div className="map-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="container-page relative">
        <span className="eyebrow">Error 404</span>
        <h1 className="display-1 mt-6 max-w-3xl">This route isn&rsquo;t on the map.</h1>
        <p className="lede mt-6 max-w-xl">
          The page you are looking for has moved or never existed. Let&rsquo;s get you back to solid ground.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/"
            className="bg-ink px-6 py-3.5 font-mono text-[11px] uppercase tracking-label text-paper transition-colors hover:bg-accent"
          >
            Back home
          </Link>
          <Link
            href="/projects"
            className="border border-line px-6 py-3.5 font-mono text-[11px] uppercase tracking-label text-ink-soft transition-colors hover:border-accent hover:text-accent"
          >
            View work
          </Link>
        </div>
      </div>
    </section>
  );
}

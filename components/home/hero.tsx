import Link from "next/link";

export function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:gap-16 md:py-24 lg:gap-24">
      <div className="max-w-xl">
        <h1 className="mt-5 font-serif text-7xl leading-[1.05] tracking-tight text-hero-title uppercase sm:text-5xl lg:text-[80px]">
          Don&apos;t guess your scent
        </h1>
        <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
          Explore fragrances through scent, performance and community.
        </p>
        <div className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <Link
            href="/fragrances"
            className="inline-flex h-11 items-center justify-center rounded-full bg-cta-primary-bg px-6 text-xs font-medium tracking-widest text-cta-primary-fg uppercase transition-opacity hover:opacity-90"
          >
            Explore Fragrances
          </Link>
          <Link
            href="/index"
            className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-surface px-6 text-xs font-medium tracking-widest text-foreground uppercase transition-colors hover:bg-elevated"
          >
            Explore Rankings
          </Link>
        </div>
      </div>

      <article className="flex min-h-80 flex-col justify-between bg-hero-card p-8 sm:min-h-96 sm:p-10">
        <p className="text-xs font-medium tracking-widest text-pink-amber uppercase">
          Volume 01 — Evening Study
        </p>
        <div>
          <h2 className="max-w-xs font-serif text-[32px] leading-[1.05] text-primary sm:text-4xl ">
            A quiet study <br></br>in oud & rose
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            Start with the feeling. Let the data bring it into focus.
          </p>
        </div>
      </article>
    </section>
  );
}

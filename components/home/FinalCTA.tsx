import Link from "next/link";

export function FinalCTA() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="w-full px-4 py-16 sm:px-8 md:px-12 md:py-20 lg:px-16 lg:py-19"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center border border-border bg-elevated px-6 py-20 text-center sm:px-12 sm:py-24 md:px-16 md:py-28 lg:px-20 lg:py-10">
        <p className="text-[11px] font-medium tracking-widest text-pink-amber uppercase sm:text-xs">
          The Elixa Invitation
        </p>
        <h2
          id="final-cta-heading"
          className="mt-10 w-full font-serif text-4xl leading-[1.12] tracking-tight text-hero-title sm:mt-12 sm:text-5xl md:mt-14 md:text-6xl lg:text-7xl"
        >
          Find the fragrance worth wearing.
        </h2>
        <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted sm:mt-8 sm:text-base sm:leading-7">
          Explore scents, compare performance, and discover what the Elixa
          community is wearing.
        </p>
        <div className="mt-12 flex w-full max-w-md flex-col items-stretch gap-3 sm:mt-16 sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-3">
          <Link
            href="/fragrances"
            className="inline-flex h-12 items-center justify-center bg-cta-primary-bg px-8 text-[11px] font-medium tracking-widest text-cta-primary-fg uppercase transition-opacity hover:opacity-90"
          >
            Explore Fragrances
          </Link>
          <Link
            href="/index"
            className="inline-flex h-12 items-center justify-center border border-border bg-transparent px-8 text-[11px] font-medium tracking-widest text-foreground uppercase transition-colors hover:bg-background"
          >
            Explore the Index
          </Link>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const exampleMetrics = [
  { label: "Rating", value: "4.7", accent: "dusty-rose" },
  { label: "Longevity", value: "10", accent: "dusty-rose" },
  { label: "Sillage", value: "Radiant", accent: "french-blue" },
] as const;

const exampleScore = 94;

export function ElixaIndexIntro() {
  return (
    <section
      aria-labelledby="elixa-index-heading"
      className="mx-auto w-full max-w-6xl px-6 pb-20 pt-8 md:pb-28 md:pt-12"
    >
      <div className="rounded-sm border border-border bg-elevated px-8 py-12 sm:px-12 sm:py-14 md:px-16 md:py-16 lg:px-20 lg:py-16">
        <div className="grid items-start gap-12 md:grid-cols-2 md:gap-12 lg:gap-16">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-widest text-pink-amber uppercase">
              Introducing the Elixa Index
            </p>
            <h2
              id="elixa-index-heading"
              className="mt-4 font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl"
            >
              Performance, made legible.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
              A transparent score built from community rating, longevity and
              sillage — so a fragrance earns its place, not just its attention.
            </p>
            <Link
              href="/index"
              className="mt-8 inline-flex h-10 items-center gap-2 rounded-sm border border-foreground px-5 text-[11px] font-medium tracking-widest text-foreground uppercase transition-colors hover:bg-background"
            >
              Read the Index
              <ArrowUpRight className="size-3.5" aria-hidden />
            </Link>
          </div>

          <figure className="min-w-0 w-full">
            <figcaption className="sr-only">
              Example Elixa Score of {exampleScore}, composed of community
              rating {exampleMetrics[0].value}, longevity{" "}
              {exampleMetrics[1].value}, and sillage {exampleMetrics[2].value}.
            </figcaption>

            <dl className="grid w-full grid-cols-3 gap-4 sm:gap-6">
              {exampleMetrics.map((metric) => (
                <div key={metric.label} className="min-w-0">
                  <dt
                    className={cn(
                      "text-[10px] font-medium tracking-widest uppercase",
                      metric.accent === "french-blue"
                        ? "text-dusty-rose"
                        : "text-dusty-rose",
                    )}
                  >
                    {metric.label}
                  </dt>
                  <dd className="mt-2 border-b border-border pb-2 font-serif text-2xl leading-none text-foreground sm:text-3xl">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex w-full items-start justify-between gap-6 sm:mt-12">
              <div className="min-w-0 max-w-[14rem]">
                <p className="text-[10px] font-medium tracking-widest text-muted uppercase">
                  Elixa Score
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  A composite of community rating, longevity and sillage — one
                  clear number.
                </p>
              </div>
              <p className="shrink-0 font-serif text-7xl leading-none tracking-tight text-french-blue md:text-8xl">
                {exampleScore}
              </p>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}

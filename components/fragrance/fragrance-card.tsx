import Link from "next/link";
import type { Fragrance } from "@/types";

interface FragranceCardProps {
  fragrance: Fragrance;
}

export function FragranceCard({ fragrance }: FragranceCardProps) {
  return (
    <article className="h-full border border-border bg-surface">
      <Link
        href={`/fragrances/${fragrance.id}`}
        className="flex h-full flex-col justify-between p-6 sm:p-8"
      >
        <div>
          <div className="flex items-start justify-between gap-4">
            <p className="text-xs font-medium tracking-widest text-muted uppercase">
              {fragrance.brand}
            </p>
            <div className="shrink-0 text-right">
              <p className="text-[10px] font-medium tracking-widest text-muted uppercase">
                Elixa Score
              </p>
              <p className="mt-1 font-serif text-3xl leading-none text-foreground">
                {fragrance.score}
              </p>
            </div>
          </div>

          <h3 className="mt-3 max-w-[12rem] font-serif text-3xl leading-tight text-foreground italic">
            {fragrance.name}
          </h3>

          <p className="mt-3 text-sm text-muted">
            {fragrance.gender}
            <span className="mx-2 text-border" aria-hidden>
              ·
            </span>
            {fragrance.concentration}
          </p>

          <p className="mt-4 text-[10px] font-medium tracking-widest text-dusty-rose uppercase">
            {fragrance.accords.join("  ")}
          </p>
        </div>

        <dl className="mt-10 grid grid-cols-3 gap-3 border-t border-border pt-5">
          <div>
            <dt className="text-[10px] font-medium tracking-widest text-muted uppercase">
              Rating
            </dt>
            <dd className="mt-1.5 font-serif text-xl text-foreground">
              {fragrance.rating.toFixed(1)}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-medium tracking-widest text-muted uppercase">
              Longevity
            </dt>
            <dd className="mt-1.5 font-serif text-xl text-foreground">
              {fragrance.longevity}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-medium tracking-widest text-muted uppercase">
              Sillage
            </dt>
            <dd className="mt-1.5 font-serif text-xl text-foreground">
              {fragrance.sillage}
            </dd>
          </div>
        </dl>
      </Link>
    </article>
  );
}

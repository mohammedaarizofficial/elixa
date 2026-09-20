import { FragranceCard } from "@/components/fragrance/fragrance-card";
import { getTopPerformers } from "@/lib/fragrances";

export function TopPerformers() {
  const fragrances = getTopPerformers();

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-16">
        <div className="max-w-xl">
          <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-foreground uppercase sm:text-5xl">
            Top Performers
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-french-blue md:pb-1 md:text-right">
          Fragrances that stand out across scent, longevity and sillage.
        </p>
      </div>

      <ul className="mt-12 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-3 md:gap-5">
        {fragrances.map((fragrance) => (
          <li key={fragrance.id}>
            <FragranceCard fragrance={fragrance} />
          </li>
        ))}
      </ul>
    </section>
  );
}

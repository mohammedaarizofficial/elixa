import { ReviewRow } from "@/components/home/ReviewRow";
import { communityReviews } from "@/data/reviews";

export function CommunityReviews() {
  return (
    <section
      aria-labelledby="community-reviews-heading"
      className="mx-auto w-full max-w-6xl px-6 pb-20 pt-8 md:pb-28 md:pt-12"
    >
      <div className="grid items-start gap-12 md:grid-cols-12 md:gap-12 lg:gap-20">
        <div className="md:col-span-5">
          <p className="text-xs font-medium tracking-widest text-pink-amber uppercase">
            From the community
          </p>
          <h2
            id="community-reviews-heading"
            className="mt-4 max-w-md font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl"
          >
            The part no score can tell you.
          </h2>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted sm:text-base sm:leading-7">
            Real wear, real memory, considered words. Elixa reviews leave room
            for nuance.
          </p>
          <button
            type="button"
            className="mt-8 inline-flex h-10 items-center rounded-sm border border-border px-6 text-[11px] font-medium tracking-widest text-foreground uppercase"
          >
            Join the conversation
          </button>
        </div>

        <div className="min-w-0 md:col-span-7">
          <ul className="divide-y divide-border border border-border bg-surface px-8 py-10 sm:px-10 sm:py-12 md:px-12 md:py-5">
            {communityReviews.map((review) => (
              <li
                key={review.id}
                className="py-10 first:pt-0 last:pb-0 md:py-5 md:first:pt-0 md:last:pb-0"
              >
                <ReviewRow review={review} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

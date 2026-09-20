import type { Review } from "@/types";

interface ReviewRowProps {
  review: Review;
}

export function ReviewRow({ review }: ReviewRowProps) {
  return (
    <article>
      <div className="flex items-start justify-between gap-6">
        <h3 className="min-w-0 font-serif text-xl leading-none text-foreground sm:text-lg">
          {review.userName}
        </h3>
        <p className="shrink-0 font-serif text-xl leading-none text-pink-amber sm:text-4xl">
          {review.rating}
        </p>
      </div>

      <p className="mt-3 text-[10px] font-medium tracking-widest text-dusty-rose uppercase">
        {review.fragranceName}
      </p>

      <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted sm:text-sm sm:leading-7">
        {review.text}
      </p>

      <p className="mt-6 text-[10px] font-medium tracking-widest uppercase">
        <span className="text-french-blue">{review.context}</span>
        <span className="text-muted"> · {review.relativeDate}</span>
      </p>
    </article>
  );
}

"use client";

import { Star, Quote } from "lucide-react";
import { AutoCarousel } from "./AutoCarousel";
import { SiteReview } from "@/lib/types";
import { DEFAULT_SITE_SETTINGS } from "@/lib/default-settings";

export function HomeReviewSection({
  reviews = DEFAULT_SITE_SETTINGS.reviews,
}: {
  reviews?: SiteReview[];
}) {
  return (
    <section className="py-14">
      <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B45309]">
            Verified Guest Notes
          </span>
          <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
            Stories From Recent Stays
          </h2>
        </div>
        <p className="text-xs font-medium text-[#78716C] sm:text-sm">
          4.96 ★ average across private villa bookings
        </p>
      </div>

      <AutoCarousel intervalMs={3000}>
        {reviews.map((review, i) => (
          <article
            key={i}
            className="flex h-[260px] flex-col justify-between rounded-2xl border border-[#E7E0D8] bg-white p-6 shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex gap-1 text-[#B45309]">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-[#B45309]" />
                  ))}
                </div>
                <Quote className="h-5 w-5 text-[#E7E0D8]" />
              </div>

              <p className="mt-4 line-clamp-4 font-serif text-lg leading-relaxed text-[#1C1917]">
                &ldquo;{review.quote}&rdquo;
              </p>
            </div>

            <div className="mt-6 border-t border-[#EFE9E1] pt-4">
              <p className="text-sm font-semibold text-[#1C1917]">
                {review.name}
              </p>
              <p className="mt-0.5 text-xs text-[#78716C]">
                {review.stay} · {review.nights}
              </p>
            </div>
          </article>
        ))}
      </AutoCarousel>
    </section>
  );
}

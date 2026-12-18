"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronsRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { reviews } from "@/data/reviews";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ReviewCard, ReviewsSampleNote } from "@/components/shared/ReviewCard";
import { cn } from "@/lib/cn";

/** Mobile: бір экранда бір карточка, свайп (scroll-snap) және индикаторлар */
export function MobileReviews() {
  const { t } = useLang();
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const hasSample = reviews.some((r) => r.sample);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const w = el.clientWidth;
      if (w > 0) setIndex(Math.round(el.scrollLeft / w));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (i: number) => {
    const el = track.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div className="a11y-mobile section-pad mx-auto max-w-xl lg:hidden">
      <div className="px-4 sm:px-6">
        <SectionHeading eyebrow={t.reviews.eyebrow} title={t.reviews.title} subtitle={t.reviews.subtitle} />
        {hasSample ? <ReviewsSampleNote className="mt-3 rounded-[18px]" /> : null}
      </div>

      <Reveal className="mt-5">
        <ul
          ref={track}
          aria-label={t.reviews.title}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth"
        >
          {reviews.map((review, i) => (
            <li key={review.name + i} className="w-full shrink-0 snap-center px-4 pt-2 pb-4 sm:px-6">
              <ReviewCard review={review} index={i} />
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-center gap-3 px-4">
          <div className="flex items-center">
            {reviews.map((review, i) => (
              <button
                key={review.name + i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={t.reviews.goTo(i + 1)}
                aria-current={index === i ? "true" : undefined}
                className="grid h-8 min-w-6 place-items-center px-0.5"
              >
                <span className={cn("block h-2.5 rounded-full transition-all duration-300", index === i ? "w-7 bg-pink-deep" : "w-2.5 bg-pink-deep/25")} />
              </button>
            ))}
          </div>
          <span className="inline-flex items-center gap-1 text-[0.78125rem] font-bold text-ink-soft">
            {t.reviews.swipeHint}
            <ChevronsRight className="h-4 w-4 text-pink-deep" />
          </span>
        </div>
      </Reveal>
    </div>
  );
}

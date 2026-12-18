"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { reviews } from "@/data/reviews";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ReviewCard, ReviewsSampleNote } from "@/components/shared/ReviewCard";
import { cn } from "@/lib/cn";

const VISIBLE = 3;
/** Карточкалар арасындағы саңылау (px) — gap пен ығысу есебінде бірдей */
const GAP = 20;

export function DesktopReviews() {
  const { t } = useLang();
  const maxStart = Math.max(0, reviews.length - VISIBLE);
  const [start, setStart] = useState(0);
  const hasSample = reviews.some((r) => r.sample);

  const arrow =
    "grid h-11 w-11 place-items-center rounded-full bg-white text-blue shadow-soft ring-1 ring-blue/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue hover:text-white disabled:pointer-events-none disabled:opacity-40";

  return (
    <div className="a11y-desktop section-pad mx-auto hidden max-w-[73.75rem] px-6 lg:block xl:px-10">
      <SectionHeading eyebrow={t.reviews.eyebrow} title={t.reviews.title} subtitle={t.reviews.subtitle} />
      {hasSample ? <ReviewsSampleNote className="mt-4" /> : null}

      <Reveal className="relative mt-7 xl:mt-8">
        <div className="-mx-3 overflow-hidden px-3 pt-2 pb-5">
          <ul
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ gap: GAP, transform: `translateX(calc(${-start} * (100% + ${GAP}px) / ${VISIBLE}))` }}
          >
            {reviews.map((review, i) => {
              const visible = i >= start && i < start + VISIBLE;
              return (
                <li
                  key={review.name + i}
                  aria-hidden={!visible}
                  inert={!visible}
                  className={cn(
                    "shrink-0 transition-opacity duration-500",
                    visible ? "opacity-100" : "opacity-40",
                  )}
                  style={{ width: `calc((100% - ${GAP * (VISIBLE - 1)}px) / ${VISIBLE})` }}
                >
                  <ReviewCard review={review} index={i} />
                </li>
              );
            })}
          </ul>
        </div>

        {maxStart > 0 ? (
          <div className="mt-1 flex items-center justify-center gap-4">
            <button type="button" className={arrow} onClick={() => setStart((s) => Math.max(0, s - 1))} disabled={start === 0} aria-label={t.reviews.prev}>
              <ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
            </button>
            <div className="flex items-center gap-1.5">
              {Array.from({ length: maxStart + 1 }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setStart(i)}
                  aria-label={t.reviews.goTo(i + 1)}
                  aria-current={start === i ? "true" : undefined}
                  className="grid h-8 min-w-5 place-items-center px-0.5"
                >
                  <span className={cn("block h-2 rounded-full transition-all duration-300", start === i ? "w-7 bg-blue" : "w-2 bg-blue/20")} />
                </button>
              ))}
            </div>
            <button type="button" className={arrow} onClick={() => setStart((s) => Math.min(maxStart, s + 1))} disabled={start === maxStart} aria-label={t.reviews.next}>
              <ChevronRight className="h-5 w-5" strokeWidth={2.5} />
            </button>
          </div>
        ) : null}
      </Reveal>
    </div>
  );
}

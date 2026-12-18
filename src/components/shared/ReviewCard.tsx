"use client";

import { Quote } from "lucide-react";
import { useLang } from "@/lib/i18n";
import type { Review } from "@/data/reviews";
import { StarShape } from "./Decor";
import { cn } from "@/lib/cn";

/** Аватар түстері — сайттың көк-қызғылт палитрасы */
const avatarTones = [
  "bg-gradient-to-br from-blue to-blue-deep text-white",
  "bg-gradient-to-br from-pink to-pink-deep text-white",
  "bg-gradient-to-br from-sun to-[#FFAA1F] text-ink",
  "bg-gradient-to-br from-sky to-blue text-white",
  "bg-gradient-to-br from-blush to-pink text-ink",
];

/** Бір бұрышы «өткір» жұмсақ пішін — сайттағы карточкалармен үндес */
const shapes = [
  "rounded-[32px_32px_32px_12px]",
  "rounded-[12px_32px_32px_32px]",
  "rounded-[32px_12px_32px_32px]",
  "rounded-[32px_32px_12px_32px]",
];

/** Пікір карточкасы: жұлдыздар → мәтін → сызық → аватар, есім, бала туралы */
export function ReviewCard({ review, index, className }: { review: Review; index: number; className?: string }) {
  const { t, lang } = useLang();
  const initial = review.name.trim().charAt(0).toUpperCase();

  return (
    <figure
      className={cn(
        "group relative flex h-full flex-col overflow-hidden bg-white p-5 card-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_44px_-24px_rgb(43_95_232/0.5)] lg:p-6",
        shapes[index % shapes.length],
        className,
      )}
    >
      <Quote
        aria-hidden="true"
        strokeWidth={1.4}
        className="absolute -top-1 right-4 h-16 w-16 rotate-180 text-blue-soft transition-transform duration-500 group-hover:-rotate-[168deg]"
      />

      <div className="relative flex items-center justify-between gap-2">
        <div className="flex gap-1" role="img" aria-label={t.reviews.rating(review.rating)}>
          {Array.from({ length: 5 }, (_, i) => (
            <StarShape key={i} className={cn("h-[18px] w-[18px]", i < review.rating ? "text-sun" : "text-blue-soft")} />
          ))}
        </div>
        {review.sample ? (
          <span className="rounded-full bg-pink-soft px-2.5 py-0.5 text-[0.71875rem] font-black tracking-wide text-pink-deep uppercase">
            {t.reviews.sampleBadge}
          </span>
        ) : null}
      </div>

      <blockquote className="relative mt-4 flex-1 text-[0.90625rem] leading-relaxed font-semibold text-ink lg:text-[0.9375rem]">
        <p>{review.text[lang]}</p>
      </blockquote>

      <div aria-hidden="true" className="relative mt-4 h-px bg-gradient-to-r from-blue/15 via-pink/25 to-transparent" />

      <figcaption className="relative mt-4 flex items-center gap-3">
        <span
          aria-hidden="true"
          className={cn(
            "grid h-11 w-11 shrink-0 place-items-center rounded-full text-[1.0625rem] font-black shadow-soft ring-[3px] ring-white",
            avatarTones[index % avatarTones.length],
          )}
        >
          {initial}
        </span>
        <span className="min-w-0">
          <span className="block text-[0.9375rem] leading-tight font-black text-blue">{review.name}</span>
          <span className="mt-0.5 block text-[0.8125rem] leading-tight font-bold text-ink-soft">{review.child[lang]}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/** Демо пікірлер туралы ескерту (кемінде біреуі `sample` болса) */
export function ReviewsSampleNote({ className }: { className?: string }) {
  const { t } = useLang();
  return (
    <p
      className={cn(
        "mx-auto max-w-xl rounded-full bg-white/70 px-4 py-1.5 text-center text-[0.78125rem] leading-snug font-bold text-ink-soft ring-1 ring-blue/10",
        className,
      )}
    >
      {t.reviews.sampleNote}
    </p>
  );
}

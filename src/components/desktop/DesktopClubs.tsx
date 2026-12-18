"use client";

import { useLang } from "@/lib/i18n";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { clubIcons } from "@/components/shared/icons";
import { clubTones } from "@/components/shared/clubStyles";
import { cn } from "@/lib/cn";

/**
 * 9 үйірме — 3×3 ықшам тор. Әр карточканың бір бұрышы «өткір»,
 * ол бұрыш карточкадан карточкаға ауысып, тор біркелкі әрі ойнақы көрінеді.
 */
const shapes = [
  "rounded-[44px_44px_44px_16px]",
  "rounded-[16px_44px_44px_44px]",
  "rounded-[44px_16px_44px_44px]",
  "rounded-[44px_44px_16px_44px]",
];

export function DesktopClubs() {
  const { t } = useLang();

  return (
    <div className="a11y-desktop section-pad relative mx-auto hidden max-w-[77.5rem] px-6 lg:block xl:px-10">
      <SectionHeading eyebrow={t.clubs.eyebrow} title={t.clubs.title} subtitle={t.clubs.subtitle} />

      <ul className="mt-8 grid grid-cols-3 gap-4 xl:mt-9 xl:gap-5">
        {t.clubs.items.map((club, i) => {
          const Icon = clubIcons[i % clubIcons.length];
          const tone = clubTones[i % clubTones.length];
          return (
            <Reveal as="li" key={club.title} delay={0.05 * i} className={shapes[i % shapes.length]}>
              <article
                className={cn(
                  "group relative flex h-full items-start gap-4 overflow-hidden card-soft rounded-[inherit] p-5 transition-all duration-500 hover:-translate-y-1.5 xl:gap-5 xl:p-6",
                  tone.card,
                )}
              >
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.4}
                  className={cn(
                    "absolute -right-3 -bottom-5 h-24 w-24 transition-transform duration-700 group-hover:-rotate-12 group-hover:scale-110 xl:h-28 xl:w-28",
                    tone.ghost,
                  )}
                />
                <span
                  className={cn(
                    "relative grid h-[52px] w-[52px] shrink-0 place-items-center shadow-soft transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 xl:h-[58px] xl:w-[58px]",
                    i % 3 === 0 ? "blob-a" : i % 3 === 1 ? "blob-b" : "blob-c",
                    tone.icon,
                  )}
                >
                  <Icon className="h-6 w-6 xl:h-7 xl:w-7" strokeWidth={1.8} />
                </span>
                <div className="relative min-w-0">
                  <span className={cn("text-[0.78125rem] font-black tracking-[0.2em]", tone.num)}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className={cn("font-display mt-0.5 text-[1.2rem] leading-tight font-black xl:text-[1.3rem]", tone.title)}>
                    {club.title}
                  </h3>
                  <p className={cn("mt-1.5 text-[0.875rem] leading-snug font-semibold xl:text-[0.90625rem]", tone.text)}>
                    {club.text}
                  </p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </ul>
    </div>
  );
}

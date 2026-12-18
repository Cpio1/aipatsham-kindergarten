"use client";

import { Check, Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { site } from "@/data/site";
import type { SiteImage } from "@/lib/images";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PhotoFrame } from "@/components/shared/PhotoFrame";
import { CloudShape, FlowerShape, MoonShape, Sparkle, StarShape } from "@/components/shared/Decor";
import { clip } from "@/components/shared/ShapeDefs";
import { featureCardShapes, featureIconShapes, featureTones } from "@/components/shared/featureShapes";
import { featureIcons, groupIcons } from "@/components/shared/icons";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const groupStyles = [
  {
    // 1-топ — «күн»: үсті толқынды
    card: "bg-gradient-to-br from-white to-blue-soft",
    shape: "wave",
    icon: "bg-blue text-white blob-a",
    num: "text-blue/10",
    age: "bg-blue-soft text-blue",
    dot: "bg-blue",
  },
  {
    // 2-топ — «жұлдыз»: бұлт бөрікшелері бар
    card: "bg-gradient-to-br from-white to-pink-soft rounded-[48px_48px_48px_48px] lg:translate-y-5",
    shape: "cloud",
    icon: "bg-pink-deep text-white blob-b",
    num: "text-pink/20",
    age: "bg-pink-soft text-pink-deep",
    dot: "bg-pink-deep",
  },
  {
    // 3-топ — «ай»: арка
    card: "bg-gradient-to-br from-blue-soft via-white to-pink-soft rounded-[50%_50%_40px_40px/120px_120px_40px_40px]",
    shape: "arch",
    icon: "bg-sun text-ink blob-c",
    num: "text-sun/30",
    age: "bg-[#FFF1CC] text-ink",
    dot: "bg-sun",
  },
];

export function DesktopAbout({ image }: { image: SiteImage | null }) {
  const { t } = useLang();

  return (
    <div className="a11y-desktop relative hidden lg:block">
      <div className="section-pad mx-auto max-w-[77.5rem] px-6 xl:px-10">
        <div className="grid grid-cols-[0.9fr_1.1fr] items-center gap-10 xl:gap-14">
          {/* Фото */}
          <Reveal x={-30} y={0} className="relative mx-auto w-full max-w-[22.5rem] xl:max-w-[26.25rem]">
            <div aria-hidden="true" className="blob-c absolute inset-[-4%] rotate-[-8deg] bg-blue-soft" />
            <div aria-hidden="true" className="dots absolute -right-4 -bottom-4 h-20 w-20 text-pink/40" />
            <PhotoFrame
              image={image}
              alt={t.about.photoAlt}
              variant="about"
              position="50% 30%"
              sizes="(min-width: 1024px) 420px, 1px"
              className="relative aspect-[4/4.6] rounded-[150px_150px_40px_40px] shadow-[0_32px_60px_-30px_rgb(38_52_81/0.5)] ring-8 ring-white"
            />
            <MoonShape className="animate-float absolute -top-3 -left-3 h-10 w-10 text-sun" />
            <CloudShape className="animate-drift absolute -top-6 right-[8%] w-20 text-white drop-shadow-[0_8px_12px_rgb(43_95_232/0.18)]" />
            <svg aria-hidden="true" viewBox="0 0 120 120" className="pointer-events-none absolute -bottom-8 -left-10 h-28 w-28 text-pink/50">
              <path d="M10 110 A100 100 0 0 1 110 10" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
            </svg>
            <FlowerShape className="animate-float-slow absolute -right-4 top-[30%] h-8 w-8 text-pink" />
            <div className="absolute -bottom-5 left-[10%] flex items-center gap-2.5 rounded-[20px] bg-white px-4 py-2.5 shadow-[0_20px_40px_-18px_rgb(38_52_81/0.35)]">
              <span className="font-display text-[1.75rem] leading-none font-black text-pink-deep">{site.groupsCount}</span>
              <span className="text-[0.8125rem] leading-tight font-bold text-ink-soft">
                {t.hero.stats[1].label}
                <br />
                {site.ages.from}–{site.ages.to} {t.hero.stats[0].label}
              </span>
            </div>
          </Reveal>

          {/* Мәтін */}
          <div>
            <SectionHeading align="left" eyebrow={t.about.eyebrow} title={t.about.title} />
            <Reveal delay={0.1}>
              <p className="mt-4 text-[1rem] leading-relaxed font-semibold text-ink-soft">{t.about.lead}</p>
            </Reveal>
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {t.about.features.map((f, i) => {
                const Icon = featureIcons[i];
                const tone = featureTones[i % featureTones.length];
                return (
                  <Reveal
                    as="li"
                    key={f.title}
                    delay={0.08 * i}
                    className={cn(
                      "group flex gap-3.5 card-soft p-3.5 transition-all duration-300 hover:-translate-y-1",
                      featureCardShapes[i % featureCardShapes.length],
                      tone.card,
                      i === 4 && "col-span-2",
                      i % 2 === 1 && "translate-y-2",
                    )}
                  >
                    <span
                      className={cn(
                        "grid h-10 w-10 shrink-0 place-items-center shadow-soft transition-transform duration-300 group-hover:rotate-[-8deg]",
                        featureIconShapes[i % featureIconShapes.length],
                        tone.icon,
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-[0.9375rem] leading-snug font-extrabold text-ink">{f.title}</span>
                      <span className="mt-0.5 block text-[0.84375rem] leading-snug font-semibold text-ink-soft">{f.text}</span>
                    </span>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Топтар */}
        <div className="relative mt-16 xl:mt-20">
          <Sparkle className="animate-twinkle absolute top-2 left-[18%] h-4 w-4 text-pink" />
          <StarShape className="animate-twinkle absolute top-0 right-[20%] h-6 w-6 text-sun [animation-delay:1.2s]" />
          <Reveal className="mx-auto max-w-2xl text-center">
            <h3 className="font-display text-[1.9rem] font-black tracking-tight text-blue">{t.about.groupsTitle}</h3>
            <p className="mt-2 text-[0.96875rem] font-semibold text-ink-soft">{t.about.groupsIntro}</p>
          </Reveal>

          <ul className="mt-8 grid grid-cols-3 gap-5 xl:gap-6">
            {t.about.groups.map((g, i) => {
              const s = groupStyles[i % groupStyles.length];
              const Icon = groupIcons[i];
              return (
                <Reveal
                  as="li"
                  key={g.name}
                  delay={0.12 * i}
                  className={cn("relative drop-shadow-[0_18px_22px_rgb(43_95_232/0.16)]", i === 1 && "lg:translate-y-5")}
                >
                  {s.shape === "cloud" ? <GroupPuffs /> : null}
                  <div
                    style={s.shape === "wave" ? clip("waveTop") : undefined}
                    className={cn(
                      "group relative h-full overflow-hidden p-6 transition-transform duration-500 hover:-translate-y-2 xl:p-7",
                      s.card.replace("lg:translate-y-5", ""),
                      s.shape === "wave" && "rounded-[0_0_44px_44px] pt-9 xl:pt-10",
                      s.shape === "arch" && "pt-10 xl:pt-11",
                    )}
                  >
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.3}
                      className={cn(
                        "absolute -right-3 -bottom-4 h-28 w-28 transition-transform duration-700 group-hover:-rotate-12 group-hover:scale-110",
                        s.num,
                      )}
                    />
                    <span
                      className={cn(
                        "relative grid h-13 w-13 place-items-center shadow-soft transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6",
                        s.icon,
                      )}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <h4 className="font-display relative mt-4 text-[1.75rem] leading-tight font-black text-blue xl:text-[1.9rem]">
                      {g.name}
                    </h4>
                    <span className={cn("relative mt-1.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.875rem] font-black", s.age)}>
                      <span aria-hidden="true" className={cn("h-2 w-2 rounded-full", s.dot)} />
                      {g.age}
                    </span>
                    <ul className="relative mt-3 grid gap-2">
                      {t.about.groupPoints.map((p) => (
                        <li key={p} className="flex items-center gap-2.5 text-[0.90625rem] font-bold text-ink">
                          <span className={cn("grid h-5 w-5 place-items-center rounded-full text-white", s.dot)}>
                            <Check className="h-3 w-3" strokeWidth={3.5} />
                          </span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </ul>

          <Reveal className="mt-12 flex items-center justify-center gap-4 text-center">
            <p className="text-[0.9375rem] font-bold text-ink-soft">{t.about.groupsNote}</p>
            <ButtonLink href={site.phone.tel} variant="white" size="sm" icon={<Phone className="h-4 w-4" />}>
              {site.phone.display}
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

/** 2-топ карточкасының үстіндегі бұлт «бөрікшелері» (карточкамен бірге көтеріледі) */
function GroupPuffs() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute -top-5 left-1/2 z-0 flex -translate-x-1/2 items-end">
      <span className="h-9 w-9 rounded-full bg-white" />
      <span className="-ml-3 h-14 w-14 rounded-full bg-white" />
      <span className="-ml-3 h-10 w-10 rounded-full bg-white" />
    </div>
  );
}

"use client";

import { Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { site } from "@/data/site";
import type { SiteImage } from "@/lib/images";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PhotoFrame } from "@/components/shared/PhotoFrame";
import { CloudShape, FlowerShape, MoonShape } from "@/components/shared/Decor";
import { clip } from "@/components/shared/ShapeDefs";
import { featureCardShapes, featureIconShapes, featureTones } from "@/components/shared/featureShapes";
import { featureIcons, groupIcons } from "@/components/shared/icons";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const groupTone = [
  // Desktop-тағыдай үш түрлі силуэт: толқынды үсті, бұлт бөрікшелері, арка
  { card: "bg-gradient-to-br from-white to-blue-soft rounded-[0_0_32px_32px] pt-7", icon: "bg-blue text-white", num: "text-blue/15", age: "bg-blue-soft text-blue", dot: "bg-blue" },
  { card: "bg-gradient-to-br from-white to-pink-soft rounded-[36px]", icon: "bg-pink-deep text-white", num: "text-pink/25", age: "bg-pink-soft text-pink-deep", dot: "bg-pink-deep" },
  {
    card: "bg-gradient-to-r from-blue-soft via-white to-pink-soft rounded-[50%_50%_32px_32px/64px_64px_32px_32px] pt-7",
    icon: "bg-sun text-ink",
    num: "text-sun/35",
    age: "bg-[#FFF1CC] text-ink",
    dot: "bg-sun",
  },
];

export function MobileAbout({ image }: { image: SiteImage | null }) {
  const { t } = useLang();

  return (
    <div className="a11y-mobile section-pad mx-auto max-w-xl px-4 sm:px-6 lg:hidden">
      <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />

      <Reveal className="relative mx-auto mt-7 max-w-[21.25rem] sm:max-w-[23.75rem]">
        <div aria-hidden="true" className="blob-a absolute inset-x-1 inset-y-[-4%] rotate-[6deg] bg-blue-soft" />
        <PhotoFrame
          image={image}
          alt={t.about.photoAlt}
          variant="about"
          position="50% 30%"
          sizes="(max-width: 1023px) 90vw, 1px"
          className="relative aspect-[4/3.4] rounded-[120px_120px_36px_36px] shadow-[0_24px_50px_-28px_rgb(38_52_81/0.5)] ring-[6px] ring-white"
        />
        <MoonShape className="animate-float absolute -top-2 left-0 h-8 w-8 text-sun" />
        <CloudShape className="animate-drift absolute -top-3 right-4 w-12 text-white drop-shadow-[0_6px_10px_rgb(43_95_232/0.18)]" />
        <FlowerShape className="animate-float-slow absolute right-0 bottom-6 h-7 w-7 text-pink" />
      </Reveal>

      <Reveal>
        <p className="mt-6 text-[0.96875rem] leading-relaxed font-semibold text-ink-soft">{t.about.lead}</p>
      </Reveal>

      <ul className="mt-5 grid gap-2.5">
        {t.about.features.map((f, i) => {
          const Icon = featureIcons[i];
          const tone = featureTones[i % featureTones.length];
          return (
            <Reveal as="li" key={f.title} delay={0.04 * i} y={18} className={i % 2 === 1 ? "pl-4" : "pr-4"}>
              <div className={cn("card-soft flex gap-3 p-3", featureCardShapes[i % featureCardShapes.length], tone.card)}>
                <span
                  className={cn(
                    "grid h-10 w-10 shrink-0 place-items-center shadow-soft",
                    featureIconShapes[i % featureIconShapes.length],
                    tone.icon,
                  )}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.9375rem] leading-snug font-extrabold text-ink">{f.title}</span>
                  <span className="mt-0.5 block text-[0.84375rem] leading-snug font-semibold text-ink-soft">{f.text}</span>
                </span>
              </div>
            </Reveal>
          );
        })}
      </ul>

      {/* Топтар */}
      <Reveal className="mt-10 text-center">
        <h3 className="font-display text-[1.45rem] font-black tracking-tight text-blue">{t.about.groupsTitle}</h3>
        <p className="mt-2 text-[0.9375rem] font-semibold text-ink-soft">{t.about.groupsIntro}</p>
      </Reveal>

      <ul className="mt-5 grid gap-3">
        {t.about.groups.map((g, i) => {
          const tone = groupTone[i % groupTone.length];
          const Icon = groupIcons[i];
          return (
            <Reveal as="li" key={g.name} delay={0.06 * i} className={cn("relative drop-shadow-[0_14px_18px_rgb(43_95_232/0.16)]", i === 1 && "mt-4")}>
              {i === 1 ? (
                <div aria-hidden="true" className="pointer-events-none absolute -top-4 left-8 flex items-end">
                  <span className="h-7 w-7 rounded-full bg-white" />
                  <span className="-ml-2 h-10 w-10 rounded-full bg-white" />
                  <span className="-ml-2 h-7 w-7 rounded-full bg-white" />
                </div>
              ) : null}
              <div style={i === 0 ? clip("waveTop") : undefined} className={cn("relative overflow-hidden p-4", tone.card)}>
              <Icon aria-hidden="true" strokeWidth={1.3} className={cn("absolute -right-2 -bottom-3 h-20 w-20", tone.num)} />
              <div className="relative flex items-center gap-3.5">
                <span className={cn("blob-b grid h-12 w-12 shrink-0 place-items-center shadow-soft", tone.icon)}>
                  <Icon className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <h4 className="font-display text-[1.4rem] leading-tight font-black text-blue">{g.name}</h4>
                  <span className={cn("mt-0.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.8125rem] font-black", tone.age)}>
                    <span aria-hidden="true" className={cn("h-1.5 w-1.5 rounded-full", tone.dot)} />
                    {g.age}
                  </span>
                </div>
              </div>
              <ul className="relative mt-3 flex flex-wrap gap-1.5">
                {t.about.groupPoints.map((p) => (
                  <li key={p} className="rounded-full bg-white/85 px-3 py-1 text-[0.78125rem] font-bold text-ink">
                    {p}
                  </li>
                ))}
              </ul>
              </div>
            </Reveal>
          );
        })}
      </ul>

      <Reveal className="mt-5 rounded-[24px] border-2 border-dashed border-blue/20 p-4 text-center">
        <p className="text-[0.90625rem] font-bold text-ink-soft">{t.about.groupsNote}</p>
        <ButtonLink href={site.phone.tel} size="sm" className="mt-3" icon={<Phone className="h-4 w-4" />}>
          {site.phone.display}
        </ButtonLink>
      </Reveal>
    </div>
  );
}

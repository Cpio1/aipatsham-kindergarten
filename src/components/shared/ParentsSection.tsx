"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Ban, Check, ChevronDown, Clock, Heart, Info } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { Sparkle, StarShape } from "./Decor";
import { adaptationIcons, dailyRuleIcons, leaveHomeIcons, parentTabIcons } from "./icons";

/**
 * «Ата-аналарға / Родителям» бөлімі.
 * Үш санат қойындылар арқылы ауысады (бет қайта жүктелмейді), белсенді қойынды
 * астындағы көк «тамшы» жылжып, пішінін өзгертеді. Барлық мәтін `t.parents` ішінде.
 * Desktop: тақырып сол жақта, қойындылар оң жақта; Mobile: бәрі тік, қойындылар 3 бағанда.
 */

/** Белсенді қойынды индикаторының пішіні — әр санатта әртүрлі */
const pillShapes = [
  "26px 34px 22px 30px / 30px 24px 34px 26px",
  "34px 22px 34px 24px / 24px 34px 26px 34px",
  "22px 30px 34px 26px / 34px 26px 22px 30px",
];

/** Санат панельдерінің асимметриялық бұрыштары */
const panelShapes = [
  "rounded-[34px_34px_34px_14px] lg:rounded-[48px_48px_48px_18px]",
  "rounded-[14px_34px_34px_34px] lg:rounded-[18px_48px_48px_48px]",
  "rounded-[34px_14px_34px_34px] lg:rounded-[48px_18px_48px_48px]",
];

const tabIconTones = ["bg-blue-soft text-blue", "bg-pink-soft text-pink-deep", "bg-[#FFF1CC] text-ink"];

export function ParentsSection() {
  const { t } = useLang();
  const p = t.parents;
  const baseId = useId();
  const [tab, setTab] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const tabId = (i: number) => `${baseId}-tab-${i}`;
  const panelId = (i: number) => `${baseId}-panel-${i}`;

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = p.tabs.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowRight") next = tab === last ? 0 : tab + 1;
    else if (e.key === "ArrowLeft") next = tab === 0 ? last : tab - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    setTab(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="section-pad relative mx-auto max-w-[73.75rem] px-4 sm:px-6 lg:px-10">
      {/* ---------- Тақырып + қойындылар ---------- */}
      <div className="a11y-stack lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-end lg:gap-10">
        <div className="relative">
          <SectionHeading
            align="responsive"
            eyebrow={p.eyebrow}
            title={p.title}
            subtitle={p.subtitle}
            className="lg:max-w-[28.75rem]"
          />
        </div>

        <Reveal className="relative mt-6 lg:mt-0" delay={0.1}>
          <FamilyDoodle className="absolute right-10 bottom-full mb-3 hidden h-[74px] w-[92px] lg:block" />
          <div
            role="tablist"
            aria-label={p.tablistLabel}
            className="relative grid grid-cols-3 rounded-[28px] bg-white/80 p-1.5 shadow-[0_14px_34px_-22px_rgb(43_95_232/0.55)] ring-1 ring-blue/10 backdrop-blur lg:rounded-[36px] lg:p-2"
          >
            {/* Жылжитын белсенді «тамшы» */}
            <span
              aria-hidden="true"
              className="absolute top-1.5 bottom-1.5 left-1.5 w-[calc((100%-0.75rem)/3)] bg-gradient-to-br from-blue to-blue-deep shadow-card transition-[transform,border-radius] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:top-2 lg:bottom-2 lg:left-2 lg:w-[calc((100%-1rem)/3)]"
              style={{ transform: `translateX(${tab * 100}%)`, borderRadius: pillShapes[tab] }}
            />
            {p.tabs.map((item, i) => {
              const Icon = parentTabIcons[i];
              const active = tab === i;
              return (
                <button
                  key={i}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={tabId(i)}
                  aria-selected={active}
                  aria-controls={panelId(i)}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setTab(i)}
                  onKeyDown={onTabKey}
                  className={cn(
                    "group relative z-10 flex min-h-[76px] flex-col items-center justify-center gap-1.5 rounded-[24px] px-1.5 py-2 text-center transition-colors duration-200 lg:min-h-[72px] lg:flex-row lg:justify-start lg:gap-3 lg:px-3 lg:text-left",
                    !active && "hover:bg-blue-soft/60",
                  )}
                >
                  <span
                    className={cn(
                      "grid h-9 w-9 shrink-0 place-items-center transition-all duration-300 lg:h-11 lg:w-11",
                      i === 0 ? "blob-a" : i === 1 ? "blob-b" : "blob-c",
                      active ? "scale-105 bg-white text-blue shadow-soft" : tabIconTones[i],
                    )}
                  >
                    <Icon className="h-[18px] w-[18px] lg:h-5 lg:w-5" strokeWidth={2} />
                  </span>
                  <span className="min-w-0">
                    <span
                      className={cn(
                        "block text-[0.84375rem] leading-tight font-black transition-colors duration-200 lg:text-[0.9375rem]",
                        active ? "text-white" : "text-ink",
                      )}
                    >
                      {item.short}
                    </span>
                    <span
                      className={cn(
                        "mt-0.5 hidden text-[0.78125rem] leading-tight font-bold transition-colors duration-200 xl:block",
                        active ? "text-white/80" : "text-ink-soft",
                      )}
                    >
                      {item.caption}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>

      {/* ---------- Панельдер ---------- */}
      <div className="relative mt-7 lg:mt-9">
        {p.tabs.map((item, i) => {
          const Icon = parentTabIcons[i];
          const intro = i === 0 ? p.adaptation.intro : i === 1 ? p.home.intro : p.rules.intro;
          return (
            <div
              key={i}
              role="tabpanel"
              id={panelId(i)}
              aria-labelledby={tabId(i)}
              tabIndex={0}
              hidden={tab !== i}
              className={cn("animate-panel-in relative bg-white card-soft", panelShapes[i])}
            >
              <CloudPuffs side={i === 1 ? "left" : "right"} />
              <div className="relative p-4 pt-5 sm:p-6 lg:p-8">
                <div className="flex items-start gap-3 lg:items-center lg:gap-4">
                  <span
                    className={cn(
                      "grid h-11 w-11 shrink-0 place-items-center lg:h-12 lg:w-12",
                      i === 0 ? "blob-a" : i === 1 ? "blob-b" : "blob-c",
                      tabIconTones[i],
                    )}
                  >
                    <Icon className="h-5 w-5 lg:h-6 lg:w-6" strokeWidth={2} />
                  </span>
                  <div className="min-w-0 lg:flex lg:flex-1 lg:items-center lg:justify-between lg:gap-8">
                    <h3 className="font-display text-[1.25rem] leading-tight font-black text-blue lg:shrink-0 lg:text-[1.5rem]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[0.875rem] leading-snug font-semibold text-pretty text-ink-soft lg:mt-0 lg:max-w-[32.5rem] lg:text-[0.90625rem]">
                      {intro}
                    </p>
                  </div>
                </div>

                <div className="mt-5 lg:mt-7">
                  {i === 0 ? <AdaptationPanel /> : i === 1 ? <LeaveHomePanel /> : <DailyRulesPanel />}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* =================== 1. Бейімделу =================== */

const variantTones = [
  { on: "bg-sun text-ink", icon: "bg-white text-ink", off: "bg-[#FFF6DD] text-ink", ring: "ring-sun/60" },
  { on: "bg-blue text-white", icon: "bg-white text-blue", off: "bg-blue-soft text-ink", ring: "ring-blue/40" },
  { on: "bg-pink-deep text-white", icon: "bg-white text-pink-deep", off: "bg-pink-soft text-ink", ring: "ring-pink/50" },
];
const variantShapes = ["blob-a", "blob-c", "blob-b"];

function AdaptationPanel() {
  const { t } = useLang();
  const a = t.parents.adaptation;
  const [variant, setVariant] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  const detailId = `${baseId}-detail`;
  const v = a.variants[variant];

  return (
    <div className="a11y-stack grid gap-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-10">
      {/* Нұсқалар */}
      <div>
        <SubTitle>{a.chooseTitle}</SubTitle>
        <p className="mt-0.5 text-[0.8125rem] font-bold text-ink-soft">{a.chooseHint}</p>

        <div role="group" aria-label={a.chooseTitle} className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
          {a.variants.map((item, i) => {
            const Icon = adaptationIcons[i];
            const tone = variantTones[i];
            const active = variant === i;
            return (
              <button
                key={i}
                type="button"
                aria-pressed={active}
                aria-controls={detailId}
                onClick={() => setVariant(i)}
                className={cn(
                  "flex min-h-[104px] flex-col items-center justify-center gap-2 px-1.5 py-3 text-center transition-all duration-300",
                  "rounded-[26px] lg:min-h-[116px]",
                  active ? cn(tone.on, "-translate-y-1 shadow-card") : cn(tone.off, "hover:-translate-y-0.5 ring-1", tone.ring),
                )}
              >
                <span
                  className={cn(
                    "grid h-10 w-10 place-items-center transition-transform duration-300 lg:h-11 lg:w-11",
                    variantShapes[i],
                    active ? cn(tone.icon, "scale-110 rotate-6") : "bg-white/80",
                  )}
                >
                  <Icon className="h-5 w-5 lg:h-[22px] lg:w-[22px]" strokeWidth={1.9} />
                </span>
                <span className="text-[0.78125rem] leading-tight font-black sm:text-[0.84375rem]">{item.name}</span>
              </button>
            );
          })}
        </div>

        {/* Таңдалған нұсқаның сипаттамасы */}
        <div className="relative mt-4">
          <span
            aria-hidden="true"
            className="absolute -top-1.5 h-4 w-4 rotate-45 rounded-[4px] bg-blue-soft transition-[left] duration-300"
            style={{ left: `calc(${((variant * 2 + 1) / 6) * 100}% - 8px)` }}
          />
          <div
            id={detailId}
            aria-live="polite"
            className="cloud-card relative overflow-hidden bg-gradient-to-br from-blue-soft via-[#F2F0FF] to-pink-soft p-4 sm:p-5"
          >
            <Sparkle className="animate-twinkle absolute top-4 right-4 h-3.5 w-3.5 text-rose/50" />
            <div key={variant} className="animate-panel-in">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[0.78125rem] font-black text-blue shadow-soft">
                <Clock className="h-3.5 w-3.5" strokeWidth={2.4} />
                {v.duration}
              </span>
              <p className="mt-3 text-[0.90625rem] leading-relaxed font-semibold text-ink">{v.text}</p>
              <p className="mt-3 text-[0.8125rem] font-black tracking-wide text-pink-deep uppercase">{a.tipsTitle}</p>
              <ul className="mt-2 grid gap-2">
                {v.tips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5 text-[0.875rem] leading-snug font-semibold text-ink-soft">
                    <span className="mt-px grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white text-pink-deep shadow-soft">
                      <Check className="h-3 w-3" strokeWidth={3.2} />
                    </span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-3 flex items-start gap-2 text-[0.8125rem] leading-snug font-bold text-ink-soft">
          <Info className="mt-px h-4 w-4 shrink-0 text-blue" />
          {a.note}
        </p>
      </div>

      {/* Кеңестер — ашылатын тізім */}
      <div>
        <SubTitle>{a.guideTitle}</SubTitle>
        <ul className="mt-3 grid gap-2">
          {a.guide.map((g, i) => {
            const isOpen = open === i;
            const btnId = `${baseId}-g-${i}`;
            const regionId = `${baseId}-gr-${i}`;
            return (
              <li
                key={i}
                className={cn(
                  "rounded-[22px] transition-colors duration-300",
                  isOpen ? "bg-gradient-to-r from-blue-soft to-pink-soft/70" : "bg-white ring-1 ring-blue/10 hover:ring-blue/25",
                )}
              >
                <h4>
                  <button
                    type="button"
                    id={btnId}
                    aria-expanded={isOpen}
                    aria-controls={regionId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex min-h-12 w-full items-center gap-3 rounded-[22px] px-3 py-2 text-left sm:px-4"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "drop-shape grid h-8 w-8 shrink-0 place-items-center text-[0.8125rem] font-black transition-colors duration-300",
                        isOpen ? "bg-pink-deep text-white" : "bg-pink-soft text-pink-deep",
                      )}
                    >
                      {i + 1}
                    </span>
                    <span className="flex-1 text-[0.90625rem] leading-snug font-extrabold text-ink lg:text-[0.9375rem]">{g.title}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn("h-5 w-5 shrink-0 text-blue transition-transform duration-300", isOpen && "rotate-180")}
                    />
                  </button>
                </h4>
                <div
                  id={regionId}
                  role="region"
                  aria-labelledby={btnId}
                  inert={!isOpen}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <ul className="grid gap-1.5 pr-4 pb-3.5 pl-[3.25rem] sm:pl-14">
                      {g.points.map((pt) => (
                        <li key={pt} className="relative text-[0.875rem] leading-snug font-semibold text-ink-soft">
                          <span aria-hidden="true" className="absolute top-[7px] -left-3.5 h-1.5 w-1.5 rounded-full bg-rose/70" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

/* =================== 2. Үйде қалдыру =================== */

const stickerTones = [
  { card: "bg-gradient-to-br from-white to-blue-soft", icon: "bg-blue text-white" },
  { card: "bg-gradient-to-br from-white to-pink-soft", icon: "bg-pink-deep text-white" },
  { card: "bg-gradient-to-br from-white to-[#FFF4D9]", icon: "bg-sun text-ink" },
];
const stickerShapes = [
  "rounded-[30px_30px_30px_12px]",
  "rounded-[12px_30px_30px_30px]",
  "rounded-[30px_12px_30px_30px]",
  "rounded-[30px_30px_12px_30px]",
];
const stickerTilt = ["lg:-rotate-[1.2deg]", "lg:rotate-[0.8deg]", "lg:-rotate-[0.6deg]", "lg:rotate-[1deg]", "lg:-rotate-[0.9deg]", "lg:rotate-[0.6deg]"];

function LeaveHomePanel() {
  const { t } = useLang();
  const h = t.parents.home;
  return (
    <>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
        {h.items.map((item, i) => {
          const Icon = leaveHomeIcons[i];
          const tone = stickerTones[i % stickerTones.length];
          return (
            <li
              key={item.title}
              style={{ animationDelay: `${i * 40}ms` }}
              className={cn(
                "animate-panel-in flex items-start gap-3.5 p-4 ring-1 ring-blue/10 transition-transform duration-300 hover:-translate-y-1 lg:block lg:p-5 lg:hover:rotate-0",
                tone.card,
                stickerShapes[i % stickerShapes.length],
                stickerTilt[i],
              )}
            >
              <span className="relative shrink-0 lg:inline-block">
                <span
                  className={cn(
                    "grid h-12 w-12 place-items-center shadow-soft lg:h-[52px] lg:w-[52px]",
                    i % 3 === 0 ? "blob-a" : i % 3 === 1 ? "blob-b" : "blob-c",
                    tone.icon,
                  )}
                >
                  <Icon className="h-6 w-6" strokeWidth={1.9} />
                </span>
                <span
                  aria-hidden="true"
                  title={h.badge}
                  className="absolute -right-1.5 -bottom-1.5 grid h-6 w-6 place-items-center rounded-full bg-white text-pink-deep shadow-soft ring-2 ring-white"
                >
                  <Ban className="h-4 w-4" strokeWidth={2.6} />
                </span>
              </span>
              <div className="min-w-0 lg:mt-3">
                <h4 className="font-display text-[1.05rem] leading-tight font-black text-blue lg:text-[1.1rem]">{item.title}</h4>
                <p className="mt-1 text-[0.875rem] leading-snug font-semibold text-ink-soft">{item.text}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mt-4 flex items-center gap-3 rounded-[26px_26px_26px_10px] border-2 border-dashed border-blue/20 bg-white/70 px-4 py-3 text-[0.875rem] leading-snug font-bold text-ink-soft lg:mt-6 lg:inline-flex lg:pr-6">
        <span className="blob-b grid h-9 w-9 shrink-0 place-items-center bg-blush-light text-rose">
          <Heart className="h-[18px] w-[18px]" fill="currentColor" strokeWidth={1.6} />
        </span>
        {h.note}
      </p>
    </>
  );
}

/* =================== 3. Күнделікті ережелер =================== */

const ruleTones = ["bg-blue text-white", "bg-pink-deep text-white", "bg-sun text-ink"];

function DailyRulesPanel() {
  const { t } = useLang();
  const r = t.parents.rules;
  const last = r.items.length - 1;
  return (
    <ol className="grid gap-4 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-6 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-8">
      {r.items.map((item, i) => {
        const Icon = dailyRuleIcons[i];
        return (
          <li
            key={item.title}
            style={{ animationDelay: `${i * 40}ms` }}
            className="animate-panel-in group relative flex items-start gap-4 sm:block"
          >
            {/* Mobile: тік үзік сызық — «күн жолы» */}
            {i !== last ? (
              <span
                aria-hidden="true"
                className="absolute top-[60px] bottom-[-14px] left-[27px] border-l-2 border-dashed border-blue/20 sm:hidden"
              />
            ) : null}
            {/* Desktop: келесі ережеге апаратын толқынды үзік сызық */}
            {i % 3 !== 2 ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 100 16"
                preserveAspectRatio="none"
                className="absolute top-[22px] left-[78px] hidden h-4 w-[calc(100%-62px)] lg:block"
              >
                <path
                  d="M0 8 Q 12.5 0 25 8 T 50 8 T 75 8 T 100 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="5 6"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  className="text-blue/25"
                />
              </svg>
            ) : null}

            <span className="relative inline-block shrink-0">
              <span
                className={cn(
                  "drop-shape grid h-14 w-14 place-items-center shadow-soft transition-transform duration-300 group-hover:-rotate-6 lg:h-[60px] lg:w-[60px]",
                  ruleTones[i % ruleTones.length],
                )}
              >
                <Icon className="h-6 w-6 lg:h-7 lg:w-7" strokeWidth={1.9} />
              </span>
              <span
                aria-hidden="true"
                className="absolute -top-1.5 -right-1.5 grid h-6 w-6 place-items-center rounded-full bg-white text-[0.75rem] font-black text-blue shadow-soft"
              >
                {i + 1}
              </span>
            </span>

            <div className="min-w-0 pb-1 sm:mt-3">
              <h4 className="font-display text-[1.05rem] leading-tight font-black text-blue lg:text-[1.15rem]">{item.title}</h4>
              <p className="mt-1 text-[0.875rem] leading-snug font-semibold text-ink-soft lg:text-[0.90625rem]">{item.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* =================== Көмекші элементтер =================== */

function SubTitle({ children }: { children: ReactNode }) {
  return <p className="font-display text-[1.05rem] leading-tight font-black text-ink lg:text-[1.15rem]">{children}</p>;
}

/** Панельдің жоғарғы шетінен шығып тұрған бұлт «бөрікшелері» */
function CloudPuffs({ side }: { side: "left" | "right" }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute -top-4 flex items-end lg:-top-6",
        side === "right" ? "right-8 lg:right-14" : "left-8 lg:left-14",
      )}
    >
      <span className="h-7 w-7 rounded-full bg-white lg:h-9 lg:w-9" />
      <span className="-ml-2.5 h-10 w-10 rounded-full bg-white lg:h-14 lg:w-14" />
      <span className="-ml-3 h-6 w-6 rounded-full bg-white lg:h-8 lg:w-8" />
      <StarShape className="animate-twinkle -mb-1 ml-1 h-3.5 w-3.5 self-start text-sun lg:h-4 lg:w-4" />
    </div>
  );
}

/** Ата-ана мен баланың қол ұстасқан шағын суреті (сайттың түстерімен) */
function FamilyDoodle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 92 74" aria-hidden="true" className={cn("pointer-events-none", className)}>
      {/* жүрек */}
      <path
        className="animate-twinkle origin-center"
        fill="#FF5FA2"
        d="M46 14.5c-1.6-3.4-6.6-3.2-7.4.6-.5 2.6 2 4.8 7.4 8.4 5.4-3.6 7.9-5.8 7.4-8.4-.8-3.8-5.8-4-7.4-.6Z"
      />
      {/* ересек */}
      <circle cx="26" cy="18" r="8.5" fill="#2B5FE8" />
      <path fill="#2B5FE8" d="M13 72c0-17 4.6-35 13-35s13 18 13 35H13Z" />
      {/* бала */}
      <circle cx="66" cy="36" r="6.5" fill="#FFC233" />
      <path fill="#FFC233" d="M56.5 72c0-12 3.6-25 9.5-25s9.5 13 9.5 25h-19Z" />
      {/* қол ұстасу */}
      <path d="M36 50c8 6 14 6 22 2" fill="none" stroke="#E91E78" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="47.5" cy="54.6" r="3" fill="#E91E78" />
    </svg>
  );
}

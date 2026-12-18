"use client";

import { ArrowUpRight, CalendarDays, Clock, MapPin, Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { site } from "@/data/site";
import type { SiteImage } from "@/lib/images";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { LogoMark } from "@/components/shared/Logo";
import { CloudShape, FlowerShape, Sparkle, StarShape } from "@/components/shared/Decor";
import { getContactActions } from "@/components/shared/contactActions";
import { cn } from "@/lib/cn";
import { clip } from "@/components/shared/ShapeDefs";

/** 4 батырманың әрқайсысы — өз силуэті: жапырақ, арка, «U», органикалық дақ */
const actionShapes = [
  "rounded-[64px_22px_64px_22px]",
  "rounded-[50%_50%_32px_32px/38%_38%_32px_32px]",
  "rounded-[32px_32px_50%_50%/32px_32px_34%_34%]",
  "rounded-[72px_32px_56px_40px/56px_40px_72px_32px]",
];

export function DesktopContacts({ logo }: { logo: SiteImage | null }) {
  const { t } = useLang();
  const actions = getContactActions(t, "h-6 w-6");
  const rows = [
    { icon: MapPin, label: t.contacts.addressLabel, value: t.contacts.address },
    { icon: Phone, label: t.contacts.phoneLabel, value: site.phone.display, href: site.phone.tel },
    { icon: CalendarDays, label: t.contacts.daysLabel, value: t.contacts.days },
    { icon: Clock, label: t.contacts.hoursLabel, value: `${site.hours.open}–${site.hours.close}` },
  ];

  return (
    <div className="a11y-desktop section-pad relative mx-auto hidden max-w-[77.5rem] px-6 lg:block xl:px-10">
      <SectionHeading eyebrow={t.contacts.eyebrow} title={t.contacts.title} subtitle={t.contacts.subtitle} />

      <div className="mt-9 grid grid-cols-[1.1fr_0.9fr] gap-5 xl:gap-6">
        {/* Ақпарат картасы */}
        <Reveal x={-24} y={0}>
          <div className="h-full drop-shadow-[0_24px_30px_rgb(43_95_232/0.35)]">
          <div style={clip("waveBottom")} className="relative h-full overflow-hidden rounded-t-[52px] bg-gradient-to-br from-blue to-blue-deep p-8 pb-14 text-white xl:p-9 xl:pb-16">
            <div aria-hidden="true" className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-pink/35" />
            <div aria-hidden="true" className="absolute -bottom-20 -left-12 h-40 w-40 rounded-full bg-white/10" />
            <CloudShape className="animate-float-slow absolute top-8 right-10 w-16 text-white/20" />
            <StarShape className="animate-twinkle absolute right-10 bottom-8 h-6 w-6 text-sun" />

            <div className="relative flex items-center gap-4">
              <LogoMark logo={logo} className="h-14 w-14 shrink-0 shadow-soft" />
              <div>
                <p className="font-display text-[1.45rem] leading-tight font-black">{t.contacts.kindergarten}</p>
                <p className="mt-1 text-[0.8125rem] font-bold text-white/70">{t.footer.legal}</p>
              </div>
            </div>

            <dl className="relative mt-7 grid grid-cols-2 gap-x-5 gap-y-5">
              {rows.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex gap-3.5">
                  <span className={cn("grid h-11 w-11 shrink-0 place-items-center bg-white/15 text-white", ["blob-a", "blob-b", "drop-shape", "blob-c"][rows.findIndex((r) => r.label === label) % 4])}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-[0.75rem] font-extrabold tracking-wide text-white/65 uppercase">{label}</dt>
                    <dd className="mt-0.5 text-[0.96875rem] leading-snug font-extrabold break-words">
                      {href ? (
                        <a href={href} className="underline-offset-4 hover:underline">
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
          </div>
        </Reveal>

        {/* Батырмалар */}
        <div className="relative grid grid-cols-2 gap-4">
          <FlowerShape className="animate-float absolute -top-3 -right-2 z-10 h-8 w-8 text-pink" />
          <Sparkle className="animate-twinkle absolute -bottom-2 left-[46%] z-10 h-4 w-4 text-blue" />
          {actions.map((a, i) => (
            <Reveal key={a.key} delay={0.08 * i} scale={0.94} y={16}>
              <a
                href={a.href}
                {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={cn(
                  "group relative flex h-full min-h-[150px] flex-col justify-between gap-3 card-soft overflow-hidden p-5 transition-all duration-500 hover:-translate-y-1.5",
                  actionShapes[i % actionShapes.length],
                  i === 1 && "pt-7",
                  i === 2 && "pb-8",
                  i === 0 || i === 3 ? "bg-gradient-to-br from-white to-pink-soft" : "bg-gradient-to-br from-white to-blue-soft",
                )}
              >
                <span className="flex items-start justify-between">
                  <span
                    className={cn(
                      "blob-b grid h-13 w-13 place-items-center shadow-soft transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6",
                      a.tone,
                    )}
                  >
                    {a.icon}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-blue/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue" />
                </span>
                <span>
                  <span className="font-display block text-[1.2rem] leading-tight font-black text-blue">{a.label}</span>
                  <span className="mt-0.5 block text-[0.8125rem] font-bold break-words text-ink-soft">{a.hint}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

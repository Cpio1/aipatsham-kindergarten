"use client";

import { ArrowUpRight, Cloud, FileText, FolderOpen, Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { site } from "@/data/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { Sparkle, StarShape } from "./Decor";
import { ButtonLink } from "@/components/ui/Button";

/**
 * Құжаттар бөлімі. Құжаттар `src/data/site.ts` ішіндегі `documents` және
 * `documentsDriveUrl` арқылы қосылады. Әзірге бос болса — бейтарап хабарлама көрсетіледі.
 */
export function Documents() {
  const { t, lang } = useLang();
  const docs = site.documents;
  const drive = site.documentsDriveUrl;
  const empty = docs.length === 0 && !drive;

  return (
    <div className="section-pad mx-auto max-w-[68.75rem] px-4 sm:px-6 lg:px-10">
      <SectionHeading eyebrow={t.documents.eyebrow} title={t.documents.title} subtitle={t.documents.subtitle} tone="pink" />

      {empty ? (
        <Reveal className="relative mx-auto mt-7 max-w-[45rem] lg:mt-8">
          <div className="card-soft relative overflow-hidden rounded-[36px_36px_36px_14px] border-2 border-dashed border-rose/20 bg-gradient-to-br from-white via-white/90 to-pink-soft px-5 py-7 text-center lg:rounded-[48px_48px_48px_18px] lg:px-10 lg:py-9">
            <Sparkle className="animate-twinkle absolute top-5 right-6 h-4 w-4 text-pink lg:h-5 lg:w-5" />
            <span className="blob-a mx-auto grid h-14 w-14 place-items-center bg-white text-blue shadow-soft lg:h-16 lg:w-16">
              <FolderOpen className="h-7 w-7 lg:h-8 lg:w-8" strokeWidth={1.8} />
            </span>
            <h3 className="font-display mt-4 text-[1.25rem] font-black text-blue lg:text-[1.5rem]">
              {t.documents.emptyTitle}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-[0.90625rem] font-semibold text-ink-soft lg:text-[0.96875rem]">
              {t.documents.emptyText}
            </p>
            <ButtonLink href={site.phone.tel} variant="white" size="sm" className="mt-5" icon={<Phone className="h-4 w-4" />}>
              {site.phone.display}
            </ButtonLink>
          </div>
        </Reveal>
      ) : docs.length === 0 && drive ? (
        <FolderCard url={drive} />
      ) : (
        <div className="mx-auto mt-7 max-w-[53.75rem] lg:mt-8">
          {docs.length > 0 ? (
            <ul className="grid gap-3 sm:grid-cols-2 lg:gap-5">
              {docs.map((doc, i) => (
                <Reveal as="li" key={doc.url} delay={0.06 * i}>
                  <a
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 card-soft rounded-[26px] bg-white/90 p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-white"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-soft text-blue">
                      <FileText className="h-6 w-6" />
                    </span>
                    <span className="min-w-0 flex-1 text-[0.96875rem] leading-snug font-extrabold text-ink">{doc.title[lang]}</span>
                    <span className="inline-flex items-center gap-1 text-[0.84375rem] font-extrabold text-pink-deep">
                      {t.documents.open}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                </Reveal>
              ))}
            </ul>
          ) : null}
          {drive ? (
            <Reveal className="mt-6 flex justify-center">
              <ButtonLink href={drive} external icon={<FolderOpen className="h-5 w-5" />} aria-label={`${t.documents.drive} — ${t.documents.folderHint}`}>
                {t.documents.drive}
              </ButtonLink>
            </Reveal>
          ) : null}
        </div>
      )}
    </div>
  );
}

/**
 * Папка сілтемесі бар, бірақ жеке құжаттар тізімі әлі жоқ кезде көрсетілетін карточка.
 * Desktop: көлденең (сурет — мәтін — батырма); Mobile: тік, ортада, батырма толық енде.
 */
function FolderCard({ url }: { url: string }) {
  const { t } = useLang();
  const label = `${t.documents.drive} — ${t.documents.folderHint}`;
  return (
    <Reveal className="relative mx-auto mt-7 max-w-[53.75rem] lg:mt-9">
      <div className="card-soft relative overflow-hidden rounded-[36px_36px_36px_14px] bg-gradient-to-br from-white via-white to-pink-soft px-5 py-7 text-center lg:flex lg:items-center lg:gap-8 lg:rounded-[52px_52px_52px_20px] lg:px-10 lg:py-9 lg:text-left">
        <Sparkle className="animate-twinkle absolute top-5 right-6 h-4 w-4 text-pink lg:top-6 lg:right-8 lg:h-5 lg:w-5" />
        <span aria-hidden="true" className="blob-c absolute -bottom-10 -left-10 h-32 w-32 bg-blue-soft/70 lg:h-40 lg:w-40" />

        {/* Папка суреті: артында «қағаздар», алдында папка */}
        <div aria-hidden="true" className="relative mx-auto h-[100px] w-[104px] shrink-0 lg:mx-0 lg:h-[118px] lg:w-[124px]">
          <span className="absolute top-1 left-3 grid h-14 w-12 -rotate-12 place-items-start justify-center rounded-[12px] bg-white pt-2 text-pink shadow-soft ring-1 ring-pink/15 lg:h-16 lg:w-14">
            <FileText className="h-6 w-6" strokeWidth={1.8} />
          </span>
          <span className="absolute top-0 right-3 grid h-14 w-12 rotate-[10deg] place-items-start justify-center rounded-[12px] bg-white pt-2 text-blue shadow-soft ring-1 ring-blue/15 lg:h-16 lg:w-14">
            <FileText className="h-6 w-6" strokeWidth={1.8} />
          </span>
          <span className="blob-a absolute inset-x-1 bottom-0 grid h-[56px] place-items-center bg-gradient-to-br from-blue to-blue-deep text-white shadow-card lg:h-[70px]">
            <FolderOpen className="h-8 w-8 lg:h-9 lg:w-9" strokeWidth={1.8} />
          </span>
          <StarShape className="animate-twinkle absolute -top-1 -right-2 h-4 w-4 text-sun" />
        </div>

        <div className="relative mt-5 min-w-0 flex-1 lg:mt-0">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-soft px-3 py-1 text-[0.75rem] font-black tracking-wide text-blue">
            <Cloud className="h-3.5 w-3.5" strokeWidth={2.4} />
            Облако Mail.ru
          </span>
          <h3 className="font-display mt-2.5 text-[1.3rem] leading-tight font-black text-blue lg:text-[1.6rem]">
            {t.documents.folderTitle}
          </h3>
          <p className="mx-auto mt-1.5 max-w-md text-[0.90625rem] leading-relaxed font-semibold text-ink-soft lg:mx-0 lg:text-[0.96875rem]">
            {t.documents.folderText}
          </p>
        </div>

        <div className="relative mt-6 flex flex-col items-center gap-2 lg:mt-0 lg:shrink-0">
          <ButtonLink
            href={url}
            external
            variant="pink"
            size="lg"
            aria-label={label}
            className="w-full max-w-[20rem] lg:w-auto"
            icon={<FolderOpen className="h-5 w-5" />}
          >
            {t.documents.drive}
          </ButtonLink>
          <span className="inline-flex items-center gap-1 text-[0.78125rem] font-bold text-ink-soft">
            {t.documents.folderHint}
            <ArrowUpRight className="h-3.5 w-3.5 text-pink-deep" />
          </span>
        </div>
      </div>
    </Reveal>
  );
}

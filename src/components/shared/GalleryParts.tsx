"use client";

import Image from "next/image";
import { ChevronDown, Expand, ImageIcon } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { site } from "@/data/site";
import type { SiteImage } from "@/lib/images";
import { InstagramIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { FlowerShape, Sparkle, StarShape } from "./Decor";
import { clip, type ClipShape } from "./ShapeDefs";
import { cn } from "@/lib/cn";

/** Бос плейсхолдерлерге арналған жұмсақ пішіндер */
const tileShapes = [
  "rounded-[36px_36px_36px_12px]",
  "rounded-[12px_36px_36px_36px]",
  "rounded-[36px]",
  "rounded-[36px_12px_36px_36px]",
  "rounded-[36px_36px_12px_36px]",
  "rounded-[56px_20px_56px_20px]",
];

/**
 * Галерея рамкалары кезектесіп келеді: бұлт, арка, тамшы, «марка», органикалық дақ, жапырақ.
 * clip — SVG пішіні (ShapeDefs), radius — border-radius пішіні. Ақ жиек сыртқы қабатпен жасалады,
 * көлеңке drop-shadow арқылы — сондықтан пішіннің өзіне сай түседі.
 */
type Frame = { clip?: ClipShape; radius?: string };
const frames: Frame[] = [
  { clip: "cloud" },
  { radius: "rounded-[50%_50%_26px_26px/38%_38%_26px_26px]" },
  { radius: "rounded-[50%_50%_50%_14%/42%_42%_58%_14%]" },
  { clip: "stamp" },
  { radius: "rounded-[58%_42%_46%_54%/52%_44%_56%_48%]" },
  { radius: "rounded-[72px_16px_72px_16px]" },
];

/** Кейбір фотолардың бұрышындағы шағын «жапсырма» */
function TileSticker({ index }: { index: number }) {
  const k = index % 6;
  if (k === 1) return <StarShape className="animate-twinkle absolute -top-1.5 -right-1.5 z-10 h-6 w-6 text-sun drop-shadow-sm lg:h-7 lg:w-7" />;
  if (k === 3) return <FlowerShape className="animate-float-slow absolute -bottom-2 -left-2 z-10 h-7 w-7 text-pink lg:h-8 lg:w-8" />;
  if (k === 5) return <Sparkle className="animate-twinkle absolute -top-2 left-1/2 z-10 h-5 w-5 text-rose [animation-delay:0.8s]" />;
  return null;
}

export function GalleryTile({
  image,
  index,
  sizes,
  onOpen,
  className,
}: {
  image: SiteImage;
  index: number;
  sizes: string;
  onOpen: (i: number) => void;
  className?: string;
}) {
  const { t } = useLang();
  const frame = frames[index % frames.length];
  const shapeStyle = frame.clip ? clip(frame.clip) : undefined;
  return (
    <Reveal delay={(index % 4) * 0.06} y={24} className={cn("relative min-w-0", className)}>
      <TileSticker index={index} />
      <div className="drop-shadow-[0_14px_18px_rgb(43_95_232/0.2)] transition-transform duration-500 hover:-translate-y-1">
        <button
          type="button"
          onClick={() => onOpen(index)}
          aria-label={`${t.gallery.openPhoto}: ${index + 1}`}
          style={shapeStyle}
          className={cn("group relative block aspect-[3/4] w-full bg-white p-1 lg:p-1.5", frame.radius)}
        >
          <span
            style={shapeStyle}
            className={cn("relative block h-full w-full overflow-hidden bg-blue-soft", frame.radius)}
          >
            <Image
              src={image.src}
              alt={t.gallery.photoAlt(index + 1)}
              fill
              sizes={sizes}
              loading="lazy"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-blue/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </span>
          <span className="absolute bottom-[14%] left-1/2 grid h-10 w-10 -translate-x-1/2 scale-75 place-items-center rounded-full bg-white text-blue opacity-0 shadow-soft transition-all duration-500 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
            <Expand className="h-5 w-5" />
          </span>
        </button>
      </div>
    </Reveal>
  );
}

export function MoreButton({ expanded, onClick }: { expanded: boolean; onClick: () => void }) {
  const { t } = useLang();
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={expanded}
      className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-6 text-[0.9375rem] font-extrabold text-blue shadow-soft ring-2 ring-blue/15 transition-all duration-300 hover:-translate-y-0.5 hover:ring-blue/40"
    >
      {expanded ? t.gallery.less : t.gallery.more}
      <ChevronDown className={cn("h-5 w-5 transition-transform duration-300", expanded && "rotate-180")} />
    </button>
  );
}

/** Фото әлі жоқ кезде: таза, «сынбаған» плейсхолдер */
export function GalleryEmpty({ compact }: { compact?: boolean }) {
  const { t } = useLang();
  const tiles = compact ? 4 : 6;
  return (
    <Reveal className="relative">
      <ul aria-hidden="true" className={cn("grid gap-3", compact ? "grid-cols-2" : "grid-cols-3 gap-5")}>
        {Array.from({ length: tiles }).map((_, i) => (
          <li
            key={i}
            className={cn(
              "grid place-items-center",
              tileShapes[i % tileShapes.length],
              i % 2 ? "bg-pink-soft text-pink/50" : "bg-blue-soft text-blue/30",
              compact ? "aspect-square" : i % 3 === 1 ? "aspect-[4/5]" : "aspect-[4/3.2]",
            )}
          >
            <ImageIcon className={compact ? "h-7 w-7" : "h-10 w-10"} strokeWidth={1.5} />
          </li>
        ))}
      </ul>
      <div className="absolute inset-0 grid place-items-center p-4">
        <div className="max-w-sm rounded-[32px] bg-white/95 px-6 py-6 text-center shadow-card backdrop-blur">
          <p className="font-display text-[1.25rem] font-black text-blue lg:text-[1.45rem]">{t.gallery.emptyTitle}</p>
          <p className="mt-1.5 text-[0.90625rem] font-semibold text-ink-soft">{t.gallery.emptyText}</p>
          <ButtonLink
            href={site.instagram.url}
            external
            variant="pink"
            size="sm"
            className="mt-4"
            icon={<InstagramIcon className="h-4.5 w-4.5" />}
          >
            {site.instagram.handle}
          </ButtonLink>
        </div>
      </div>
    </Reveal>
  );
}

"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import type { SiteImage } from "@/lib/images";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Lightbox } from "@/components/shared/Lightbox";
import { GalleryEmpty, GalleryTile, MoreButton } from "@/components/shared/GalleryParts";

const INITIAL = 8;

export function DesktopGallery({ images }: { images: SiteImage[] }) {
  const { t } = useLang();
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const visible = expanded ? images : images.slice(0, INITIAL);

  return (
    <div className="a11y-desktop section-pad relative mx-auto hidden max-w-[72.5rem] px-6 lg:block xl:px-10">
      <SectionHeading eyebrow={t.gallery.eyebrow} title={t.gallery.title} subtitle={t.gallery.subtitle} />

      <div className="mt-9">
        {images.length === 0 ? (
          <GalleryEmpty />
        ) : (
          <>
            {/* Жұп бағандар сәл төмен түсіп, «толқын» композициясын береді */}
            <div className="mx-auto grid max-w-[61.25rem] grid-cols-4 gap-x-6 gap-y-5 pb-6">
              {visible.map((img, i) => (
                <GalleryTile
                  key={img.src}
                  image={img}
                  index={i}
                  sizes="(min-width: 1024px) 240px, 1px"
                  onOpen={setOpen}
                  className={i % 2 === 1 ? "translate-y-6" : undefined}
                />
              ))}
            </div>
            {images.length > INITIAL ? (
              <div className="mt-6 flex justify-center">
                <MoreButton expanded={expanded} onClick={() => setExpanded((v) => !v)} />
              </div>
            ) : null}
          </>
        )}
      </div>
      <Lightbox images={images} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </div>
  );
}

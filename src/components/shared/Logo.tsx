import Image from "next/image";
import type { SiteImage } from "@/lib/images";
import { cn } from "@/lib/cn";

/** Логотип белгісі: public/logo.* болса — сол, әйтпесе ай мен тәж бейнеленген белгі */
export function LogoMark({ logo, className }: { logo: SiteImage | null; className?: string }) {
  if (logo) {
    return (
      <span className={cn("relative block overflow-hidden rounded-full bg-white", className)}>
        <Image src={logo.src} alt="" fill sizes="96px" className="object-contain" />
      </span>
    );
  }
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn("block", className)}>
      <circle cx="32" cy="32" r="31" fill="#E3EFFF" />
      <path d="M38 14a19 19 0 1 0 14.5 30.5A15.5 15.5 0 0 1 38 14Z" fill="#2B5FE8" />
      <path
        d="M17 22.5l3.6 3.4 3.4-6.4 3.4 6.4 3.6-3.4-1.4 9H18.4l-1.4-9Z"
        fill="#FF5FA2"
        stroke="#FF5FA2"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="47" cy="17" r="2.6" fill="#FF5FA2" />
      <circle cx="51.5" cy="26" r="1.6" fill="#FFC233" />
    </svg>
  );
}

export function Logo({
  logo,
  className,
  markClassName,
  textClassName,
  legal,
  suffix,
}: {
  logo: SiteImage | null;
  className?: string;
  markClassName?: string;
  textClassName?: string;
  legal?: string;
  /** Атаудың астындағы жазу, мысалы «балабақшасы» */
  suffix?: string;
}) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark logo={logo} className={cn("shrink-0", markClassName ?? "h-11 w-11")} />
      <span className="flex min-w-0 flex-col leading-none">
        <span className={cn("font-display font-black tracking-tight whitespace-nowrap text-blue", textClassName ?? "text-[1.3rem]")}>
          Smart <span className="text-pink-deep">Korkem</span>
        </span>
        {suffix ? <span className="mt-1 font-display text-[0.9375rem] font-black text-ink">{suffix}</span> : null}
        {legal ? <span className="mt-1 truncate text-[0.6875rem] font-bold text-ink-soft">{legal}</span> : null}
      </span>
    </span>
  );
}

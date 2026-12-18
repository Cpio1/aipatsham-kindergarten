"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Eye, RotateCcw, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { useA11y, type FontScale, type Scheme } from "@/lib/a11y";
import { cn } from "@/lib/cn";

const fonts: FontScale[] = [100, 150, 200];
const schemes: Scheme[] = ["standard", "bw", "yellow", "dark"];
/** Түс схемасы батырмаларындағы шағын үлгі */
const schemeSwatch: Record<Scheme, string> = {
  standard: "bg-gradient-to-br from-blue to-pink",
  bw: "bg-gradient-to-br from-white to-black ring-1 ring-black/30",
  yellow: "bg-[#FFF200] ring-2 ring-black",
  dark: "bg-black ring-2 ring-white",
};

/**
 * «Көз» батырмасы. `variant="header"` — desktop шапкасында;
 * `variant="fab"` — шапкада орын жоқ кезде (mobile және үлкен қаріп режимі) бет бұрышында тұрады.
 */
export function A11yTrigger({ variant, className }: { variant: "header" | "fab"; className?: string }) {
  const { t } = useLang();
  const { open, toggle, active } = useA11y();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-expanded={open}
      aria-controls="a11y-panel"
      aria-label={t.a11y.button}
      title={t.a11y.button}
      data-a11y-trigger={variant}
      className={cn(
        "grid shrink-0 place-items-center rounded-full transition-all duration-300",
        variant === "header"
          ? "relative h-10 w-10 ring-1 ring-blue/15 hover:-translate-y-0.5"
          : "a11y-fab fixed bottom-[max(16px,env(safe-area-inset-bottom))] left-4 z-40 h-14 w-14 shadow-card ring-4 ring-white lg:hidden",
        open || active ? "bg-pink-deep text-white" : variant === "header" ? "bg-white text-blue hover:bg-blue-soft" : "bg-blue text-white",
        className,
      )}
    >
      <Eye className={variant === "header" ? "h-5 w-5" : "h-7 w-7"} strokeWidth={2.2} />
      {active && !open ? (
        <span aria-hidden="true" className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-sun ring-2 ring-white" />
      ) : null}
    </button>
  );
}

/** Баптаулар панелі — шапканың астында, бүкіл ені бойынша (ALTYN URPAQ сияқты) */
export function AccessibilityPanel() {
  const { t } = useLang();
  const { open, close, settings, update, reset } = useA11y();
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!open) return;
    heading.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  if (!open) return null;

  return (
    <section
      id="a11y-panel"
      aria-labelledby="a11y-panel-title"
      className="a11y-panel fixed inset-x-0 top-(--header-h) z-[49] max-h-[calc(100dvh-var(--header-h))] overflow-y-auto overscroll-contain border-b-2 border-blue/15 bg-gradient-to-b from-white to-blue-soft shadow-[0_24px_40px_-24px_rgb(38_52_81/0.45)]"
    >
      <div className="mx-auto max-w-[82.5rem] px-4 py-4 sm:px-6 lg:px-10 lg:py-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2
            ref={heading}
            id="a11y-panel-title"
            tabIndex={-1}
            className="flex items-center gap-2 text-[1.0625rem] leading-tight font-black text-ink outline-none focus-visible:outline-3 focus-visible:outline-blue"
          >
            <Eye className="h-5 w-5 shrink-0 text-pink-deep" strokeWidth={2.2} />
            {t.a11y.title}
          </h2>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={reset} className="a11y-btn inline-flex min-h-11 items-center gap-1.5 rounded-full bg-white px-4 text-[0.9375rem] font-extrabold text-ink ring-1 ring-blue/20 hover:ring-blue/50">
              <RotateCcw className="h-4 w-4" strokeWidth={2.4} />
              {t.a11y.reset}
            </button>
            <button type="button" onClick={close} className="a11y-btn inline-flex min-h-11 items-center gap-1.5 rounded-full bg-ink px-4 text-[0.9375rem] font-extrabold text-white hover:bg-blue-deep">
              <X className="h-4 w-4" strokeWidth={2.6} />
              {t.a11y.close}
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-[auto_minmax(0,1fr)] lg:grid-cols-[auto_minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-8">
          <Group label={t.a11y.fontSize}>
            {fonts.map((f) => (
              <Choice key={f} pressed={settings.font === f} onClick={() => update({ font: f })}>
                {f}%
              </Choice>
            ))}
          </Group>
          <Group label={t.a11y.scheme}>
            {schemes.map((s, i) => (
              <Choice key={s} pressed={settings.scheme === s} onClick={() => update({ scheme: s })}>
                <span aria-hidden="true" className={cn("h-4 w-4 shrink-0 rounded-full", schemeSwatch[s])} />
                {t.a11y.schemes[i]}
              </Choice>
            ))}
          </Group>
          <Group label={t.a11y.extra}>
            <Choice pressed={settings.noImages} onClick={() => update({ noImages: !settings.noImages })}>
              {t.a11y.noImages}
            </Choice>
            <Choice pressed={settings.noMotion} onClick={() => update({ noMotion: !settings.noMotion })}>
              {t.a11y.noMotion}
            </Choice>
            <Choice pressed={settings.wideSpacing} onClick={() => update({ wideSpacing: !settings.wideSpacing })}>
              {t.a11y.wideSpacing}
            </Choice>
          </Group>
        </div>
      </div>
    </section>
  );
}

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={label} className="min-w-0">
      <p className="text-[0.75rem] font-black tracking-wider text-ink-soft uppercase">{label}</p>
      <div className="mt-1.5 flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Choice({ pressed, onClick, children }: { pressed: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "a11y-btn inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-1.5 text-left text-[0.9375rem] font-extrabold transition-colors duration-200",
        pressed ? "a11y-pressed bg-blue text-white shadow-card" : "bg-white text-ink ring-1 ring-blue/20 hover:ring-blue/50",
      )}
    >
      {children}
    </button>
  );
}

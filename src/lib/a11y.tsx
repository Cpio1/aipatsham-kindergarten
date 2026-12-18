"use client";

import { A11Y_KEY } from "./a11yBoot";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

/**
 * Нашар көретіндерге арналған нұсқа (ALTYN URPAQ үлгісі бойынша):
 * қаріп 100/150/200 %, 4 түс схемасы, суреттерді/анимацияны өшіру, жол аралығы.
 * Баптаулар <html> data-атрибуттары арқылы қолданылады (стильдер — globals.css),
 * localStorage-та сақталады және бет жүктелмей тұрып `A11Y_BOOT_SCRIPT` арқылы қойылады —
 * сондықтан жыпылықтау да, hydration қатесі де болмайды.
 */

export type FontScale = 100 | 150 | 200;
export type Scheme = "standard" | "bw" | "yellow" | "dark";
export type A11ySettings = {
  font: FontScale;
  scheme: Scheme;
  /** true — суреттер жасырылған */
  noImages: boolean;
  /** true — анимациялар өшірілген */
  noMotion: boolean;
  /** true — жол аралығы үлкейтілген */
  wideSpacing: boolean;
};

export const a11yDefaults: A11ySettings = { font: 100, scheme: "standard", noImages: false, noMotion: false, wideSpacing: false };

function setAttr(name: string, value: string | null) {
  const el = document.documentElement;
  if (value === null) el.removeAttribute(name);
  else el.setAttribute(name, value);
}

function applyA11y(s: A11ySettings) {
  setAttr("data-a11y-font", s.font === 100 ? null : String(s.font));
  setAttr("data-a11y-scheme", s.scheme === "standard" ? null : s.scheme);
  setAttr("data-a11y-images", s.noImages ? "off" : null);
  setAttr("data-a11y-motion", s.noMotion ? "off" : null);
  setAttr("data-a11y-spacing", s.wideSpacing ? "wide" : null);
}

function readStored(): A11ySettings {
  try {
    const raw = JSON.parse(window.localStorage.getItem(A11Y_KEY) || "null") as Partial<A11ySettings> | null;
    if (!raw) return a11yDefaults;
    return {
      font: raw.font === 150 || raw.font === 200 ? raw.font : 100,
      scheme: raw.scheme === "bw" || raw.scheme === "yellow" || raw.scheme === "dark" ? raw.scheme : "standard",
      noImages: raw.noImages === true,
      noMotion: raw.noMotion === true,
      wideSpacing: raw.wideSpacing === true,
    };
  } catch {
    return a11yDefaults;
  }
}

type Ctx = {
  settings: A11ySettings;
  update: (patch: Partial<A11ySettings>) => void;
  reset: () => void;
  open: boolean;
  /** Панельді ашу/жабу. Ашқан батырма жабылғанда фокусты қайта алады. */
  toggle: () => void;
  close: () => void;
  /** Кемінде бір баптау стандарттан өзгеше ме */
  active: boolean;
};

const A11yContext = createContext<Ctx | null>(null);

export function A11yProvider({ children }: { children: ReactNode }) {
  // Алғашқы рендер әрқашан стандартты (SSR-мен сәйкес); нақты мән effect-те оқылады.
  const [settings, setSettings] = useState<A11ySettings>(a11yDefaults);
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  // Сақталған баптаулар оқылғанша ештеңе жазбаймыз — әйтпесе алғашқы рендердегі
  // стандартты мәндер <head> скрипті қойған атрибуттарды өшіріп, бет «жыпылықтайды».
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSettings(readStored());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    applyA11y(settings);
    try {
      const isDefault = JSON.stringify(settings) === JSON.stringify(a11yDefaults);
      if (isDefault) window.localStorage.removeItem(A11Y_KEY);
      else window.localStorage.setItem(A11Y_KEY, JSON.stringify(settings));
    } catch {
      /* localStorage қолжетімсіз */
    }
  }, [settings, ready]);

  const update = useCallback((patch: Partial<A11ySettings>) => setSettings((s) => ({ ...s, ...patch })), []);
  const reset = useCallback(() => setSettings(a11yDefaults), []);
  const close = useCallback(() => {
    setOpen(false);
    const el = opener.current;
    opener.current = null;
    requestAnimationFrame(() => {
      // Ашқан батырма жасырылып қалса (мысалы, үлкен қаріпте desktop шапкасы), көрінетін «көз» батырмасына ораламыз
      const target =
        el && document.contains(el) && el.offsetParent !== null
          ? el
          : Array.from(document.querySelectorAll<HTMLElement>("[data-a11y-trigger]")).find((b) => b.getClientRects().length > 0);
      target?.focus();
    });
  }, []);
  const toggle = useCallback(() => {
    setOpen((v) => {
      if (!v) opener.current = document.activeElement as HTMLElement | null;
      return !v;
    });
  }, []);

  const active = JSON.stringify(settings) !== JSON.stringify(a11yDefaults);
  const value = useMemo(() => ({ settings, update, reset, open, toggle, close, active }), [settings, update, reset, open, toggle, close, active]);
  return <A11yContext.Provider value={value}>{children}</A11yContext.Provider>;
}

export function useA11y() {
  const ctx = useContext(A11yContext);
  if (!ctx) throw new Error("useA11y must be used inside A11yProvider");
  return ctx;
}

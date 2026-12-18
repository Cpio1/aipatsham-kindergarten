"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import type { ReactNode } from "react";
import { LanguageProvider } from "@/lib/i18n";
import { A11yProvider, useA11y } from "@/lib/a11y";
import { A11yTrigger, AccessibilityPanel } from "./AccessibilityPanel";

/** «Анимацияны өшіру» қосулы болса — motion анимациялары жүйе баптауына қарамай қысқарады */
function MotionPrefs({ children }: { children: ReactNode }) {
  const { settings } = useA11y();
  return <MotionConfig reducedMotion={settings.noMotion ? "always" : "user"}>{children}</MotionConfig>;
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <A11yProvider>
        <LazyMotion features={domAnimation} strict>
          <MotionPrefs>
            {children}
            <AccessibilityPanel />
            <A11yTrigger variant="fab" />
          </MotionPrefs>
        </LazyMotion>
      </A11yProvider>
    </LanguageProvider>
  );
}

import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import { Providers } from "@/components/shared/Providers";
import { A11Y_BOOT_SCRIPT } from "@/lib/a11yBoot";
import "@/styles/globals.css";

const nunito = Nunito({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-nunito",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const title = "Smart Korkem балабақшасы — Көктем-1";
const description =
  "Smart Korkem балабақшасы: 1–7 жас аралығындағы балаларға арналған жайлы орта, қазақ тіліндегі тәрбие, 5 мезгіл тамақтану және қызықты үйірмелер. Дс–Жм, 08:00–18:30.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Smart Korkem",
  keywords: ["Smart Korkem", "Smart Korkem балабақшасы", "балабақша", "детский сад", "Көктем-1", "қазақ тілді балабақша"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "kk_KZ",
    alternateLocale: ["ru_RU"],
    url: "/",
    siteName: "Smart Korkem",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: "#E3EFFF",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: data-a11y-* атрибуттарын React-тан бұрын <head>-тегі скрипт қояды
    <html lang="kk" className={nunito.variable} style={{ colorScheme: "light" }} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: A11Y_BOOT_SCRIPT }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

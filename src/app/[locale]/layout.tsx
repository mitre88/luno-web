import type { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nunito } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getDictionary } from "@/i18n/dictionaries";
import { locales, isLocale, type Locale } from "@/i18n/config";

// Rounded, warm fallback for non-Apple devices. Apple devices still get
// SF Pro Rounded first via the font stack in globals.css.
const rounded = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-rounded",
  display: "swap",
});

const SITE = "https://luno-web-sigma.vercel.app";
const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  es: "es_ES",
  fr: "fr_FR",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  const m = dict.meta.home;

  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `${SITE}/${locale}`,
      languages: {
        en: `${SITE}/en`,
        es: `${SITE}/es`,
        fr: `${SITE}/fr`,
        "x-default": `${SITE}/en`,
      },
    },
    openGraph: {
      type: "website",
      siteName: "Luno",
      title: m.title,
      description: m.description,
      url: `${SITE}/${locale}`,
      locale: OG_LOCALE[locale],
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "Luno" }],
    },
    twitter: {
      card: "summary_large_image",
      title: m.title,
      description: m.description,
      images: ["/og.png"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);

  return (
    <div lang={locale} className={`${rounded.variable} flex min-h-dvh flex-col`}>
      <Header locale={locale} nav={dict.nav} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} t={dict.footer} />
    </div>
  );
}

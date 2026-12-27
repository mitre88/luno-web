import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import Science from "@/components/sections/Science";
import HowItWorks from "@/components/sections/HowItWorks";
import PrivacyFirst from "@/components/sections/PrivacyFirst";
import FinalCTA from "@/components/sections/FinalCTA";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return (
    <>
      <Hero locale={locale} t={dict.hero} phone={dict.phone} />
      <Features t={dict.features} />
      <Science t={dict.science} />
      <HowItWorks t={dict.how} phone={dict.phone} />
      <PrivacyFirst t={dict.privacyFirst} />
      <FinalCTA locale={locale} t={dict.cta} />
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";
import LegalShell, { LegalSection } from "@/components/LegalShell";

const SITE = "https://luno-web-sigma.vercel.app";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  const m = dict.meta.privacy;
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `${SITE}/${locale}/privacy`,
      languages: {
        en: `${SITE}/en/privacy`,
        es: `${SITE}/es/privacy`,
        fr: `${SITE}/fr/privacy`,
        "x-default": `${SITE}/en/privacy`,
      },
    },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const legal = dict.legal;
  const p = legal.privacy;

  return (
    <LegalShell
      locale={locale}
      title={p.title}
      lastUpdatedLabel={legal.lastUpdatedLabel}
      lastUpdatedDate={legal.lastUpdatedDate}
      backHome={legal.backHome}
    >
      {p.intro.map((para, i) => (
        <p
          key={i}
          className="mb-4 text-lg leading-relaxed text-content first:text-content"
        >
          {para}
        </p>
      ))}

      <div className="my-10 h-px bg-separator" />

      {p.sections.map((s) => (
        <LegalSection key={s.heading} heading={s.heading} paragraphs={s.paragraphs} />
      ))}

      <section className="mt-12 rounded-[20px] border border-separator/60 bg-surface-alt/60 p-7">
        <h2 className="font-display text-xl font-bold text-content">
          {p.contactHeading}
        </h2>
        <p className="mt-2 leading-relaxed text-content-secondary">
          {p.contactText}{" "}
          <a
            href={`mailto:${p.email}`}
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            {p.email}
          </a>
        </p>
      </section>
    </LegalShell>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";
import LegalShell from "@/components/LegalShell";

const SITE = "https://luno-web-sigma.vercel.app";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  const m = dict.meta.support;
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `${SITE}/${locale}/support`,
      languages: {
        en: `${SITE}/en/support`,
        es: `${SITE}/es/support`,
        fr: `${SITE}/fr/support`,
        "x-default": `${SITE}/en/support`,
      },
    },
  };
}

export default async function SupportPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const legal = dict.legal;
  const s = legal.support;

  return (
    <LegalShell
      locale={locale}
      title={s.title}
      lastUpdatedLabel={legal.lastUpdatedLabel}
      lastUpdatedDate={legal.lastUpdatedDate}
      backHome={legal.backHome}
    >
      {s.intro.map((para, i) => (
        <p key={i} className="mb-4 text-lg leading-relaxed text-content">
          {para}
        </p>
      ))}

      {/* Contact card */}
      <section className="my-10 rounded-[20px] border border-gold/30 bg-surface-alt/60 p-7">
        <h2 className="font-display text-xl font-bold text-content">
          {s.contactHeading}
        </h2>
        <p className="mt-2 leading-relaxed text-content-secondary">
          {s.contactText}{" "}
          <a
            href={`mailto:${s.email}`}
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            {s.email}
          </a>
        </p>
        <p className="mt-2 text-sm text-content-tertiary">{s.responseNote}</p>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="font-display mb-5 text-2xl font-bold text-content">
          {s.faqHeading}
        </h2>
        <div className="flex flex-col gap-3">
          {s.faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-[16px] border border-separator/60 bg-surface px-5 py-4 shadow-soft open:bg-surface-alt/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-content marker:hidden">
                <span>{f.q}</span>
                <svg
                  className="shrink-0 text-content-tertiary transition-transform duration-300 group-open:rotate-45"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p className="mt-3 leading-relaxed text-content-secondary">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </LegalShell>
  );
}

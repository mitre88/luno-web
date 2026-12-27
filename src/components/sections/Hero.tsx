import Reveal from "@/components/Reveal";
import Starfield from "@/components/Starfield";
import PhoneMockup, { type PhoneTexts } from "@/components/PhoneMockup";
import AppStoreBadge from "@/components/AppStoreBadge";
import type { Locale } from "@/i18n/config";

type HeroTexts = {
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  titleLine2: string;
  subtitle: string;
  badgeLabel: string;
  secondaryCta: string;
  trust: string[];
};

export default function Hero({
  locale,
  t,
  phone,
}: {
  locale: Locale;
  t: HeroTexts;
  phone: PhoneTexts;
}) {
  return (
    <section className="luno-sky relative overflow-hidden">
      <Starfield />
      {/* Aurora bloom behind the mascot column */}
      <div className="pointer-events-none absolute -right-32 top-10 hidden h-[520px] w-[520px] rounded-full luno-aurora lg:block" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-28 lg:pt-24">
        {/* Copy column */}
        <div className="text-center lg:text-left">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-separator/70 bg-surface/60 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-content-secondary backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              {t.eyebrow}
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="font-display mt-5 text-balance text-[2.6rem] font-bold leading-[1.04] tracking-tight text-content sm:text-6xl lg:text-[4.1rem]">
              {t.titleLine1}
              <br />
              <span className="bg-gradient-to-r from-secondary via-primary to-gold bg-clip-text text-transparent">
                {t.titleAccent}
              </span>{" "}
              {t.titleLine2}
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-content-secondary lg:mx-0">
              {t.subtitle}
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row lg:items-start">
              <AppStoreBadge locale={locale} label={t.badgeLabel} height={58} />
              <a
                href={`/${locale}#how`}
                className="inline-flex h-[58px] items-center gap-2 rounded-2xl border border-separator bg-surface/60 px-6 font-semibold text-content backdrop-blur transition-colors hover:bg-primary-soft"
              >
                {t.secondaryCta}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <ul className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:justify-start">
              {t.trust.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-content-secondary">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Phone column */}
        <Reveal delay={0.2} y={28} className="flex justify-center lg:justify-end">
          <div className="animate-breathe">
            <PhoneMockup variant="home" texts={phone} idPrefix="hero" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

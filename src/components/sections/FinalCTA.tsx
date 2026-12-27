import Reveal from "@/components/Reveal";
import Starfield from "@/components/Starfield";
import LunoMascot from "@/components/LunoMascot";
import AppStoreBadge from "@/components/AppStoreBadge";
import type { Locale } from "@/i18n/config";

type CTATexts = {
  title: string;
  subtitle: string;
  badgeLabel: string;
  footnote: string;
};

export default function FinalCTA({ locale, t }: { locale: Locale; t: CTATexts }) {
  return (
    <section className="bg-base">
      <div className="mx-auto max-w-6xl px-5 pb-28 pt-10 sm:px-8">
        <Reveal>
          <div className="luno-sky relative overflow-hidden rounded-[2rem] border border-separator/50 px-6 py-16 text-center shadow-soft sm:px-12 sm:py-20">
            <Starfield />
            <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 -translate-y-1/3 rounded-full luno-aurora opacity-60" />

            <div className="relative">
              <div className="mb-7 flex justify-center">
                <LunoMascot size={120} mood="happy" idPrefix="cta" />
              </div>
              <h2 className="font-display mx-auto max-w-2xl text-balance text-4xl font-bold tracking-tight text-content sm:text-5xl">
                {t.title}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-content-secondary">
                {t.subtitle}
              </p>

              <div className="mt-9 flex justify-center">
                <AppStoreBadge locale={locale} label={t.badgeLabel} />
              </div>

              <p className="mt-6 text-sm text-content-tertiary">{t.footnote}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

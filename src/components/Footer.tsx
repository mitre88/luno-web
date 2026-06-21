import Link from "next/link";
import LunoMascot from "./LunoMascot";
import type { Locale } from "@/i18n/config";

type FooterTexts = {
  tagline: string;
  privacy: string;
  support: string;
  terms: string;
  rights: string;
  madeWith: string;
};

export default function Footer({
  locale,
  t,
}: {
  locale: Locale;
  t: FooterTexts;
}) {
  const base = `/${locale}`;
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-separator/60 bg-elevated/60">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <div className="flex items-center gap-2">
              <LunoMascot size={34} mood="content" animate={false} glow={false} idPrefix="ftr" />
              <span className="font-display text-lg font-bold text-content">Luno</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-content-secondary">{t.tagline}</p>
          </div>

          <nav className="flex flex-col gap-3" aria-label="Footer">
            <Link href={`${base}/privacy`} className="text-sm text-content-secondary transition-colors hover:text-content">
              {t.privacy}
            </Link>
            <Link href={`${base}/support`} className="text-sm text-content-secondary transition-colors hover:text-content">
              {t.support}
            </Link>
            <Link href={`${base}/terms`} className="text-sm text-content-secondary transition-colors hover:text-content">
              {t.terms}
            </Link>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-separator/60 pt-6 text-xs text-content-tertiary sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Luno. {t.rights}</p>
          <p>{t.madeWith}</p>
        </div>
      </div>
    </footer>
  );
}

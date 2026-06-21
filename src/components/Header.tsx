import Link from "next/link";
import LunoMascot from "./LunoMascot";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import type { Locale } from "@/i18n/config";

type Nav = {
  features: string;
  science: string;
  privacy: string;
  support: string;
  themeLabel: string;
};

export default function Header({ locale, nav }: { locale: Locale; nav: Nav }) {
  const base = `/${locale}`;
  return (
    <header className="sticky top-0 z-50 border-b border-separator/60 bg-base/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href={base} className="flex items-center gap-2" aria-label="Luno">
          <LunoMascot size={36} mood="content" animate={false} glow={false} idPrefix="hdr" />
          <span className="font-display text-xl font-bold tracking-tight text-content">
            Luno
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          <a href={`${base}#features`} className="text-sm font-medium text-content-secondary transition-colors hover:text-content">
            {nav.features}
          </a>
          <a href={`${base}#science`} className="text-sm font-medium text-content-secondary transition-colors hover:text-content">
            {nav.science}
          </a>
          <a href={`${base}#privacy`} className="text-sm font-medium text-content-secondary transition-colors hover:text-content">
            {nav.privacy}
          </a>
          <Link href={`${base}/support`} className="text-sm font-medium text-content-secondary transition-colors hover:text-content">
            {nav.support}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher current={locale} />
          <ThemeToggle label={nav.themeLabel} />
        </div>
      </div>
    </header>
  );
}

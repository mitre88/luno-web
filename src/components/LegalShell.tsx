import Link from "next/link";
import Starfield from "@/components/Starfield";
import type { ReactNode } from "react";

export default function LegalShell({
  locale,
  title,
  lastUpdatedLabel,
  lastUpdatedDate,
  backHome,
  children,
}: {
  locale: string;
  title: string;
  lastUpdatedLabel: string;
  lastUpdatedDate: string;
  backHome: string;
  children: ReactNode;
}) {
  return (
    <>
      <section className="luno-sky relative overflow-hidden border-b border-separator/40">
        <Starfield />
        <div className="relative mx-auto max-w-3xl px-5 pb-12 pt-14 sm:px-8 sm:pt-16">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-content-secondary transition-colors hover:text-content"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
            {backHome}
          </Link>
          <h1 className="font-display mt-6 text-4xl font-bold tracking-tight text-content sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 text-sm text-content-tertiary">
            {lastUpdatedLabel}: {lastUpdatedDate}
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-16">
        {children}
      </article>
    </>
  );
}

export function LegalSection({
  heading,
  paragraphs,
}: {
  heading: string;
  paragraphs: string[];
}) {
  return (
    <section className="mb-10">
      <h2 className="font-display text-xl font-bold text-content sm:text-2xl">
        {heading}
      </h2>
      {paragraphs.map((p, i) => (
        <p key={i} className="mt-3 leading-relaxed text-content-secondary">
          {p}
        </p>
      ))}
    </section>
  );
}

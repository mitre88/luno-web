import Reveal from "@/components/Reveal";

type Stat = { value: string; label: string; cite: string };
type ScienceTexts = {
  eyebrow: string;
  title: string;
  subtitle: string;
  highlightValue: string;
  highlightLabel: string;
  stats: Stat[];
  note: string;
  disclaimer: string;
};

export default function Science({ t }: { t: ScienceTexts }) {
  return (
    <section id="science" className="luno-sky relative overflow-hidden border-y border-separator/40">
      <div className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full luno-aurora opacity-40" />
      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-wider text-gold-text">
              {t.eyebrow}
            </span>
            <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-content sm:text-5xl">
              {t.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-content-secondary">
              {t.subtitle}
            </p>

            <div className="mt-8 inline-flex items-center gap-4 rounded-[20px] border border-gold/30 bg-surface/70 p-5 shadow-soft backdrop-blur">
              <span className="font-display bg-gradient-to-br from-gold to-secondary bg-clip-text text-5xl font-bold tabular-nums text-transparent">
                {t.highlightValue}
              </span>
              <span className="max-w-[14rem] text-sm leading-snug text-content-secondary">
                {t.highlightLabel}
              </span>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {t.stats.map((s, i) => (
              <Reveal
                key={s.label}
                as="article"
                delay={i * 0.07}
                className="rounded-[20px] border border-separator/60 bg-surface p-6 shadow-soft"
              >
                <p className="font-display text-xl font-bold text-content">{s.value}</p>
                <p className="mt-2 text-sm leading-relaxed text-content-secondary">
                  {s.label}
                </p>
                <p className="mt-3 text-xs italic text-content-tertiary">{s.cite}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-12 max-w-3xl text-center text-sm leading-relaxed text-content-tertiary">
            {t.note}
          </p>
        </Reveal>

        <Reveal delay={0.16}>
          <div className="mx-auto mt-6 flex max-w-3xl items-start gap-3 rounded-2xl border border-separator/60 bg-surface-alt/70 p-5 backdrop-blur">
            <svg
              className="mt-0.5 shrink-0 text-gold-text"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4M12 8h.01" />
            </svg>
            <p className="text-sm leading-relaxed text-content-secondary">{t.disclaimer}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

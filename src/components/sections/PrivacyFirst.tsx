import Reveal from "@/components/Reveal";
import LunoMascot from "@/components/LunoMascot";

type Point = { title: string; desc: string };
type PrivacyTexts = {
  eyebrow: string;
  title: string;
  subtitle: string;
  points: Point[];
};

function PointIcon({ i }: { i: number }) {
  const c = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  const icons = [
    // device
    <svg key="0" {...c}>
      <rect x="7" y="2" width="10" height="20" rx="2.5" />
      <path d="M11 18h2" />
    </svg>,
    // chip / on-device AI
    <svg key="1" {...c}>
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
    </svg>,
    // shield (no tracking)
    <svg key="2" {...c}>
      <path d="M12 3l8 3v5c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6z" />
      <path d="M9.5 12.5l1.8 1.8 3.4-3.6" />
    </svg>,
    // lock (nothing sold)
    <svg key="3" {...c}>
      <rect x="4" y="11" width="16" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>,
  ];
  return icons[i] ?? icons[0];
}

export default function PrivacyFirst({ t }: { t: PrivacyTexts }) {
  return (
    <section id="privacy" className="luno-sky relative overflow-hidden border-t border-separator/40">
      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
          <Reveal className="text-center lg:text-left">
            <div className="mb-6 flex justify-center lg:justify-start">
              <div className="relative">
                <div className="absolute inset-0 -z-10 scale-150 rounded-full luno-aurora opacity-50" />
                <LunoMascot size={140} mood="content" idPrefix="privacy" />
              </div>
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-gold-text">
              {t.eyebrow}
            </span>
            <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-content sm:text-5xl">
              {t.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-content-secondary">
              {t.subtitle}
            </p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {t.points.map((p, i) => (
              <Reveal
                key={p.title}
                as="article"
                delay={i * 0.07}
                className="rounded-[20px] border border-separator/60 bg-surface/80 p-6 shadow-soft backdrop-blur"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-soft text-primary">
                  <PointIcon i={i} />
                </div>
                <h3 className="font-display mt-4 text-lg font-bold text-content">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-content-secondary">
                  {p.desc}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

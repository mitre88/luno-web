import Reveal from "@/components/Reveal";

type FeatureItem = { icon: string; title: string; desc: string };
type FeaturesTexts = {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: FeatureItem[];
  more: string[];
};

function FeatureIcon({ name }: { name: string }) {
  const c = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "wind":
      return (
        <svg {...c}>
          <path d="M2 12h7a3 3 0 1 0-3-3M2 16h11a3 3 0 1 1-3 3M2 8h14a3 3 0 1 0-3-3" />
        </svg>
      );
    case "moon":
      return (
        <svg {...c}>
          <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z" />
          <path d="M17 4l.5 1.5L19 6l-1.5.5L17 8l-.5-1.5L15 6l1.5-.5L17 4z" />
        </svg>
      );
    case "quote":
      return (
        <svg {...c}>
          <path d="M7 7H4a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h2v3a3 3 0 0 1-3 3M16 7h-3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h2v3a3 3 0 0 1-3 3" />
        </svg>
      );
    case "sparkles":
      return (
        <svg {...c}>
          <path d="M12 3l1.7 4.8L18.5 9.5 13.7 11.2 12 16l-1.7-4.8L5.5 9.5l4.8-1.7L12 3zM19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14z" />
        </svg>
      );
    case "flame":
      return (
        <svg {...c}>
          <path d="M12 3c1 3-1.5 4.5-1.5 6.5 0 1.2 1 2.2 1.5 2.2s2-1 2-3.2c2 1.2 3.5 3.8 3.5 6.5a5.5 5.5 0 1 1-11 0c0-3 2-5 3-7 1 2 2 2 2.5-.5C12.5 5.2 12 4 12 3z" />
        </svg>
      );
    default:
      return (
        <svg {...c}>
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
  }
}

export default function Features({ t }: { t: FeaturesTexts }) {
  return (
    <section id="features" className="bg-base">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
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

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item, i) => (
            <Reveal
              key={item.title}
              as="article"
              delay={i * 0.06}
              className={`group rounded-[20px] border border-separator/60 bg-surface p-7 shadow-soft transition-transform duration-300 hover:-translate-y-1 ${
                i === 0 ? "lg:row-span-2 lg:flex lg:flex-col lg:justify-between" : ""
              }`}
            >
              <div>
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary-soft text-primary">
                  <FeatureIcon name={item.icon} />
                </div>
                <h3 className="font-display mt-5 text-xl font-bold text-content">
                  {item.title}
                </h3>
                <p className="mt-2.5 leading-relaxed text-content-secondary">
                  {item.desc}
                </p>
              </div>
              {i === 0 && (
                <div className="mt-7 flex flex-wrap gap-2">
                  {t.more.map((m) => (
                    <span
                      key={m}
                      className="rounded-full bg-secondary-soft px-3 py-1.5 text-xs font-medium text-content-secondary"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

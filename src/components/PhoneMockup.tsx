import LunoMascot from "./LunoMascot";
import Starfield from "./Starfield";

type Variant = "home" | "breathe" | "affirmation";

export type PhoneTexts = {
  greeting: string;
  quote: string;
  quoteCitation: string;
  streak: string;
  streakUnit: string;
  affirmationTitle: string;
  affirmation: string;
  breathPhase: string;
  breathHint: string;
  startSession: string;
  tabHome: string;
  tabBreathe: string;
  tabSessions: string;
  tabYou: string;
};

export default function PhoneMockup({
  variant = "home",
  texts,
  className = "",
  idPrefix = "pm",
}: {
  variant?: Variant;
  texts: PhoneTexts;
  className?: string;
  idPrefix?: string;
}) {
  return (
    <div
      className={`relative mx-auto w-[280px] sm:w-[300px] ${className}`}
      aria-hidden="true"
    >
      {/* Device frame */}
      <div className="relative rounded-[3rem] border border-content/10 bg-gradient-to-b from-[#2a2750] to-[#0b0a1f] p-[10px] shadow-soft">
        <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2.4rem] luno-sky">
          <Starfield />

          {/* Dynamic Island */}
          <div className="absolute left-1/2 top-3 z-20 h-7 w-24 -translate-x-1/2 rounded-full bg-black/85" />

          <div className="relative z-10 flex h-full flex-col px-4 pb-3 pt-12">
            {variant === "home" && <HomeScreen texts={texts} idPrefix={idPrefix} />}
            {variant === "breathe" && <BreatheScreen texts={texts} idPrefix={idPrefix} />}
            {variant === "affirmation" && (
              <AffirmationScreen texts={texts} idPrefix={idPrefix} />
            )}

            {/* Tab bar */}
            <TabBar texts={texts} active={variant} />
          </div>
        </div>
      </div>
    </div>
  );
}

function HomeScreen({ texts, idPrefix }: { texts: PhoneTexts; idPrefix: string }) {
  return (
    <div className="flex flex-1 flex-col gap-3 overflow-hidden">
      <div className="flex items-center justify-between">
        <p className="font-display text-lg font-bold text-content">{texts.greeting}</p>
        <LunoMascot size={40} mood="content" animate={false} idPrefix={`${idPrefix}-h`} />
      </div>

      {/* Quote card */}
      <div className="rounded-2xl bg-surface p-4 shadow-soft">
        <p className="text-[13px] leading-snug text-content">{texts.quote}</p>
        <p className="mt-2 text-[10px] text-content-tertiary">{texts.quoteCitation}</p>
      </div>

      {/* Streak + ring row */}
      <div className="flex gap-3">
        <div className="flex flex-1 items-center gap-2 rounded-2xl bg-surface p-3 shadow-soft">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-[#2a1f12]">
            <FlameGlyph />
          </div>
          <div>
            <p className="font-display text-base font-bold text-content">{texts.streak}</p>
            <p className="text-[10px] text-content-tertiary">{texts.streakUnit}</p>
          </div>
        </div>
        <div className="grid h-[58px] w-[58px] place-items-center rounded-2xl bg-surface shadow-soft">
          <Ring size={42} progress={0.57} idPrefix={`${idPrefix}-mini`} />
        </div>
      </div>

      {/* Featured affirmation card */}
      <div className="relative overflow-hidden rounded-2xl border border-gold/30 bg-surface-alt p-4 shadow-soft">
        <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full luno-aurora" />
        <p className="relative text-[10px] font-semibold uppercase tracking-wider text-gold-text">
          {texts.affirmationTitle}
        </p>
        <p className="relative mt-1 font-display text-sm font-semibold leading-snug text-content">
          {texts.affirmation}
        </p>
      </div>
    </div>
  );
}

function BreatheScreen({ texts, idPrefix }: { texts: PhoneTexts; idPrefix: string }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6">
      <div className="relative grid place-items-center">
        <Ring size={180} progress={0.68} idPrefix={`${idPrefix}-b`} />
        <div className="absolute grid place-items-center">
          <LunoMascot size={84} mood="sleepy" idPrefix={`${idPrefix}-bm`} />
        </div>
      </div>
      <div className="text-center">
        <p className="font-display text-2xl font-bold text-content">{texts.breathPhase}</p>
        <p className="mt-1 text-xs text-content-secondary">{texts.breathHint}</p>
      </div>
    </div>
  );
}

function AffirmationScreen({ texts, idPrefix }: { texts: PhoneTexts; idPrefix: string }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-5 text-center">
      <LunoMascot size={92} mood="happy" idPrefix={`${idPrefix}-a`} />
      <div className="rounded-3xl bg-surface p-5 shadow-soft">
        <div className="mx-auto mb-3 grid h-8 w-8 place-items-center rounded-full bg-primary-soft">
          <SparklesGlyph />
        </div>
        <p className="font-display text-base font-semibold leading-snug text-content">
          {texts.affirmation}
        </p>
        <p className="mt-3 text-[10px] uppercase tracking-wider text-content-tertiary">
          {texts.affirmationTitle}
        </p>
      </div>
    </div>
  );
}

function TabBar({ texts, active }: { texts: PhoneTexts; active: Variant }) {
  const tabs: { key: Variant | "you"; label: string }[] = [
    { key: "home", label: texts.tabHome },
    { key: "breathe", label: texts.tabBreathe },
    { key: "affirmation", label: texts.tabSessions },
    { key: "you", label: texts.tabYou },
  ];
  return (
    <div className="mt-3 flex items-center justify-around rounded-full border border-content/10 bg-surface/70 px-2 py-2 backdrop-blur">
      {tabs.map((t) => {
        const on = t.key === active;
        return (
          <div key={t.key} className="flex flex-col items-center gap-0.5">
            <div className={on ? "text-primary" : "text-content-tertiary"}>
              <TabGlyph kind={t.key} />
            </div>
            <span
              className={`text-[8px] ${on ? "font-semibold text-primary" : "text-content-tertiary"}`}
            >
              {t.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function Ring({
  size,
  progress,
  idPrefix,
}: {
  size: number;
  progress: number;
  idPrefix: string;
}) {
  const stroke = size > 100 ? 12 : 6;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <defs>
        <linearGradient id={`${idPrefix}-ring`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--secondary)" />
          <stop offset="0.5" stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--gold)" />
        </linearGradient>
      </defs>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="var(--surface-sunken)"
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={`url(#${idPrefix}-ring)`}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - progress)}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    </svg>
  );
}

function FlameGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2c1 3-1 4-1 6 0 1 1 2 1 2s2-1 2-3c2 1 4 4 4 7a6 6 0 1 1-12 0c0-3 2-5 3-7 1 2 2 2 3 0 0-2-3-3-3-5z"
        fill="var(--gold)"
      />
    </svg>
  );
}

function SparklesGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l1.6 4.6L18 9l-4.4 1.4L12 15l-1.6-4.6L6 9l4.4-1.4L12 3zM19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14z" />
    </svg>
  );
}

function TabGlyph({ kind }: { kind: Variant | "you" }) {
  const common = {
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (kind === "home")
    return (
      <svg {...common}>
        <path d="M12 3a6 6 0 0 0 9 5.2A8 8 0 1 1 12 3z" />
        <path d="M16 4l.5 1.5L18 6l-1.5.5L16 8l-.5-1.5L14 6l1.5-.5L16 4z" />
      </svg>
    );
  if (kind === "breathe")
    return (
      <svg {...common}>
        <path d="M2 12h7a3 3 0 1 0-3-3M2 16h11a3 3 0 1 1-3 3M2 8h14a3 3 0 1 0-3-3" />
      </svg>
    );
  if (kind === "affirmation")
    return (
      <svg {...common}>
        <path d="M12 3l1.6 4.6L18 9l-4.4 1.4L12 15l-1.6-4.6L6 9l4.4-1.4L12 3z" />
      </svg>
    );
  return (
    <svg {...common}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  );
}

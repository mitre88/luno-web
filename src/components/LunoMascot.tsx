import type { CSSProperties } from "react";

type Mood = "content" | "happy" | "sleepy";

type Props = {
  size?: number;
  mood?: Mood;
  animate?: boolean;
  className?: string;
  glow?: boolean;
  idPrefix?: string;
};

/**
 * Luno — sleepy crescent-moon spirit.
 * Geometry mirrors _spec/DESIGN_SYSTEM.md §6.1 (normalized 200×200 canvas):
 * crescent = outer circle (100,100 r70) minus carve circle (132,74 r60),
 * gold-cream body gradient, lavender rim-light, kawaii face on the lower-left belly.
 */
export default function LunoMascot({
  size = 200,
  mood = "content",
  animate = true,
  className = "",
  glow = true,
  idPrefix = "luno",
}: Props) {
  const body = `${idPrefix}-body`;
  const glowId = `${idPrefix}-glow`;
  const crescent = `${idPrefix}-crescent`;
  const cheek = `${idPrefix}-cheek`;

  const wrapStyle: CSSProperties = { width: size, height: size };

  return (
    <div
      className={`relative inline-block ${animate ? "animate-breathe" : ""} ${className}`}
      style={wrapStyle}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 200 200"
        width={size}
        height={size}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={body} x1="40" y1="40" x2="120" y2="170" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="var(--moon-top)" />
            <stop offset="1" stopColor="var(--moon-bottom)" />
          </linearGradient>
          <radialGradient id={glowId} cx="0.46" cy="0.54" r="0.62">
            <stop offset="0" stopColor="var(--gold)" stopOpacity="0.55" />
            <stop offset="0.55" stopColor="var(--gold)" stopOpacity="0.18" />
            <stop offset="1" stopColor="var(--gold)" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={cheek} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#FF9FB0" stopOpacity="0.42" />
            <stop offset="1" stopColor="#FF9FB0" stopOpacity="0" />
          </radialGradient>
          <mask id={crescent}>
            <circle cx="100" cy="100" r="70" fill="white" />
            <circle cx="132" cy="74" r="60" fill="black" />
          </mask>
        </defs>

        {/* Gold bloom */}
        {glow && <circle cx="92" cy="106" r="92" fill={`url(#${glowId})`} />}

        {/* Crescent body */}
        <g mask={`url(#${crescent})`}>
          <circle cx="100" cy="100" r="70" fill={`url(#${body})`} />
          {/* facet sheen, subtle low-poly read */}
          <path d="M40 60 L96 50 L70 140 Z" fill="#FFF8E2" opacity="0.20" />
          <path d="M120 120 L150 95 L120 160 Z" fill="#E9D29A" opacity="0.16" />
        </g>

        {/* Lavender rim-light on the upper-left arc */}
        <path
          d="M58 44 A70 70 0 0 0 40 118"
          stroke="var(--moon-rim)"
          strokeOpacity="0.6"
          strokeWidth="3.5"
          strokeLinecap="round"
          mask={`url(#${crescent})`}
        />

        {/* Cheeks */}
        <circle cx="66" cy="118" r="13" fill={`url(#${cheek})`} />
        <circle cx="108" cy="118" r="13" fill={`url(#${cheek})`} />

        {/* Face by mood */}
        <Face mood={mood} />

        {/* Star accessory at the upper tip */}
        <g className={animate ? "" : ""} transform="translate(150 50)">
          <Sparkle size={9} />
        </g>
      </svg>

      {/* Twinkle layer (CSS animated) */}
      {animate && (
        <span
          className="pointer-events-none absolute"
          style={{
            left: "74%",
            top: "22%",
            animation: "twinkle 2s ease-in-out infinite",
          }}
        >
          <svg width={size * 0.09} height={size * 0.09} viewBox="0 0 20 20">
            <Sparkle size={9} cx={10} cy={10} />
          </svg>
        </span>
      )}
    </div>
  );
}

function Face({ mood }: { mood: Mood }) {
  const eye = "#2A2750";
  if (mood === "happy") {
    return (
      <g stroke={eye} strokeWidth="4.5" strokeLinecap="round" fill="none">
        {/* ^ ^ eyes */}
        <path d="M66 100 Q74 92 82 100" />
        <path d="M96 100 Q104 92 112 100" />
        {/* open smile */}
        <path d="M76 116 Q89 132 102 116" stroke={eye} strokeWidth="4.5" />
      </g>
    );
  }
  if (mood === "sleepy") {
    return (
      <g stroke={eye} strokeWidth="4.5" strokeLinecap="round" fill="none">
        {/* closed ‿ ‿ eyes */}
        <path d="M66 100 Q74 108 82 100" />
        <path d="M96 100 Q104 108 112 100" />
        {/* tiny relaxed smile */}
        <path d="M82 120 Q89 126 96 120" />
      </g>
    );
  }
  // content (default): closed ‿ ‿ eyes + soft smile + catch-warm
  return (
    <g stroke={eye} strokeWidth="4.5" strokeLinecap="round" fill="none">
      <path d="M66 99 Q74 107 82 99" />
      <path d="M96 99 Q104 107 112 99" />
      <path d="M80 119 Q89 127 98 119" />
    </g>
  );
}

function Sparkle({
  size = 9,
  cx = 0,
  cy = 0,
}: {
  size?: number;
  cx?: number;
  cy?: number;
}) {
  const s = size;
  return (
    <path
      d={`M${cx} ${cy - s} C ${cx + s * 0.28} ${cy - s * 0.28}, ${cx + s * 0.28} ${cy - s * 0.28}, ${cx + s} ${cy} C ${cx + s * 0.28} ${cy + s * 0.28}, ${cx + s * 0.28} ${cy + s * 0.28}, ${cx} ${cy + s} C ${cx - s * 0.28} ${cy + s * 0.28}, ${cx - s * 0.28} ${cy + s * 0.28}, ${cx - s} ${cy} C ${cx - s * 0.28} ${cy - s * 0.28}, ${cx - s * 0.28} ${cy - s * 0.28}, ${cx} ${cy - s} Z`}
      fill="var(--gold)"
    />
  );
}

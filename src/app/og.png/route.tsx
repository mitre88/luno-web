import { ImageResponse } from "next/og";

export const runtime = "edge";

const SIZE = { width: 1200, height: 630 };

// Crescent-moon mark rendered as SVG inside the OG card (mirrors the app icon).
function Moon({ s = 200 }: { s?: number }) {
  return (
    <svg width={s} height={s} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="og-body" x1="40" y1="40" x2="120" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFF4D6" />
          <stop offset="1" stopColor="#FAD58A" />
        </linearGradient>
        <mask id="og-crescent">
          <circle cx="100" cy="100" r="70" fill="white" />
          <circle cx="132" cy="74" r="60" fill="black" />
        </mask>
      </defs>
      <g mask="url(#og-crescent)">
        <circle cx="100" cy="100" r="70" fill="url(#og-body)" />
      </g>
      <g stroke="#2A2750" strokeWidth="4.5" strokeLinecap="round" fill="none">
        <path d="M66 99 Q74 107 82 99" />
        <path d="M96 99 Q104 107 112 99" />
        <path d="M80 119 Q89 127 98 119" />
      </g>
      <path
        d="M150 42 L153 49 L160 52 L153 55 L150 62 L147 55 L140 52 L147 49 Z"
        fill="#F5C868"
      />
    </svg>
  );
}

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(900px 600px at 78% 12%, rgba(184,166,240,0.35), transparent 60%), radial-gradient(700px 500px at 14% 88%, rgba(123,108,246,0.3), transparent 55%), linear-gradient(160deg, #0B0A1F 0%, #161235 55%, #241B4E 100%)",
          color: "#F4F1FF",
          fontFamily: "sans-serif",
        }}
      >
        <Moon s={210} />
        <div
          style={{
            marginTop: 28,
            fontSize: 92,
            fontWeight: 800,
            letterSpacing: "-0.03em",
          }}
        >
          Luno
        </div>
        <div
          style={{
            marginTop: 6,
            fontSize: 38,
            fontWeight: 500,
            color: "#B4ADD6",
            maxWidth: 820,
            textAlign: "center",
          }}
        >
          a calmer mind, one breath at a time
        </div>
      </div>
    ),
    { ...SIZE },
  );
}

// Deterministic starfield — fixed positions so SSR and client markup match.
// Three depth layers drift + twinkle at breath pace. Reduced-motion users get
// a calm static sky (animations are neutralized globally in globals.css).

type Star = { x: number; y: number; r: number; d: number; delay: number };

const FAR: Star[] = [
  { x: 8, y: 12, r: 1, d: 18, delay: 0 },
  { x: 22, y: 30, r: 1.2, d: 20, delay: 1.4 },
  { x: 37, y: 9, r: 0.9, d: 17, delay: 2.1 },
  { x: 54, y: 22, r: 1, d: 19, delay: 0.6 },
  { x: 69, y: 14, r: 1.1, d: 21, delay: 1.1 },
  { x: 83, y: 28, r: 0.9, d: 18, delay: 2.6 },
  { x: 92, y: 11, r: 1, d: 20, delay: 0.3 },
  { x: 15, y: 48, r: 1, d: 22, delay: 1.8 },
  { x: 47, y: 41, r: 0.9, d: 19, delay: 2.3 },
  { x: 76, y: 46, r: 1.1, d: 18, delay: 0.9 },
  { x: 88, y: 52, r: 0.9, d: 21, delay: 1.6 },
  { x: 30, y: 58, r: 1, d: 20, delay: 2.0 },
];

const MID: Star[] = [
  { x: 12, y: 20, r: 1.8, d: 12, delay: 0.5 },
  { x: 41, y: 16, r: 2, d: 13, delay: 1.7 },
  { x: 63, y: 33, r: 1.7, d: 12, delay: 2.4 },
  { x: 80, y: 19, r: 1.9, d: 14, delay: 0.8 },
  { x: 26, y: 38, r: 1.8, d: 13, delay: 1.2 },
  { x: 58, y: 49, r: 2, d: 12, delay: 2.8 },
  { x: 90, y: 38, r: 1.7, d: 13, delay: 0.2 },
  { x: 6, y: 64, r: 1.8, d: 14, delay: 1.9 },
];

const NEAR: Star[] = [
  { x: 18, y: 26, r: 2.6, d: 8, delay: 0.4 },
  { x: 49, y: 12, r: 2.4, d: 9, delay: 1.5 },
  { x: 72, y: 24, r: 2.8, d: 8, delay: 2.2 },
  { x: 34, y: 52, r: 2.5, d: 9, delay: 0.7 },
  { x: 85, y: 58, r: 2.6, d: 8, delay: 1.3 },
];

function Layer({ stars }: { stars: Star[] }) {
  return (
    <>
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.r * 2,
            height: s.r * 2,
            background: "var(--star)",
            boxShadow: "0 0 6px var(--star)",
            animation: `twinkle ${s.d / 4}s ease-in-out ${s.delay}s infinite, drift ${s.d}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
    </>
  );
}

export default function Starfield({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <Layer stars={FAR} />
      <Layer stars={MID} />
      <Layer stars={NEAR} />
    </div>
  );
}

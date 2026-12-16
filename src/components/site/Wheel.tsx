const LAYERS = 14;

const spokes =
  "M44 178C92 160 140 152 200 152s108 8 156 26l-4 34c-50 2-84 34-96 98l-12 34h-88l-12-34c-12-64-46-96-96-98z";
const gaps =
  "M62 226c44 10 70 42 78 96-40-18-68-52-78-96zM338 226c-44 10-70 42-78 96 40-18 68-52 78-96z";

/** Volante em 3D: camadas de SVG empilhadas formam a espessura do aro. Decorativo. */
export function Wheel() {
  return (
    <div className="relative size-full [transform-style:preserve-3d]" aria-hidden>
      {Array.from({ length: LAYERS }, (_, i) => (
        // No celular ficam só as camadas pares, para aliviar a composição.
        <svg
          key={i}
          viewBox="0 0 400 400"
          className={i % 2 ? "absolute inset-0 max-lg:hidden" : "absolute inset-0"}
          style={{ transform: `translateZ(${(i - LAYERS) * 2.5}px)` }}
        >
          <circle
            cx="200"
            cy="200"
            r="172"
            fill="none"
            stroke={`color-mix(in oklab, var(--ink), var(--brand-dark) ${i * 2}%)`}
            strokeWidth={28 + Math.sin((i / LAYERS) * Math.PI) * 10}
          />
          {i > 6 && i < 12 && <path d={spokes} fill="var(--ink)" />}
        </svg>
      ))}
      <svg viewBox="0 0 400 400" className="absolute inset-0">
        <defs>
          <linearGradient id="aro" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="oklch(0.48 0.004 60)" />
            <stop offset=".35" stopColor="var(--ink-soft)" />
            <stop offset="1" stopColor="var(--ink)" />
          </linearGradient>
          <linearGradient id="raios" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--ink-soft)" />
            <stop offset="1" stopColor="var(--ink)" />
          </linearGradient>
        </defs>
        <path d={spokes} fill="url(#raios)" />
        <path d={gaps} fill="var(--sun)" />
        <circle cx="200" cy="200" r="172" fill="none" stroke="url(#aro)" strokeWidth="28" />
        <circle
          cx="200"
          cy="200"
          r="161"
          fill="none"
          stroke="var(--brand)"
          strokeWidth="2"
          strokeDasharray="7 5"
        />
        <path d="M186 21h28v26h-28z" fill="var(--sun)" />
        <circle
          cx="200"
          cy="226"
          r="46"
          fill="var(--ink-mid)"
          stroke="var(--ink-soft)"
          strokeWidth="3"
        />
        <path
          d="M200 198l28 28-28 28-28-28z"
          fill="var(--brand)"
          stroke="var(--brand)"
          strokeWidth="6"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

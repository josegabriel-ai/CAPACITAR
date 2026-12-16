import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type SignProps = {
  children: ReactNode;
  /** Lado da placa em CSS (ex.: "4rem"). */
  size: string;
  /** Número de camadas empilhadas que formam a espessura da placa. */
  depth?: number;
  tone?: "brand" | "sun" | "white";
  className?: string;
};

const tones = {
  brand: {
    face: "bg-[linear-gradient(135deg,var(--brand-light),var(--brand)_45%,var(--brand-dark))] text-ink",
    edge: "var(--brand-dark)",
  },
  sun: {
    face: "bg-[linear-gradient(135deg,color-mix(in_oklab,var(--sun),white_35%),var(--sun)_50%,color-mix(in_oklab,var(--sun),var(--brand)_30%))] text-ink",
    edge: "color-mix(in oklab, var(--sun), var(--brand-dark) 45%)",
  },
  white: {
    face: "bg-[linear-gradient(135deg,white_40%,oklch(0.93_0.004_60))] text-ink",
    edge: "oklch(0.8 0.006 60)",
  },
};

/** Placa de trânsito em losango, com espessura real em CSS 3D. Decorativa. */
export function Sign({ children, size, depth = 5, tone = "brand", className }: SignProps) {
  const t = tones[tone];
  return (
    <span className={cn("sign", className)} style={{ "--s": size } as CSSProperties} aria-hidden>
      {Array.from({ length: depth }, (_, i) => (
        <span
          key={i}
          className="sign-plate"
          style={{
            background: `color-mix(in oklab, ${t.edge}, black ${45 - (i / depth) * 35}%)`,
            transform: `translateZ(${(i - depth) * 2}px)`,
          }}
        />
      ))}
      <span className={cn("sign-plate", t.face)}>
        <span className="absolute inset-[5%] rounded-[11%] border-[max(2px,calc(var(--s)*0.03))] border-current" />
      </span>
      <span className="relative flex flex-col items-center justify-center [transform:translateZ(1px)]">
        <span className={"contents text-ink"}>{children}</span>
      </span>
    </span>
  );
}

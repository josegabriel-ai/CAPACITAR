import { useRef, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type TiltProps = {
  children: ReactNode;
  className?: string;
  /** Inclinação máxima em graus. */
  max?: number;
  as?: ElementType;
};

/**
 * Card com inclinação 3D que acompanha o mouse, com brilho laranja sutil.
 * Em telas de toque ou com movimento reduzido, não faz nada.
 */
export function Tilt({ children, className, max = 7, as: Tag = "div" }: TiltProps) {
  const ref = useRef<HTMLElement>(null);

  const enabled = () =>
    typeof window !== "undefined" &&
    window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    ).matches;

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || !enabled()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(1000px) rotateX(${((0.5 - y) * max * 2).toFixed(2)}deg) rotateY(${((x - 0.5) * max * 2).toFixed(2)}deg) translateZ(0)`;
    el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <Tag
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn(
        "tilt transition-transform duration-300 ease-out will-change-transform [transform-style:preserve-3d]",
        className,
      )}
    >
      <span
        className="tilt-glare pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
        aria-hidden
      />
      {children}
    </Tag>
  );
}

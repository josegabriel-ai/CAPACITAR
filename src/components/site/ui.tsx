import { cn } from "@/lib/utils";

const base =
  "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl px-7 py-3.5 text-base leading-tight font-bold transition duration-200 ease-out active:translate-y-0 active:scale-[0.97]";

export const btn = {
  primary: cn(
    base,
    "btn-shine bg-[linear-gradient(180deg,var(--brand-light),var(--brand)_55%)] text-ink shadow-[inset_0_1px_0_oklch(1_0_0/0.45),0_4px_0_var(--brand-dark),var(--glow-shadow)] hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_oklch(1_0_0/0.45),0_6px_0_var(--brand-dark),var(--glow-shadow)] active:shadow-[inset_0_1px_0_oklch(1_0_0/0.45),0_1px_0_var(--brand-dark)]",
  ),
  /* Para fundos laranja, onde o botão laranja sumiria */
  white: cn(
    base,
    "btn-shine bg-white text-ink shadow-[0_4px_0_var(--sun),0_18px_36px_-16px_oklch(0_0_0/0.45)] hover:-translate-y-0.5 hover:shadow-[0_6px_0_var(--sun),0_22px_40px_-16px_oklch(0_0_0/0.45)] active:shadow-[0_1px_0_var(--sun)]",
  ),
  outline: cn(
    base,
    "border-2 border-ink px-6 whitespace-nowrap text-ink hover:-translate-y-0.5 hover:bg-ink hover:text-white",
  ),
};

export const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <svg viewBox="0 0 64 64" className="size-11 shrink-0" aria-hidden>
        <rect width="64" height="64" rx="14" className="fill-brand" />
        <g fill="none" className="stroke-ink" strokeWidth="5" strokeLinecap="round">
          <circle cx="32" cy="32" r="19" />
          <path d="M14 30h36M32 38v13" />
        </g>
        <circle cx="32" cy="33" r="6" className="fill-ink" />
      </svg>
      <span className="mt-1.5 flex flex-col leading-none">
        <span className="text-[0.62rem] font-semibold tracking-[0.34em] opacity-80">
          AUTO ESCOLA
        </span>
        <span className="mt-1 text-xl font-extrabold tracking-[0.06em]">CAPACITAR</span>
      </span>
    </span>
  );
}

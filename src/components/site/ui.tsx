import logoImg from "@/assets/logo-capacitar-escola-de-transito.png";
import { company } from "@/content/site";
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

/** Logo oficial num cartão claro, para as letras pretas não sumirem sobre fundos coloridos. */
export function Logo({ className, imgClassName }: { className?: string; imgClassName?: string }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-2xl bg-white px-4 py-2 shadow-[0_1px_2px_oklch(0_0_0/0.08),0_8px_24px_-10px_oklch(0_0_0/0.35)] ring-1 ring-black/5",
        className,
      )}
    >
      <img
        src={logoImg}
        alt={company.name}
        width={1912}
        height={666}
        decoding="async"
        className={cn("h-10 w-auto object-contain lg:h-14", imgClassName)}
      />
    </span>
  );
}

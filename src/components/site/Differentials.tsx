import {
  BookOpenCheck,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { differentials, differentialsTitle, type DifferentialIcon } from "@/content/site";
import { Sign } from "./Sign";

const icons: Record<DifferentialIcon, LucideIcon> = {
  ensino: BookOpenCheck,
  atendimento: HeartHandshake,
  seguranca: ShieldCheck,
  preparacao: GraduationCap,
};

export function Differentials() {
  return (
    <section
      id="diferenciais"
      className="relative scroll-mt-16 bg-[linear-gradient(160deg,var(--brand-light),var(--brand)_40%)] py-24 text-ink sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <h2 className="reveal heading self-start lg:sticky lg:top-32">{differentialsTitle}</h2>

        <ul>
          {differentials.map((item) => {
            const Icon = icons[item.icon];
            return (
              <li
                key={item.title}
                className="reveal flex items-start gap-5 border-t-2 border-ink/25 py-8 first:border-t-0 first:pt-0 last:pb-0 sm:items-center sm:gap-8"
              >
                <span className="shrink-0 [perspective:700px]">
                  <span className="block [transform-style:preserve-3d] [transform:rotateY(-18deg)_rotateX(8deg)]">
                    <Sign size="clamp(3.2rem, 6vw, 4.6rem)" depth={6} tone="white">
                      <Icon className="size-7 sm:size-9" strokeWidth={1.9} />
                    </Sign>
                  </span>
                </span>
                <div>
                  <h3 className="text-2xl leading-tight font-extrabold tracking-[-0.015em]">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-md text-lg leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

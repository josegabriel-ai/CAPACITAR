import { useRef, type CSSProperties } from "react";
import { Check } from "lucide-react";
import { about, messages, whatsappLink } from "@/content/site";
import { usePointerParallax } from "@/hooks/use-pointer-parallax";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./icons";
import { btn, external } from "./ui";

export function About() {
  const ref = useRef<HTMLElement>(null);
  usePointerParallax(ref);

  return (
    <section
      id="sobre"
      ref={ref}
      style={{ "--px": 0, "--py": 0 } as CSSProperties}
      className="relative scroll-mt-16 overflow-hidden bg-sun py-24 text-ink sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-24">
        <div className="reveal relative mx-auto w-full max-w-md [perspective:1200px] lg:max-w-none">
          <div
            className="relative [transform-style:preserve-3d]"
            style={{
              transform: "rotateY(calc(6deg + var(--px) * 7deg)) rotateX(calc(var(--py) * -4deg))",
            }}
          >
            <div
              className="absolute -top-5 -left-4 h-3/4 w-3/4 rounded-3xl bg-[linear-gradient(135deg,var(--brand-light),var(--brand)_50%,var(--brand-dark))] [transform:translateZ(-60px)] sm:-top-8 sm:-left-8"
              aria-hidden
            />
            <div
              className="absolute -right-3 -bottom-5 h-1/2 w-1/2 rounded-3xl bg-white [transform:translateZ(-35px)] sm:-right-6 sm:-bottom-6"
              aria-hidden
            />
            <img
              src={about.image}
              alt={about.imageAlt}
              loading="lazy"
              width={about.imageWidth}
              height={about.imageHeight}
              className={cn(
                "relative aspect-square w-full rounded-3xl object-cover shadow-card",
                about.imageFocus,
              )}
            />
            <div className="absolute -bottom-8 left-5 rounded-2xl border border-white bg-white/95 px-6 py-5 sm:bottom-8 text-ink shadow-card backdrop-blur-xl [transform:translateZ(60px)] sm:-left-6">
              <p className="text-sm font-semibold text-brand-text">{about.badge.label}</p>
              <p className="mt-1 text-lg font-bold">{about.badge.text}</p>
            </div>
          </div>
        </div>

        <div className="reveal">
          <h2 className="heading">{about.title}</h2>
          <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-ink/85">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
            {about.pillars.map((p) => (
              <li key={p} className="flex items-center gap-2.5 text-lg font-bold">
                <span className="grid size-6 place-items-center rounded-md bg-white text-ink">
                  <Check className="size-4" strokeWidth={3} aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <a href={whatsappLink(messages.contato)} {...external} className={`${btn.primary} mt-10`}>
            <WhatsAppIcon className="size-5" />
            {about.button}
          </a>
        </div>
      </div>
    </section>
  );
}

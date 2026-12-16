import { useRef, type CSSProperties } from "react";
import { company, cta, messages, whatsappLink } from "@/content/site";
import { usePointerParallax } from "@/hooks/use-pointer-parallax";
import { cn } from "@/lib/utils";
import { ContactInfo } from "./ContactInfo";
import { WhatsAppIcon } from "./icons";
import { Wheel } from "./Wheel";
import { btn, external } from "./ui";

export function CallToAction() {
  const ref = useRef<HTMLElement>(null);
  usePointerParallax(ref);

  return (
    <section
      id="contato"
      ref={ref}
      style={{ "--px": 0, "--py": 0 } as CSSProperties}
      className="relative isolate scroll-mt-16 overflow-hidden bg-[linear-gradient(160deg,var(--brand-light),var(--brand)_45%)] text-ink"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="reveal">
          <h2 className="heading">{cta.title}</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed font-medium text-ink sm:text-xl sm:leading-relaxed">
            {cta.text}
          </p>
          <a
            href={whatsappLink(messages.comecar)}
            {...external}
            className={cn(btn.white, "mt-10 px-9 py-4 text-lg")}
          >
            <WhatsAppIcon className="size-6" />
            {cta.button}
          </a>
          <p className="mt-6 font-medium text-ink">WhatsApp {company.whatsappDisplay}</p>
          <ContactInfo className="mt-10 gap-8 border-t border-ink/20 pt-8 sm:grid-cols-2" />
        </div>

        {/* Volante 3D diante do sol: gira conforme o mouse passa pela seção */}
        <div
          className="relative mx-auto aspect-square w-full max-w-[19rem] [perspective:1100px] lg:max-w-[30rem]"
          aria-hidden
        >
          <div
            className="absolute -inset-[14%] -z-10 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--sun)_70%,transparent)_45%,transparent_70%)]"
            style={{
              transform: "translate3d(calc(var(--px) * -18px), calc(var(--py) * -12px), 0)",
            }}
          />
          <div
            className="absolute inset-[4%] -z-10 rounded-full bg-[linear-gradient(180deg,white,var(--sun)_55%)]"
            style={{
              transform: "translate3d(calc(var(--px) * -18px), calc(var(--py) * -12px), 0)",
            }}
          />
          <div
            className="size-full [transform-style:preserve-3d]"
            style={{
              transform:
                "rotateX(calc(16deg + var(--py) * -8deg)) rotateY(calc(-22deg + var(--px) * 12deg)) rotateZ(calc(-8deg + var(--px) * 38deg))",
            }}
          >
            <Wheel />
          </div>
        </div>
      </div>
    </section>
  );
}

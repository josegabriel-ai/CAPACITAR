import { useRef, type CSSProperties } from "react";
import { ArrowDown } from "lucide-react";
import { hero, heroCategories, messages, whatsappLink } from "@/content/site";
import { usePointerParallax } from "@/hooks/use-pointer-parallax";
import { Sign } from "./Sign";
import { WhatsAppIcon, serviceIcons } from "./icons";
import { btn, external } from "./ui";

const d = (n: number) => ({ "--d": n }) as CSSProperties;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  usePointerParallax(ref);

  return (
    <section
      id="inicio"
      ref={ref}
      style={{ "--px": 0, "--py": 0 } as CSSProperties}
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-[linear-gradient(180deg,var(--brand)_12%,color-mix(in_oklab,var(--brand),var(--sun)_75%)_65%,var(--brand))] text-ink"
    >
      {/* Plano 1: foto com parallax (camada mais ao fundo) */}
      <div
        className="hero-depth absolute right-0 bottom-0 -z-30 aspect-video h-[42%] lg:h-[62%] xl:h-[84%]"
        style={{ "--depth": "90px" } as CSSProperties}
      >
        <div className="photo-in size-full">
          <img
            src={hero.image}
            alt={hero.imageAlt}
            fetchPriority="high"
            width={1792}
            height={1008}
            style={{
              transform:
                "translate3d(calc(var(--px) * -14px), calc(var(--py) * -8px), 0) scale(1.03)",
            }}
            className="size-full object-cover [mask-image:linear-gradient(90deg,transparent_0%,#000_40%),linear-gradient(180deg,transparent_0%,#000_34%)] [mask-composite:intersect]"
          />
        </div>
      </div>

      {/* Marca d'água: "CAPACITAR" só com contorno, atrás do conteúdo */}
      <span
        aria-hidden
        className="hero-watermark pointer-events-none absolute inset-x-0 bottom-[3.5rem] -z-20 text-center select-none lg:bottom-[-0.12em]"
      >
        CAPACITAR
      </span>

      {/* Plano 2: placas 3D penduradas, mais perto da câmera (só em telas grandes) */}
      <div
        className="hero-depth pointer-events-none absolute top-[4.6rem] right-[max(2rem,calc(50vw-40rem))] z-10 hidden gap-[1.2vw] [perspective:1100px] lg:flex"
        style={{ "--depth": "-70px" } as CSSProperties}
      >
        {/* Pórtico: a viga de onde as placas pendem */}
        <span
          className="absolute -inset-x-3 top-0 h-2.5 rounded-full bg-[linear-gradient(180deg,white,oklch(0.9_0.004_60)_50%,oklch(0.72_0.006_60))] shadow-[0_10px_20px_-8px_oklch(0_0_0/0.45)]"
          aria-hidden
        />
        {heroCategories.map((c, i) => {
          const Icon = serviceIcons[c.icon];
          return (
            <div
              key={c.letter}
              style={d(i)}
              className="sign-swing flex origin-top flex-col items-center [transform-style:preserve-3d]"
            >
              {/* Haste que prende a placa na viga */}
              <span
                className="-mb-5 w-1.5 bg-[linear-gradient(90deg,oklch(0.78_0.005_60),white_45%,oklch(0.72_0.006_60))]"
                style={{ height: i === 1 ? "calc(3.5rem + 4vh)" : "calc(3rem + 1vh)" }}
                aria-hidden
              />
              <a
                href={`#${c.serviceId}`}
                aria-label={`1ª Habilitação ${c.letter}: ${c.label}. Ver serviço`}
                className="pointer-events-auto rounded-3xl [transform-style:preserve-3d]"
                style={{
                  transform:
                    "rotateY(calc(-20deg + var(--px) * 24deg)) rotateX(calc(6deg + var(--py) * -14deg))",
                }}
              >
                <Sign
                  size="clamp(5.6rem, 8.6vw, 8.4rem)"
                  depth={9}
                  tone={i === 1 ? "sun" : "white"}
                >
                  <Icon
                    className={c.icon === "ambos" ? "w-[6.2vw] max-w-24" : "size-[3.5vw] max-w-14"}
                    strokeWidth={1.9}
                  />
                  <span className="mt-1 text-[clamp(1.6rem,2.6vw,2.5rem)] leading-none font-black">
                    {c.letter}
                  </span>
                </Sign>
              </a>
            </div>
          );
        })}
      </div>

      {/* Conteúdo */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-start px-5 pt-28 pb-[13.5rem] sm:px-8 sm:pt-36 sm:pb-[22rem] lg:justify-center lg:pt-28 lg:pb-16">
        <div className="max-w-2xl lg:max-w-[33rem] xl:max-w-[40rem]">
          <h1
            style={d(0)}
            className="intro text-[clamp(2.35rem,10.4vw,3.5rem)] leading-[1.02] font-extrabold tracking-[-0.035em] text-balance lg:text-[3.6rem] xl:text-[4.5rem]"
          >
            {hero.title}
          </h1>
          <p
            style={d(1)}
            className="intro mt-6 max-w-lg text-lg leading-relaxed font-medium text-ink sm:text-xl sm:leading-relaxed"
          >
            {hero.subtitle}
          </p>
          <div style={d(2)} className="intro mt-9 flex flex-col gap-4 sm:flex-row">
            <a href={whatsappLink(messages.matricula)} {...external} className={btn.white}>
              <WhatsAppIcon className="size-5" />
              {hero.primaryCta}
            </a>
            <a href="#servicos" className={btn.outline}>
              {hero.secondaryCta}
              <ArrowDown
                className="size-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden
              />
            </a>
          </div>
        </div>
      </div>

      {/* Categorias no celular/tablet: mesmas placas, sem 3D */}
      <nav
        aria-label="Categorias da 1ª habilitação"
        className="relative z-10 border-t border-ink/10 bg-white/90 backdrop-blur-md lg:hidden"
      >
        <ul className="mx-auto flex max-w-7xl items-center gap-2 px-5 py-2 sm:gap-10 sm:px-8">
          <li className="mr-2 text-sm font-semibold sm:hidden" aria-hidden>
            1ª Habilitação
          </li>
          {heroCategories.map((c) => (
            <li key={c.letter}>
              <a
                href={`#${c.serviceId}`}
                className="flex min-h-12 items-center gap-3 rounded-lg text-sm font-semibold"
              >
                <span className="grid size-11 place-items-center" aria-hidden>
                  <span className="col-start-1 row-start-1 size-7.5 rotate-45 rounded-md bg-brand" />
                  <span className="relative col-start-1 row-start-1 text-sm font-black text-ink">
                    {c.letter}
                  </span>
                </span>
                <span className="max-sm:sr-only">{c.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}

import {
  serviceMessage,
  services,
  servicesIntro,
  whatsappLink,
  type Service,
} from "@/content/site";
import { cn } from "@/lib/utils";
import { Sign } from "./Sign";
import { Tilt } from "./Tilt";
import { WhatsAppIcon, serviceIcons } from "./icons";
import { external } from "./ui";

/** Largura do card conforme quantos serviços há no grupo, para a linha fechar sempre cheia. */
const spans: Record<number, string> = {
  1: "lg:col-span-6",
  2: "lg:col-span-3",
  3: "lg:col-span-2",
};

function ServiceCard({ service }: { service: Service }) {
  const Icon = serviceIcons[service.icon];
  const featured = service.group === "primeira";
  return (
    <Tilt
      as="article"
      max={6}
      className="group relative flex h-full flex-col rounded-3xl p-6 sm:p-8"
    >
      {/* Camadas do card: brilho laranja atrás, superfície branca na frente */}
      <span
        className="absolute inset-x-5 -bottom-1.5 h-1/2 rounded-3xl bg-brand opacity-35 blur-xl transition-opacity duration-300 [transform:translateZ(-30px)] group-hover:opacity-70 max-lg:opacity-20"
        aria-hidden
      />
      <span
        className={cn(
          "absolute inset-0 overflow-hidden rounded-3xl border shadow-[0_2px_4px_oklch(0_0_0/0.05),0_24px_48px_-28px_oklch(0_0_0/0.35)] transition-colors duration-300 group-hover:border-brand/70",
          featured
            ? "border-sun bg-[linear-gradient(150deg,color-mix(in_oklab,var(--sun),white_45%),var(--sun))]"
            : "border-border bg-white",
        )}
        aria-hidden
      />

      <div className="relative flex items-center gap-5 [transform:translateZ(36px)] sm:items-start sm:justify-between">
        <Sign
          size={featured ? "clamp(3.4rem, 5vw, 4.4rem)" : "3.9rem"}
          depth={4}
          tone={featured ? "brand" : "sun"}
          className="shrink-0"
        >
          <Icon
            className={
              service.icon === "ambos" ? "w-12 sm:w-14" : featured ? "size-8 sm:size-9" : "size-6"
            }
            strokeWidth={2}
          />
        </Sign>
        {service.category && (
          <span
            className={cn(
              "ml-auto leading-none font-black tracking-tighter",
              featured ? "text-6xl text-ink sm:text-7xl" : "text-5xl text-brand",
            )}
            aria-hidden
          >
            {service.category}
          </span>
        )}
      </div>

      <h3 className="relative mt-6 text-2xl leading-tight font-extrabold tracking-[-0.015em] text-balance [transform:translateZ(28px)]">
        {service.name}
      </h3>
      <p className="relative mt-2.5 mb-7 max-w-md leading-relaxed text-ink/80 [transform:translateZ(18px)]">
        {service.description}
      </p>
      <a
        href={whatsappLink(serviceMessage(service))}
        {...external}
        aria-label={`${servicesIntro.button}: ${service.name} (abre o WhatsApp)`}
        className={cn(
          "relative z-20 mt-auto inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl px-5 py-3 font-bold transition duration-200 ease-out [transform:translateZ(32px)] active:scale-[0.97] sm:self-start",
          featured
            ? "bg-brand text-ink hover:bg-brand-light"
            : "border-2 border-brand text-ink hover:border-brand hover:bg-brand hover:text-ink",
        )}
      >
        <WhatsAppIcon className="size-5" />
        {servicesIntro.button}
      </a>
    </Tilt>
  );
}

export function Services() {
  return (
    <section
      id="servicos"
      className="relative isolate scroll-mt-16 overflow-hidden bg-background py-24 text-foreground sm:py-32"
    >
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_30rem_at_12%_16rem,color-mix(in_oklab,var(--sun)_30%,transparent),transparent),radial-gradient(45%_34rem_at_95%_75%,color-mix(in_oklab,var(--brand)_16%,transparent),transparent)]"
        aria-hidden
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal max-w-3xl">
          <h2 className="heading">{servicesIntro.title}</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {servicesIntro.text}
          </p>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {services.map((s) => (
            <li
              key={s.id}
              id={s.id}
              className={cn(
                "reveal scroll-mt-28 sm:max-lg:last:odd:col-span-2",
                spans[services.filter((o) => o.group === s.group).length] ?? "lg:col-span-2",
              )}
            >
              <ServiceCard service={s} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

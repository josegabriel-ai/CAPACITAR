import { company, messages, navLinks, whatsappLink } from "@/content/site";
import { ContactInfo } from "./ContactInfo";
import { WhatsAppIcon } from "./icons";
import { Logo, external } from "./ui";

export function Footer() {
  return (
    <footer className="relative bg-sun text-ink">
      <div className="road-dash absolute inset-x-0 top-0 [--road-dash:white]" aria-hidden />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1fr_1.6fr] lg:grid-cols-[1.1fr_0.6fr_1.8fr]">
        <div>
          <Logo imgClassName="h-16 sm:h-20 lg:h-20" />
          <p className="mt-6 max-w-sm leading-relaxed text-ink/80">
            Formação de condutores responsáveis, preparados e conscientes.
          </p>
        </div>
        <nav aria-label="Rodapé">
          <p className="text-sm font-bold text-ink">Navegação</p>
          <ul className="mt-5 space-y-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-ink/85 transition hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:max-lg:col-span-2">
          <p className="text-sm font-bold text-ink">Contato</p>
          <a
            href={whatsappLink(messages.contato)}
            {...external}
            className="mt-5 inline-flex items-center gap-3 text-lg font-bold transition hover:underline"
          >
            <WhatsAppIcon className="size-5" />
            {company.whatsappDisplay}
          </a>
          <p className="mt-2 text-sm text-ink/80">Atendimento pelo WhatsApp</p>
          <ContactInfo className="mt-8 gap-7 sm:grid-cols-2" />
        </div>
      </div>
      <div className="border-t border-ink/15">
        <p className="mx-auto max-w-7xl px-5 py-6 text-sm text-ink/80 max-sm:pr-24 sm:px-8">
          © {new Date().getFullYear()} {company.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink(messages.contato)}
      {...external}
      aria-label="Abrir conversa no WhatsApp"
      className="fixed right-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_18px_40px_-16px_rgb(37_211_102/0.7)] ring-4 hover:bg-[#1EBE5A] ring-white transition duration-300 hover:-translate-y-1 hover:scale-110"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}

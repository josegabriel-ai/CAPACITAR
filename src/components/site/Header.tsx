import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { messages, navLinks, whatsappLink } from "@/content/site";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./icons";
import { Logo, btn, external } from "./ui";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty(
        "--progress",
        max > 0 ? String(window.scrollY / max) : "0",
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Destaca no menu a seção que está na tela.
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b bg-white/[0.98] text-ink backdrop-blur-xl transition-[border-color,box-shadow] duration-300",
        scrolled || open
          ? "border-border shadow-[0_16px_40px_-20px_oklch(0_0_0/0.3)]"
          : "border-transparent",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3 sm:px-8 lg:py-2">
        <a
          href="#inicio"
          aria-label="Escola de Trânsito Capacitar — início"
          onClick={() => setOpen(false)}
          className="flex shrink-0 rounded-xl"
        >
          <Logo className="rounded-xl px-3 py-1 lg:px-4" imgClassName="h-10 lg:h-12" />
        </a>

        <nav className="hidden items-center lg:flex" aria-label="Principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "true" : undefined}
              className={cn(
                "relative rounded-lg px-3 py-3 text-[0.95rem] font-semibold transition-colors hover:text-ink xl:px-4",
                active === link.href ? "text-ink" : "text-ink/75",
              )}
            >
              {link.label}
              <span
                aria-hidden
                className={cn(
                  "absolute inset-x-3 bottom-1.5 h-[3px] origin-left rounded-full bg-brand transition-transform duration-300 xl:inset-x-4",
                  active === link.href ? "scale-x-100" : "scale-x-0",
                )}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={whatsappLink(messages.contato)}
            {...external}
            className={cn(btn.primary, "hidden min-h-11 px-5 py-2.5 sm:inline-flex")}
          >
            <WhatsAppIcon className="size-5" />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movel"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="grid size-11 place-items-center rounded-xl border border-ink/25 transition-colors hover:border-brand hover:text-brand-text lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div id="menu-movel" className="menu-panel lg:hidden" data-open={open}>
        <nav
          className="max-h-[calc(100svh-5rem)] overflow-x-hidden overflow-y-auto"
          aria-label="Menu"
          inert={!open}
        >
          <div className="flex flex-col px-5 pb-6 sm:px-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-t border-border py-4 text-lg font-bold"
              >
                {link.label}
              </a>
            ))}
            <a
              href={whatsappLink(messages.contato)}
              {...external}
              className={cn(btn.primary, "mt-3")}
            >
              <WhatsAppIcon className="size-5" />
              Chamar no WhatsApp
            </a>
          </div>
        </nav>
      </div>

      {/* Progresso de rolagem */}
      <span
        aria-hidden
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-brand"
        style={{ transform: "scaleX(var(--progress, 0))" }}
      />
    </header>
  );
}

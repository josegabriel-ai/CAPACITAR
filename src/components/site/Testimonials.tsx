import { Quote } from "lucide-react";
import { testimonials } from "@/content/site";
import { Tilt } from "./Tilt";

export function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="scroll-mt-16 bg-[color-mix(in_oklab,var(--sun),white_78%)] text-foreground py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal max-w-3xl">
          <h2 className="heading">A palavra de quem aprende com a gente.</h2>
          <p className="mt-6 inline-block rounded-xl border border-dashed border-brand-text/60 bg-card px-4 py-3 text-sm text-muted-foreground">
            <strong className="text-foreground">Conteúdo demonstrativo.</strong> Os textos abaixo
            são apenas exemplos e serão substituídos pelas avaliações reais dos alunos.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 [perspective:1400px] md:grid-cols-3">
          {testimonials.map((t, i) => (
            <li key={i} className="reveal">
              <Tilt
                max={4}
                className="relative flex h-full flex-col rounded-3xl border border-border bg-card p-8 shadow-card"
              >
                <span className="absolute top-6 right-6 rounded-full bg-brand px-3 py-1 text-xs font-bold text-ink">
                  Exemplo
                </span>
                <Quote className="size-10 text-brand" strokeWidth={1.5} aria-hidden />
                <blockquote className="mt-6 flex-1 text-lg leading-relaxed text-muted-foreground">
                  “{t.text}”
                </blockquote>
                <div className="mt-8 flex items-center gap-4 border-t border-border pt-6">
                  <span
                    className="grid size-12 place-items-center rounded-full bg-sun font-bold text-ink"
                    aria-hidden
                  >
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-bold">{t.name}</p>
                    <p className="text-sm text-muted-foreground">{t.detail}</p>
                  </div>
                </div>
              </Tilt>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { useState } from "react";
import { Expand } from "lucide-react";
import {
  approvedStudents,
  approvedTitle,
  gallery,
  galleryIntro,
  type GalleryItem,
} from "@/content/site";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

function Grid({
  items,
  onSelect,
  showLabel = false,
  className,
}: {
  items: GalleryItem[];
  onSelect: (item: GalleryItem) => void;
  showLabel?: boolean;
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "grid auto-rows-[160px] grid-cols-2 gap-4 sm:auto-rows-[240px] lg:grid-cols-4 lg:gap-5",
        className,
      )}
    >
      {items.map((item) => (
        <li key={item.id} className={cn("reveal", item.span)}>
          <button
            type="button"
            onClick={() => onSelect(item)}
            aria-label={`Ampliar imagem: ${item.alt}`}
            className="group relative size-full cursor-zoom-in overflow-hidden rounded-3xl bg-muted text-left outline-offset-4"
          >
            <img
              src={item.image}
              alt={item.alt}
              loading="lazy"
              width={item.width}
              height={item.height}
              className={cn(
                "size-full object-cover transition duration-700 ease-out group-hover:scale-105",
                item.focus,
              )}
            />
            <span
              className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-ink/10 transition duration-500 group-hover:ring-4 group-hover:ring-brand"
              aria-hidden
            />
            {showLabel && (
              <p className="absolute bottom-3 left-3 flex max-w-[calc(100%-1.5rem)] sm:bottom-4 sm:left-4 rounded-xl bg-white px-3 py-1.5 text-ink sm:px-4 sm:py-2 shadow-card items-center gap-3 text-[0.8rem] leading-tight font-bold sm:text-base">
                <span
                  className="h-0.5 w-4 shrink-0 max-sm:hidden bg-brand transition-all duration-500 group-hover:w-8"
                  aria-hidden
                />
                {item.label}
              </p>
            )}
            <span
              className="absolute top-4 right-4 grid size-10 translate-y-1 place-items-center rounded-full bg-brand text-ink opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100"
              aria-hidden
            >
              <Expand className="size-4" />
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export function Gallery() {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  return (
    <section
      id="galeria"
      className="relative scroll-mt-16 bg-background py-24 text-foreground sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="heading">{galleryIntro.title}</h2>
          </div>
          {galleryIntro.notice && (
            <p className="rounded-3xl border border-border bg-muted px-4 py-2 text-sm text-muted-foreground">
              {galleryIntro.notice}
            </p>
          )}
        </div>

        <Grid items={gallery} onSelect={setSelected} showLabel className="mt-14" />

        <h3 className="reveal mt-16 text-3xl leading-tight font-extrabold tracking-[-0.02em] sm:mt-20 sm:text-4xl">
          {approvedTitle}
        </h3>
        <Grid items={approvedStudents} onSelect={setSelected} className="mt-8" />
      </div>

      <Dialog open={selected !== null} onOpenChange={(o) => !o && setSelected(null)}>
        {/* A janela acompanha a proporção da foto, para mostrá-la inteira e sem ampliar além do original */}
        <DialogContent
          style={
            selected
              ? {
                  maxWidth: `min(100vw - 2rem, ${selected.width}px, ${((75 * selected.width) / selected.height).toFixed(2)}svh)`,
                }
              : undefined
          }
          className="gap-0 overflow-hidden rounded-3xl border border-border bg-white p-0 text-ink [&>button]:top-4 [&>button]:right-4 [&>button]:grid [&>button]:size-10 [&>button]:place-items-center [&>button]:rounded-full [&>button]:bg-white [&>button]:text-ink [&>button]:opacity-100"
        >
          {selected && (
            <>
              <img
                src={selected.image}
                alt={selected.alt}
                width={selected.width}
                height={selected.height}
                className="h-auto w-full"
              />
              <div className="flex items-center gap-3 px-6 py-4">
                <span className="h-0.5 w-8 bg-brand" aria-hidden />
                <DialogTitle className="text-lg font-bold">{selected.label}</DialogTitle>
              </div>
              <DialogDescription className="sr-only">{selected.alt}</DialogDescription>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

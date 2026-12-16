import type { ReactNode } from "react";
import { Clock, Instagram, MapPin, type LucideIcon } from "lucide-react";
import { company, contactLabels, mapsLink } from "@/content/site";
import { cn } from "@/lib/utils";
import { external } from "./ui";

function Item({
  icon: Icon,
  title,
  className,
  children,
}: {
  icon: LucideIcon;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex gap-3", className)}>
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden />
      <div className="min-w-0 flex-1">
        <p className="font-bold">{title}</p>
        <div className="mt-1.5 leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

/** Endereço, Instagram e horário de funcionamento. Usado no Contato e no rodapé. */
export function ContactInfo({ className }: { className?: string }) {
  const { address, instagram, businessHours } = company;
  return (
    <div className={cn("grid text-ink", className)}>
      <Item icon={MapPin} title={contactLabels.address}>
        <a
          href={mapsLink()}
          {...external}
          className="underline decoration-ink/40 underline-offset-4 transition hover:decoration-ink"
        >
          {address.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
          <span className="sr-only"> (abre o Google Maps)</span>
        </a>
        <p className="mt-1 text-sm">{address.reference}</p>
      </Item>
      <Item icon={Clock} title={contactLabels.businessHours} className="sm:row-span-2">
        <dl className="max-w-72 space-y-1">
          {businessHours.map((h) => (
            <div key={h.days} className="flex flex-wrap justify-between gap-x-4">
              <dt>{h.days}</dt>
              <dd className="font-bold whitespace-nowrap">{h.hours}</dd>
            </div>
          ))}
        </dl>
      </Item>
      <Item icon={Instagram} title={contactLabels.instagram}>
        <a
          href={instagram.url}
          {...external}
          className="break-words underline decoration-ink/40 underline-offset-4 transition hover:decoration-ink"
        >
          {instagram.handle}
        </a>
      </Item>
    </div>
  );
}

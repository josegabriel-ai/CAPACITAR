import type { ComponentType, SVGProps } from "react";
import {
  BookOpenCheck,
  CarFront,
  FilePenLine,
  Files,
  GraduationCap,
  IdCard,
  MonitorPlay,
  Motorbike,
  Plus,
  RefreshCw,
  Truck,
  UserRoundCheck,
  type LucideProps,
} from "lucide-react";
import type { ServiceIcon } from "@/content/site";
import { cn } from "@/lib/utils";

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function SteeringWheel({ className, strokeWidth = 2 }: LucideProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M2.8 10.5C6 9.2 9 8.8 12 8.8s6 .4 9.2 1.7M3.2 14.5c3.2.2 5.3 2.6 5.8 6.4M20.8 14.5c-3.2.2-5.3 2.6-5.8 6.4" />
      <circle cx="12" cy="13" r="1.6" />
    </svg>
  );
}

function CarAndMoto({ className, ...props }: LucideProps) {
  return (
    <span className={cn("flex items-center justify-center gap-[8%]", className)}>
      <CarFront className="h-auto w-[46%]" {...props} />
      <Motorbike className="h-auto w-[46%]" {...props} />
    </span>
  );
}

const withPlus = (Icon: ComponentType<LucideProps>) =>
  function IconWithPlus({ className, ...props }: LucideProps) {
    return (
      <span className={cn("relative block", className)}>
        <Icon className="size-full translate-y-[14%]" {...props} />
        <Plus
          className="absolute -top-[34%] left-1/2 size-[46%] -translate-x-1/2"
          strokeWidth={3.5}
        />
      </span>
    );
  };

export const serviceIcons: Record<ServiceIcon, ComponentType<LucideProps>> = {
  moto: Motorbike,
  carro: CarFront,
  ambos: CarAndMoto,
  "adicao-moto": withPlus(Motorbike),
  "adicao-carro": withPlus(CarFront),
  renovacao: RefreshCw,
  provisoria: IdCard,
  "segunda-via": Files,
  reabilitacao: UserRoundCheck,
  "alteracao-dados": FilePenLine,
  ead: MonitorPlay,
  treinamento: SteeringWheel,
  especializados: Truck,
  reciclagem: BookOpenCheck,
  atualizacao: GraduationCap,
};

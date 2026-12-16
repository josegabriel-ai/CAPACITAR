// Conteúdo do site. Edite aqui textos, serviços, diferenciais, fotos e depoimentos.
import heroImg from "@/assets/hero.webp";
import fachadaUnoImg from "@/assets/fachada-uno.webp";
import fachadaGolImg from "@/assets/fachada-gol.webp";
import frotaImg from "@/assets/frota-carros.webp";
import alunaMotoImg from "@/assets/aluna-moto.webp";
import estruturaImg from "@/assets/galeria-estrutura.webp";
import equipeImg from "@/assets/galeria-equipe.webp";
import aprovadaCarroImg from "@/assets/aprovada-carro.webp";
import aprovado1Img from "@/assets/aprovado-1.webp";
import aprovado2Img from "@/assets/aprovado-2.webp";
import aprovado3Img from "@/assets/aprovado-3.webp";
import aprovado4Img from "@/assets/aprovado-4.webp";

export const company = {
  name: "AUTO ESCOLA CAPACITAR",
  shortName: "Capacitar",
  whatsappNumber: "5566996922805",
  whatsappDisplay: "(66) 99692-2805",
  address: {
    full: "Av. Amazonas, 1409 - Centro, Rondonópolis - MT, 78700-050",
    lines: ["Av. Amazonas, 1409 - Centro", "Rondonópolis - MT, 78700-050"],
    reference: "Próximo da Praça dos Carreiros",
  },
  instagram: {
    url: "https://instagram.com/auto_escola_capacitar",
    handle: "@auto_escola_capacitar",
  },
  businessHours: [
    { days: "Segunda a sexta", hours: "07h30 às 17h" },
    { days: "Sábado", hours: "07h30 às 11h30" },
    { days: "Domingo", hours: "Fechado" },
  ],
} as const;

/** Títulos dos dados de contato, usados na seção de Contato e no rodapé. */
export const contactLabels = {
  address: "Endereço",
  instagram: "Instagram",
  businessHours: "Horário de funcionamento",
} as const;

/** Abre o endereço da escola no Google Maps. */
export function mapsLink(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address.full)}`;
}

export function whatsappLink(message: string): string {
  return `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Mensagem pré-preenchida do botão de cada serviço. */
export function serviceMessage(service: Pick<Service, "name">): string {
  return `Olá! Tenho interesse em: ${service.name}`;
}

export const messages = {
  contato: "Olá! Vim pelo site da AUTO ESCOLA CAPACITAR e gostaria de mais informações.",
  matricula: "Olá! Vim pelo site e quero me matricular na AUTO ESCOLA CAPACITAR.",
  comecar: "Olá! Quero conquistar minha habilitação. Como faço para começar na Capacitar?",
} as const;

export const navLinks = [
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Galeria", href: "#galeria" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Contato", href: "#contato" },
] as const;

export const hero = {
  image: heroImg,
  imageAlt: "Automóvel e motocicleta em uma estrada ao pôr do sol",
  title: "Orientação e Segurança em cada etapa da sua Habilitação",
  subtitle:
    "Prepare-se para conquistar sua habilitação com quem entende de formação, segurança e direção.",
  primaryCta: "Quero me matricular",
  secondaryCta: "Conheça nossos serviços",
};

export const servicesIntro = {
  title: "De qual serviço você precisa?",
  text: "Escolha uma opção e fale direto com a nossa equipe pelo WhatsApp.",
  button: "Tenho interesse",
};

export type ServiceIcon =
  | "moto"
  | "carro"
  | "ambos"
  | "adicao-moto"
  | "adicao-carro"
  | "renovacao"
  | "provisoria"
  | "segunda-via"
  | "reabilitacao"
  | "alteracao-dados"
  | "ead"
  | "treinamento"
  | "especializados"
  | "reciclagem"
  | "atualizacao";

export type Service = {
  id: string;
  icon: ServiceIcon;
  /** Serviços do mesmo grupo dividem a mesma linha no computador. */
  group: "primeira" | "adicao" | "cnh" | "regularizacao" | "cursos" | "condutores";
  /** Letra da categoria mostrada em destaque no card. */
  category?: string;
  name: string;
  description: string;
};

// Para remover um serviço, apague o bloco dele. Para editar, altere nome e descrição.
// O nome também entra na mensagem que abre no WhatsApp.
export const services: Service[] = [
  {
    id: "primeira-habilitacao-a",
    icon: "moto",
    group: "primeira",
    category: "A",
    name: "1ª Habilitação A",
    description: "Para quem quer pilotar motocicletas com preparo, segurança e confiança.",
  },
  {
    id: "primeira-habilitacao-b",
    icon: "carro",
    group: "primeira",
    category: "B",
    name: "1ª Habilitação B",
    description: "Para quem quer dirigir automóveis com tranquilidade e responsabilidade.",
  },
  {
    id: "primeira-habilitacao-ab",
    icon: "ambos",
    group: "primeira",
    category: "AB",
    name: "1ª Habilitação AB",
    description: "Carro e moto na mesma formação, para quem quer as duas categorias.",
  },
  {
    id: "adicao-a",
    icon: "adicao-moto",
    group: "adicao",
    category: "A",
    name: "Adição de categoria A",
    description: "Já dirige carro? Inclua a categoria de motocicletas na sua CNH.",
  },
  {
    id: "adicao-b",
    icon: "adicao-carro",
    group: "adicao",
    category: "B",
    name: "Adição de categoria B",
    description: "Já pilota moto? Inclua a categoria de automóveis na sua CNH.",
  },
  {
    id: "renovacao",
    icon: "renovacao",
    group: "cnh",
    name: "Renovação A, B, C, D e E",
    description: "Conte com a nossa orientação para manter sua habilitação em dia.",
  },
  {
    id: "troca-provisoria",
    icon: "provisoria",
    group: "cnh",
    name: "Troca da CNH Provisória",
    description: "Orientação para passar da permissão provisória para a CNH definitiva.",
  },
  {
    id: "segunda-via",
    icon: "segunda-via",
    group: "cnh",
    name: "2ª via da CNH",
    description: "Precisa de uma nova via do documento? Nossa equipe orienta você.",
  },
  {
    id: "reabilitacao",
    icon: "reabilitacao",
    group: "regularizacao",
    name: "Reabilitação",
    description: "Orientação para quem precisa passar pelo processo de reabilitação da CNH.",
  },
  {
    id: "alteracao-dados",
    icon: "alteracao-dados",
    group: "regularizacao",
    name: "Alteração de dados",
    description: "Orientação para atualizar os dados que constam na sua habilitação.",
  },
  {
    id: "curso-teorico-ead",
    icon: "ead",
    group: "cursos",
    name: "Curso Teórico Online (EAD)",
    description: "Estude a parte teórica pela internet, de onde você estiver.",
  },
  {
    id: "treinamento-habilitados",
    icon: "treinamento",
    group: "cursos",
    name: "Treinamento para Habilitados",
    description: "Para quem já tem CNH e quer voltar a praticar ou dirigir com mais confiança.",
  },
  {
    id: "cursos-especializados",
    icon: "especializados",
    group: "condutores",
    name: "Cursos especializados C, D e E",
    description: "Cursos voltados a condutores das categorias C, D e E.",
  },
  {
    id: "curso-reciclagem",
    icon: "reciclagem",
    group: "condutores",
    name: "Curso de reciclagem",
    description: "Para condutores que precisam fazer o curso de reciclagem.",
  },
  {
    id: "curso-atualizacao",
    icon: "atualizacao",
    group: "condutores",
    name: "Curso de atualização",
    description: "Para condutores que precisam fazer o curso de atualização.",
  },
];

export const about = {
  image: fachadaUnoImg,
  imageAlt:
    "Carro de aula da Capacitar estacionado em frente à fachada laranja com o logo da autoescola",
  imageWidth: 1143,
  imageHeight: 1078,
  imageFocus: "object-left-top",
  title: "Muito mais que uma autoescola. Uma preparação para a vida.",
  paragraphs: [
    "A AUTO ESCOLA CAPACITAR é comprometida com a formação de condutores responsáveis, preparados e conscientes.",
    "Aqui, aprender a dirigir vai além de conquistar um documento: é desenvolver atenção, respeito e segurança para cada trajeto, todos os dias.",
  ],
  pillars: ["Responsáveis", "Preparados", "Conscientes"],
  badge: { label: "Formação", text: "Segurança e direção" },
  button: "Converse com a nossa equipe",
};

export const differentialsTitle = "O que guia cada aula na Capacitar.";

export type DifferentialIcon = "ensino" | "atendimento" | "seguranca" | "preparacao";

export const differentials: { icon: DifferentialIcon; title: string; description: string }[] = [
  {
    icon: "ensino",
    title: "Ensino com responsabilidade",
    description: "Cada etapa da formação é conduzida com seriedade e atenção ao seu aprendizado.",
  },
  {
    icon: "atendimento",
    title: "Atendimento humanizado",
    description: "Você é ouvido, orientado e acompanhado do primeiro contato até a habilitação.",
  },
  {
    icon: "seguranca",
    title: "Compromisso com a segurança",
    description: "Formamos condutores que valorizam a própria vida e a de quem está ao redor.",
  },
  {
    icon: "preparacao",
    title: "Preparação para novos condutores",
    description: "Orientação para quem está começando ganhar confiança ao volante e no guidão.",
  },
];

export type GalleryItem = {
  id: string;
  image: string;
  /** Tamanho real do arquivo, em pixels. */
  width: number;
  height: number;
  label: string;
  alt: string;
  /** Espaço ocupado na grade. */
  span: string;
  /** Parte da foto que deve continuar visível quando a grade corta as bordas. */
  focus: string;
};

// Estrutura e Equipe ainda são ilustrativas. Para trocar, coloque a foto real em src/assets
// e mude o import no topo deste arquivo. Sem imagens ilustrativas, apague o texto de "notice".
export const galleryIntro = {
  title: "Conheça a Capacitar por dentro.",
  notice: "Parte das imagens é ilustrativa. Em breve, mais fotos reais da autoescola.",
};

export const gallery: GalleryItem[] = [
  {
    id: "fachada",
    image: fachadaGolImg,
    width: 1179,
    height: 1130,
    label: "Nossa fachada",
    alt: "Carro de aula branco e amarelo em frente à fachada laranja com o logo da Capacitar",
    span: "col-span-2 row-span-2",
    focus: "object-top",
  },
  {
    id: "motos",
    image: alunaMotoImg,
    width: 1179,
    height: 1158,
    label: "Nossas motos",
    alt: "Aluna sorrindo ao lado de uma moto amarela da CFC Capacitar",
    span: "col-span-2 row-span-2",
    focus: "object-[50%_40%]",
  },
  {
    id: "frota",
    image: frotaImg,
    width: 1179,
    height: 1140,
    label: "Nossa frota",
    alt: "Três carros de aula da Capacitar estacionados em fila",
    span: "col-span-2",
    focus: "object-[50%_52%]",
  },
  {
    id: "estrutura",
    image: estruturaImg,
    width: 1280,
    height: 960,
    label: "Estrutura",
    alt: "Imagem ilustrativa de uma sala de aula",
    span: "",
    focus: "object-center",
  },
  {
    id: "equipe",
    image: equipeImg,
    width: 1280,
    height: 960,
    label: "Equipe",
    alt: "Imagem ilustrativa de instrutores em frente a um carro",
    span: "",
    focus: "object-top",
  },
];

export const approvedTitle = "Alunos aprovados";

// Fotos reais. Não coloque nomes de alunos nas legendas.
export const approvedStudents: GalleryItem[] = [
  {
    id: "aprovada-carro",
    image: aprovadaCarroImg,
    width: 1156,
    height: 1127,
    label: "Passei no exame!",
    alt: "Aluna sorrindo com a placa Passei no Exame ao lado do carro da Capacitar",
    span: "col-span-2 row-span-2",
    focus: "object-top",
  },
  {
    id: "aprovado-1",
    image: aprovado1Img,
    width: 562,
    height: 560,
    label: "Passei no exame!",
    alt: "Aluno de camiseta preta com a placa Passei no Exame em frente ao carro da Capacitar",
    span: "",
    focus: "object-top",
  },
  {
    id: "aprovado-2",
    image: aprovado2Img,
    width: 562,
    height: 560,
    label: "Passei no exame!",
    alt: "Aluna de óculos com a placa Passei no Exame ao lado do carro da Capacitar",
    span: "",
    focus: "object-[0%_50%]",
  },
  {
    id: "aprovado-3",
    image: aprovado3Img,
    width: 562,
    height: 456,
    label: "Passei no exame!",
    alt: "Aluno de camisa polo preta com a placa Passei no Exame ao lado do carro da Capacitar",
    span: "",
    focus: "object-[75%_50%]",
  },
  {
    id: "aprovado-4",
    image: aprovado4Img,
    width: 562,
    height: 560,
    label: "Passei no exame!",
    alt: "Aluno de camisa polo cinza com a placa Passei no Exame em frente ao carro da Capacitar",
    span: "",
    focus: "object-[50%_40%]",
  },
];

// Depoimentos demonstrativos. Substitua pelos reais quando a empresa enviar.
export const testimonials = [
  {
    name: "Nome do aluno",
    detail: "Categoria B",
    text: "Este é um texto de exemplo. Aqui vai aparecer o depoimento real de um aluno contando como foi sua experiência na Capacitar.",
  },
  {
    name: "Nome da aluna",
    detail: "Categoria AB",
    text: "Espaço reservado para uma avaliação verdadeira. O conteúdo será substituído assim que a autoescola enviar os depoimentos.",
  },
  {
    name: "Nome do aluno",
    detail: "Categoria A",
    text: "Exemplo de depoimento. Em breve, a opinião de quem conquistou a habilitação com a Capacitar estará aqui.",
  },
];

export const cta = {
  title: "Está pronto para conquistar sua habilitação?",
  text: "Dê o primeiro passo para sua independência. Entre em contato com nossa equipe e descubra como começar.",
  button: "Falar com a Capacitar",
};

// Placas mostradas no hero. Cada uma leva ao card do serviço correspondente.
export const heroCategories = [
  { letter: "A", label: "Moto", icon: "moto", serviceId: "primeira-habilitacao-a" },
  { letter: "B", label: "Carro", icon: "carro", serviceId: "primeira-habilitacao-b" },
  { letter: "AB", label: "Carro e moto", icon: "ambos", serviceId: "primeira-habilitacao-ab" },
] as const;

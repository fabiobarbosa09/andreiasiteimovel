export type PropertyStatus = "Ativo" | "Pendente" | "Rascunho";
export type VisitStatus = "Confirmada" | "Pendente" | "Realizada" | "Cancelada";

export type Property = {
  slug: string;
  name: string;
  type: string;
  address: string;
  neighborhood: string;
  city: string;
  price: string;
  condoFee: string;
  bedrooms: number;
  bathrooms: number;
  parkingSpots: number;
  area: number;
  status: PropertyStatus;
  cover: string;
  summary: string;
  visitsCount: number;
  interest: "Interesse Alto" | "Interesse Medio" | "Interesse Baixo";
  owner: {
    name: string;
    phone: string;
  };
  amenities: string[];
  strengths: string[];
  opportunities: string[];
};

export type Visit = {
  id: string;
  propertySlug: string;
  propertyName: string;
  visitorName: string;
  visitorPhone: string;
  scheduledFor: string;
  status: VisitStatus;
  ownerReply: string;
  sentiment: "Interesse Alto" | "Interesse Medio" | "Interesse Baixo";
};

export type ReportBar = {
  label: string;
  value: number;
};

export const properties: Property[] = [
  {
    slug: "alto-da-vista",
    name: "Alto da Vista Residence",
    type: "Apartamento",
    address: "Rua Hugo Lange, 441",
    neighborhood: "Juveve",
    city: "Curitiba",
    price: "R$ 1.280.000",
    condoFee: "R$ 980",
    bedrooms: 3,
    bathrooms: 3,
    parkingSpots: 2,
    area: 142,
    status: "Ativo",
    cover: "/listings/alto-da-vista-photo.jpg",
    summary:
      "Apartamento com composicao elegante, varanda ampla e leitura de luz natural muito forte no fim da tarde.",
    visitsCount: 14,
    interest: "Interesse Alto",
    owner: {
      name: "Fernanda Marins",
      phone: "(41) 99918-2204",
    },
    amenities: ["Varanda gourmet", "Suite master", "Portaria 24h", "Lavabo"],
    strengths: [
      "Amplitude visual da sala integrada com a varanda.",
      "Percepcao de valor alta nas fotos e na visita presencial.",
      "Localizacao vista como premium para o perfil comprador.",
    ],
    opportunities: [
      "Condominio percebido como alto por 30% dos visitantes.",
      "Quartos secundarios poderiam ter ambientacao mais neutra.",
      "Falta reforcar vagas e deposito no discurso comercial.",
    ],
  },
  {
    slug: "casa-serena",
    name: "Casa Serena Batel",
    type: "Casa em condominio",
    address: "Alameda Princesa Izabel, 112",
    neighborhood: "Batel",
    city: "Curitiba",
    price: "R$ 2.850.000",
    condoFee: "R$ 1.450",
    bedrooms: 4,
    bathrooms: 5,
    parkingSpots: 3,
    area: 286,
    status: "Ativo",
    cover: "/listings/casa-serena-photo.jpg",
    summary:
      "Casa de linguagem contemporanea com quintal intimista, hall vertical e acabamento quente em madeira e pedra.",
    visitsCount: 9,
    interest: "Interesse Medio",
    owner: {
      name: "Marcos Velloso",
      phone: "(41) 99877-1010",
    },
    amenities: ["Piscina aquecida", "Home office", "Espaco gourmet", "Closet"],
    strengths: [
      "Arquitetura muito bem percebida por familias com filhos.",
      "Layout flexivel para rotina hibrida e home office.",
      "Area externa gera memorabilidade na visita.",
    ],
    opportunities: [
      "Faixa de preco precisa ser melhor contextualizada.",
      "Fachada noturna merece registro fotografico melhor.",
      "Visitantes pedem mais clareza sobre custos do condominio.",
    ],
  },
  {
    slug: "horizon-loft",
    name: "Horizon Loft Cabral",
    type: "Loft",
    address: "Avenida Anita Garibaldi, 905",
    neighborhood: "Cabral",
    city: "Curitiba",
    price: "R$ 760.000",
    condoFee: "R$ 610",
    bedrooms: 1,
    bathrooms: 1,
    parkingSpots: 1,
    area: 68,
    status: "Pendente",
    cover: "/listings/horizon-loft-photo.jpg",
    summary:
      "Loft com leitura cosmopolita e potencial forte para publico investidor ou moradia de alto padrao para solteiros.",
    visitsCount: 7,
    interest: "Interesse Medio",
    owner: {
      name: "Luciana Prado",
      phone: "(41) 99760-4402",
    },
    amenities: ["Pe direito duplo", "Academia", "Lavanderia coletiva", "Coworking"],
    strengths: [
      "Produto muito coerente com o lifestyle do bairro.",
      "Baixa manutencao percebida como vantagem por investidores.",
      "Apelo visual forte nas fotos e no feed.",
    ],
    opportunities: [
      "Alguns visitantes sentem falta de segundo banheiro.",
      "Necessario reforcar retorno potencial de locacao.",
      "Fluxo de elevadores precisa entrar na narrativa comercial.",
    ],
  },
];

export const visits: Visit[] = [
  {
    id: "VST-1023",
    propertySlug: "alto-da-vista",
    propertyName: "Alto da Vista Residence",
    visitorName: "Julia Mendes",
    visitorPhone: "(41) 99800-1122",
    scheduledFor: "Hoje, 15:30",
    status: "Confirmada",
    ownerReply: "Aceito pelo proprietario em 22 min",
    sentiment: "Interesse Alto",
  },
  {
    id: "VST-1027",
    propertySlug: "casa-serena",
    propertyName: "Casa Serena Batel",
    visitorName: "Renato Paes",
    visitorPhone: "(41) 99640-5521",
    scheduledFor: "Amanha, 10:00",
    status: "Pendente",
    ownerReply: "Aguardando resposta do proprietario",
    sentiment: "Interesse Medio",
  },
  {
    id: "VST-1011",
    propertySlug: "horizon-loft",
    propertyName: "Horizon Loft Cabral",
    visitorName: "Paula Nery",
    visitorPhone: "(41) 99900-6620",
    scheduledFor: "Ontem, 18:10",
    status: "Realizada",
    ownerReply: "Feedback enviado pelo visitante",
    sentiment: "Interesse Medio",
  },
  {
    id: "VST-1004",
    propertySlug: "alto-da-vista",
    propertyName: "Alto da Vista Residence",
    visitorName: "Eduardo Sa",
    visitorPhone: "(41) 99731-0021",
    scheduledFor: "22 Mar, 09:00",
    status: "Cancelada",
    ownerReply: "Visitante remarcou para proxima semana",
    sentiment: "Interesse Baixo",
  },
];

export const reportBars: ReportBar[] = [
  { label: "Acabamento", value: 91 },
  { label: "Localizacao", value: 88 },
  { label: "Condominio", value: 62 },
  { label: "Custo-beneficio", value: 79 },
];

export const upcomingSlots = ["08:30", "09:30", "10:30", "14:00", "15:30", "16:30"];

export const surveyQuestions = [
  {
    key: "acabamento",
    title: "Como voce avalia acabamento e sensacao geral do imovel?",
    kind: "rating" as const,
  },
  {
    key: "localizacao",
    title: "A localizacao conversa com a sua rotina hoje?",
    kind: "rating" as const,
  },
  {
    key: "condominio",
    title: "Como voce percebe o valor do condominio?",
    kind: "choice" as const,
    options: ["Adequado", "Alto", "Muito alto"],
  },
  {
    key: "custoBeneficio",
    title: "No geral, o custo-beneficio parece competitivo?",
    kind: "rating" as const,
  },
  {
    key: "espaco",
    title: "O espaco atende a configuracao que voce precisa?",
    kind: "choice" as const,
    options: ["Sim", "Parcialmente", "Nao"],
  },
  {
    key: "intencao",
    title: "Depois da visita, qual e o seu nivel de interesse?",
    kind: "choice" as const,
    options: ["Muito interessado", "Quero pensar", "Pouco interesse", "Sem interesse"],
  },
  {
    key: "novosImoveis",
    title: "Voce gostaria de receber outras opcoes parecidas?",
    kind: "choice" as const,
    options: ["Sim", "Talvez", "Nao"],
  },
  {
    key: "comentarios",
    title: "Se quiser, conte o que mais pesou na sua decisao.",
    kind: "textarea" as const,
  },
];

export function getPropertyBySlug(slug: string) {
  return properties.find((property) => property.slug === slug);
}

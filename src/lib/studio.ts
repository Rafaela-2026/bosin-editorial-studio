import living from "@/assets/living.webp.asset.json";
import dining from "@/assets/dining.webp.asset.json";
import bedroom from "@/assets/bedroom.webp.asset.json";

export const images = { living: living.url, dining: dining.url, bedroom: bedroom.url };
export const projects = [
  {
    slug: "estar-natural",
    title: "Estar natural",
    category: "Estudo de ambiente · Residencial",
    image: images.living,
    alt: "Estar conceitual com sofá de linho, poltrona de madeira e jardim",
    description:
      "A luz desenha o espaço. Madeira, linho e formas orgânicas se encontram em uma composição que convida a desacelerar. Um estudo sobre o equilíbrio entre a presença dos materiais e a leveza do morar.",
    materials: "Madeira natural, linho e pedra",
  },
  {
    slug: "encontros-a-mesa",
    title: "Encontros à mesa",
    category: "Estudo de ambiente · Residencial",
    image: images.dining,
    alt: "Jantar conceitual com mesa de madeira, cadeiras curvas e pendente vermelho",
    description:
      "Um espaço pensado para o encontro. A mesa de linhas suaves e a textura da madeira aproximam as pessoas, enquanto a luz natural e um toque de vermelho fechado dão personalidade à composição.",
    materials: "Madeira, trama natural e travertino",
  },
  {
    slug: "tempo-de-pausa",
    title: "Tempo de pausa",
    category: "Estudo de ambiente · Residencial",
    image: images.bedroom,
    alt: "Quarto conceitual com cabeceira de madeira e roupa de cama de linho",
    description:
      "O conforto está nos detalhes. Texturas suaves, luz delicada e uma paleta contida compõem um estudo de refúgio cotidiano, onde cada escolha favorece o descanso e o bem-estar.",
    materials: "Carvalho, linho e tecidos naturais",
  },
];
export const services = [
  {
    title: "Projetos de design de interiores",
    description:
      "Uma visão completa para o seu espaço, unindo estética, funcionalidade e escolhas que fazem sentido para a sua rotina.",
  },
  {
    title: "Consultoria de interiores",
    description:
      "Um olhar atento para transformar ambientes com orientações sobre composição, materiais, mobiliário e iluminação.",
  },
  {
    title: "Personalização de imóveis na planta",
    description:
      "Planejamento desde o início para aproximar o imóvel do seu modo de viver, considerando as possibilidades e os limites da construtora.",
  },
  {
    title: "Planejamento de ambientes residenciais",
    description:
      "Distribuição, circulação e aproveitamento dos espaços para uma casa mais confortável, fluida e coerente.",
  },
];
export const methodology = [
  {
    title: "Escuta",
    description: "Conhecer sua rotina, suas referências e o que faz você se sentir em casa.",
  },
  {
    title: "Conceito",
    description: "Traduzir essa conversa em uma direção criativa com identidade e intenção.",
  },
  {
    title: "Desenvolvimento",
    description: "Dar forma aos ambientes, combinando layout, materiais, cores e luz.",
  },
  {
    title: "Detalhamento",
    description: "Organizar as definições técnicas que tornam as escolhas mais claras.",
  },
  {
    title: "Orientação para implementação",
    description: "Orientar a leitura do projeto e as decisões necessárias para sua implementação.",
  },
];
interface PageMetadata {
  meta: Array<
    { title: string } | { name: string; content: string } | { property: string; content: string }
  >;
}
export function pageMeta(title: string, description: string): PageMetadata {
  return {
    meta: [
      { title: `${title} | BÔSIN` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | BÔSIN` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

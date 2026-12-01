import type { ReactElement } from "react";

export type ProposalId = "01" | "02" | "03" | "04" | "05" | "06";

export interface BrandProposal {
  id: ProposalId;
  name: string;
  subtitle: string;
  concept: string;
  specs: {
    weight: string;
    tracking: string;
    proportion: string;
    circumflex: string;
  };
  defaultDarkSurface: "deep-blue" | "wine";
}

export const brandProposals: ReadonlyArray<BrandProposal> = [
  {
    id: "01",
    name: "Prumo Modernista",
    subtitle: "Peso médio · Proporção equilibrada · Lâmina suspensa",
    concept:
      "Inspirada na clareza estrutural da arquitetura brasileira, combina hastes verticais rigorosas com curvas contidas apenas nos encontros externos de B, O e S. O espaçamento generoso garante leitura serena, enquanto o circunflexo em lâmina aberta flutua sem tocar o O.",
    specs: {
      weight: "Médio estrutural",
      tracking: "Aberto (editorial)",
      proportion: "1 : 1,45",
      circumflex: "Lâmina aguda suspensa",
    },
    defaultDarkSurface: "deep-blue",
  },
  {
    id: "02",
    name: "Fio Editorial",
    subtitle: "Peso leve · Tracking expandido · Chevron sutil",
    concept:
      "Resgata a precisão do desenho técnico e das publicações de arte contemporânea. Traço monolinear fino e contínuo, com o O construído como um estádio vertical de laterais planas. O circunflexo aberto em ângulo amplo atua como ponto de respiro acima da palavra.",
    specs: {
      weight: "Fino monolinear",
      tracking: "Expandido",
      proportion: "1 : 1,4",
      circumflex: "Chevron aberto (120°)",
    },
    defaultDarkSurface: "wine",
  },
  {
    id: "03",
    name: "Bloco Concreto",
    subtitle: "Peso denso · Espaçamento compacto · Cunha sólida",
    concept:
      "Evoca a presença tátil da marcenaria e do concreto aparente. Glifos robustos com paredes externas retas, cantos de raio mínimo e ritmo fechado. O circunflexo em cunha sólida assenta com firmeza sobre o O, dando peso arquitetônico à assinatura.",
    specs: {
      weight: "Denso arquitetônico",
      tracking: "Compacto",
      proportion: "1 : 1,35",
      circumflex: "Cunha sólida fechada",
    },
    defaultDarkSurface: "deep-blue",
  },
  {
    id: "04",
    name: "Eixo Assimétrico",
    subtitle: "Contraste de traço · Proporção alta · Acento bipartido",
    concept:
      "Une verticalidade esguia e leve contraste entre hastes verticais firmes e barras horizontais mais delgadas. O S adota espinha reta inclinada com curvas pontuais nas extremidades, e o circunflexo é dividido em dois planos inclinados que não se tocam.",
    specs: {
      weight: "Contrastado esguio",
      tracking: "Moderado",
      proportion: "1 : 1,75 (condensada)",
      circumflex: "Dois planos partidos",
    },
    defaultDarkSurface: "wine",
  },
  {
    id: "05",
    name: "Linho & Régua",
    subtitle: "Peso regular · Módulo largo · Acento tenso",
    concept:
      "Dialoga com a horizontalidade acolhedora do mobiliário moderno brasileiro. Letras amplas, base estável e curvas suaves apenas nos cantos de transição. O circunflexo aberto em ângulo raso acompanha a largura do O com discrição e equilíbrio.",
    specs: {
      weight: "Regular modular",
      tracking: "Médio-amplo",
      proportion: "1 : 1,15 (estendida)",
      circumflex: "Ângulo raso largo",
    },
    defaultDarkSurface: "deep-blue",
  },
  {
    id: "06",
    name: "Contraponto Autoral",
    subtitle: "Peso semibold · Cortes chanfrados · Acento assimétrico",
    concept:
      "A proposta mais escultórica: letras retas com aberturas intencionais na cintura do B e cortes angulares no S e no N. O circunflexo assimétrico — haste esquerda curta e direita prolongada — cria ritmo próprio sem perder a legibilidade imediata.",
    specs: {
      weight: "Semibold escultórico",
      tracking: "Preciso",
      proportion: "1 : 1,45",
      circumflex: "Assimetria autoral",
    },
    defaultDarkSurface: "wine",
  },
];

interface MarkProps {
  readonly id: ProposalId;
  readonly variant: "horizontal" | "compact";
  readonly className?: string | undefined;
}

function PrumoModernistaMark({ variant, className }: Omit<MarkProps, "id">): ReactElement {
  if (variant === "compact") {
    return (
      <svg
        viewBox="0 0 120 120"
        className={className}
        role="img"
        aria-label="Proposta 01 — Prumo Modernista, versão compacta"
        fill="none"
      >
        <g stroke="currentColor" strokeWidth="4.4" strokeLinecap="square" strokeLinejoin="miter">
          {/* B */}
          <path d="M 24 22 L 24 64" />
          <path d="M 24 22 L 38 22 C 44 22 47 25 47 31 L 47 33.5 C 47 39.5 44 42.5 38 42.5 L 24 42.5" />
          <path d="M 38 42.5 L 40 42.5 C 46.5 42.5 49.5 45.5 49.5 52 L 49.5 54.5 C 49.5 61 46.5 64 40 64 L 24 64" />
          {/* ^ */}
          <path d="M 67 16 L 78 6 L 89 16" strokeWidth="3.6" strokeLinecap="butt" />
          {/* O */}
          <path d="M 71 22 L 85 22 C 91 22 94 25.5 94 32 L 94 54 C 94 60.5 91 64 85 64 L 71 64 C 65 64 62 60.5 62 54 L 62 32 C 62 25.5 65 22 71 22 Z" />
        </g>
        <line x1="24" y1="76" x2="94" y2="76" stroke="currentColor" strokeWidth="1.4" opacity="0.55" />
        <g stroke="currentColor" strokeWidth="3.2" strokeLinecap="butt" strokeLinejoin="bevel">
          {/* S */}
          <path d="M 43 90 C 43 87 40 85.5 36 85.5 L 30 85.5 C 26 85.5 24 87.5 24 91 L 24 94 C 24 97 26.5 98.5 31 99 L 36.5 99.5 C 41 100 43.5 102 43.5 105.5 L 43.5 108.5 C 43.5 112 41 114 36.5 114 L 30 114 C 26 114 23.5 112 23.5 109" />
          {/* I */}
          <path d="M 59 85.5 L 59 114" />
          {/* N */}
          <path d="M 74 114 L 74 85.5 L 76.5 85.5 L 91.5 114 L 94 114 L 94 85.5" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 340 92"
      className={className}
      role="img"
      aria-label="Proposta 01 — Prumo Modernista, versão horizontal"
      fill="none"
    >
      <g stroke="currentColor" strokeWidth="4.6" strokeLinecap="square" strokeLinejoin="miter">
        {/* B (x: 20..52) */}
        <path d="M 22 28 L 22 74" />
        <path d="M 22 28 L 38 28 C 45 28 48 31.5 48 37 L 48 40 C 48 45.5 45 49 38 49 L 22 49" />
        <path d="M 38 49 L 40 49 C 47.5 49 50.5 52.5 50.5 58.5 L 50.5 64 C 50.5 70.5 47.5 74 40 74 L 22 74" />

        {/* ^ above O */}
        <path d="M 92 20 L 103 8 L 114 20" strokeWidth="3.8" strokeLinecap="butt" />
        {/* O (x: 85..121) */}
        <path d="M 95 28 L 111 28 C 118 28 121 32 121 39 L 121 63 C 121 70 118 74 111 74 L 95 74 C 88 74 85 70 85 63 L 85 39 C 85 32 88 28 95 28 Z" />

        {/* S (x: 155..186) */}
        <path
          d="M 185 35 C 185 30 181 28 175 28 L 165 28 C 159 28 156 31 156 36 L 156 42.5 C 156 47.5 159 49.5 165 50.5 L 176 51.5 C 182 52.5 185.5 55.5 185.5 60.5 L 185.5 66 C 185.5 71 181.5 74 175.5 74 L 165 74 C 159 74 155.5 71 155.5 66"
          strokeLinecap="butt"
        />

        {/* I (x: 221) */}
        <path d="M 222 28 L 222 74" strokeLinecap="butt" />

        {/* N (x: 258..292) */}
        <path
          d="M 260 74 L 260 28 L 263 28 L 287 74 L 290 74 L 290 28"
          strokeLinecap="butt"
          strokeLinejoin="bevel"
        />
      </g>
    </svg>
  );
}

function FioEditorialMark({ variant, className }: Omit<MarkProps, "id">): ReactElement {
  if (variant === "compact") {
    return (
      <svg
        viewBox="0 0 120 120"
        className={className}
        role="img"
        aria-label="Proposta 02 — Fio Editorial, versão compacta"
        fill="none"
      >
        <g stroke="currentColor" strokeWidth="2.1" strokeLinecap="butt" strokeLinejoin="miter">
          {/* B */}
          <path d="M 27 31 L 27 77" />
          <path d="M 27 31 L 41 31 C 47 31 50 34.5 50 39.5 L 50 42.5 C 50 47.5 47 51 41 51 L 27 51" />
          <path d="M 27 51 L 43 51 C 49.5 51 52.5 54.5 52.5 60 L 52.5 67.5 C 52.5 73.5 49.5 77 43 77 L 27 77" />
          {/* ^ */}
          <path d="M 69 24 L 80.5 16 L 92 24" strokeWidth="1.9" />
          {/* O */}
          <path d="M 73 31 L 88 31 C 93.5 31 96 34.5 96 41 L 96 67 C 96 73.5 93.5 77 88 77 L 73 77 C 67.5 77 65 73.5 65 67 L 65 41 C 65 34.5 67.5 31 73 31 Z" />
          {/* Thin editorial rule */}
          <line x1="27" y1="90" x2="96" y2="90" strokeWidth="1.1" opacity="0.65" />
          {/* Minimal 3-letter completion dots/glyphs SIN */}
          <path
            d="M 41 101 C 41 99.5 39 98.5 36.5 98.5 L 31.5 98.5 C 29 98.5 27.5 99.5 27.5 101.5 L 27.5 103 C 27.5 104.5 29 105.5 32 105.8 L 36.5 106.2 C 39.5 106.5 41 107.5 41 109.5 L 41 111 C 41 112.8 39.5 113.8 36.5 113.8 L 31.5 113.8 C 29 113.8 27.5 112.8 27.5 111"
            strokeWidth="1.5"
          />
          <path d="M 61 98.5 L 61 113.8" strokeWidth="1.5" />
          <path
            d="M 81 113.8 L 81 98.5 L 82.2 98.5 L 94.8 113.8 L 96 113.8 L 96 98.5"
            strokeWidth="1.5"
            strokeLinejoin="bevel"
          />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 92"
      className={className}
      role="img"
      aria-label="Proposta 02 — Fio Editorial, versão horizontal"
      fill="none"
    >
      <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="butt" strokeLinejoin="miter">
        {/* B (x: 16..46) */}
        <path d="M 18 28 L 18 75" />
        <path d="M 18 28 L 34 28 C 41 28 44 31.5 44 37 L 44 40.5 C 44 46 41 49.5 34 49.5 L 18 49.5" />
        <path d="M 18 49.5 L 36 49.5 C 43.5 49.5 46.5 53 46.5 59 L 46.5 65.5 C 46.5 71.5 43.5 75 36 75 L 18 75" />

        {/* ^ wide hairline chevron */}
        <path d="M 94 20 L 106.5 11 L 119 20" strokeWidth="2.0" />
        {/* O (x: 89..124) */}
        <path d="M 98 28 L 115 28 C 121 28 124 32 124 39 L 124 64 C 124 71 121 75 115 75 L 98 75 C 92 75 89 71 89 64 L 89 39 C 89 32 92 28 98 28 Z" />

        {/* S (x: 168..198) */}
        <path d="M 197 34.5 C 197 30 193 28 187 28 L 177 28 C 171 28 168 31 168 36 L 168 42.5 C 168 47.5 171 49.5 177 50.5 L 188 51.5 C 194.5 52.5 197.5 55.5 197.5 60.5 L 197.5 66.5 C 197.5 71.5 194 75 187.5 75 L 177 75 C 171 75 167.5 72 167.5 67" />

        {/* I (x: 242) */}
        <path d="M 242 28 L 242 75" />

        {/* N (x: 286..322) */}
        <path d="M 288 75 L 288 28 L 290.5 28 L 317.5 75 L 320 75 L 320 28" strokeLinejoin="bevel" />
      </g>
    </svg>
  );
}

function BlocoConcretoMark({ variant, className }: Omit<MarkProps, "id">): ReactElement {
  if (variant === "compact") {
    return (
      <svg
        viewBox="0 0 120 120"
        className={className}
        role="img"
        aria-label="Proposta 03 — Bloco Concreto, versão compacta"
        fill="none"
      >
        {/* Solid wedge ^ */}
        <path d="M 65 18 L 79 5 L 93 18 L 85.5 18 L 79 11.5 L 72.5 18 Z" fill="currentColor" />
        <g stroke="currentColor" strokeWidth="7.4" strokeLinecap="butt" strokeLinejoin="miter">
          {/* B */}
          <path d="M 27 25 L 27 61" />
          <path d="M 27 25 L 40 25 C 45 25 47.5 27.5 47.5 32 L 47.5 34.5 C 47.5 39 45 41.5 40 41.5 L 27 41.5" />
          <path d="M 27 41.5 L 41.5 41.5 C 47 41.5 49.5 44.5 49.5 49.5 L 49.5 53 C 49.5 58 47 61 41.5 61 L 27 61" />
          {/* O */}
          <path d="M 71.5 25 L 86.5 25 C 91 25 93 27.5 93 33 L 93 53 C 93 58.5 91 61 86.5 61 L 71.5 61 C 67 61 65 58.5 65 53 L 65 33 C 65 27.5 67 25 71.5 25 Z" />
          {/* Row 2: S I N */}
          <path d="M 45.5 81 C 45.5 78 43 76.5 38.5 76.5 L 31 76.5 C 26.5 76.5 24 78.5 24 82 L 24 85.5 C 24 89 26.5 91 31.5 91.5 L 39 92.5 C 44 93 46.5 95 46.5 99 L 46.5 102 C 46.5 106 43.5 108 39 108 L 30.5 108 C 26 108 23.5 106 23.5 102.5" />
          <path d="M 59 76.5 L 59 108" />
          <path d="M 73 108 L 73 76.5 L 77.5 76.5 L 89.5 108 L 94 108 L 94 76.5" strokeLinejoin="bevel" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 340 92"
      className={className}
      role="img"
      aria-label="Proposta 03 — Bloco Concreto, versão horizontal"
      fill="none"
    >
      {/* Solid architectural wedge ^ */}
      <path d="M 93 21 L 109.5 6 L 126 21 L 117.5 21 L 109.5 13.5 L 101.5 21 Z" fill="currentColor" />

      <g stroke="currentColor" strokeWidth="8.2" strokeLinecap="butt" strokeLinejoin="miter">
        {/* B (x: 26..61) */}
        <path d="M 30 29 L 30 74" />
        <path d="M 30 29 L 47 29 C 53 29 56 32 56 37.5 L 56 40 C 56 45.5 53 48.5 47 48.5 L 30 48.5" />
        <path d="M 30 48.5 L 49 48.5 C 55.5 48.5 58.5 52 58.5 58 L 58.5 64.5 C 58.5 70.5 55.5 74 49 74 L 30 74" />

        {/* O (x: 88..131) */}
        <path d="M 98 29 L 121 29 C 126.5 29 129 32 129 38.5 L 129 64.5 C 129 71 126.5 74 121 74 L 98 74 C 92.5 74 90 71 90 64.5 L 90 38.5 C 90 32 92.5 29 98 29 Z" />

        {/* S (x: 155..189) */}
        <path d="M 187.5 35.5 C 187.5 31 184 29 178 29 L 166 29 C 160 29 157 31.5 157 36.5 L 157 42 C 157 46.5 160 49 166.5 49.8 L 178.5 51 C 185 51.8 188 54.5 188 60 L 188 65.5 C 188 71 184.5 74 178 74 L 165.5 74 C 159.5 74 156 71.5 156 66.5" />

        {/* I (x: 218) */}
        <path d="M 218 29 L 218 74" />

        {/* N (x: 247..283) */}
        <path d="M 250 74 L 250 29 L 255 29 L 276 74 L 281 74 L 281 29" strokeLinejoin="bevel" />
      </g>
    </svg>
  );
}

function EixoAssimetricoMark({ variant, className }: Omit<MarkProps, "id">): ReactElement {
  if (variant === "compact") {
    return (
      <svg
        viewBox="0 0 120 120"
        className={className}
        role="img"
        aria-label="Proposta 04 — Eixo Assimétrico, versão compacta"
        fill="currentColor"
      >
        {/* Split ^ */}
        <polygon points="62,18 73,7 75.5,10 66,18" />
        <polygon points="90,18 79,7 76.5,10 86,18" />
        {/* B high-contrast condensed */}
        <rect x="27" y="23" width="5" height="44" />
        <path d="M 32 23 L 43 23 C 48 23 50.5 26 50.5 31 L 50.5 36 C 50.5 41 48 44 43 44 L 32 44 L 32 41 L 42 41 C 44.5 41 45.8 39 45.8 36 L 45.8 31 C 45.8 28 44.5 26 42 26 L 32 26 Z" />
        <path d="M 32 43 L 44.5 43 C 49.5 43 52 46 52 51.5 L 52 58.5 C 52 64 49.5 67 44.5 67 L 32 67 L 32 64 L 43.5 64 C 46 64 47.2 62 47.2 58.5 L 47.2 51.5 C 47.2 48 46 46 43.5 46 L 32 46 Z" />
        {/* O high-contrast condensed */}
        <path
          fillRule="evenodd"
          d="M 69 23 L 83 23 C 88.5 23 91 26.5 91 33 L 91 57 C 91 63.5 88.5 67 83 67 L 69 67 C 63.5 67 61 63.5 61 57 L 61 33 C 61 26.5 63.5 23 69 23 Z M 70.5 26 C 67.2 26 65.8 28.5 65.8 33 L 65.8 57 C 65.8 61.5 67.2 64 70.5 64 L 81.5 64 C 84.8 64 86.2 61.5 86.2 57 L 86.2 33 C 86.2 28.5 84.8 26 81.5 26 Z"
        />
        {/* Lower bar SIN condensed */}
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="3.4"
          strokeLinecap="butt"
          d="M 45.5 84 C 45.5 80.5 43 79 39 79 L 33 79 C 29 79 27 81 27 84.5 L 27 88.5 C 27 92 29.5 93.5 34 94.5 L 39 95.5 C 43.5 96.5 46 98.5 46 102.5 L 46 106.5 C 46 110 43.5 112 39 112 L 32.5 112 C 28.5 112 26.5 110 26.5 106.5"
        />
        <rect x="57" y="79" width="4.2" height="33" />
        <polygon points="71,112 71,79 75.5,79 86.5,103 86.5,79 90.8,79 90.8,112 86.3,112 75.3,88 75.3,112" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 340 96"
      className={className}
      role="img"
      aria-label="Proposta 04 — Eixo Assimétrico, versão horizontal"
      fill="currentColor"
    >
      {/* Split dual-plane ^ above O */}
      <polygon points="103,18 115,6 117.5,9.5 107.5,18" />
      <polygon points="133,18 121,6 118.5,9.5 128.5,18" />

      {/* B tall condensed (x: 42..68, y: 24..82) */}
      <rect x="42" y="24" width="5.6" height="58" />
      <path d="M 47.6 24 L 59 24 C 65 24 68 27.5 68 34 L 68 41 C 68 47.5 65 51 59 51 L 47.6 51 L 47.6 47.6 L 58 47.6 C 61 47.6 62.6 45 62.6 41 L 62.6 34 C 62.6 30 61 27.4 58 27.4 L 47.6 27.4 Z" />
      <path d="M 47.6 49.5 L 60.5 49.5 C 66.5 49.5 69.5 53 69.5 60 L 69.5 71.5 C 69.5 78.5 66.5 82 60.5 82 L 47.6 82 L 47.6 78.6 L 59.2 78.6 C 62.4 78.6 64 76 64 71.5 L 64 60 C 64 55.5 62.4 52.9 59.2 52.9 L 47.6 52.9 Z" />

      {/* O tall condensed (x: 102..134, y: 24..82) */}
      <path
        fillRule="evenodd"
        d="M 111 24 L 125 24 C 131 24 134 28 134 36 L 134 70 C 134 78 131 82 125 82 L 111 82 C 105 82 102 78 102 70 L 102 36 C 102 28 105 24 111 24 Z M 112.5 27.6 C 109 27.6 107.6 30.5 107.6 36 L 107.6 70 C 107.6 75.5 109 78.4 112.5 78.4 L 123.5 78.4 C 127 78.4 128.4 75.5 128.4 70 L 128.4 36 C 128.4 30.5 127 27.6 123.5 27.6 Z"
      />

      {/* S tall straight-spined (x: 168..194, y: 24..82) */}
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="4.4"
        strokeLinecap="butt"
        d="M 192.5 32 C 192.5 27.5 189.5 26 184 26 L 176 26 C 170.5 26 168 28.5 168 33.5 L 168 41.5 C 168 46.5 170.5 49 175.5 51 L 185 54 C 190.5 56 193 58.5 193 64 L 193 72.5 C 193 77.5 190 80 184.5 80 L 176 80 C 170.5 80 167.5 77.5 167.5 72.5"
      />

      {/* I tall (x: 227) */}
      <rect x="227" y="24" width="5.4" height="58" />

      {/* N tall condensed (x: 266..295) */}
      <polygon points="266,82 266,24 271.8,24 289.2,69 289.2,24 294.6,24 294.6,82 288.8,82 271.4,37 271.4,82" />
    </svg>
  );
}

function LinhoReguaMark({ variant, className }: Omit<MarkProps, "id">): ReactElement {
  if (variant === "compact") {
    return (
      <svg
        viewBox="0 0 120 120"
        className={className}
        role="img"
        aria-label="Proposta 05 — Linho & Régua, versão compacta"
        fill="none"
      >
        <g stroke="currentColor" strokeWidth="3.2" strokeLinecap="butt" strokeLinejoin="miter">
          {/* Wide shallow ^ */}
          <path d="M 65 26 L 83 18 L 101 26" strokeWidth="2.8" />
          {/* B wide */}
          <path d="M 16 33 L 16 69" />
          <path d="M 16 33 L 34 33 C 41 33 44 36 44 41 L 44 43 C 44 48 41 51 34 51 L 16 51" />
          <path d="M 16 51 L 36 51 C 43 51 46 54 46 59 L 46 61 C 46 66 43 69 36 69 L 16 69" />
          {/* O wide */}
          <path d="M 69 33 L 97 33 C 103 33 106 36.5 106 42.5 L 106 59.5 C 106 65.5 103 69 97 69 L 69 69 C 63 69 60 65.5 60 59.5 L 60 42.5 C 60 36.5 63 33 69 33 Z" />
          {/* Shared datum rule + wide SIN */}
          <line x1="16" y1="81" x2="106" y2="81" strokeWidth="1.2" opacity="0.5" />
          <path
            d="M 41 94 C 41 91.5 38.5 90.5 34 90.5 L 23 90.5 C 18.5 90.5 16.5 92 16.5 94.5 L 16.5 96.5 C 16.5 99 19 100 24 100.4 L 34.5 101 C 39.5 101.4 42 102.8 42 105.5 L 42 107.5 C 42 110 39 111.5 34 111.5 L 23 111.5 C 18.5 111.5 16 110 16 107.5"
            strokeWidth="2.4"
          />
          <path d="M 59 90.5 L 59 111.5" strokeWidth="2.4" />
          <path
            d="M 78 111.5 L 78 90.5 L 81 90.5 L 102 111.5 L 105 111.5 L 105 90.5"
            strokeWidth="2.4"
            strokeLinejoin="bevel"
          />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 92"
      className={className}
      role="img"
      aria-label="Proposta 05 — Linho & Régua, versão horizontal"
      fill="none"
    >
      <g stroke="currentColor" strokeWidth="3.6" strokeLinecap="butt" strokeLinejoin="miter">
        {/* B wide (x: 16..54, y: 31..72) */}
        <path d="M 18 31 L 18 72" />
        <path d="M 18 31 L 40 31 C 47.5 31 50.5 34 50.5 39.5 L 50.5 42 C 50.5 47.5 47.5 51 40 51 L 18 51" />
        <path d="M 18 51 L 42 51 C 49.5 51 53 54.5 53 60 L 53 63 C 53 69 49.5 72 42 72 L 18 72" />

        {/* Shallow wide ^ */}
        <path d="M 85 22 L 105 13 L 125 22" strokeWidth="3.2" />
        {/* O wide (x: 80..130, y: 31..72) */}
        <path d="M 91 31 L 119 31 C 126.5 31 130 35 130 42 L 130 61 C 130 68 126.5 72 119 72 L 91 72 C 83.5 72 80 68 80 61 L 80 42 C 80 35 83.5 31 91 31 Z" />

        {/* S wide (x: 158..198, y: 31..72) */}
        <path d="M 197 37 C 197 32.5 193 31 186 31 L 169 31 C 162 31 159 33.5 159 38.5 L 159 43 C 159 48 162.5 50 170 50.8 L 187 51.8 C 194.5 52.5 198 55 198 60 L 198 64 C 198 69.5 194 72 186.5 72 L 169 72 C 162 72 158 69.5 158 64.5" />

        {/* I (x: 228) */}
        <path d="M 228 31 L 228 72" />

        {/* N wide (x: 258..304) */}
        <path d="M 260 72 L 260 31 L 264.5 31 L 299.5 72 L 304 72 L 304 31" strokeLinejoin="bevel" />
      </g>
    </svg>
  );
}

function ContrapontoAutoralMark({ variant, className }: Omit<MarkProps, "id">): ReactElement {
  if (variant === "compact") {
    return (
      <svg
        viewBox="0 0 120 120"
        className={className}
        role="img"
        aria-label="Proposta 06 — Contraponto Autoral, versão compacta"
        fill="currentColor"
      >
        {/* Asymmetric sculptural ^ */}
        <polygon points="65,18 73,9 76.5,11.5 70,20" />
        <polygon points="91,20 73,9 75,5.5 96,20" />
        {/* B with intentional mid-stem editorial break */}
        <rect x="22" y="25" width="5.5" height="43" />
        <path d="M 27.5 25 L 41 25 C 46.8 25 49.5 27.8 49.5 33 L 49.5 35.5 C 49.5 40.5 46.8 43.2 41 43.2 L 32.5 43.2 L 32.5 38 L 40.2 38 C 42.8 38 44 37 44 35 L 44 33.4 C 44 31.4 42.8 30.4 40.2 30.4 L 27.5 30.4 Z" />
        <path d="M 32.5 43.2 L 43 43.2 C 49 43.2 51.8 46.2 51.8 52 L 51.8 59 C 51.8 64.8 49 68 43 68 L 27.5 68 L 27.5 62.6 L 42.2 62.6 C 44.8 62.6 46 61.4 46 58.8 L 46 52.4 C 46 49.8 44.8 48.6 42.2 48.6 L 32.5 48.6 Z" />
        {/* Sculpted O with chamfered top-right */}
        <path
          fillRule="evenodd"
          d="M 69 25 L 87 25 L 97 34.5 L 97 60 C 97 65.5 93.8 68 88 68 L 70 68 C 64.2 68 61 65.5 61 60 L 61 33 C 61 27.5 64.2 25 69 25 Z M 70.6 30.5 C 67.6 30.5 66.2 32 66.2 35 L 66.2 58 C 66.2 61 67.6 62.5 70.6 62.5 L 87.2 62.5 C 90.2 62.5 91.6 61 91.6 58 L 91.6 36.8 L 84.8 30.5 Z"
        />
        <rect x="22" y="79" width="75" height="1.5" opacity="0.45" />
        {/* Crisp vector SIN */}
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="3.6"
          strokeLinecap="butt"
          d="M 43 93.5 C 43 91 40.8 90 36.8 90 L 29.5 90 C 25.5 90 23.5 91.6 23.5 94.5 L 23.5 97.5 C 23.5 100.4 25.8 101.6 30 102.2 L 37 103.2 C 41.2 103.8 43.2 105.5 43.2 108.5 L 43.2 111.5 C 43.2 114.5 40.8 116 36.8 116 L 29 116 C 25 116 23 114.5 23 111.8"
        />
        <rect x="58.5" y="88.5" width="4" height="29" />
        <polygon points="75,117.5 75,88.5 79.8,88.5 93,110 93,88.5 97,88.5 97,117.5 92.2,117.5 79,96 79,117.5" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 340 92"
      className={className}
      role="img"
      aria-label="Proposta 06 — Contraponto Autoral, versão horizontal"
      fill="currentColor"
    >
      {/* Asymmetric sculptural ^ */}
      <polygon points="94,21 103,10 107,13 100,21" />
      <polygon points="124,21 103,10 105,6 130,21" />

      {/* B with intentional mid-stem editorial break (x: 24..58, y: 28..75) */}
      <rect x="24" y="28" width="6.2" height="47" />
      <path d="M 30.2 28 L 46 28 C 52.5 28 55.5 31 55.5 36.8 L 55.5 39.5 C 55.5 45 52.5 48.2 46 48.2 L 36 48.2 L 36 42.4 L 45.2 42.4 C 48.2 42.4 49.5 41.2 49.5 39 L 49.5 37.2 C 49.5 35 48.2 33.8 45.2 33.8 L 30.2 33.8 Z" />
      <path d="M 36 48.2 L 48.5 48.2 C 55 48.2 58 51.5 58 57.8 L 58 65.5 C 58 71.8 55 75 48.5 75 L 30.2 75 L 30.2 69.2 L 47.6 69.2 C 50.6 69.2 52 67.8 52 65 L 52 58.2 C 52 55.4 50.6 54 47.6 54 L 36 54 Z" />

      {/* O with subtle chamfered top-right (x: 89..129, y: 28..75) */}
      <path
        fillRule="evenodd"
        d="M 98 28 L 118 28 L 129 38.5 L 129 66 C 129 72 125.5 75 119 75 L 99 75 C 92.5 75 89 72 89 66 L 89 37 C 89 31 92.5 28 98 28 Z M 99.8 34 C 96.5 34 95 35.5 95 38.8 L 95 64.2 C 95 67.5 96.5 69 99.8 69 L 118.2 69 C 121.5 69 123 67.5 123 64.2 L 123 41 L 115.5 34 Z"
      />

      {/* S with chamfered straight terminals (x: 158..191, y: 28..75) */}
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="6.2"
        strokeLinecap="butt"
        d="M 190 36 C 190 32 186.5 31 180.5 31 L 169 31 C 163 31 160 33.5 160 38 L 160 42.5 C 160 47 163.5 49 170 50 L 181 51.5 C 187.5 52.5 190.5 55 190.5 60 L 190.5 64.5 C 190.5 69.5 187 72 180.5 72 L 168.5 72 C 162.5 72 159.5 70 159.5 66"
      />

      {/* I (x: 222) */}
      <rect x="222" y="28" width="6.2" height="47" />

      {/* N with crisp stepped diagonal (x: 257..295) */}
      <polygon points="257,75 257,28 264.5,28 287.5,64 287.5,28 293.7,28 293.7,75 286.2,75 263.2,39 263.2,75" />
    </svg>
  );
}

const markComponents: Record<ProposalId, (props: Omit<MarkProps, "id">) => ReactElement> = {
  "01": PrumoModernistaMark,
  "02": FioEditorialMark,
  "03": BlocoConcretoMark,
  "04": EixoAssimetricoMark,
  "05": LinhoReguaMark,
  "06": ContrapontoAutoralMark,
};

export function BrandMark({ id, variant, className }: MarkProps): ReactElement {
  const MarkComponent = markComponents[id];
  return <MarkComponent variant={variant} className={className} />;
}

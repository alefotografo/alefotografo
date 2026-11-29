// Capas dos cards da seção "Soluções" da home — ROTAÇÃO DIÁRIA automática.
//
// A rotina agendada (9h) avança cada `pointer` para a próxima foto da galeria
// de origem (src/data/categoryImages.json) e grava o novo estado neste arquivo,
// junto num PR diário. Fotos vetadas pelo usuário entram em `skip` e nunca
// voltam à rotação.
//
// IMPORTANTE: não importar categoryImages.json aqui — ele pesa ~330 KB e iria
// parar no bundle da home. A lista completa só é lida pela rotina (fora do
// bundle) e o resultado é gravado neste arquivo leve.

export interface CardCover {
  /** identifica o card no componente SolucoesEmpresa */
  card:
    | "banco-de-imagens"
    | "fotografia-corporativa"
    | "retratos-profissionais"
    | "eventos-corporativos";
  /** galeria de origem (chave de src/data/categoryImages.json) */
  gallery: string;
  /** posição da foto atual dentro da lista da galeria */
  pointer: number;
  /** URL da foto exibida hoje */
  current: string;
  /** fotos vetadas pelo usuário — excluídas da rotação */
  skip: string[];
}

export const CARD_COVERS: CardCover[] = [
  {
    card: "banco-de-imagens",
    gallery: "banco-de-imagens-para-empresas",
    pointer: 15,
    current:
      "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/125396/banco-de-imagens-para-empresas_ativa-itapevi-108.jpg",
    skip: [],
  },
  {
    card: "fotografia-corporativa",
    gallery: "fotografia-corporativa-em-sao-paulo",
    pointer: 0,
    current:
      "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_antonio-logigo-120.jpg",
    skip: [],
  },
  {
    card: "retratos-profissionais",
    gallery: "retrato-corporativo",
    pointer: 0,
    current:
      "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66874/retrato-corporativo_helio-martins-borges-filho-4.jpg",
    skip: [],
  },
  {
    card: "eventos-corporativos",
    gallery: "fotografo-de-eventos-corporativos",
    pointer: 16,
    current:
      "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_cristalia-latino-farma-convencao-2022-169.jpg",
    skip: [],
  },
];

/** Alt específico derivado do nome do arquivo: "…_helio-martins-borges-filho-4.jpg" → "…, ensaio helio-martins-borges-filho". */
export function coverAlt(cover: CardCover, fallback: string): string {
  const file = cover.current.split("/").pop() ?? "";
  const base = file.replace(/\.(jpe?g|png|webp)$/i, "");
  const client = base.includes("_") ? base.split("_").pop() : "";
  const clean = client?.replace(/-\d+$/, "").replace(/-/g, " ").trim();
  if (!clean) return fallback;
  return `${fallback} — ensaio ${clean}`;
}

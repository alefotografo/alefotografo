// Capas dos cards da seção "Soluções" da home — ROTAÇÃO DIÁRIA automática.
//
// A rotina agendada (9h) avança cada `pointer` para a próxima foto da galeria
// de origem (src/data/categoryImages.json) e grava o novo estado neste arquivo,
// junto num PR diário. Fotos vetadas pelo usuário entram em `skip` e nunca
// voltam à rotação.
//
// ORIENTAÇÃO (regra de UX): os 4 cards usam slots 4:3 em paisagem — a rotina só
// seleciona fotos horizontais. O filtro usa src/data/categoryImageDims.json
// (chave = URL completa, valor = [largura, altura]): candidata válida é
// width >= height. Foto vertical NUNCA entra em capa de card (corte severo
// prejudica o enquadramento do retrato). A orientação exigida por card fica
// registrada no campo `orientation` abaixo.
//
// IMPORTANTE: não importar categoryImages.json nem categoryImageDims.json aqui —
// juntos pesam ~500 KB e iriam parar no bundle da home. As listas só são lidas
// pela rotina (fora do bundle) e o resultado é gravado neste arquivo leve.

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
  /** orientação exigida para o slot do card — a rotina filtra por ela */
  orientation: "horizontal";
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
    orientation: "horizontal",
    skip: [],
  },
  {
    card: "fotografia-corporativa",
    gallery: "fotografia-corporativa-em-sao-paulo",
    pointer: 0,
    current:
      "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/102590/fotografia-corporativa-em-sao-paulo_antonio-logigo-120.jpg",
    orientation: "horizontal",
    skip: [],
  },
  {
    card: "retratos-profissionais",
    gallery: "retrato-corporativo",
    pointer: 0,
    current:
      "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66874/retrato-corporativo_helio-martins-borges-filho-4.jpg",
    orientation: "horizontal",
    skip: [],
  },
  {
    card: "eventos-corporativos",
    gallery: "fotografo-de-eventos-corporativos",
    pointer: 16,
    current:
      "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_cristalia-latino-farma-convencao-2022-169.jpg",
    orientation: "horizontal",
    skip: [],
  },
];

/** Alt específico derivado do nome do arquivo: "…_helio-martins-borges-filho-4.jpg" → "…, ensaio helio martins borges filho". */
export function coverAlt(cover: CardCover, fallback: string): string {
  const file = cover.current.split("/").pop() ?? "";
  const base = file.replace(/\.(jpe?g|png|webp)$/i, "");
  const client = base.includes("_") ? base.split("_").pop() : "";
  const clean = client?.replace(/-\d+$/, "").replace(/-/g, " ").trim();
  if (!clean) return fallback;
  return `${fallback} — ensaio ${clean}`;
}

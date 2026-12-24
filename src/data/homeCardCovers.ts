// import do pool no topo (hoisted pelo bundler)
import { CARD_COVER_POOL } from "@/data/cardCoverPool";
// Capas dos cards da seção "Soluções" da home — ROTAÇÃO DIÁRIA automática.
//
// A rotação NÃO exige mais rodada de agente: a capa do dia é escolhida em
// runtime por dayOfYear % pool.length (ver dailyCover abaixo e
// src/data/cardCoverPool.ts). O campo `current`/`pointer` abaixo serve como
// fallback e como referência da última foto servida. Fotos vetadas pelo
// usuário saem do pool (cardCoverPool.ts) ou entram em `skip`.
//
// ORIENTAÇÃO (regra de UX): a rotina só seleciona fotos horizontais para
// manter a grade equilibrada, mas os cards acompanham a proporção real de cada
// foto, sem crop nem zoom. O filtro usa src/data/categoryImageDims.json
// (chave = URL completa, valor = [largura, altura]): candidata válida é
// width >= height. A orientação exigida por card fica registrada no campo
// `orientation` abaixo.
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

/**
 * Capa do dia: índice determinístico por dia do ano (fuso de São Paulo).
 * Zero build, zero commit — a home troca a foto sozinha a cada dia.
 * O deslocamento por card (índice do array) evita que todos os cards
 * sincronizem a mesma cadência.
 *
 * `salt` descorrelaciona seções que usam o mesmo pool na mesma página
 * (ex.: "3 caminhos" × "Soluções" na home): com salt distinto e menor
 * que o tamanho de cada pool, as duas seções nunca caem na mesma foto.
 */
export function dailyCover(cover: CardCover, salt = 0): CardCover {
  const pool = (CARD_COVER_POOL[cover.card] ?? []).filter((u) => !cover.skip.includes(u));
  if (pool.length === 0) return cover;
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }));
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now.getTime() - start.getTime()) / 86400000);
  const idx = (dayOfYear + CARD_COVERS.indexOf(cover) + salt) % pool.length;
  return { ...cover, current: pool[idx] };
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

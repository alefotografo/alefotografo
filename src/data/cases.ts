// Cases publicados — fonte única usada pelo hub /cases e pelos blocos de
// prova nas páginas de galeria. Só entra case com produção real comprovada
// no catálogo (vídeo/fotos publicados). Nunca inventar resultado ou cliente.
export type CasePath =
  | "/cases/ativa-logistica"
  | "/cases/rocha-e-queiroz-advogados"
  | "/cases/sq-quimica"
  | "/cases/abradilan"
  | "/cases/tecnisa"
  | "/cases/nitriflex"
  | "/cases/fiorde"
  | "/cases/germed"
  | "/cases/galena"
  | "/cases/bmx-logistica"
  | "/cases/elac2028"
  | "/cases/britcham-innovate-uk"
  | "/cases/premio-confeb-2026";

export type CaseSummary = {
  to: CasePath;
  client: string;
  segment: string;
  services: string;
  proof: "video" | "photo";
  /** Slug do vídeo no catálogo (proof "video"). */
  videoSlug?: string;
  /** Imagem de capa própria do case (proof "photo"). */
  image?: string;
};

export const CASES: CaseSummary[] = [
  {
    to: "/cases/elac2028",
    client: "eLAC2028 — Conferência Ministerial (CEPAL/ONU)",
    segment: "Evento internacional",
    services: "Cobertura completa em foto e vídeo, com aftermovie",
    proof: "photo",
    image: "/img/eu-lac-digital-2026-852.webp",
  },
  {
    to: "/cases/britcham-innovate-uk",
    client: "Britcham × Innovate UK",
    segment: "Evento corporativo internacional",
    services: "Cobertura fotográfica completa do evento",
    proof: "photo",
    image: "/img/britcham-02.jpg",
  },
  {
    to: "/cases/premio-confeb-2026",
    client: "Prêmio CONFEB 2026 (Live University)",
    segment: "Premiação corporativa",
    services: "Cobertura fotográfica da cerimônia de premiação",
    proof: "photo",
    image: "/img/confeb-02.jpg",
  },
  {
    to: "/cases/ativa-logistica",
    client: "ATIVA Logística",
    segment: "Logística",
    services: "Fotografia corporativa e produção de vídeo",
    proof: "video",
    videoSlug: "ativa-log-estrutura-operacao-e-eficiencia-logistica",
  },
  {
    to: "/cases/rocha-e-queiroz-advogados",
    client: "Rocha & Queiroz Advogados Associados",
    segment: "Advocacia",
    services: "Vídeo institucional e fotografia",
    proof: "video",
    videoSlug: "video-institucional-rocha-queiroz-advogados",
  },
  {
    to: "/cases/sq-quimica",
    client: "SQ Química",
    segment: "Indústria",
    services: "Vídeo institucional e cobertura de feiras com foto e vídeo",
    proof: "video",
    videoSlug: "sq-quimica-unidade-vinhedo",
  },
  {
    to: "/cases/abradilan",
    client: "ABRADILAN",
    segment: "Eventos corporativos",
    services: "Cobertura de fóruns, convenções e eventos em vídeo",
    proof: "video",
    videoSlug: "11-forum-abradilan-2026",
  },
  {
    to: "/cases/tecnisa",
    client: "Tecnisa",
    segment: "Eventos corporativos",
    services: "Cobertura de convenção, almoço com fornecedores e confraternização",
    proof: "video",
    videoSlug: "convencao-de-vendas-2023-tecnisa",
  },
  {
    to: "/cases/nitriflex",
    client: "Nitriflex",
    segment: "Indústria",
    services: "Vídeo institucional da planta industrial",
    proof: "video",
    videoSlug: "nitriflex-industria-quimica-de-polimeros-especiais-e-borrachas-nitrilicas",
  },
  {
    to: "/cases/fiorde",
    client: "Fiorde Logística",
    segment: "Logística",
    services: "Vídeo institucional da operação logística",
    proof: "video",
    videoSlug: "fiorde-logistica-solucoes-logisticas-integradas-para-empresas",
  },
  {
    to: "/cases/germed",
    client: "Germed",
    segment: "Eventos corporativos",
    services: "Cobertura de evento corporativo em vídeo",
    proof: "video",
    videoSlug: "encontro-de-craques-germed-1",
  },
  {
    to: "/cases/galena",
    client: "Galena",
    segment: "Eventos corporativos",
    services: "Vídeo de eventos comemorativos e institucionais",
    proof: "video",
    videoSlug: "galena-35-anos",
  },
  {
    to: "/cases/bmx-logistica",
    client: "BMX Soluções Logísticas",
    segment: "Logística",
    services: "Fotografia da frota e série de vídeos institucionais",
    proof: "video",
    videoSlug: "video-institucional-bmx-logistica",
  },
];

// Galeria (slug) → case de prova do mesmo segmento. Bloco renderizado na
// página da galeria reforça a owner sem tocar em URL/Frozen.
export const CASE_PROOF_BY_GALLERY: Record<string, CasePath> = {
  "fotografia-de-logistica": "/cases/ativa-logistica",
  "fotografia-industrial-em-sp": "/cases/sq-quimica",
  "fotografo-de-eventos-corporativos": "/cases/abradilan",
  "fotografia-para-escritorios-de-advocacia": "/cases/rocha-e-queiroz-advogados",
  "fotografo-festa-de-confraternizacao": "/cases/tecnisa",
  "fotografo-festa-de-confraternizacao-1-1": "/cases/tecnisa",
};

export function caseByPath(to: CasePath): CaseSummary | undefined {
  return CASES.find((c) => c.to === to);
}

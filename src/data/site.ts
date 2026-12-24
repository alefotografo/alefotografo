/** Dados institucionais pequenos, seguros para o pacote inicial. */
export const site = {
  name: "Alê Fotógrafo",
  fullName: "Alexandre Machado — Alê Fotógrafo",
  tagline: "Retrato corporativo autoral em São Paulo",
  description:
    "Alexandre Machado — Alê Fotógrafo — realiza retratos profissionais em São Paulo: headshot para LinkedIn, executivos, sócios e equipes, com direção de pose. Fotografa profissionalmente desde 1991 — há 35 anos na fotografia e produção de imagem.",
  city: "São Paulo",
  state: "SP",
  whatsapp: "5511913550533",
  /** Formatação brasileira para exibição; wa.me/tel:/schema usam `whatsapp` (E.164). */
  phoneDisplay: "(11) 91355-0533",
  email: "comercial@alefotografo.com.br",
  instagram: "https://www.instagram.com/alefotografo",
  linkedin: "https://www.linkedin.com/in/alefotografo",
  youtube: "https://www.youtube.com/@alefotografo_oficial",
  originalUrl: "https://alefotografo.com.br",
  cnpj: "03230626/0001-82",
  foundingYear: 1991,
  address: {
    street: "Alameda Santos, 1165",
    district: "Bela Vista",
    locality: "São Paulo",
    region: "SP",
    postalCode: "01419-002",
    country: "BR",
  },
  geo: {
    lat: "-23.5640870",
    lon: "-46.6553543",
  },
} as const;

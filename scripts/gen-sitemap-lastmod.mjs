#!/usr/bin/env node
// R6 — gera src/data/sitemapLastmod.json com o lastmod REAL de cada URL do
// sitemap, calculado a partir do histórico git dos arquivos-fonte da página
// (rota + dados específicos). Rodar a partir da raiz do repo:
//   node scripts/gen-sitemap-lastmod.mjs
// O JSON gerado é commitado; o build na Netlify não precisa de git.

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { existsSync } from "node:fs";

const FALLBACK = "2026-10-13"; // última varredura grande anterior ao histórico confiável

function lastmodOf(files) {
  const existing = files.filter((f) => existsSync(f));
  if (existing.length === 0) return FALLBACK;
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cs", "--", ...existing], {
      encoding: "utf8",
    }).trim();
    return out || FALLBACK;
  } catch {
    return FALLBACK;
  }
}

const cats = JSON.parse(readFileSync("src/data/catalog.cats.json", "utf8"));
const vids = JSON.parse(readFileSync("src/data/catalog.vids.json", "utf8"));
const bairrosSrc = readFileSync("src/data/bairros.ts", "utf8");
const bairroSlugs = [...bairrosSrc.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
const legacyRedirectsSrc = readFileSync("src/lib/legacy-redirects.ts", "utf8");
const redirected = new Set([...legacyRedirectsSrc.matchAll(/"([a-z0-9-]+)"/g)].map((m) => m[1]));

const HOME_FILES = [
  "src/routes/index.tsx",
  "src/data/reviews.ts",
  "src/data/cardCoverPool.ts",
  "src/data/homeCardCovers.ts",
  "src/data/homeCuration.ts",
  "src/data/homeSummary.ts",
];
const CATEGORY_FILES = [
  "src/routes/fotografo-corporativo.$slug.tsx",
  "src/data/catalog.cats.json",
  "src/data/categorySeo.ts",
  "src/data/categoryImages.ts",
  "src/data/categoryEditorial.ts",
];
const BAIRRO_FILES = [
  "src/routes/fotografo-corporativo-em.$bairro.tsx",
  "src/data/bairros.ts",
  "src/data/bairroSchema.ts",
  "src/data/bairroContexto.ts",
  "src/data/bairroImagens.ts",
];
const VIDEO_FILES = [
  "src/routes/videos.$slug.tsx",
  "src/data/catalog.vids.json",
  "src/routes/-videos-content.ts",
];

// Páginas fora de foco (decisão do dono): rebaixadas da vitrine.
// A prioridade no sitemap acompanha essa decisão.
export const LOW_PRIORITY_PATHS = new Set([
  "/ensaio-fotografico-feminino-sp/",
  "/totem-fotografico-para-eventos/",
  "/fotografia-gastronomica-para-empresas/",
]);

// paths espelham a lista do sitemap; cada um resolve seus arquivos-fonte.
const map = {};

function routeFile(path) {
  // "/fotografia-para-clinicas/" -> src/routes/fotografia-para-clinicas.tsx
  // "/cases/elac2028/" -> src/routes/cases.elac2028.tsx
  const name = path.replace(/^\//, "").replace(/\/$/, "").replace(/\//g, ".");
  return `src/routes/${name}.tsx`;
}

const staticPaths = [
  "/",
  "/servicos/",
  "/fotografo-corporativo/",
  "/fotos-corporativas/",
  "/fotografo-profissional/",
  "/foto-profissional/",
  "/foto-profissional-para-linkedin/",
  "/fotografia-para-clinicas/",
  "/fotografia-executiva/",
  "/fotos-profissionais-medicos/",
  "/fotografia-de-arquitetura/",
  "/fotografia-de-construcao/",
  "/fotografia-de-produto/",
  "/fotografia-industrial/",
  "/fotografia-de-logistica/",
  "/fotografo-de-confraternizacao/",
  "/fotos-aereas-e-drone/",
  "/ensaio-editorial-e-moda/",
  "/fotografia-para-laboratorios/",
  "/corporate-photographer-sao-paulo/",
  "/imprensa/",
  "/quanto-custa/",
  "/calculadora-de-orcamento/",
  "/fotografia-de-estandes-e-stands/",
  "/headshots-corporativos-em-volume/",
  "/fotografia-de-premiacoes-e-galas/",
  "/fotografia-de-palestras-e-congressos/",
  "/fotografia-para-consultorias/",
  "/fotografia-para-faculdades-e-escolas/",
  "/fotografia-para-hospitais/",
  "/fotografia-de-times-e-equipes/",
  "/fotografia-gastronomica-para-empresas/",
  "/fotografia-de-inauguracoes-e-lancamentos/",
  "/fotografia-para-rh-e-endomarketing/",
  "/fotografia-de-bastidores-e-making-of/",
  "/fotografia-para-startups/",
  "/fotografia-para-imobiliarias/",
  "/fotografia-para-dentistas/",
  "/ensaio-fotografico-feminino-sp/",
  "/banco-de-imagens-corporativas/",
  "/fotografia-para-farmaceuticas-e-saude/",
  "/fotografia-para-franquias/",
  "/totem-fotografico-para-eventos/",
  "/fotografia-para-agencias-de-comunicacao/",
  "/fotografia-para-advogados/",
  "/eventos-corporativos/",
  "/fotolembranca/",
  "/fotografo-empresarial/",
  "/fotografo-de-feira-de-negocios/",
  "/portfolio/",
  "/cases/",
  "/videos/",
  "/video-institucional/",
  "/video-de-eventos-corporativos/",
  "/video-para-feiras-e-stands/",
  "/blog/",
  "/sobre/",
  "/quem-e-o-ale/",
  "/depoimentos/",
  "/faq/",
  "/contato/",
];

for (const p of staticPaths) {
  map[p] = p === "/" ? lastmodOf(HOME_FILES) : lastmodOf([routeFile(p)]);
}

const caseSlugs = [
  "elac2028",
  "britcham-innovate-uk",
  "premio-confeb-2026",
  "ativa-logistica",
  "rocha-e-queiroz-advogados",
  "sq-quimica",
  "abradilan",
  "tecnisa",
  "nitriflex",
  "fiorde",
  "germed",
  "galena",
  "bmx-logistica",
];
for (const s of caseSlugs) {
  map[`/cases/${s}/`] = lastmodOf([`src/routes/cases.${s}.tsx`, "src/data/cases.ts"]);
}

map["/fotografo-corporativo-em/"] = lastmodOf([
  "src/routes/fotografo-corporativo-em.index.tsx",
  "src/data/bairros.ts",
]);

for (const c of cats) {
  if (redirected.has(c.slug)) continue;
  map[`/fotografo-corporativo/${c.slug}/`] = lastmodOf(CATEGORY_FILES);
}
for (const s of bairroSlugs) {
  map[`/fotografo-corporativo-em/${s}/`] = lastmodOf(BAIRRO_FILES);
}
for (const v of vids) {
  map[`/videos/${v.slug}/`] = lastmodOf(VIDEO_FILES);
}

writeFileSync(
  "src/data/sitemapLastmod.json",
  JSON.stringify(
    map,
    Object.keys(map)
      .sort()
      .reduce((a, k) => ((a[k] = map[k]), a), {}),
    null,
    2,
  ) + "\n",
);
const freq = {};
for (const v of Object.values(map)) freq[v] = (freq[v] || 0) + 1;
console.log(`${Object.keys(map).length} URLs mapeadas.`);
console.log("Distribuição de lastmod:", JSON.stringify(freq, null, 2));

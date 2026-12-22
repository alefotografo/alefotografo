import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { bairroBySlug, bairros } from "@/data/bairros";
import { bairroContexto, bairroContextoLinks, bairroLinks } from "@/data/bairroContexto";
import { bairroImagens } from "@/data/bairroImagens";
import { buildBreadcrumbList, buildMeta } from "@/lib/seo";
import { categories } from "@/data/catalog";
import { bairroServiceGraph } from "@/data/bairroSchema";

import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { FaqList } from "@/components/site/Faq";
import { faqs } from "@/lib/faqs";
import { LinkHub } from "@/components/site/LinkHub";
import { LinkFixo } from "@/components/site/LinkFixo";
import { Masonry } from "@/components/site/Masonry";

import { ArrowUpRight, MapPin, Check } from "lucide-react";

export const Route = createFileRoute("/fotografo-corporativo-em/$bairro")({
  loader: ({ params }) => {
    const b = bairroBySlug(params.bairro);
    if (!b) throw notFound();
    return b;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [] };
    const url = `https://alefotografo.com.br/fotografo-corporativo-em/${params.bairro}/`;
    const h1 = `Fotógrafo Corporativo em ${loaderData.nome}, São Paulo`;
    const title = `Fotógrafo Corporativo em ${loaderData.nome} SP | Alê Fotógrafo`;
    const description = `Fotógrafo corporativo na ${loaderData.nome} (${loaderData.regiao}): retratos executivos, LinkedIn, eventos e vídeo institucional. 35 anos de experiência em SP.`;
    return {
      meta: buildMeta({
        title,
        description,
        path: `/fotografo-corporativo-em/${params.bairro}`,
        type: "article",
      }),
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          // ProfessionalService com serviceArea (GeoCircle a partir do
          // estúdio), geo do estúdio e areaServed com o bairro, os vizinhos da
          // região e todas as cidades cobertas. Fonte: src/data/bairroSchema.ts.
          children: JSON.stringify(bairroServiceGraph({ b: loaderData, url, title, description })),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            buildBreadcrumbList([
              {
                name: "Fotógrafo Corporativo São Paulo",
                item: "https://alefotografo.com.br/fotografo-corporativo",
              },
              {
                name: h1,
                item: url,
              },
            ]),
          ),
        },
      ],
    };
  },
  component: BairroPage,
});

/** nome exato → slug, para transformar landmarks com página própria em link. */
const nomeParaSlug = new Map(bairros.map((x) => [x.nome, x.slug]));

/**
 * Seleciona 5 FAQs por bairro com rotação determinística do índice inicial:
 * cada bairro exibe uma janela diferente da lista central, mantendo cobertura
 * total das perguntas no conjunto das 33 páginas.
 */
function faqsDoBairro(slug: string) {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  const start = faqs.length > 5 ? h % (faqs.length - 5) : 0;
  return faqs.slice(start, start + 5);
}

/**
 * Renderiza um parágrafo de contexto trocando as menções curadas a outros
 * bairros (bairroContextoLinks) por links internos. Só a primeira
 * ocorrência de cada `match` vira âncora; o restante do texto fica intacto.
 */
function renderContexto(p: string, links?: { match: string; bairro: string }[]) {
  if (!links || links.length === 0) return p;
  const parts = [];
  let rest = p;
  for (const { match, bairro } of links) {
    const i = rest.indexOf(match);
    if (i === -1) continue;
    parts.push(rest.slice(0, i));
    parts.push(
      <Link
        key={`${bairro}-${i}`}
        to="/fotografo-corporativo-em/$bairro/"
        params={{ bairro }}
        className="text-ember underline decoration-ember/40 underline-offset-2 hover:decoration-ember"
      >
        {match}
      </Link>,
    );
    rest = rest.slice(i + match.length);
  }
  parts.push(rest);
  return parts;
}

function BairroPage() {
  const b = Route.useLoaderData();
  const cats = categories.slice(0, 8);
  const contexto: string[] = bairroContexto[b.slug] ?? [];
  const contextoLinks = bairroContextoLinks[b.slug];
  const logisticaLink = bairroLinks[b.slug];
  const vizinhos = bairros.filter((x) => x.regiao === b.regiao && x.slug !== b.slug);
  // 48 fotos exclusivas deste bairro, divididas em 3 galerias ao longo do scroll.
  const fotos = bairroImagens[b.slug] ?? [];
  const galeriaHero = fotos.slice(0, 12);
  const galeriaMeio = fotos.slice(12, 30);
  const galeriaFim = fotos.slice(30, 48);

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Fotos", to: "/fotografo-corporativo" },
          { label: b.nome },
        ]}
      />

      <section className="border-b border-border">
        <div className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-24">
          <p className="mb-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-ember">
            <MapPin size={14} /> {b.regiao}
          </p>
          <h1 className="font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotógrafo Corporativo em {b.nome}, São Paulo
          </h1>
          <p
            data-answer-block
            className="bairro-lead mt-6 max-w-3xl border-l-2 border-ember pl-5 text-lg font-medium text-foreground md:text-xl"
          >
            {b.answerBlock}
          </p>
          <p className="mt-6 max-w-3xl text-muted-foreground md:text-lg">{b.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/contato/"
              className="inline-flex items-center gap-2 rounded-sm bg-ember px-6 py-3 text-sm font-medium text-accent-foreground hover:bg-ember-glow"
            >
              Solicitar orçamento <ArrowUpRight size={16} />
            </Link>
            <Link
              to="/fotografo-corporativo/"
              className="inline-flex items-center gap-2 rounded-sm border border-border px-6 py-3 text-sm font-medium hover:border-ember hover:text-ember"
            >
              Ver portfólio completo
            </Link>
          </div>
        </div>
      </section>

      {contexto.length > 0 && (
        <section className="border-b border-border">
          <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
            <h2 className="font-display text-2xl font-semibold md:text-3xl">
              Como é fotografar {b.prep ?? "na"} {b.nome}
            </h2>
            <div className="mt-6 space-y-5">
              {contexto.map((p) => (
                <p key={p.slice(0, 40)} className="text-muted-foreground md:text-lg">
                  {renderContexto(p, contextoLinks)}
                </p>
              ))}
              {logisticaLink && (
                <p className="text-muted-foreground md:text-lg">
                  Para produções em operações logísticas — frota, armazéns e centros de distribuição
                  — temos uma página dedicada a esse recorte:{" "}
                  <Link
                    to={logisticaLink.to}
                    className="text-ember underline decoration-ember/40 underline-offset-2 hover:decoration-ember"
                  >
                    {logisticaLink.label}
                  </Link>
                  .
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {galeriaHero.length > 0 && (
        <section className="border-b border-border">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
            <h2 className="font-display text-2xl font-semibold md:text-3xl">
              Fotos reais {b.prep ?? "na"} {b.nome}
            </h2>
            <p className="mt-3 text-muted-foreground">
              Produções do acervo do estúdio registradas na região — sem banco de imagem.
            </p>
            <div className="mt-8">
              <Masonry
                images={galeriaHero}
                alt={`Fotografia corporativa ${b.prep ?? "na"} ${b.nome}`}
              />
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-20">
        <h2 className="font-display text-2xl font-semibold md:text-3xl">
          O que produzimos na {b.nome}
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {b.destaques.map((d: string) => (
            <li key={d} className="flex gap-3 rounded-sm border border-border bg-surface p-5">
              <Check className="mt-1 shrink-0 text-ember" size={18} />
              <span className="text-muted-foreground">{d}</span>
            </li>
          ))}
        </ul>
      </section>

      {galeriaMeio.length > 0 && (
        <section className="border-t border-border bg-surface">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
            <h2 className="font-display text-2xl font-semibold md:text-3xl">
              Retratos, eventos e bastidores {b.prep ?? "na"} {b.nome}
            </h2>
            <div className="mt-8">
              <Masonry
                images={galeriaMeio}
                alt={`Retratos e eventos corporativos ${b.prep ?? "na"} ${b.nome}`}
              />
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
          <h2 className="font-display text-2xl font-semibold md:text-3xl">
            Especialidades atendidas na {b.nome}
          </h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {cats.map((c) => (
              <Link
                key={c.slug}
                to="/fotografo-corporativo/$slug/"
                params={{ slug: c.slug }}
                className="group rounded-sm border border-border bg-background p-4 text-sm transition-colors hover:border-ember hover:text-ember"
              >
                {c.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-4xl px-5 py-16 md:px-8">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Também atendemos</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {b.landmarks.map((l: string) => {
              const alvo = nomeParaSlug.get(l);
              return alvo && alvo !== b.slug ? (
                <Link
                  key={l}
                  to="/fotografo-corporativo-em/$bairro/"
                  params={{ bairro: alvo }}
                  className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-muted-foreground hover:border-ember hover:text-ember"
                >
                  {l}
                </Link>
              ) : (
                <span
                  key={l}
                  className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-muted-foreground"
                >
                  {l}
                </span>
              );
            })}
          </div>
          {vizinhos.length > 0 && (
            <>
              <p className="mt-10 text-xs uppercase tracking-wider text-muted-foreground">
                Outros bairros — {b.regiao}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {vizinhos.map((x) => (
                  <Link
                    key={x.slug}
                    to="/fotografo-corporativo-em/$bairro/"
                    params={{ bairro: x.slug }}
                    className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground hover:border-ember hover:text-ember"
                  >
                    Fotógrafo {x.prep ?? "na"} {x.nome}
                  </Link>
                ))}
              </div>
            </>
          )}

          <p className="mt-10 text-xs uppercase tracking-wider text-muted-foreground">
            Todas as regiões atendidas
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {bairros
              .filter((x) => x.slug !== b.slug && x.regiao !== b.regiao)
              .map((x) => (
                <Link
                  key={x.slug}
                  to="/fotografo-corporativo-em/$bairro/"
                  params={{ bairro: x.slug }}
                  className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-muted-foreground hover:border-ember hover:text-ember"
                >
                  Fotógrafo {x.prep ?? "na"} {x.nome}
                </Link>
              ))}
          </div>
          <div className="mt-6">
            <Link
              to="/fotografo-corporativo-em/"
              className="inline-flex items-center gap-2 text-sm font-medium text-ember hover:underline"
            >
              Ver todas as páginas por bairro <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="mt-10">
            <LinkFixo url={`https://alefotografo.com.br/fotografo-corporativo-em/${b.slug}`} />
          </div>
        </div>
      </section>

      {galeriaFim.length > 0 && (
        <section className="border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
            <h2 className="font-display text-2xl font-semibold md:text-3xl">
              Mais produções na região
            </h2>
            <div className="mt-8">
              <Masonry
                images={galeriaFim}
                alt={`Fotos corporativas próximas ${b.prep ?? "na"} ${b.nome}`}
              />
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-4xl px-5 py-16 md:px-8">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-ember">FAQ</p>
          <h2 className="mb-8 font-display text-2xl font-semibold md:text-3xl">
            Perguntas frequentes — {b.nome}
          </h2>
          <FaqList items={faqsDoBairro(b.slug)} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <LinkHub
          seed={`${b.nome} ${b.regiao} ${b.intro} ${b.destaques.join(" ")}`}
          exclude={[`/fotografo-corporativo-em/${b.slug}`]}
          title="10 páginas relacionadas"
        />
      </section>
    </>
  );
}

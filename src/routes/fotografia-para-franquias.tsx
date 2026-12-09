import { createFileRoute, Link } from "@tanstack/react-router";
import { categories } from "@/data/catalog";
import { site } from "@/data/site";
import { imgSrcSet, imgUrl } from "@/lib/img";
import { buildMeta, SITE_ORIGIN } from "@/lib/seo";
import { FaqList } from "@/components/site/Faq";
import { aggregateRatingSchema, reviewSchema } from "@/data/reviews";
import type { Faq } from "@/lib/faqs";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { StatsBand } from "@/components/site/StatsBand";
import { serviceStats } from "@/data/stats";
import { BlockText } from "@/components/site/BlockText";
import { SectionCta } from "@/components/site/SectionCta";
import { PhotoStrip } from "@/components/site/PhotoStrip";
import { SERVICE_PHOTO_STRIPS } from "@/data/servicePhotoStrips";

const URL_PATH = "/fotografia-para-franquias/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotografia para Franquias e Redes em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Fotografia para franquias e redes de lojas em São Paulo: unidades, produtos, equipes e operações padronizadas — o material de venda de franquias e de marketing da rede com identidade visual consistente em todas as unidades.";

const HERO_CATEGORY = "fotografia-industrial";
const GALLERY_SLUGS = [
  "fotografia-industrial",
  "fotografo-de-culinaria",
  "banco-de-imagens-para-empresas",
];

const pageFaqs: Faq[] = [
  {
    q: "Para que uma rede de franquias usa fotografia profissional?",
    a: "Para vender franquias e vender nas unidades: material de prospecção de franqueados (unidade modelo, operação e resultados em imagem), marketing da rede (campanhas com o mesmo padrão em todas as cidades) e acervo institucional para o site da marca.",
  },
  {
    q: "Como manter o padrão visual entre unidades diferentes?",
    a: "Com protocolo de rede: manual visual com fundo, luz, enquadramento e tratamento definidos, aplicado por nós em cada unidade fotografada. A unidade de São Paulo e a de qualquer outra cidade saem com a mesma identidade — sem depender do fotógrafo local.",
  },
  {
    q: "Vocês fotografam unidades fora de São Paulo?",
    a: "Sim, o trabalho é itinerante: deslocamos a equipe para as unidades da rede onde for preciso, com logística de produção própria — equipamento completo e padrão garantido em qualquer cidade.",
  },
  {
    q: "E o fotografia de produto das franquias de alimentação?",
    a: "Cardápio, vitrines, pratos assinatura e bastidores de cozinha com estética de gastronomia profissional — o apetite que sustenta delivery, campanhas e o material de vendas da unidade.",
  },
  {
    q: "Qual o investimento para uma rede de franquias?",
    a: "Modelo por unidade fotografada + contratos de rede para campanhas recorrentes. Envie o número de unidades e o escopo (prospecção, marketing ou ambos) pelo WhatsApp para proposta fechada em até 1 dia útil.",
  },
];

const ANSWER_BLOCK =
  "Fotografia para franquias é o material visual que vende a rede: unidades modelo, produtos, equipes e operação padronizada em todas as cidades, com manual visual que garante o mesmo padrão em qualquer unidade. Atendemos redes de franquias com produção itinerante em São Paulo e outras cidades.";

const blocos = [
  {
    h: "Unidade modelo",
    p: "A loja perfeita fotografada para o material de venda de franquias: fachada, interior, operação e fluxo — o investidor vê o negócio funcionando.",
  },
  {
    h: "Manual visual da rede",
    p: "Fundo, luz, enquadramento e tratamento documentados: cada unidade fotografada sai com a identidade idêntica da marca-mãe.",
  },
  {
    h: "Fotografia de produto",
    p: "Pratos, vitrines e produtos assinatura com estética profissional — o apetite que sustenta delivery, campanhas e vendas.",
  },
  {
    h: "Equipes em operação",
    p: "Colaboradores em ação nas unidades: atendimento, produção e cuidado com o cliente — o retrato da operação que o franqueado vai replicar.",
  },
  {
    h: "Produção itinerante",
    p: "Equipe completa deslocada para qualquer cidade da rede: equipamento, logística e padrão garantidos fora de São Paulo.",
  },
  {
    h: "Contratos de rede",
    p: "Modelo por unidade ou pacote de rede com campanhas recorrentes — a identidade visual da marca mantida por nós, continuamente.",
  },
];

export const Route = createFileRoute("/fotografia-para-franquias")({
  head: () => ({
    meta: buildMeta({ title: TITLE, description: DESCRIPTION, path: URL_PATH }),
    links: [{ rel: "canonical", href: CANONICAL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: "Fotografia para franquias e redes em São Paulo",
              serviceType: "Material de venda e marketing para redes",
              description: ANSWER_BLOCK,
              disambiguatingDescription: DESCRIPTION,
              url: CANONICAL,
              areaServed: { "@type": "City", name: "São Paulo" },
              aggregateRating: aggregateRatingSchema,
              review: reviewSchema,
              provider: {
                "@type": "LocalBusiness",
                name: site.name,
                url: SITE_ORIGIN,
                telephone: `+${site.whatsapp}`,
                aggregateRating: aggregateRatingSchema,
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "Alameda Santos, 1165",
                  addressLocality: "São Paulo",
                  addressRegion: "SP",
                  postalCode: "01419-002",
                  addressCountry: "BR",
                },
              },
            },
            {
              "@type": "FAQPage",
              mainEntity: pageFaqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
            {
              "@type": "WebPage",
              "@id": CANONICAL,
              url: CANONICAL,
              inLanguage: "pt-BR",
              speakable: {
                "@type": "SpeakableSpecification",
                cssSelector: ["[data-answer-block]", "[data-faq-question]", "[data-faq-answer]"],
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Início", item: SITE_ORIGIN },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Serviços",
                  item: `${SITE_ORIGIN}/servicos/`,
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "Fotografia para franquias",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografiaParaFranquias,
});

function FotografiaParaFranquias() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotografia para franquias" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Fotografia de unidade de franquia em São Paulo"
              width={1600}
              height={1067}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              sizes="100vw"
              className="h-full w-full object-cover opacity-40"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/50" />
        </div>
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-ember">
            Franquias e redes
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotografia para franquias e redes
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Unidades, produtos e operações padronizadas em qualquer cidade — o material que vende
            franquias e sustenta o marketing da rede.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, sou de uma rede de franquias e preciso de fotografia. Rede e unidades: ")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-sm bg-ember px-6 py-3 text-sm font-medium text-accent-foreground hover:bg-ember-glow"
            >
              Solicitar orçamento
            </a>
            <Link
              to="/fotografo-corporativo/$slug/"
              params={{ slug: HERO_CATEGORY }}
              className="inline-flex rounded-sm border border-border px-6 py-3 text-sm font-medium hover:border-ember"
            >
              Ver galeria de fotografia industrial
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip photos={SERVICE_PHOTO_STRIPS["/fotografia-para-franquias/"] ?? []} />
      </div>

      <section className="mx-auto max-w-7xl px-5 pt-14 md:px-8 md:pt-16">
        <p
          data-answer-block
          className="max-w-3xl border-l-2 border-ember pl-5 text-lg font-medium text-foreground md:text-xl"
        >
          {ANSWER_BLOCK}
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <h2 className="font-display text-2xl font-semibold md:text-4xl">O que produzimos</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blocos.map((b) => (
            <article key={b.h} className="rounded-sm border border-border bg-surface p-6">
              <h3 className="font-display text-lg font-semibold">{b.h}</h3>
              <BlockText
                text={b.p}
                className="mt-3 text-sm leading-relaxed text-muted-foreground"
              />
            </article>
          ))}
        </div>
      </section>

      <SectionCta
        message="Olá Alexandre, sou de uma rede de franquias e preciso de fotografia. Número de unidades e escopo: "
        title="Orçamento para rede de franquias"
      />

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <h2 className="font-display text-2xl font-semibold md:text-4xl">Galerias relacionadas</h2>
        <ul className="mt-8 flex flex-wrap gap-2">
          {GALLERY_SLUGS.map((slug) => {
            const cat = categories.find((c) => c.slug === slug);
            if (!cat) return null;
            return (
              <li key={slug}>
                <Link
                  to="/fotografo-corporativo/$slug/"
                  params={{ slug }}
                  className="inline-flex rounded-full border border-border px-4 py-2 text-sm hover:border-ember hover:text-ember"
                >
                  {cat.title}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="mb-8 font-display text-2xl font-semibold md:text-4xl">
            Perguntas frequentes sobre fotografia para franquias
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

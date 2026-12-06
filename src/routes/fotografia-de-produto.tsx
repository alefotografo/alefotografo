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

const URL_PATH = "/fotografia-de-produto/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotografia de Produto (Still) em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Fotografia de produto e still para empresas em São Paulo: food, bebidas, catálogos, e-commerce e campanhas, com tratamento de imagem e entrega otimizada para cada canal.";

const HERO_CATEGORY = "fotografo-de-culinaria";
const GALLERY_SLUGS = [
  "fotografo-de-culinaria",
  "fotos-para-restaurantes",
  "fotos-de-hamburguer",
  "fotografo-de-drinks-coqueteis",
];

const pageFaqs: Faq[] = [
  {
    q: "Que tipo de produto vocês fotografam?",
    a: "Alimentos e bebidas (cardápios, delivery, campanhas), produtos para catálogo e e-commerce, e itens institucionais para materiais de vendas. O estúdio pode ser montado no endereço do cliente ou em locação, conforme o volume e a logística dos itens.",
  },
  {
    q: "Como funciona a sessão de still?",
    a: "Definimos referências e estilo (fundo branco, lifestyle, cenário montado), preparamos iluminação e suportes, e fotografamos com controle de reflexos, texturas e cores. O cliente acompanha a seleção e recebe as imagens tratadas em até 3 dias úteis.",
  },
  {
    q: "As fotos servem para iFood, delivery e e-commerce?",
    a: "Sim. Entregamos os recortes e formatos exigidos por cada plataforma — iFood, marketplaces, lojas virtuais e catálogos — com tratamento de cor consistente entre os canais.",
  },
  {
    q: "Quanto custa fotografia de produto em São Paulo?",
    a: "Depende da quantidade de itens, da complexidade de montagem de cenário e do tipo de tratamento. Pacotes por lote de produtos têm valor fechado. Envie a lista de itens e o uso previsto pelo WhatsApp e receba o orçamento em até 1 dia útil.",
  },
];

const ANSWER_BLOCK =
  "Fotografia de produto (still) é o registro técnico de produtos com iluminação controlada, tratamento de cor e recorte — para cardápios, e-commerce, catálogos e campanhas. Fotografamos em estúdio montado no cliente ou em locação, em São Paulo e região.";

const blocos = [
  {
    h: "Food e bebidas",
    p: "Pratos, drinks e cardápios fotografados com apetite visual: vapor, brilho, textura e composição que aumentam conversão em delivery, iFood e campanhas.",
  },
  {
    h: "Catálogo e e-commerce",
    p: "Linhas de produto com fundo controlado, ângulos padronizados e cor consistente entre as fotos — prontas para lojas virtuais, marketplaces e PDFs comerciais.",
  },
  {
    h: "Cenário e styling",
    p: "Montagem de cenários com suporte de food styling e props, quando o projeto pede contexto de uso: mesa posta, ambiente de consumo, produção de campanha.",
  },
  {
    h: "Tratamento e recorte",
    p: "Correção de cor fiel ao produto, tratamento de imperfeições, recorte com fundo transparente ou branco e exportação nos formatos de cada canal de venda.",
  },
  {
    h: "Estúdio no cliente",
    p: "Para volumes grandes ou produtos sensíveis ao transporte, montamos o estúdio na sua empresa: iluminação, fundos e equipamentos levados ao local.",
  },
  {
    h: "Acervo para campanhas",
    p: "Banco de imagens do produto organizado por SKU e campanha, reaproveitável em anúncios, redes sociais e materiais de ponto de venda.",
  },
];

export const Route = createFileRoute("/fotografia-de-produto")({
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
              name: "Fotografia de produto (still) em São Paulo",
              serviceType: "Fotografia de produto, still e food",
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
                  name: "Fotografia de produto",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografiaDeProdutoPage,
});

function FotografiaDeProdutoPage() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotografia de produto" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Fotografia de produto e still em São Paulo"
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
            Produto e food
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotografia de produto (still) em São Paulo
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Food, bebidas, catálogos e e-commerce com iluminação controlada, tratamento de cor e
            recorte — estúdio montado no cliente ou em locação, com entrega pronta para cada canal.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, preciso de fotografia de produto/still. Pode orçar?")}`}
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
              Ver galeria gastronômica
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip photos={SERVICE_PHOTO_STRIPS["/fotografia-de-produto/"] ?? []} />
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
        <h2 className="font-display text-2xl font-semibold md:text-4xl">O que fotografamos</h2>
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
        message="Olá Alexandre, preciso de fotografia de produto/still em São Paulo. Pode me enviar um orçamento?"
        title="Orçamento para still de produto"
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
            Perguntas frequentes sobre fotografia de produto
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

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

const URL_PATH = "/fotografia-para-imobiliarias/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotografia para Imobiliárias e Incorporadoras em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Fotografia imobiliária corporativa em São Paulo: fachadas, interiores, áreas comuns e empreendimentos inteiros, com imagens aéreas — o material de venda que valoriza o lançamento e acelera a comercialização.";

const HERO_CATEGORY = "empreendimentos-imobiliarios";
const GALLERY_SLUGS = [
  "empreendimentos-imobiliarios",
  "fotografo-de-arquitetura-e-interiores",
  "fotos-aereas",
];

const pageFaqs: Faq[] = [
  {
    q: "O que uma imobiliária ou incorporadora ganha com fotografia profissional?",
    a: "Velocidade de venda e valor percebido: empreendimento fotografado com luz, enquadramento e tratamento profissional rende mais no anúncio, atrai mais visitas e sustenta o preço. O comprador compara vários lançamentos — e escolhe o que melhor se apresenta.",
  },
  {
    q: "Vocês fotografam o empreendimento inteiro ou só a maquete?",
    a: "O real pronto para vender: fachadas, portaria, áreas comuns, academia, piscina, salão de festas, unidades decoradas e vistas — mais imagens aéreas do empreendimento no bairro. Maquetes também, quando o lançamento é na planta.",
  },
  {
    q: "Como funcionam as imagens aéreas do empreendimento?",
    a: "Séries aéreas com drone regulamentado: a fachada completa, a implantação no quarteirão, o entorno e a proximidade do eixo de valor (metrô, parque, avenida) — o argumento visual que nenhuma foto do solo entrega.",
  },
  {
    q: "Atendem imobiliárias que precisam de fotos recorrentes de imóveis?",
    a: "Sim, com contratos de volume para carteiras de imóveis de alto padrão: padrão visual único da marca, agenda recorrente e entrega rápida para o portal — o anúncio sai no ar no mesmo padrão da concorrência premiada.",
  },
  {
    q: "Qual o investimento em fotografia imobiliária?",
    a: "Projetos de lançamento são fechados por briefing (tipologias, ambientes e aéreas); carteiras recorrentes têm valor por imóvel ou contrato mensal. Envie o empreendimento ou o volume mensal pelo WhatsApp para proposta.",
  },
];

const ANSWER_BLOCK =
  "Fotografia para imobiliárias e incorporadoras é o material de venda do empreendimento: fachadas, interiores, áreas comuns e imagens aéreas que mostram o imóvel no contexto do bairro — imagem que acelera a comercialização e sustenta o preço. Atendemos lançamentos e carteiras em São Paulo, com drone regulamentado.";

const blocos = [
  {
    h: "Fachadas e implantação",
    p: "O prédio como produto: fachada em luz certa, acesso, portaria e implantação no quarteirão — a primeira impressão do anúncio.",
  },
  {
    h: "Interiores e unidades",
    p: "Unidades decoradas e plantas em uso real: luz natural amplificada, ampliação de espaço por lente e composição — o imóvel maior na foto do que na visita.",
  },
  {
    h: "Áreas comuns e lazer",
    p: "Piscina, academia, salão de festas, brinquedoteca e rooftop: o lifestyle do empreendimento fotografado em condição de uso.",
  },
  {
    h: "Imagens aéreas do bairro",
    p: "Drone regulamentado: a implantação, o entorno e a distância real até o metrô, o parque e a avenida — localização como argumento de venda.",
  },
  {
    h: "Maquetes e lançamentos na planta",
    p: "Maquetes fotografadas como produto real e CGI integrado ao acervo — o lançamento vende com estética de entregue.",
  },
  {
    h: "Contratos recorrentes para carteiras",
    p: "Imóveis de alto padrão com padrão único da marca, agenda mensal e entrega rápida para portais — a carteira inteira no mesmo nível.",
  },
];

export const Route = createFileRoute("/fotografia-para-imobiliarias")({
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
              name: "Fotografia para imobiliárias e incorporadoras em São Paulo",
              serviceType: "Fotografia de empreendimentos e carteiras imobiliárias",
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
                  name: "Fotografia para imobiliárias",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografiaParaImobiliarias,
});

function FotografiaParaImobiliarias() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotografia para imobiliárias" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Fotografia de empreendimento imobiliário em São Paulo"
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
            Imóveis e incorporação
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotografia para imobiliárias e incorporadoras
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Fachadas, interiores e aéreas que vendem o empreendimento: o material de lançamento que
            acelera a comercialização.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, sou de uma imobiliária/incorporadora e preciso de fotografia. Empreendimento: ")}`}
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
              Ver empreendimentos
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip photos={SERVICE_PHOTO_STRIPS["/fotografia-para-imobiliarias/"] ?? []} />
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
        message="Olá Alexandre, sou de uma imobiliária em São Paulo e preciso de fotografia. Empreendimento ou volume: "
        title="Orçamento para imobiliária"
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
            Perguntas frequentes sobre fotografia imobiliária
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

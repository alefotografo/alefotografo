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

const URL_PATH = "/ensaio-fotografico-feminino-sp/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Ensaio Fotográfico Feminino em São Paulo | Alê Fotógrafo";
const DESCRIPTION =
  "Ensaio fotográfico feminino em São Paulo com direção profissional e ambiente acolhedor: retratos femininos, ensaios corporativos, para redes sociais e de empoderamento — produção completa para mulheres reais.";

const HERO_CATEGORY = "ensaio-feminino";
const GALLERY_SLUGS = [
  "ensaio-feminino",
  "ensaio-fotografico-para-redes-sociais",
  "retrato-corporativo",
];

const pageFaqs: Faq[] = [
  {
    q: "Como é um ensaio fotográfico feminino profissional?",
    a: "É uma experiência conduzida: direção de pose em todos os momentos (não é preciso saber posar), produção com referências combinadas antes, ambiente acolhedor e revisão das imagens ainda na sessão. O resultado são retratos naturais com qualidade editorial.",
  },
  {
    q: "Nunca fiz ensaio, fico nervosa em frente à câmera. Funciona para mim?",
    a: "Funciona — e é a situação mais comum. A direção é feita para pessoas que não são modelos: cada pose é conduzida passo a passo, o ambiente é descontraído e as primeiras imagens já mostram que não há erro possível. A maioria das clientes diz que esqueceu da câmera no meio da sessão.",
  },
  {
    q: "Quais tipos de ensaio feminino vocês produzem?",
    a: "Retrato corporativo e profissional (LinkedIn, carreira), ensaio para redes sociais, ensaio de empoderamento e autoestima, ensaio de transição de carreira e retrato pessoal. Cada um com produção, figurino e direção adequados ao objetivo.",
  },
  {
    q: "Onde acontece o ensaio?",
    a: "Em estúdio próprio na Alameda Santos, 1165 — Bela Vista, São Paulo — ou em locações externas combinadas no briefing: parques, arquitetura da cidade, ambientes corporativos. O estúdio tem estrutura completa de luz e fundos.",
  },
  {
    q: "Qual o investimento em um ensaio feminino?",
    a: "Sessões individuais de retrato corporativo a partir de R$ 800, com pacotes completos de ensaio (produção, figurino consultivo, mais tempo de sessão e maior acervo) fechados por briefing. Envie sua ideia pelo WhatsApp para uma proposta em até 1 dia útil.",
  },
];

const ANSWER_BLOCK =
  "Ensaio fotográfico feminino em São Paulo é uma experiência conduzida por um fotógrafo com 35 anos de profissão: direção de pose completa, ambiente acolhedor e produção pensada para mulheres reais — retratos naturais com qualidade editorial para carreira, redes sociais e autoestima. Estúdio próprio na Alameda Santos, 1165, Bela Vista.";

const blocos = [
  {
    h: "Retrato corporativo feminino",
    p: "A imagem que acompanha a carreira: LinkedIn, palestras e assinaturas com presença e naturalidade — direção individual de pose.",
  },
  {
    h: "Ensaio para redes sociais",
    p: "Conteúdo planejado por semanas: produção com referências, figurino consultivo e um acervo que rende posts, stories e capas.",
  },
  {
    h: "Empoderamento e autoestima",
    p: "Ensaios de marcos pessoais — retorno ao trabalho, emagrecimento, mudança de fase — conduzidos com cuidado e direção acolhedora.",
  },
  {
    h: "Direção para não-modelos",
    p: "Cada pose é conduzida passo a passo: o corpo, a mão, o olhar. Não é preciso experiência — é preciso aparecer.",
  },
  {
    h: "Estúdio na Alameda Santos",
    p: "Estrutura completa na Alameda Santos, 1165, Bela Vista: luz profissional, fundos, camarim e privacidade — com fácil acesso pelo metrô.",
  },
  {
    h: "Entrega editorial",
    p: "Tratamento profissional em todas as imagens, com versões para impressão, web e redes sociais, entregues em galeria privada.",
  },
];

export const Route = createFileRoute("/ensaio-fotografico-feminino-sp")({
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
              name: "Ensaio fotográfico feminino em São Paulo",
              serviceType: "Retrato e ensaio feminino com direção profissional",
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
                  name: "Ensaio fotográfico feminino",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: EnsaioFotograficoFemininoSp,
});

function EnsaioFotograficoFemininoSp() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Ensaio fotográfico feminino" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Ensaio fotográfico feminino em São Paulo"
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
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-ember">Ensaios</p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Ensaio fotográfico feminino em São Paulo
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Direção profissional para mulheres reais: retratos com qualidade editorial, do
            corporativo ao empoderamento.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, quero fazer um ensaio fotográfico feminino. Ideia: ")}`}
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
              Ver galeria de ensaios femininos
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip photos={SERVICE_PHOTO_STRIPS["/ensaio-fotografico-feminino-sp/"] ?? []} />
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
        <h2 className="font-display text-2xl font-semibold md:text-4xl">Como funciona o ensaio</h2>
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
        message="Olá Alexandre, quero fazer um ensaio fotográfico feminino em São Paulo. Ideia e objetivo: "
        title="Orçamento para ensaio feminino"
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
            Perguntas frequentes sobre ensaio feminino
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

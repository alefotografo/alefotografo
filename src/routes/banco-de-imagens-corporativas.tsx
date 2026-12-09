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

const URL_PATH = "/banco-de-imagens-corporativas/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Banco de Imagens Corporativas para Empresas em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Banco de imagens corporativas para empresas em São Paulo: acervo institucional completo com retratos, ambientes, produtos e ações — a biblioteca visual que abastece site, LinkedIn, propostas e campanhas por anos.";

const HERO_CATEGORY = "banco-de-imagens-para-empresas";
const GALLERY_SLUGS = [
  "banco-de-imagens-para-empresas",
  "fotografia-institucional-em-saopaulo",
  "fotografia-corporativa-em-sao-paulo",
];

const pageFaqs: Faq[] = [
  {
    q: "O que é um banco de imagens corporativo?",
    a: "É a biblioteca visual da empresa: centenas de imagens profissionais organizadas por tema — pessoas, ambientes, produtos, processos — produzidas em um ou mais dias de captação e disponíveis para qualquer necessidade futura: site, LinkedIn, propostas, campanhas e imprensa.",
  },
  {
    q: "Quando vale a pena investir em um banco de imagens?",
    a: "Quando a empresa usa imagem todo dia e continua improvisando: site desatualizado, LinkedIn sem conteúdo, propostas com fotos de celular. Um dia de produção estruturado gera o acervo de um ano — e cada uso novo sai sem custo adicional.",
  },
  {
    q: "Como é a organização do acervo?",
    a: "Entregue estruturado por eixos (retratos, equipe, ambientes, produtos, processos, eventos), com nomeação padronizada, versões em alta e para web, e guia de uso. A equipe de marketing encontra qualquer imagem em segundos.",
  },
  {
    q: "E quando contratamos novas pessoas depois?",
    a: "Sessões de reposição no mesmo padrão visual: fundo, luz e enquadramento documentados no protocolo da marca — o acervo inteiro permanece consistente, por mais que a equipe gire.",
  },
  {
    q: "Qual o investimento em um banco de imagens?",
    a: "Projetos são fechados por briefing: um dia de produção cobre tipicamente equipe, ambientes e processos principais; projetos maiores envolvem múltiplos dias e locações. Envie a estrutura da empresa pelo WhatsApp para proposta em até 1 dia útil.",
  },
];

const ANSWER_BLOCK =
  "Banco de imagens corporativas é a biblioteca visual da empresa: retratos, ambientes, produtos e processos produzidos em produção estruturada e organizados por tema — o acervo que abastece site, LinkedIn, propostas e campanhas por anos, sem improviso. Atendemos empresas em São Paulo com 35 anos de experiência em fotografia institucional.";

const blocos = [
  {
    h: "Um acervo, mil usos",
    p: "Site, LinkedIn, propostas, apresentações, imprensa e campanhas: cada imagem produzida vira recurso permanente da marca.",
  },
  {
    h: "Produção estruturada",
    p: "Planejamento por eixos (pessoas, ambientes, produtos, processos) antes do dia de captação — nenhum minuto de produção desperdiçado.",
  },
  {
    h: "Padrão visual documentado",
    p: "Fundo, luz e enquadramento padronizados e registrados em protocolo: o acervo cresce consistente por anos.",
  },
  {
    h: "Reposição sem ruído",
    p: "Novos contratados fotografados no mesmo padrão meses depois — ninguém percebe a diferença entre as gerações do acervo.",
  },
  {
    h: "Organização profissional",
    p: "Acervo entregue por tema com nomeação padronizada, versões em alta e para web e guia de uso para a equipe de marketing.",
  },
  {
    h: "Licença corporativa clara",
    p: "Uso em site, redes, propostas e materiais da empresa incluído no contrato; mídia paga e campanhas de grande alcance combinados no briefing.",
  },
];

export const Route = createFileRoute("/banco-de-imagens-corporativas")({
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
              name: "Banco de imagens corporativas em São Paulo",
              serviceType: "Biblioteca visual institucional para empresas",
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
                  name: "Banco de imagens corporativas",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: BancoDeImagensCorporativas,
});

function BancoDeImagensCorporativas() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Banco de imagens corporativas" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Banco de imagens corporativas em São Paulo"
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
            Acervo institucional
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Banco de imagens corporativas para empresas
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            A biblioteca visual que abastece site, LinkedIn, propostas e campanhas por anos —
            produzida uma vez, usada para sempre.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, nossa empresa precisa de um banco de imagens. Estrutura: ")}`}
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
              Ver banco de imagens para empresas
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip photos={SERVICE_PHOTO_STRIPS["/banco-de-imagens-corporativas/"] ?? []} />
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
        <h2 className="font-display text-2xl font-semibold md:text-4xl">
          O que o banco de imagens resolve
        </h2>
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
        message="Olá Alexandre, nossa empresa em São Paulo precisa de um banco de imagens corporativas. Estrutura e necessidade: "
        title="Orçamento para banco de imagens"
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
            Perguntas frequentes sobre banco de imagens
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

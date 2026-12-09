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

const URL_PATH = "/fotografia-para-consultorias/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotografia para Consultorias e Auditorias em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Fotografia profissional para consultorias, auditorias e assessorias em São Paulo: retratos de sócios e consultores, equipe, escritório e imagens para propostas comerciais e site institucional.";

const HERO_CATEGORY = "retrato-corporativo";
const GALLERY_SLUGS = [
  "retrato-corporativo",
  "fotografia-corporativa-em-sao-paulo",
  "banco-de-imagens-para-empresas",
];

const pageFaqs: Faq[] = [
  {
    q: "Que imagens uma consultoria precisa?",
    a: "O conjunto básico: retratos de sócios e consultores sênior para o site e o LinkedIn, foto da equipe completa, imagens do escritório e da rotina de trabalho, e um banco de imagens para propostas, apresentações e publicações. Com esse acervo, toda proposta comercial sai com identidade profissional.",
  },
  {
    q: "Os retratos dos consultores ficam padronizados?",
    a: "Sim. Definimos fundo, iluminação e enquadramento únicos para a equipe inteira — inclusive para profissionais fotografados em dias diferentes. O resultado é um site e um LinkedIn da empresa com padrão visual consistente, que transmite organização e credibilidade.",
  },
  {
    q: "Vocês fotografam equipes pequenas, de 3 a 10 pessoas?",
    a: "Sim, é o formato mais comum entre consultorias: sessão de até 10 pessoas entre R$ 2.400 e R$ 3.200, com estúdio móvel montado no escritório ou em estúdio próprio na Alameda Santos. Cada pessoa recebe retrato individual e a equipe ganha fotos de grupo.",
  },
  {
    q: "As imagens podem ser usadas em propostas comerciais?",
    a: "Sim, a cessão de uso corporativo está no contrato: site, LinkedIn, propostas, apresentações e materiais comerciais. Para uso em mídia paga ou campanha de grande alcance, combinamos a licença no briefing.",
  },
  {
    q: "Qual o investimento para uma sessão de consultoria?",
    a: "Sessões de equipe de até 10 pessoas entre R$ 2.400 e R$ 3.200; projetos com equipe maior, ambientes e banco de imagens completo têm proposta fechada por briefing. Envie o tamanho da equipe e o escopo pelo WhatsApp para orçamento em até 1 dia útil.",
  },
];

const ANSWER_BLOCK =
  "Fotografia para consultorias é o conjunto de imagens que sustenta a credibilidade de uma assessoria: retratos padronizados de sócios e consultores, foto da equipe, escritório e rotina — prontas para site, LinkedIn e propostas comerciais. Atendemos consultorias e auditorias em São Paulo há 35 anos.";

const blocos = [
  {
    h: "Retratos de sócios e consultores",
    p: "O retrato que fecha contrato: presença, autoridade e naturalidade, com direção individual de pose para cada profissional sênior.",
  },
  {
    h: "Equipe com padrão único",
    p: "Fundo, luz e enquadramento consistentes para todos — inclusive em sessões de reposição meses depois, sem que ninguém perceba a diferença.",
  },
  {
    h: "Escritório e ambientes",
    p: "Recepção, salas de reunião e o dia a dia do escritório registrados para o site institucional e os perfis da empresa.",
  },
  {
    h: "Banco de imagens comercial",
    p: "Um acervo organizado para propostas e apresentações: a equipe em ação, reuniões e detalhes que ilustram o método de trabalho.",
  },
  {
    h: "Padrão entre novos sócios",
    p: "Protocolo de retrato documentado: quando a consultoria contrata, o novo sócio é fotografado no mesmo padrão — o acervo nunca mistura estilos.",
  },
  {
    h: "Entrega organizada",
    p: "Arquivos nomeados por pessoa, versões em alta e para web, com tratamento profissional em todas as imagens.",
  },
];

export const Route = createFileRoute("/fotografia-para-consultorias")({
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
              name: "Fotografia para consultorias e auditorias em São Paulo",
              serviceType: "Retratos e banco de imagens para consultorias",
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
                  name: "Fotografia para consultorias",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografiaParaConsultorias,
});

function FotografiaParaConsultorias() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotografia para consultorias" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Retrato de consultor sênior em São Paulo"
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
            Serviços profissionais
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotografia para consultorias e auditorias
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Sócios, consultores e equipe com padrão visual único — o acervo que sustenta site,
            LinkedIn e propostas comerciais.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, sou de uma consultoria e preciso de fotografia da equipe. Número de pessoas: ")}`}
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
              Ver galeria de retratos
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip photos={SERVICE_PHOTO_STRIPS["/fotografia-para-consultorias/"] ?? []} />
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
        message="Olá Alexandre, sou de uma consultoria em São Paulo e preciso de retratos da equipe. Pessoas: "
        title="Orçamento para consultoria"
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
            Perguntas frequentes sobre fotografia para consultorias
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

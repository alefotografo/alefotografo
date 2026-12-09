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

const URL_PATH = "/fotografia-para-faculdades-e-escolas/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotografia para Faculdades e Escolas em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Fotografia institucional para faculdades, escolas e universidades em São Paulo: campi, salas de aula, laboratórios, professores, alunos e eventos acadêmicos — banco de imagens para matrículas e comunicação.";

const HERO_CATEGORY = "banco-de-imagens-para-escolas";
const GALLERY_SLUGS = [
  "banco-de-imagens-para-escolas",
  "banco-de-imagens-para-empresas",
  "fotografia-institucional-em-saopaulo",
];

const pageFaqs: Faq[] = [
  {
    q: "Para que uma instituição de ensino usa fotografia profissional?",
    a: "Para captação de alunos: site, provas sociais em campanhas de matrícula, mídias sociais e feiras de profissões. Também para eventos acadêmicos, formaturas, aulas inaugurais e o acervo histórico da instituição — imagens reais superam bancos de fotos genéricos na hora de convencer a família.",
  },
  {
    q: "Vocês fotografam alunos em sala de aula?",
    a: "Sim, com autorização da instituição e cuidado para não interromper a aula: luz disponível, posição discreta e momentos naturais — professor explicando, alunos praticando, interação real. Também produzimos cenas semi-dirigidas quando a campanha pede estética mais controlada.",
  },
  {
    q: "Como funciona um banco de imagens de uma faculdade?",
    a: "São um ou mais dias de produção percorrendo campi, laboratórios, bibliotecas e atividades: cada ambiente e curso é retratado em uso real. O acervo é entregue organizado por tema (ensino, infraestrutura, pessoas, eventos) com licença de uso institucional ampla.",
  },
  {
    q: "Atendem eventos acadêmicos como formaturas e semanas de curso?",
    a: "Sim. Cobrimos formaturas, aulas inaugurais, semanas acadêmicas, competições estudantis e cerimônias de premiação — foto e vídeo, com entrega rápida para as redes da instituição.",
  },
  {
    q: "Qual o investimento para fotografar uma instituição de ensino?",
    a: "Projetos de banco de imagens institucionais são fechados por briefing: número de campi, ambientes e prazo de entrega definem o valor. Eventos seguem a faixa de eventos corporativos (a partir de R$ 3.500 para 4 horas). Envie a estrutura pelo WhatsApp para proposta fechada.",
  },
];

const ANSWER_BLOCK =
  "Fotografia para faculdades e escolas é a produção do acervo institucional de uma instituição de ensino: campi, salas, laboratórios, professores e alunos em atividade, mais a cobertura de eventos acadêmicos — imagens reais que alimentam captação de alunos e comunicação. Atendemos instituições em São Paulo e Grande SP.";

const blocos = [
  {
    h: "Captação de alunos",
    p: "Imagens reais de aulas, laboratórios e vida acadêmica para site e campanhas de matrícula — a prova social que a família procura ao escolher a instituição.",
  },
  {
    h: "Campi e infraestrutura",
    p: "Bibliotecas, laboratórios, quadras e espaços comuns fotografados em uso real, mostrando a estrutura em funcionamento, não vazia.",
  },
  {
    h: "Professores e corpo docente",
    p: "Retratos profissionais do corpo docente para o site e publicações acadêmicas — o rosto da instituição com padrão consistente.",
  },
  {
    h: "Alunos em atividade",
    p: "Aulas práticas, projetos, grupos de estudo e momentos de interação registrados com naturalidade e autorização.",
  },
  {
    h: "Eventos acadêmicos",
    p: "Formaturas, semanas de curso, competições e cerimônias com cobertura completa de foto e vídeo.",
  },
  {
    h: "Acervo organizado por tema",
    p: "Banco de imagens entregue estruturado por eixo (ensino, infraestrutura, pessoas, eventos) com licença institucional ampla.",
  },
];

export const Route = createFileRoute("/fotografia-para-faculdades-e-escolas")({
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
              name: "Fotografia para faculdades e escolas em São Paulo",
              serviceType: "Banco de imagens e eventos para instituições de ensino",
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
                  name: "Fotografia para faculdades e escolas",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografiaParaFaculdadesEEscolas,
});

function FotografiaParaFaculdadesEEscolas() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotografia para faculdades e escolas" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Fotografia institucional para faculdade em São Paulo"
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
            Educação
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotografia para faculdades e escolas
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Campi em uso real, professores, alunos e eventos acadêmicos — o acervo que convence
            novos alunos e documenta a instituição.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, sou de uma instituição de ensino e preciso de fotografia. Somos: ")}`}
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
              Ver banco de imagens para escolas
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip photos={SERVICE_PHOTO_STRIPS["/fotografia-para-faculdades-e-escolas/"] ?? []} />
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
        message="Olá Alexandre, sou de uma instituição de ensino em São Paulo e preciso de fotografia institucional. Estrutura e necessidade: "
        title="Orçamento para instituição de ensino"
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
            Perguntas frequentes sobre fotografia para instituições de ensino
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

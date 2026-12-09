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

const URL_PATH = "/fotografia-para-startups/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotografia para Startups em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Fotografia para startups e novos negócios em São Paulo: retratos da fundação, equipe, produto e cultura — o acervo que transforma uma apresentação de pitch em oportunidade de investimento.";

const HERO_CATEGORY = "fotografia-institucional-em-saopaulo";
const GALLERY_SLUGS = [
  "fotografia-institucional-em-saopaulo",
  "banco-de-imagens-para-empresas",
  "retrato-corporativo",
];

const pageFaqs: Faq[] = [
  {
    q: "O que uma startup ganha com fotografia profissional?",
    a: "Credibilidade em cada ponto de contato: pitch deck com retrato profissional dos fundadores, site com a equipe real, produto fotografado com qualidade e presença de mídia para rounds de investimento. Investidores e clientes corporativos julgam a seriedade do negócio pelas imagens.",
  },
  {
    q: "Vocês entendem o ritmo e o orçamento de uma startup?",
    a: "Sim. Trabalhamos com escopos modulares: um dia de produção resolve retratos dos fundadores, foto da equipe, escritório e produto — o pacote essencial de lançamento. Depois, o acervo cresce junto com a empresa, módulo a módulo.",
  },
  {
    q: "E quando a equipe dobra de tamanho em seis meses?",
    a: "O protocolo de padrão resolve: novos contratados são fotografados no mesmo estilo (fundo, luz, enquadramento) em sessões de reposição rápidas — o site nunca mistura estilos diferentes, por mais rápido que a startup cresça.",
  },
  {
    q: "Fotografam o produto (software, app, hardware)?",
    a: "Sim: telas com contexto de uso real, dispositivos em ambientes de trabalho e detalhes de interface para o site e o pitch — tecnologia mostrada em uso, não em mockup frio.",
  },
  {
    q: "Qual o investimento para uma startup?",
    a: "O pacote essencial de lançamento (fundadores, equipe, escritório e produto em um dia de produção) é fechado por briefing, com condições especiais para operações em estágio inicial. Envie o estágio e o escopo pelo WhatsApp.",
  },
];

const ANSWER_BLOCK =
  "Fotografia para startups é o acervo de lançamento e crescimento de um novo negócio: retratos dos fundadores, equipe, produto em uso e cultura — a imagem que dá credibilidade em pitch, site e mídia. Atendemos startups em São Paulo com escopos modulares que crescem com a empresa.";

const blocos = [
  {
    h: "Retratos dos fundadores",
    p: "O retrato que vai no pitch deck e na capa da matéria: fundadores com presença e autenticidade — o primeiro ativo de credibilidade da startup.",
  },
  {
    h: "Equipe e cultura",
    p: "A equipe real no escritório real: pessoas em trabalho, o ambiente e os rituais que definem a cultura — employer branding desde o dia um.",
  },
  {
    h: "Produto em uso",
    p: "Software, app ou hardware fotografados em contexto real de uso: telas, dispositivos e interação — tecnologia apresentada como solução, não como promessa.",
  },
  {
    h: "Presença de mídia",
    p: "Imagens de nível editorial para assessorias de imprensa, releases de rodadas de investimento e cobertura de eventos de ecossistema.",
  },
  {
    h: "Escopo modular",
    p: "O pacote essencial de lançamento em um dia; novos módulos (reposição de equipe, novos produtos, eventos) conforme a startup cresce.",
  },
  {
    h: "Padrão que escala",
    p: "Protocolo de retrato documentado: a equipe pode dobrar, o estilo permanece — o acervo cresce consistente com a marca.",
  },
];

export const Route = createFileRoute("/fotografia-para-startups")({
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
              name: "Fotografia para startups em São Paulo",
              serviceType: "Acervo de lançamento para novos negócios",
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
                  name: "Fotografia para startups",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografiaParaStartups,
});

function FotografiaParaStartups() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotografia para startups" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Fotografia para startup em São Paulo"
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
            Novos negócios
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotografia para startups
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Fundadores, equipe e produto com a credibilidade que investidor e cliente corporativo
            esperam — do pitch ao site.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, sou fundador(a) de uma startup e preciso de fotografia. Estágio e escopo: ")}`}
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
              Ver galeria institucional
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip photos={SERVICE_PHOTO_STRIPS["/fotografia-para-startups/"] ?? []} />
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
        message="Olá Alexandre, sou de uma startup em São Paulo e preciso de fotografia. Estágio e o que precisamos: "
        title="Orçamento para startup"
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
            Perguntas frequentes sobre fotografia para startups
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

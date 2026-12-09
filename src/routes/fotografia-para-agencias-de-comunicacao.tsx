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

const URL_PATH = "/fotografia-para-agencias-de-comunicacao/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotografia para Agências de Comunicação em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Fotografia e vídeo white label para agências de comunicação em São Paulo: produção silenciosa, padrão editorial e entrega no prazo da campanha — o braço de produção que a agência apresenta como seu.";

const HERO_CATEGORY = "banco-de-imagens-para-empresas";
const GALLERY_SLUGS = [
  "banco-de-imagens-para-empresas",
  "eventos-corporativos",
  "fotografia-institucional-em-saopaulo",
];

const pageFaqs: Faq[] = [
  {
    q: "Como funciona a parceria com agências de comunicação?",
    a: "Como produção white label: nós fotografamos e filmamos, a agência direciona a campanha e apresenta o resultado ao cliente final. Trabalhamos com briefing da agência, direção combinada e sigilo profissional — o cliente nunca precisa saber que existimos.",
  },
  {
    q: "Vocês atendem ao prazo da campanha?",
    a: "Sim, o prazo é parte do briefing: entregamos tratamento de imagem incluído e prazos combinados por escrito. Campanhas com data de veiculação fixa têm prioridade logística — a produção nunca é o gargalo da campanha.",
  },
  {
    q: "Que tipo de produção uma agência costuma terceirizar?",
    a: "Retratos e ensaios corporativos, bancos de imagens institucionais, cobertura de eventos de clientes, gastronomia e produto, industrial e aéreo — basicamente qualquer frente de foto e vídeo que a agência não tenha equipe própria para cobrir.",
  },
  {
    q: "O padrão visual do cliente é respeitado?",
    a: "Integralmente: recebemos guias de marca, referências de estilo e direção de arte da campanha e executamos dentro deles — ou criamos o padrão, quando a campanha nasce com a gente.",
  },
  {
    q: "Qual o investimento para agências?",
    a: "Trabalhamos com tabela de parceria para produções recorrentes e projetos fechados por briefing. Envie o escopo da campanha pelo WhatsApp para proposta em até 1 dia útil — com condições de parceria.",
  },
];

const ANSWER_BLOCK =
  "Fotografia para agências de comunicação é produção white label de foto e vídeo: executamos o briefing da campanha com padrão editorial, no prazo da veiculação e com sigilo profissional — o braço de produção que a agência apresenta como seu. Atendemos agências em São Paulo com tabela de parceria.";

const blocos = [
  {
    h: "White label completo",
    p: "Produção executada sob a marca da agência: do briefing à entrega final, sem exposição ao cliente final — parceria de verdade.",
  },
  {
    h: "Briefing disciplinado",
    p: "Leitura criteriosa do briefing, alinhamento de referências e direção de arte antes do dia de produção — a campanha sai como foi aprovada.",
  },
  {
    h: "Prazo de campanha",
    p: "Datas de veiculação fixas recebem prioridade logística: tratamento incluído e entrega combinada por escrito.",
  },
  {
    h: "Qualquer frente de produção",
    p: "Retrato, institucional, eventos, gastronomia, produto, industrial e aéreo — uma equipe para todas as demandas da carteira.",
  },
  {
    h: "Padrão do cliente respeitado",
    p: "Guias de marca, estilo e direção de arte do cliente final seguidos à risca — ou criados, quando a campanha nasce com a gente.",
  },
  {
    h: "Tabela de parceria",
    p: "Condições especiais para produções recorrentes: a agência margem seu custo de produção e escala a operação sem equipe fixa.",
  },
];

export const Route = createFileRoute("/fotografia-para-agencias-de-comunicacao")({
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
              name: "Fotografia para agências de comunicação em São Paulo",
              serviceType: "Produção white label de foto e vídeo",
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
                  name: "Fotografia para agências",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografiaParaAgenciasDeComunicacao,
});

function FotografiaParaAgenciasDeComunicacao() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotografia para agências" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Produção fotográfica para agência de comunicação em São Paulo"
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
            Parcerias B2B
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotografia para agências de comunicação
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Produção white label com padrão editorial e prazo de campanha: o braço de produção que a
            sua agência apresenta como seu.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, sou de uma agência e preciso de produção fotográfica. Campanha: ")}`}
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
              Ver galeria de produções
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip
          photos={SERVICE_PHOTO_STRIPS["/fotografia-para-agencias-de-comunicacao/"] ?? []}
        />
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
          Como funciona a parceria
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
        message="Olá Alexandre, sou de uma agência de comunicação e preciso de produção fotográfica. Campanha e prazo: "
        title="Orçamento para agência"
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
            Perguntas frequentes para agências
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

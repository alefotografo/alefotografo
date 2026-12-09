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

const URL_PATH = "/fotografia-de-estandes-e-stands/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotografia de Estandes e Stands em Feiras | Alê Fotógrafo SP";
const DESCRIPTION =
  "Fotografia profissional de estandes e stands em feiras de negócios em São Paulo: o estande como vitrine, visitantes qualificados, demonstrações, palestras e parcerias — foto e vídeo para relatórios e marketing pós-evento.";

const HERO_CATEGORY = "fotografo-de-feira-de-negocios";
const GALLERY_SLUGS = ["fotografo-de-feira-de-negocios", "eventos-corporativos", "fotos-aereas"];

const pageFaqs: Faq[] = [
  {
    q: "O que fotografamos no seu estande?",
    a: "O estande montado e em operação, a equipe recebendo visitantes, demonstrações de produto, reuniões comerciais acontecendo, palestras e apresentações, e os detalhes de branding que a montagem levou semanas para produzir. O objetivo é transformar três dias de feira em ativos de marketing utilizáveis o ano inteiro.",
  },
  {
    q: "Como funciona a cobertura de estande em feira?",
    a: "Antes do evento, alinhamos o mapa do estande, os horários de pico, as apresentações e os expositores-chave. Durante a feira, o fotógrafo circula pelo estande e pelo corredor captando imagens com e sem pessoas identificadas, e as melhores fotos podem ser enviadas ainda durante o evento para as redes da empresa.",
  },
  {
    q: "As fotos do estande servem para quê depois da feira?",
    a: "Para relatório de resultados para diretoria e patrocinadores, portfólio da montadora do estande, material de patrocínio para a próxima edição, imprensa e mídias sociais, e prova visual para futuros expositores. Estande bem fotografado vende o próprio estande.",
  },
  {
    q: "Vocês fotografam montagem e desmontagem do estande?",
    a: "Sim, com agenda combinada: a montagem documentada mostra a logística e o trabalho da equipe, e é material valioso para a montadora. A cobertura pode incluir ainda imagens aéreas do estande no contexto do pavilhão, quando o regulamento da feira permite.",
  },
  {
    q: "Quanto custa a fotografia de estande em feira?",
    a: "Coberturas de feira em São Paulo variam entre R$ 2.900 e R$ 7.400 por diária, conforme tamanho da equipe, duração, entrega em tempo real e inclusão de vídeo ou drone. Envie as datas, o pavilhão e o tamanho do estande pelo WhatsApp para receber orçamento fechado em até 1 dia útil.",
  },
];

const ANSWER_BLOCK =
  "Fotografia de estandes é a cobertura profissional do seu stand em feiras de negócios: o estande em operação, visitantes qualificados, demonstrações, palestras e reuniões — material que comprova resultado para diretoria e alimenta marketing o ano inteiro. Atendemos os principais pavilhões de feiras em São Paulo.";

const blocos = [
  {
    h: "O estande como vitrine",
    p: "Registro completo da arquitetura do stand, iluminação, materiais de branding e produtos expostos — a versão fotográfica do investimento que sua empresa fez na feira.",
  },
  {
    h: "Visitantes e relacionamento",
    p: "Imagens do corpo técnico recebendo, demonstrando e fechando negócios no estande, com autorização quando necessária — prova viva do movimento qualificado.",
  },
  {
    h: "Palestras e apresentações",
    p: "Cobertura de talks, lançamentos e cerimônias no estande ou no auditório da feira, com entrega rápida para imprensa e redes sociais durante o evento.",
  },
  {
    h: "Montagem e bastidores",
    p: "Documentação da logística de montagem para a montadora do estande e para o portfólio de capacidade da sua equipe — antes e depois da feira.",
  },
  {
    h: "Entrega durante o evento",
    p: "Seleção das melhores imagens enviada ainda na feira para alimentar as redes da empresa e a cobertura jornalística em tempo real.",
  },
  {
    h: "Vídeo e imagens aéreas",
    p: "Vídeo de cobertura, depoimentos de visitantes e imagens aéreas do estande no contexto do pavilhão, quando o regulamento permite — produção completa foto + vídeo.",
  },
];

export const Route = createFileRoute("/fotografia-de-estandes-e-stands")({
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
              name: "Fotografia de estandes e stands em feiras em São Paulo",
              serviceType: "Cobertura fotográfica de estandes em feiras de negócios",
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
                  name: "Fotografia de estandes e stands",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: EstandesEStandsPage,
});

function EstandesEStandsPage() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotografia de estandes e stands" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Fotografia de estandes e stands em feiras de negócios em São Paulo"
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
            Feiras e negócios
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotografia de estandes e stands em feiras
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Seu estande fotografado como vitrine: a equipe em ação, as demonstrações, as palestras e
            o movimento qualificado — entregue ainda durante o evento.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, vou expor em feira em São Paulo e preciso de fotografia do estande. Pode orçar?")}`}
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
              Ver galeria de feiras
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip photos={SERVICE_PHOTO_STRIPS["/fotografia-de-estandes-e-stands/"] ?? []} />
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
        <h2 className="font-display text-2xl font-semibold md:text-4xl">O que cobrimos</h2>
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
        message="Olá Alexandre, vou expor em feira em São Paulo e preciso de fotografia profissional do estande. Meu evento: "
        title="Orçamento para fotografia de estande"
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
            Perguntas frequentes sobre fotografia de estandes
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

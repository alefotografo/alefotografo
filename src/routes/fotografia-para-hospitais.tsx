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

const URL_PATH = "/fotografia-para-hospitais/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotografia para Hospitais e Saúde em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Fotografia institucional para hospitais, clínicas e operadoras de saúde em São Paulo: infraestrutura, equipes médicas, atendimento e tecnologia — imagens que transmitem confiança para pacientes e parceiros.";

const HERO_CATEGORY = "fotos-para-clinicas-medicas";
const GALLERY_SLUGS = [
  "fotos-para-clinicas-medicas",
  "fotos-profissionais-para-medicos",
  "fotografia-industrial",
];

const pageFaqs: Faq[] = [
  {
    q: "Por que um hospital precisa de fotografia profissional?",
    a: "Porque a escolha de um hospital é uma decisão de confiança: o paciente e a família avaliam o site e as redes antes de decidir. Imagens de infraestrutura real, equipes em atendimento e tecnologia instalada transmitem seriedade e cuidado — selfies e bancos de imagem genéricos transmitem o contrário.",
  },
  {
    q: "Vocês fotografam dentro de áreas assistenciais?",
    a: "Sim, com protocolo: combinamos com o marketing do hospital os setores liberados, os momentos permitidos e as regras de privacidade — nenhum paciente é fotografado sem autorização. Centros cirúrgicos e UTI dependem de liberação e cenários sem pacientes.",
  },
  {
    q: "Como fotografar equipes médicas sem atrapalhar o atendimento?",
    a: "O trabalho é planejado com o hospital: janelas de menor movimento, posições discretas e luz disponível sempre que possível. As cenas de atendimento podem ser semi-dirigidas com equipe voluntária, mantendo o realismo sem invadir o cuidado.",
  },
  {
    q: "Retratos de médicos também estão no escopo?",
    a: "Sim, e é um dos entregáveis mais usados: retratos padronizados de médicos e diretores para o site (quadro de médicos), perfis e publicações — no mesmo padrão visual das clínicas e laboratórios.",
  },
  {
    q: "Qual o investimento para fotografar um hospital?",
    a: "Depende da extensão do projeto: banco de imagens de infraestrutura e equipes, cobertura de eventos (inaugurações, simpósios) e retratos do corpo clínico têm escopos diferentes. Envie o briefing pelo WhatsApp e receba proposta fechada em até 1 dia útil.",
  },
];

const ANSWER_BLOCK =
  "Fotografia para hospitais é a produção do acervo institucional de saúde: infraestrutura, equipes em atendimento, tecnologia e retratos do corpo clínico — imagens que constroem a confiança do paciente e dos parceiros. Atendemos hospitais, clínicas e operadoras em São Paulo, com protocolo de privacidade.";

const blocos = [
  {
    h: "Infraestrutura e tecnologia",
    p: "Centros de diagnóstico, equipamentos, quartos e unidades de cuidado fotografados com estética limpa e precisa — a estrutura como argumento de escolha.",
  },
  {
    h: "Equipes em atendimento",
    p: "Médicos, enfermagem e apoio em situações reais ou semi-dirigidas, com respeito total ao paciente e ao fluxo assistencial.",
  },
  {
    h: "Retratos do corpo clínico",
    p: "Quadro de médicos padronizado para o site: fundo e luz consistentes, direção de pose para transmissão de confiança técnica e acolhimento.",
  },
  {
    h: "Protocolo de privacidade",
    p: "Nenhum paciente identificável sem autorização formal; combinamos setores, horários e regras com o jurídico e o marketing antes do dia de produção.",
  },
  {
    h: "Eventos de saúde",
    p: "Inaugurações, simpósios, jornadas científicas e campanhas internas com cobertura completa de foto e vídeo.",
  },
  {
    h: "Acervo para captação e OPME",
    p: "Banco de imagens amplo para site, campanhas de captação, materiais para convênios e comunicação institucional contínua.",
  },
];

export const Route = createFileRoute("/fotografia-para-hospitais")({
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
              name: "Fotografia para hospitais e saúde em São Paulo",
              serviceType: "Acervo institucional para hospitais e clínicas",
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
                  name: "Fotografia para hospitais",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografiaParaHospitais,
});

function FotografiaParaHospitais() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotografia para hospitais" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Fotografia institucional para hospital em São Paulo"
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
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-ember">Saúde</p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotografia para hospitais e saúde
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Infraestrutura, equipes e tecnologia registradas com protocolo de privacidade — a imagem
            que constrói confiança no paciente.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, sou do marketing de um hospital/clínica e preciso de fotografia. Estrutura: ")}`}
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
              Ver galeria de clínicas
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip photos={SERVICE_PHOTO_STRIPS["/fotografia-para-hospitais/"] ?? []} />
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
        message="Olá Alexandre, sou do marketing de um hospital em São Paulo e preciso de fotografia institucional. O que precisamos: "
        title="Orçamento para hospital"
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
            Perguntas frequentes sobre fotografia para hospitais
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

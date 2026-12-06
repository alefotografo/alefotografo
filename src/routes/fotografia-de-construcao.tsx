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

const URL_PATH = "/fotografia-de-construcao/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotografia de Construção Civil e Obras em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Acompanhamento fotográfico de obras e construção civil em São Paulo: registro de etapas, método construtivo, infraestrutura e imagens aéreas para construtoras, incorporadoras e engenharias.";

const HERO_CATEGORY = "fotografia-industrial";
const GALLERY_SLUGS = ["fotografia-industrial", "fotos-aereas", "empreendimentos-imobiliarios"];

const pageFaqs: Faq[] = [
  {
    q: "Como funciona o acompanhamento fotográfico de obra?",
    a: "São visitas programadas (mensal, quinzenal ou por marco de etapa) para registrar o avanço da construção: estrutura, método construtivo, equipes, equipamentos e condição do canteiro. Cada visita gera uma série datada, organizada por data e etapa, entregue em até 3 dias úteis.",
  },
  {
    q: "Para que serve o registro fotográfico de obra?",
    a: "Para prestação de contas a investidores e clientes, documentação técnica, marketing de lançamento, registros para perícias e memoriais de construção. A série cronológica mostra a evolução do empreendimento de forma comprovável.",
  },
  {
    q: "Vocês fotografam o empreendimento pronto também?",
    a: "Sim. Ao final da obra, fotografamos fachadas, áreas comuns, unidades e detalhes para o portfólio da construtora, materiais de vendas do próximo empreendimento e arquivo institucional — com imagens aéreas, quando contratadas.",
  },
  {
    q: "Quanto custa o acompanhamento de obra?",
    a: "Depende da frequência das visitas, da duração total da obra, do tamanho do canteiro e da inclusão de imagens aéreas. Contratos de acompanhamento contínuo têm valor mensal fechado. Envie o endereço, a fase da obra e a frequência desejada pelo WhatsApp para receber o orçamento em até 1 dia útil.",
  },
];

const ANSWER_BLOCK =
  "Fotografia de construção civil é o acompanhamento visual de obras: séries datadas de etapas, método construtivo, infraestrutura e canteiro, além do registro final do empreendimento entregue. Atendemos construtoras, incorporadoras e equipes de engenharia em São Paulo e região.";

const blocos = [
  {
    h: "Séries cronológicas de etapas",
    p: "Visitas com data e marco de etapa registrados: fundação, estrutura, vedação, instalações, acabamento e entrega — uma linha do tempo visual comprovável da obra.",
  },
  {
    h: "Método construtivo e detalhes técnicos",
    p: "Registro de tecnologias construtivas, estruturas especiais, elementos de engenharia e soluções técnicas que compõem o portfólio de capacidade da construtora.",
  },
  {
    h: "Canteiro e equipes",
    p: "Documentação das condições do canteiro, logística de obra, equipes em atividade e máquinas em operação — material para relatórios, prestação de contas e segurança do trabalho.",
  },
  {
    h: "Imagens aéreas de acompanhamento",
    p: "Séries aéreas com drone da implantação e do avanço físico do empreendimento — a visão que investidores e diretorias usam para acompanhar o ativo.",
  },
  {
    h: "Empreendimento entregue",
    p: "Fachadas, áreas comuns, unidades decoradas e detalhes de acabamento fotografados na entrega das chaves para portfólio, marketing e arquivo institucional.",
  },
  {
    h: "Organização e entrega",
    p: "Acervo estruturado por data e etapa, com arquivos em alta resolução e versões otimizadas para relatórios, apresentações e publicações.",
  },
];

export const Route = createFileRoute("/fotografia-de-construcao")({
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
              name: "Fotografia de construção civil e obras em São Paulo",
              serviceType: "Acompanhamento fotográfico de obras e construção civil",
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
                  name: "Fotografia de construção",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografiaDeConstrucaoPage,
});

function FotografiaDeConstrucaoPage() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotografia de construção" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Fotografia de obras e construção civil em São Paulo"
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
            Construção e engenharia
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotografia de construção civil e obras em São Paulo
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Acompanhamento datado de etapas, método construtivo e canteiro, mais o registro do
            empreendimento entregue — para construtoras, incorporadoras e equipes de engenharia.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, preciso de acompanhamento fotográfico de obra. Pode orçar?")}`}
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
              Ver galeria industrial
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip photos={SERVICE_PHOTO_STRIPS["/fotografia-de-construcao/"] ?? []} />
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
        <h2 className="font-display text-2xl font-semibold md:text-4xl">O que documentamos</h2>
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
        message="Olá Alexandre, preciso de acompanhamento fotográfico de obra em São Paulo. Pode me enviar um orçamento?"
        title="Orçamento para acompanhamento de obra"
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
            Perguntas frequentes sobre fotografia de obras
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

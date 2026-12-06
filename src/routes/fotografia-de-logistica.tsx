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

const URL_PATH = "/fotografia-de-logistica/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotografia de Logística e Centros de Distribuição em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Fotografia de logística em São Paulo: centros de distribuição, armazéns, frotas, movimentação de cargas e equipes em operação — imagens que demonstram escala e organização para marketing B2B.";

const HERO_CATEGORY = "fotografia-de-logistica";
const GALLERY_SLUGS = ["fotografia-de-logistica", "banco-de-imagens-para-empresas", "fotos-aereas"];

const pageFaqs: Faq[] = [
  {
    q: "O que inclui um ensaio fotográfico de logística?",
    a: "Registro de centros de distribuição, armazéns, docas, frotas, movimentação de cargas e equipes em atividade. O material demonstra a capacidade operacional da empresa para site, apresentações comerciais e propostas.",
  },
  {
    q: "Vocês fotografam a operação sem interromper o trabalho?",
    a: "Sim. O cronograma é montado com o time de operações: captamos a rotina real sem parar linhas, com fotógrafo acompanhado do responsável pelo setor e respeitando áreas de restrição e normas de segurança.",
  },
  {
    q: "É possível incluir fotos aéreas do centro de distribuição?",
    a: "Sim. Imagens aéreas de implantação, pátio, docas e frota podem ser incluídas no projeto, sujeitas às autorizações do local. As aéreas mostram a dimensão da operação de forma que nenhuma foto do solo consegue.",
  },
  {
    q: "Quanto custa fotografia de logística em São Paulo?",
    a: "Depende do número de unidades, da área a ser fotografada, das condições de acesso e da necessidade de imagens aéreas. Envie o endereço e o escopo pelo WhatsApp e receba o valor em até 1 dia útil.",
  },
];

const ANSWER_BLOCK =
  "Fotografia de logística é o registro profissional de centros de distribuição, armazéns, frotas e equipes em operação, com captação que não interrompe a rotina. Atendemos operadores logísticos em São Paulo e região, com cases publicados e entrega tratada em até 3 dias úteis.";

const blocos = [
  {
    h: "Centros de distribuição",
    p: "Armazéns, docas, endereçamento, separação e expedição fotografados com organização visual que transmite controle e escala para clientes e prospects.",
  },
  {
    h: "Frotas e última milha",
    p: "Caminhões, vans e entregadores urbanos em operação — a cadeia completa documentada para apresentações comerciais e materiais de contratação.",
  },
  {
    h: "Equipes em operação",
    p: "Colaboradores em movimento real: conferência, paletiização, movimentação de cargas e conferência de expedição, com segurança e naturalidade.",
  },
  {
    h: "Imagens aéreas",
    p: "Implantação, pátio, fluxo de caminhões e dimensão do galpão vistos de cima — a prova visual de escala que fecha propostas.",
  },
  {
    h: "Vídeo institucional",
    p: "Produção de vídeo da operação logística com depoimentos e imagens aéreas — cases publicados de operadores logísticos em São Paulo.",
  },
  {
    h: "Banco de imagens contínuo",
    p: "Acervo atualizado por unidade e temporada para alimentar site, LinkedIn, propostas e relatórios institucionais durante todo o ano.",
  },
];

export const Route = createFileRoute("/fotografia-de-logistica")({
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
              name: "Fotografia de logística e centros de distribuição em São Paulo",
              serviceType: "Fotografia logística, armazéns, frotas e operações",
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
                  name: "Fotografia de logística",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografiaDeLogisticaPage,
});

function FotografiaDeLogisticaPage() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotografia de logística" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Fotografia de logística em São Paulo"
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
            Logística e distribuição
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotografia de logística e centros de distribuição em São Paulo
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Armazéns, frotas, cargas e equipes em operação documentados sem parar a rotina — para
            operadores logísticos que precisam mostrar escala, organização e confiança.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, preciso de fotografia de logística. Pode orçar?")}`}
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
              Ver galeria de logística
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip photos={SERVICE_PHOTO_STRIPS[URL_PATH] ?? []} />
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
        message="Olá Alexandre, preciso de fotografia de logística em São Paulo. Pode me enviar um orçamento?"
        title="Orçamento para fotografia de logística"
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
            Perguntas frequentes sobre fotografia de logística
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

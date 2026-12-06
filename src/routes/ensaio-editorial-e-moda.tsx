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

const URL_PATH = "/ensaio-editorial-e-moda/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Ensaio Editorial e Fotografia de Moda em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Ensaios editoriais e fotografia de moda em São Paulo: retratos autorais, editorial para marcas, ensaios femininos e masculinos com direção de pose, luz e produção para campanhas e redes.";

const HERO_CATEGORY = "ensaio-feminino";
const GALLERY_SLUGS = [
  "ensaio-feminino",
  "fotografo-de-retratos-corporativos",
  "ensaio-fotografico-para-redes-sociais",
];

const pageFaqs: Faq[] = [
  {
    q: "Qual a diferença entre ensaio editorial e retrato corporativo?",
    a: "O retrato corporativo tem objetivo institucional — LinkedIn, site, imprensa. O ensaio editorial é autoral e narrativo: constrói uma estética e uma história em torno da pessoa ou da marca, para campanhas, editoriais, portfólio de modelo ou conteúdo de marca pessoal.",
  },
  {
    q: "Vocês fazem ensaio de moda para marcas e coleções?",
    a: "Sim. Fotografamos coleções, catálogos, campanhas e lookbooks com direção de luz, enquadramento e produção de cena — em estúdio, na Alameda Santos 1165, ou em locação externa combinada no briefing.",
  },
  {
    q: "O ensaio pode ser na minha empresa ou em locação?",
    a: "Pode. Trabalhamos no estúdio, no ambiente da marca ou em locações externas (ruas, parques, edifícios, espaços industriais). A locação é escolhida junto com o cliente para contar a história certa.",
  },
  {
    q: "Quanto custa um ensaio editorial em São Paulo?",
    a: "Depende da duração, da locação, da produção (figurino, maquiagem, assistente) e da quantidade de fotos tratadas. Envie a referência do estilo que você imagina pelo WhatsApp e receba o valor em até 1 dia útil.",
  },
];

const ANSWER_BLOCK =
  "Ensaio editorial e fotografia de moda constroem uma estética autoral em torno de pessoas e marcas: retratos narrativos, coleções, catálogos e campanhas com direção completa de luz, pose e produção. Atendemos em estúdio na Alameda Santos ou em locação, em São Paulo.";

const blocos = [
  {
    h: "Editorial autoral",
    p: "Ensaios narrativos que tratam a pessoa como protagonista de uma história: luz dramática ou natural, cenários com identidade e direção de expressão para resultados com assinatura.",
  },
  {
    h: "Moda e coleções",
    p: "Coleções, catálogos e campanhas fotografadas com atenção a caimento, textura e acabamento das peças — para marcas que precisam de imagem com nível publicitário.",
  },
  {
    h: "Ensaios femininos e masculinos",
    p: "Ensaios individuais com direção leve e profissional: do retrato clássico ao editorial contemporâneo, com conforto e naturalidade em todo o processo.",
  },
  {
    h: "Marca pessoal",
    p: "Conjuntos de imagens para quem vive de autoridade: palestrantes, consultores, executivos e criadores que precisam de um banco editorial para redes e mídia.",
  },
  {
    h: "Produção completa",
    p: "Direção de pose e expressão, indicação de figurino, parcerias com maquiadores e assistentes de produção conforme o escopo — você chega e fotografa.",
  },
  {
    h: "Tratamento autoral",
    p: "Cada foto escolhida passa por tratamento individual de cor, pele e composição — o acabamento que separa um ensaio profissional de um ensaio amador.",
  },
];

export const Route = createFileRoute("/ensaio-editorial-e-moda")({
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
              name: "Ensaio editorial e fotografia de moda em São Paulo",
              serviceType: "Ensaio editorial, fotografia de moda e coleções",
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
                  name: "Ensaio editorial e moda",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: EnsaioEditorialEModaPage,
});

function EnsaioEditorialEModaPage() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Ensaio editorial e moda" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Ensaio editorial e fotografia de moda em São Paulo"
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
            Editorial e moda
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Ensaio editorial e fotografia de moda em São Paulo
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Retratos autorais, coleções e campanhas com direção completa de luz, pose e produção —
            para pessoas e marcas que precisam de imagem com assinatura.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, preciso de um ensaio editorial/de moda. Pode orçar?")}`}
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
              Ver ensaios publicados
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
        message="Olá Alexandre, quero um ensaio editorial/de moda. Pode me enviar um orçamento?"
        title="Orçamento para ensaio editorial"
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
            Perguntas frequentes sobre ensaio editorial e moda
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

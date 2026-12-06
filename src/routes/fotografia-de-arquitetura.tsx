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

const URL_PATH = "/fotografia-de-arquitetura/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotografia de Arquitetura e Interiores em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Fotografia de arquitetura, interiores e empreendimentos em São Paulo: fachadas, ambientes corporativos, obras e imagens aéreas para incorporadoras, construtoras, arquitetos e empresas.";

const HERO_CATEGORY = "fotografo-de-arquitetura-e-interiores";
const GALLERY_SLUGS = [
  "fotografo-de-arquitetura-e-interiores",
  "empreendimentos-imobiliarios",
  "fotos-aereas",
];

const pageFaqs: Faq[] = [
  {
    q: "O que inclui um ensaio de arquitetura e interiores?",
    a: "Registro de fachadas, halls, áreas comuns, escritórios, showrooms e ambientes decorados, com correção de perspectiva, linhas verticais fiéis e iluminação equilibrada. Quando contratado, inclui também imagens aéreas do empreendimento e detalhes construtivos para portfólio técnico.",
  },
  {
    q: "Vocês fotografam obra em andamento?",
    a: "Sim. O acompanhamento fotográfico de obra documenta etapas da construção para construtoras, incorporadoras e equipes de engenharia — do preparo do terreno à entrega das chaves, com séries datadas que servem para prestação de contas, marketing e arquivo técnico.",
  },
  {
    q: "As fotos podem ser usadas em materiais de vendas?",
    a: "Sim. Entregamos os arquivos tratados em alta resolução, com cessão de uso comercial para site, folders, anúncios, portais imobiliários, mídias sociais e apresentações institucionais, sem limite de prazo.",
  },
  {
    q: "Quanto custa fotografia de arquitetura em São Paulo?",
    a: "Depende da área a ser fotografada, da quantidade de ambientes, do deslocamento e da necessidade de imagens aéreas. Projetos pontuais (um empreendimento ou sede) costumam ser orçados por diária. Envie o endereço e o escopo pelo WhatsApp e receba o valor em até 1 dia útil.",
  },
];

const ANSWER_BLOCK =
  "Fotografia de arquitetura e interiores é o registro profissional de edifícios, ambientes corporativos, obras e empreendimentos, com correção de perspectiva e iluminação controlada. Atendemos arquitetos, construtoras, incorporadoras e empresas em São Paulo e região, com entrega tratada em até 3 dias úteis.";

const blocos = [
  {
    h: "Fachadas e externas",
    p: "Diurnas, noturnas e em diferentes horários de luz, com linhas corrigidas e enquadramentos que valorizam volumetria, revestimentos e sinalização da marca no edifício.",
  },
  {
    h: "Interiores corporativos",
    p: "Recepções, salas de reunião, áreas de convivência, escritórios e plantas abertas fotografados com luz equilibrada — as imagens que acompanham matérias, recrutamento e comunicação institucional.",
  },
  {
    h: "Empreendimentos imobiliários",
    p: "Apartamento decorado, áreas comuns, fachada e implantação para lançamentos: material para portais imobiliários, folders de vendas e campanhas de lançamento.",
  },
  {
    h: "Obras e cronologia",
    p: "Séries datadas de acompanhamento de obra para construtoras e incorporadoras: registro de método construtivo, estrutura, avanço de etapas e condição do canteiro.",
  },
  {
    h: "Imagens aéreas",
    p: "Captação com drone de implantação, entorno, acessos e fachadas — perspectivas impossíveis do solo para materiais comerciais e institucionais.",
  },
  {
    h: "Acervo institucional",
    p: "Banco de imagens organizado por empreendimento e tema, pronto para alimentar site, propostas comerciais, relatórios e imprensa por meses.",
  },
];

export const Route = createFileRoute("/fotografia-de-arquitetura")({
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
              name: "Fotografia de arquitetura e interiores em São Paulo",
              serviceType: "Fotografia de arquitetura, interiores e empreendimentos",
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
                  name: "Fotografia de arquitetura",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografiaDeArquiteturaPage,
});

function FotografiaDeArquiteturaPage() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotografia de arquitetura" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Fotografia de arquitetura e interiores em São Paulo"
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
            Arquitetura e imóveis
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotografia de arquitetura e interiores em São Paulo
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Edifícios, ambientes corporativos, empreendimentos e obras fotografados com precisão
            técnica — para arquitetos, construtoras, incorporadoras e empresas que precisam mostrar
            espaço com impacto.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, preciso de fotografia de arquitetura/interiores. Pode orçar?")}`}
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
              Ver galeria de arquitetura
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip photos={SERVICE_PHOTO_STRIPS["/fotografia-de-arquitetura/"] ?? []} />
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
        message="Olá Alexandre, preciso de fotografia de arquitetura/interiores em São Paulo. Pode me enviar um orçamento?"
        title="Orçamento para arquitetura e interiores"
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
            Perguntas frequentes sobre fotografia de arquitetura
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

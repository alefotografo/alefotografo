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

const URL_PATH = "/fotografia-industrial/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotografia Industrial e de Fábricas em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Fotografia industrial em São Paulo: plantas, máquinas, linhas de produção, equipes em operação e processos produtivos registrados com segurança e olhar estratégico para marketing B2B.";

const HERO_CATEGORY = "fotografia-industrial";
const GALLERY_SLUGS = [
  "fotografia-industrial",
  "fotografia-industrial-em-sp",
  "banco-de-imagens-para-empresas",
];

const pageFaqs: Faq[] = [
  {
    q: "O que inclui um ensaio fotográfico industrial?",
    a: "Registro de planta fabril, máquinas e equipamentos, linhas de produção, equipes em atividade, processos produtivos e infraestrutura. O material é planejado com o time de comunicação para atender site, catálogo técnico, propostas comerciais e relatórios institucionais.",
  },
  {
    q: "Vocês seguem as normas de segurança da fábrica?",
    a: "Sim. Trabalhamos com EPI conforme a NR do local, acompanhamento do responsável de segurança da planta e cronograma que não interrompe a operação. O briefing prévio alinha áreas liberadas, restrições e momentos de captação.",
  },
  {
    q: "As fotos industriais podem ser usadas em catálogos e propostas?",
    a: "Sim. Entregamos arquivos tratados em alta resolução com cessão de uso comercial para catálogos técnicos, propostas, site, mídias sociais e materiais de trade, sem limite de prazo. Direitos de banco de imagem também podem ser contratados.",
  },
  {
    q: "Quanto custa fotografia industrial em São Paulo?",
    a: "Depende do tamanho da planta, da quantidade de setores e máquinas, das condições de acesso e do prazo. Diárias de captação industrial costumam partir de projetos de um a dois dias. Envie o endereço e o escopo pelo WhatsApp e receba o valor em até 1 dia útil.",
  },
];

const ANSWER_BLOCK =
  "Fotografia industrial é o registro profissional de plantas, máquinas, processos produtivos e equipes em operação, com planejamento que não interrompe a produção. Atendemos indústrias em São Paulo e região com entrega tratada em até 3 dias úteis e cessão de uso comercial.";

const blocos = [
  {
    h: "Plantas e máquinas",
    p: "Registro técnico de máquinas, equipamentos e linhas de produção, valorizando projeto, escala e detalhes construtivos para catálogos técnicos e propostas comerciais.",
  },
  {
    h: "Processos produtivos",
    p: "A equipe em operação fotografada com respeito à rotina da fábrica: etapas de fabricação, controle de qualidade e logística interna documentados com clareza.",
  },
  {
    h: "Equipes em operação",
    p: "Colaboradores em atividade, com EPI e postura segura, para comunicação interna, endomarketing e demonstração da capacidade técnica da operação.",
  },
  {
    h: "Infraestrutura e fachadas",
    p: "Externas, pátios, frotas e fachadas industriais — incluindo imagens aéreas que mostram a dimensão real da operação para materiais institucionais.",
  },
  {
    h: "Banco de imagens industrial",
    p: "Acervo organizado por setor e tema para alimentar site, propostas e imprensa durante meses, sem depender de fotos de banco genéricas.",
  },
  {
    h: "Vídeo industrial",
    p: "Produção de vídeo institucional da planta, com captação de processos, depoimentos e imagens aéreas — cases publicados de indústrias químicas e de polímeros.",
  },
];

export const Route = createFileRoute("/fotografia-industrial")({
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
              name: "Fotografia industrial e de fábricas em São Paulo",
              serviceType: "Fotografia industrial, plantas e processos produtivos",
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
                  name: "Fotografia industrial",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografiaIndustrialPage,
});

function FotografiaIndustrialPage() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotografia industrial" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Fotografia industrial em São Paulo"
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
            Indústria e fábricas
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotografia industrial e de fábricas em São Paulo
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Plantas, máquinas, processos e equipes em operação registrados com segurança e olhar
            estratégico — para indústrias que precisam provar capacidade técnica em imagem.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, preciso de fotografia industrial. Pode orçar?")}`}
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
        message="Olá Alexandre, preciso de fotografia industrial em São Paulo. Pode me enviar um orçamento?"
        title="Orçamento para fotografia industrial"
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
            Perguntas frequentes sobre fotografia industrial
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

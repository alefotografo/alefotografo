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

const URL_PATH = "/fotografo-de-confraternizacao/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotógrafo de Confraternização e Festa de Fim de Ano em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Fotografia de confraternizações e festas de fim de ano de empresas em São Paulo: premiações, discursos, atrações e momentos de integração, com entrega rápida para comunicação interna e redes.";

const HERO_CATEGORY = "fotografo-festa-de-confraternizacao-1-1";
const GALLERY_SLUGS = [
  "fotografo-festa-de-confraternizacao",
  "fotografo-festa-de-confraternizacao-1-1",
  "eventos-corporativos",
];

const pageFaqs: Faq[] = [
  {
    q: "O que a cobertura de confraternização inclui?",
    a: "Registro completo da festa: recepção, discursos, premiações, atrações, brindes, pista e momentos espontâneos de integração entre colaboradores e convidados. Também cobrimos a decoração e a identidade visual do evento antes da chegada dos convidados.",
  },
  {
    q: "As fotos ficam prontas em quanto tempo?",
    a: "A seleção tratada é entregue em até 3 dias úteis. Para uso imediato em redes sociais, é possível contratar entrega de uma prévia still durante o evento — combine o formato no briefing.",
  },
  {
    q: "Vocês também fazem vídeo da festa?",
    a: "Sim. Produzimos vídeo de melhores momentos, aftermovie e cobertura completa da festa de fim de ano, com captação de depoimentos e atrações. Foto e vídeo podem ser contratados na mesma equipe.",
  },
  {
    q: "Quanto custa a cobertura de uma confraternização em São Paulo?",
    a: "Depende do número de convidados, da duração do evento, do local e da combinação de foto e vídeo. Envie a data, o local e o formato pelo WhatsApp e receba o valor em até 1 dia útil — as datas de dezembro lotam com antecedência.",
  },
];

const ANSWER_BLOCK =
  "Cobertura fotográfica de confraternizações e festas de fim de ano registra premiações, discursos, atrações e a integração das equipes, com entrega tratada em até 3 dias úteis. Atendemos empresas em São Paulo e região, com foto e vídeo na mesma equipe.";

const blocos = [
  {
    h: "Premiações e discursos",
    p: "O momento oficial da festa registrado com atenção: entrega de prêmios, homenagens, palavras da diretoria e conquistas do ano comemoradas por quem fez acontecer.",
  },
  {
    h: "Integração espontânea",
    p: "Colaboradores e convidados em momentos reais de celebração — pista, brindes, confraternização entre equipes — com fotógrafo discreto que não atrapalha a festa.",
  },
  {
    h: "Atrações e pista",
    p: "Shows, DJs, atrações artísticas e a energia da pista documentados com técnica de evento ao vivo: luz difícil, movimento e timing sem segunda chance.",
  },
  {
    h: "Decoração e identidade",
    p: "A ambientação, o tema da festa e a marca da empresa registrados antes e durante o evento, para portfólio do cenógrafo, do espaço e da empresa.",
  },
  {
    h: "Vídeo de melhores momentos",
    p: "Aftermovie e cobertura em vídeo da festa, com depoimentos espontâneos e atrações — material para endomarketing e redes no primeiro dia útil do ano.",
  },
  {
    h: "Entrega para redes e intranet",
    p: "Galeria online organizada por momento, com arquivos tratados em alta e em formato otimizado para LinkedIn, Instagram e comunicação interna.",
  },
];

export const Route = createFileRoute("/fotografo-de-confraternizacao")({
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
              name: "Fotografia de confraternização e festa de fim de ano em São Paulo",
              serviceType: "Cobertura fotográfica de confraternizações empresariais",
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
                  name: "Confraternização e fim de ano",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografoDeConfraternizacaoPage,
});

function FotografoDeConfraternizacaoPage() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Confraternização e fim de ano" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Fotógrafo de confraternização de empresa em São Paulo"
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
            Confraternização e fim de ano
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotógrafo de confraternização e festa de fim de ano em São Paulo
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Premiações, discursos, atrações e a integração da sua equipe registrados com discrição —
            para a festa que a empresa inteira lembra e compartilha.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, preciso de fotógrafo para nossa confraternização. Pode orçar?")}`}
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
              Ver galeria de festas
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
        message="Olá Alexandre, preciso de fotógrafo para confraternização/festa de fim de ano. Pode me enviar um orçamento?"
        title="Orçamento para confraternização"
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
            Perguntas frequentes sobre confraternizações
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

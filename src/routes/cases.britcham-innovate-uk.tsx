import { createFileRoute, Link } from "@tanstack/react-router";
import { site } from "@/data/site";
import { buildMeta, SITE_ORIGIN } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { FaqList } from "@/components/site/Faq";
import { faqJsonLd } from "@/lib/faqs";
import type { Faq } from "@/lib/faqs";
import { SmartImage } from "@/components/site/SmartImage";
import { waLink } from "@/lib/whatsapp";

const PATH = "/cases/britcham-innovate-uk/";
const TITLE = "Case Britcham × Innovate UK | Cobertura Fotográfica de Evento Internacional";
const DESCRIPTION =
  "Cobertura fotográfica do evento da Britcham (Câmara de Comércio Brasil–Reino Unido) com a Innovate UK sobre estratégia industrial: painéis, público, networking e cerimônia de certificados em São Paulo.";
const WA =
  "Olá Alexandre, vi o case da Britcham e quero um orçamento de cobertura fotográfica para meu evento corporativo.";

// Fotos do acervo local (public/img/). Renderização foto-inteira (regra do
// dono, 22/12/2026): sem moldura de aspecto fixo, sem object-cover.
const FOTOS: { src: string; w: number; h: number; alt: string }[] = [
  {
    src: "/img/britcham-02.jpg",
    w: 2000,
    h: 1333,
    alt: "Painel do evento Britcham com a Innovate UK sobre estratégia industrial, com bandeiras do Brasil e do Reino Unido no palco",
  },
  {
    src: "/img/britcham-03.jpg",
    w: 2000,
    h: 1333,
    alt: "Painel de debate do evento Britcham × Innovate UK com executivos e plateia em São Paulo",
  },
  {
    src: "/img/britcham-01.jpg",
    w: 1333,
    h: 2000,
    alt: "Totem de boas-vindas do evento Innovate UK Industrial Strategy, da Britcham, com identidade visual GREAT Britain",
  },
  {
    src: "/img/britcham-04.jpg",
    w: 2000,
    h: 1333,
    alt: "Executivo apresenta no palco do evento Britcham com projeção sobre estratégia industrial do Reino Unido",
  },
  {
    src: "/img/britcham-05.jpg",
    w: 1333,
    h: 2000,
    alt: "Participante faz pergunta ao painel durante o evento Britcham em São Paulo",
  },
  {
    src: "/img/britcham-06.jpg",
    w: 2000,
    h: 1333,
    alt: "Momento de networking entre participantes do evento Britcham × Innovate UK",
  },
  {
    src: "/img/britcham-07.jpg",
    w: 2000,
    h: 1333,
    alt: "Cerimônia de entrega de certificados a participantes do programa da Britcham",
  },
];

const FATOS: [string, string][] = [
  ["Cliente", "Britcham — Câmara de Comércio Brasil–Reino Unido"],
  ["Evento", "Innovate UK Industrial Strategy"],
  ["Serviço", "Cobertura fotográfica completa"],
  ["Entregue", "Registro de painéis, público, networking e cerimônia"],
];

const FAQS: Faq[] = [
  {
    q: "Que evento foi fotografado?",
    a: "O evento da Britcham (Câmara de Comércio Brasil–Reino Unido) realizado com a Innovate UK sobre estratégia industrial, em São Paulo — com painéis de debate, apresentações e cerimônia de certificados.",
  },
  {
    q: "O que a cobertura fotográfica de um evento corporativo inclui?",
    a: "Registro completo: palco e painéis, público e interações, networking, detalhes da identidade visual do evento e momentos de premiação ou certificação — como mostram as fotos deste case.",
  },
  {
    q: "Vocês fotografam eventos de câmaras de comércio e delegações internacionais?",
    a: "Sim. Além deste evento da Britcham, o portfólio inclui a cobertura da eLAC2028 (conferência da CEPAL/ONU no Serpro), com atendimento em português, inglês e espanhol.",
  },
];

export const Route = createFileRoute("/cases/britcham-innovate-uk")({
  head: () => ({
    meta: buildMeta({ title: TITLE, description: DESCRIPTION, path: PATH }),
    links: [{ rel: "canonical", href: `${SITE_ORIGIN}${PATH}` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: TITLE,
          description: DESCRIPTION,
          url: `${SITE_ORIGIN}${PATH}`,
          mainEntityOfPage: `${SITE_ORIGIN}${PATH}`,
          inLanguage: "pt-BR",
          image: [`${SITE_ORIGIN}/img/britcham-02.jpg`],
          author: { "@type": "Organization", name: site.name, url: SITE_ORIGIN },
          publisher: { "@type": "Organization", name: site.name, url: SITE_ORIGIN },
          about: { "@type": "Organization", name: "Britcham" },
        }),
      },
      { type: "application/ld+json", children: JSON.stringify(faqJsonLd(FAQS)) },
    ],
  }),
  component: CasePage,
});

function CasePage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Cases", to: "/cases" },
          { label: "Britcham × Innovate UK" },
        ]}
      />

      <article>
        <div className="mx-auto max-w-3xl px-5 pt-20 md:px-8 md:pt-28">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-ember">
            Case · Eventos corporativos internacionais
          </p>
          <h1 className="font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Britcham × Innovate UK — a estratégia industrial Reino Unido–Brasil em imagens
          </h1>
          <p className="case-lead mt-5 text-lg leading-relaxed text-muted-foreground">
            Cobertura fotográfica do evento da Britcham (Câmara de Comércio Brasil–Reino Unido)
            realizado com a Innovate UK sobre estratégia industrial: painéis com executivos das duas
            praças, plateia, networking e a cerimônia de certificados que fechou o encontro.
          </p>

          <figure className="my-10 overflow-hidden rounded-sm ring-1 ring-border">
            <SmartImage
              src="/img/britcham-02.jpg"
              alt="Painel do evento Britcham com a Innovate UK sobre estratégia industrial, com bandeiras do Brasil e do Reino Unido no palco"
              className="w-full"
              width={2000}
              height={1333}
              baseWidth={1024}
              widths={[640, 1024, 1600]}
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
            <figcaption className="bg-surface px-4 py-2 text-xs text-muted-foreground">
              Foto: Alê Fotógrafo — cobertura do evento Britcham × Innovate UK, em São Paulo.
            </figcaption>
          </figure>

          <section className="grid gap-3 rounded-sm bg-surface p-6 ring-1 ring-border md:grid-cols-2 md:p-8">
            {FATOS.map(([k, v]) => (
              <div key={k}>
                <p className="text-xs font-medium uppercase tracking-[0.15em] text-ember">{k}</p>
                <p className="mt-1 text-sm leading-relaxed text-foreground/90">{v}</p>
              </div>
            ))}
          </section>

          <section className="mt-14">
            <h2 className="font-display text-2xl font-semibold md:text-3xl">O registro</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Um evento de câmara de comércio exige registro discreto e completo ao mesmo tempo: os
              painéis e as falas no palco, a reação da plateia, os encontros no intervalo e os
              momentos formais de certificação. A seleção abaixo mostra cada uma dessas camadas da
              cobertura.
            </p>
          </section>
        </div>

        {/* Galeria foto-inteira: proporções reais preservadas (regra do site). */}
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-8">
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
            {FOTOS.slice(1).map((f) => (
              <figure
                key={f.src}
                className="break-inside-avoid overflow-hidden rounded-sm bg-surface ring-1 ring-border"
              >
                <SmartImage
                  src={f.src}
                  alt={f.alt}
                  className="h-auto w-full"
                  width={f.w}
                  height={f.h}
                  baseWidth={768}
                  widths={[480, 768, 1024]}
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 33vw"
                />
              </figure>
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-5 pb-16 md:px-8">
          <section className="mt-4">
            <h2 className="font-display text-2xl font-semibold md:text-3xl">
              Perguntas frequentes
            </h2>
            <div className="mt-6">
              <FaqList items={FAQS} />
            </div>
          </section>

          <div className="mt-12 flex flex-wrap gap-3">
            <a
              href={waLink(WA)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-sm bg-ember px-6 py-3 text-sm font-medium text-accent-foreground hover:bg-ember-glow"
            >
              Quero uma cobertura assim
            </a>
            <Link
              to="/cases/elac2028"
              className="inline-flex rounded-sm border border-border-strong px-6 py-3 text-sm font-medium hover:border-ember"
            >
              Ver case eLAC2028 (CEPAL/ONU)
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}

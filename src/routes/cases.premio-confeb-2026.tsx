import { createFileRoute, Link } from "@tanstack/react-router";
import { site } from "@/data/site";
import { buildMeta, SITE_ORIGIN } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { FaqList } from "@/components/site/Faq";
import { faqJsonLd } from "@/lib/faqs";
import type { Faq } from "@/lib/faqs";
import { SmartImage } from "@/components/site/SmartImage";
import { waLink } from "@/lib/whatsapp";

const PATH = "/cases/premio-confeb-2026/";
const TITLE = "Case Prêmio CONFEB 2026 | Cobertura Fotográfica da Premiação";
const DESCRIPTION =
  "Cobertura fotográfica da cerimônia do Prêmio CONFEB 2026, premiação das áreas fiscal e tributária organizada pela Live University: palco, homenageados, troféus e a noite de premiação.";
const WA =
  "Olá Alexandre, vi o case do Prêmio CONFEB e quero um orçamento de cobertura fotográfica para minha premiação.";

// Fotos do acervo local (public/img/). Renderização foto-inteira (regra do
// dono, 22/12/2026): sem moldura de aspecto fixo, sem object-cover.
const FOTOS: { src: string; w: number; h: number; alt: string }[] = [
  {
    src: "/img/confeb-02.jpg",
    w: 2000,
    h: 1333,
    alt: "Palco do Prêmio CONFEB 2026 com telão exibindo as marcas vencedoras durante a cerimônia",
  },
  {
    src: "/img/confeb-01.jpg",
    w: 1733,
    h: 2600,
    alt: "Homenageados no palco do Prêmio CONFEB 2026 sob a marca da premiação",
  },
  {
    src: "/img/confeb-04.jpg",
    w: 1733,
    h: 2600,
    alt: "Apresentador no palco do Prêmio CONFEB 2026 com telão da cerimônia",
  },
  {
    src: "/img/confeb-03.jpg",
    w: 2000,
    h: 1333,
    alt: "Premiados e convidados no palco do Prêmio CONFEB 2026, com o telão da Live University",
  },
  {
    src: "/img/confeb-05.jpg",
    w: 2000,
    h: 1333,
    alt: "Apresentação musical no palco durante a cerimônia do Prêmio CONFEB",
  },
  {
    src: "/img/confeb-08.jpg",
    w: 2000,
    h: 1333,
    alt: "Apresentador conduz a cerimônia do Prêmio CONFEB 2026 diante dos convidados",
  },
  {
    src: "/img/confeb-07.jpg",
    w: 2000,
    h: 3000,
    alt: "Homenageado posa com o troféu do Prêmio CONFEB 2026 no backdrop oficial",
  },
  {
    src: "/img/confeb-06.jpg",
    w: 2000,
    h: 1333,
    alt: "Fachada do espaço que recebeu a cerimônia do Prêmio CONFEB 2026 à noite",
  },
];

// Fonte oficial dos fatos: https://confeb.liveuniversity.com/vencedores-confeb
// ("Prêmio CONFEB 2026 — organizações e profissionais reconhecidos por seus
// projetos nas áreas Fiscal e Tributária", Live University).
const FATOS: [string, string][] = [
  ["Evento", "Prêmio CONFEB 2026"],
  ["Promoção", "Live University (confeb.liveuniversity.com)"],
  ["Serviço", "Cobertura fotográfica completa da cerimônia"],
  ["Entregue", "Palco, homenageados, troféus e ambientação da premiação"],
];

const FAQS: Faq[] = [
  {
    q: "Que evento foi fotografado?",
    a: "A cerimônia do Prêmio CONFEB 2026, premiação que reconhece organizações e profissionais dos projetos nas áreas fiscal e tributária, promovida pela Live University.",
  },
  {
    q: "O que inclui a cobertura de uma premiação?",
    a: "O registro do palco e das apresentações, os homenageados com seus troféus, os convidados e a ambientação do evento — o registro completo da noite, como mostra a galeria deste case.",
  },
  {
    q: "Vocês fotografam premiações e cerimônias corporativas?",
    a: "Sim. Este case do Prêmio CONFEB e o da eLAC2028 (CEPAL/ONU) são exemplos de cobertura de cerimônias e eventos formais, com entrega ágil das fotos selecionadas.",
  },
];

export const Route = createFileRoute("/cases/premio-confeb-2026")({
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
          image: [`${SITE_ORIGIN}/img/confeb-02.jpg`],
          author: { "@type": "Organization", name: site.name, url: SITE_ORIGIN },
          publisher: { "@type": "Organization", name: site.name, url: SITE_ORIGIN },
          about: { "@type": "Event", name: "Prêmio CONFEB 2026" },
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
          { label: "Prêmio CONFEB 2026" },
        ]}
      />

      <article>
        <div className="mx-auto max-w-3xl px-5 pt-20 md:px-8 md:pt-28">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-ember">
            Case · Premiações corporativas
          </p>
          <h1 className="font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Prêmio CONFEB 2026 — a noite da premiação fiscal e tributária em fotos
          </h1>
          <p className="case-lead mt-5 text-lg leading-relaxed text-muted-foreground">
            Cobertura fotográfica da cerimônia do Prêmio CONFEB 2026, promovida pela Live University
            para reconhecer organizações e profissionais dos projetos nas áreas fiscal e tributária:
            o palco, os homenageados com seus troféus e a ambientação da premiação.
          </p>

          <figure className="my-10 overflow-hidden rounded-sm ring-1 ring-border">
            <SmartImage
              src="/img/confeb-02.jpg"
              alt="Palco do Prêmio CONFEB 2026 com telão exibindo as marcas vencedoras durante a cerimônia"
              className="w-full"
              width={2000}
              height={1333}
              baseWidth={1024}
              widths={[640, 1024, 1600]}
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
            <figcaption className="bg-surface px-4 py-2 text-xs text-muted-foreground">
              Foto: Alê Fotógrafo — cobertura da cerimônia do Prêmio CONFEB 2026.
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
              Uma premiação tem um ritmo próprio: entradas no palco, discursos curtos, a entrega do
              troféu e o retrato oficial no backdrop. A cobertura acompanha esse ritmo sem
              interrompê-lo — e entrega as fotos dos homenageados ainda na noite do evento.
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

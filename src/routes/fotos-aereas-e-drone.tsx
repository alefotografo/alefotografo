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

const URL_PATH = "/fotos-aereas-e-drone/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotos Aéreas e Filmagem com Drone para Empresas em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Fotografia aérea e filmagem com drone para empresas em São Paulo: fachadas, plantas industriais, centros de distribuição, empreendimentos e eventos — imagens que mostram escala real.";

const HERO_CATEGORY = "fotos-aereas";
const GALLERY_SLUGS = ["fotos-aereas", "fotografia-industrial", "empreendimentos-imobiliarios"];

const pageFaqs: Faq[] = [
  {
    q: "O que dá para fotografar com drone na minha empresa?",
    a: "Fachadas e cobertura, pátio e fluxo de caminhões, planta industrial completa, centro de distribuição, entorno e acessos, empreendimentos imobiliários e eventos ao ar livre. As imagens aéreas mostram a dimensão real da operação, algo impossível do solo.",
  },
  {
    q: "A operação de drone é legal e segura?",
    a: "Trabalhamos conforme as regras da ANAC/DECEA e com autorização prévia quando exigida. Antes do voo, o local é avaliado (áreas de restrição, proximidade de aeródromos, condições de vento) e o plano de voo é alinhado com o responsável pelo local.",
  },
  {
    q: "Drone entrega foto, vídeo ou os dois?",
    a: "Os dois. Fotos aéreas em alta resolução e vídeos em até 4K, com voos programados para percorrer fachada, implantação e detalhes. O material pode ser combinado com captação em solo na mesma diária.",
  },
  {
    q: "Quanto custa um ensaio aéreo com drone em São Paulo?",
    a: "Depende do local, da autorização necessária, do número de voos e da combinação com captação em solo. Ensaios aéreos podem ser contratados isoladamente ou somados a projetos de fotografia industrial, logística ou arquitetura. Envie o endereço pelo WhatsApp e receba o valor em até 1 dia útil.",
  },
];

const ANSWER_BLOCK =
  "Fotografia aérea e filmagem com drone para empresas captam fachadas, plantas industriais, centros de distribuição e empreendimentos em alta resolução e vídeo 4K, com operação regularizada. Atendemos São Paulo e região, combinável com captação em solo na mesma diária.";

const blocos = [
  {
    h: "Fachadas e sedes",
    p: "Fachada diurna, noturna e em golden hour, com linhas corrigidas e enquadramentos que valorizam a presença da marca no edifício — para site institucional e materiais comerciais.",
  },
  {
    h: "Plantas industriais",
    p: "Galpões, pátios, docas e fluxo operacional vistos de cima: a prova visual de escala para propostas logísticas e industriais.",
  },
  {
    h: "Empreendimentos",
    p: "Implantação, entorno, acessos e obra vista aérea para construtoras, incorporadoras e imobiliárias — material de lançamento e de acompanhamento.",
  },
  {
    h: "Vídeo aéreo 4K",
    p: "Voos cinematográficos para vídeos institucionais, aberturas de filmes corporativos e cortes para redes sociais, com edição inclusa.",
  },
  {
    h: "Eventos ao ar livre",
    p: "Registro aéreo de convenções, ativações e eventos em áreas externas, sujeito à autorização do recinto — a dimensão que o público não vê.",
  },
  {
    h: "Foto + vídeo no mesmo dia",
    p: "O drone complementa a captação em solo: no mesmo projeto saem retratos, operação, fachada e aéreas, com um único cronograma.",
  },
];

export const Route = createFileRoute("/fotos-aereas-e-drone")({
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
              name: "Fotos aéreas e filmagem com drone para empresas em São Paulo",
              serviceType: "Fotografia aérea e videografia com drone corporativo",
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
                  name: "Fotos aéreas e drone",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotosAereasEDronePage,
});

function FotosAereasEDronePage() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotos aéreas e drone" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Fotos aéreas com drone para empresas em São Paulo"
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
            Fotos aéreas e drone
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotos aéreas e filmagem com drone para empresas em São Paulo
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Fachadas, plantas industriais, centros de distribuição e empreendimentos vistos de cima
            — a prova visual de escala que nenhuma foto do solo entrega.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, preciso de fotos aéreas/drone. Pode orçar?")}`}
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
              Ver galeria aérea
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
        <h2 className="font-display text-2xl font-semibold md:text-4xl">O que captamos</h2>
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
        message="Olá Alexandre, preciso de fotos aéreas/drone para minha empresa. Pode me enviar um orçamento?"
        title="Orçamento para fotos aéreas e drone"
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
            Perguntas frequentes sobre fotos aéreas e drone
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

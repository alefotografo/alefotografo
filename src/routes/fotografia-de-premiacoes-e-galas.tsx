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

const URL_PATH = "/fotografia-de-premiacoes-e-galas/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotografia de Premiações e Galas Corporativas em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Fotografia de premiações, galas e cerimônias corporativas em São Paulo: entrega de prêmios, homenageados, mesa diretora, público e atrações — com entrega rápida para imprensa e redes sociais.";

const HERO_CATEGORY = "fotografo-de-eventos-corporativos";
const GALLERY_SLUGS = [
  "fotografo-de-eventos-corporativos",
  "eventos-corporativos",
  "fotografo-festa-de-confraternizacao",
];

const pageFaqs: Faq[] = [
  {
    q: "Como funciona a cobertura de uma premiação?",
    a: "O fotógrafo acompanha o roteiro da cerimônia: recepção, coquetel, mesa diretora, discursos, entregas de prêmio, homenageados, plateia e atrações. As imagens-chave — cada premiado no palco — são priorizadas, e uma seleção pode ser entregue ainda durante o evento para as redes da empresa.",
  },
  {
    q: "Vocês fotografam cada homenageado recebendo o prêmio?",
    a: "Sim. Esse é o registro central de uma premiação: combinamos posição estratégica, leitura do roteiro e antecipação do momento para captar cada entrega com o nome e a reação do premiado. Ao final, o acervo é organizado por ordem de entrega.",
  },
  {
    q: "Atendem premiações com vídeo também?",
    a: "Sim, foto e vídeo podem ser contratados juntos: cobertura em vídeo da cerimônia, depoimentos de homenageados e um resumo editado para publicação. A equipe de vídeo atua sem atrapalhar o fotógrafo nem a cerimônia.",
  },
  {
    q: "E se a premiação tiver atrações artísticas no palco?",
    a: "Palco com iluminação de show exige leitura de luz e sincronização — trabalhamos com o técnico de som e luz quando possível e usamos equipamento que sustenta ISO alto sem degradar a imagem. Shows, cantores e números de abertura entram no acervo.",
  },
  {
    q: "Qual o investimento para fotografar uma premiação?",
    a: "Premiações em São Paulo seguem a faixa de eventos corporativos: a partir de R$ 3.500 para uma cerimônia de até 4 horas, com adicional por hora extra e por equipe de vídeo. Envie data, local e número estimado de premiados pelo WhatsApp para orçamento fechado.",
  },
];

const ANSWER_BLOCK =
  "Fotografia de premiações e galas é a cobertura completa de cerimônias corporativas: entregas de prêmio, homenageados, mesa diretora, público e atrações, com prioridade para o registro de cada premiado no palco e entrega rápida para imprensa. Atendemos premiações em São Paulo e Grande SP, com foto e vídeo.";

const blocos = [
  {
    h: "Cada premiado no palco",
    p: "Registro sistemático de todas as entregas: o momento do prêmio, o aperto de mão, o troféu erguido e a reação — organizado por ordem de chamada para o relatório pós-evento.",
  },
  {
    h: "Homenageados e autoridades",
    p: "Retratos oficiais de homenageados, diretoria e autoridades presentes, em cenário e iluminação de cerimônia — material institucional que dura anos.",
  },
  {
    h: "Público e plateia",
    p: "A energia da sala: aplausos, emoção, networking durante o coquetel e a participação das equipes, sem perder a estética do evento.",
  },
  {
    h: "Palco e atrações",
    p: "Aberturas, apresentações artísticas e shows com técnica de palco: leitura de luz de espetáculo e sincronização com o ritmo da apresentação.",
  },
  {
    h: "Detalhes e branding",
    p: "Troféus, cenografia, identidade visual do evento e parceiros — as imagens que patrocinadores e organizadores usam para comprovar a realização.",
  },
  {
    h: "Entrega para imprensa e redes",
    p: "Seleção das melhores imagens enviada ainda durante o evento, com versões otimizadas para imprensa, intranet e redes sociais.",
  },
];

export const Route = createFileRoute("/fotografia-de-premiacoes-e-galas")({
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
              name: "Fotografia de premiações e galas corporativas em São Paulo",
              serviceType: "Cobertura fotográfica de cerimônias de premiação",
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
                  name: "Fotografia de premiações e galas",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografiaDePremiacoesEGalas,
});

function FotografiaDePremiacoesEGalas() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotografia de premiações e galas" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Fotografia de premiações corporativas em São Paulo"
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
            Eventos e cerimônias
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotografia de premiações e galas corporativas
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Cada homenageado registrado no palco, a emoção da plateia e o brilho da cerimônia — com
            entrega de imagens ainda durante o evento.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, vou realizar uma premiação/cerimônia corporativa e preciso de fotografia. Data e local: ")}`}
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
              Ver galeria de eventos
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip photos={SERVICE_PHOTO_STRIPS["/fotografia-de-premiacoes-e-galas/"] ?? []} />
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
        <h2 className="font-display text-2xl font-semibold md:text-4xl">O que registramos</h2>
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
        message="Olá Alexandre, vou realizar uma premiação corporativa em São Paulo. Preciso de orçamento para cobertura fotográfica. Data e local: "
        title="Orçamento para cobertura de premiação"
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
            Perguntas frequentes sobre fotografia de premiações
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

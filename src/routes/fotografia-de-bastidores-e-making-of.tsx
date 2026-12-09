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

const URL_PATH = "/fotografia-de-bastidores-e-making-of/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotografia de Bastidores e Making Of em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Fotografia de bastidores e making of em São Paulo: produções de vídeo, campanhas, eventos e sessões fotográficas por trás das câmeras — o processo que humaniza a marca e alimenta conteúdo para redes sociais.";

const HERO_CATEGORY = "eventos-corporativos";
const GALLERY_SLUGS = [
  "eventos-corporativos",
  "fotografo-de-eventos-corporativos",
  "ensaio-feminino",
];

const pageFaqs: Faq[] = [
  {
    q: "Por que fotografar bastidores?",
    a: "Porque o processo humaniza a marca: o making of mostra gente real trabalhando, o cuidado com o detalhe e a escala da produção — conteúdo que engaja mais que o resultado final nas redes sociais e constrói narrativa para a marca (o evento acontece uma vez; o bastidor vira conteúdo para sempre).",
  },
  {
    q: "O que entra numa cobertura de bastidores?",
    a: "A equipe montando, direção em ação, o assunto sendo preparado, risadas e concentração entre um take e outro, o equipamento e a logística — registrados de forma documental, sem interferir na produção principal.",
  },
  {
    q: "Vocês fotografam o making of de produções de vídeo de outras produtoras?",
    a: "Sim, trabalhamos alocados na produção do cliente ou da agência: fotógrafo exclusivo de bastidores liberando a equipe de vídeo para se concentrar no filme — foto e vídeo sem competição de espaço ou de atenção do talento.",
  },
  {
    q: "Serve para campanhas com celebridades e modelos?",
    a: "Sim, com a mesma discrição profissional de sempre: making of de campanhas com modelos, influenciadores ou executivos, respeitando os tempos da produção e as regras de uso de imagem combinadas.",
  },
  {
    q: "Qual o investimento em cobertura de bastidores?",
    a: "Diárias de bastidores seguem a faixa corporativa: a partir de R$ 2.000 para jornadas de até 4 horas, com proposta por produção para projetos de múltiplos dias. Envie o cronograma pelo WhatsApp.",
  },
];

const ANSWER_BLOCK =
  "Fotografia de bastidores é o registro documental do processo: produções de vídeo, campanhas, eventos e ensaios por trás das câmeras — o making of que humaniza a marca e vira conteúdo perpétuo para redes sociais. Atendemos produções em São Paulo, alocada junto à equipe principal.";

const blocos = [
  {
    h: "O processo documentado",
    p: "Montagem, direção, preparação e concentração: a jornada de produção registrada como narrativa — antes, durante e depois do take.",
  },
  {
    h: "Gente real trabalhando",
    p: "A equipe em ação: técnica, criatividade e cuidado com o detalhe — o humano por trás da marca que engaja o público.",
  },
  {
    h: "Conteúdo para redes",
    p: "O making of é o conteúdo que mais rende: cada produção gera dezenas de posts de bastidor para alimentar o calendário da marca por semanas.",
  },
  {
    h: "Alocação sem conflito",
    p: "Fotógrafo exclusivo de bastidores que não compete com a equipe principal: o vídeo segue impecável e o processo sai registrado por completo.",
  },
  {
    h: "Campanhas com talentos",
    p: "Making of de campanhas com modelos, influenciadores e executivos, com respeito aos tempos de produção e às regras de uso de imagem.",
  },
  {
    h: "Escala e logística",
    p: "Da sala de reunião ao estúdio de cinema: cobertura dimensionada ao porte da produção, com equipamento silencioso e luz disponível.",
  },
];

export const Route = createFileRoute("/fotografia-de-bastidores-e-making-of")({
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
              name: "Fotografia de bastidores e making of em São Paulo",
              serviceType: "Registro documental de produções",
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
                  name: "Fotografia de bastidores",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografiaDeBastidoresEMakingOf,
});

function FotografiaDeBastidoresEMakingOf() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotografia de bastidores" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Bastidores de produção fotografados em São Paulo"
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
            Processo e conteúdo
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotografia de bastidores e making of
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            O processo por trás da produção registrado como narrativa: conteúdo autêntico que
            humaniza a marca e alimenta as redes.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, preciso de fotógrafo de bastidores para uma produção. Tipo: ")}`}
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
        <PhotoStrip photos={SERVICE_PHOTO_STRIPS["/fotografia-de-bastidores-e-making-of/"] ?? []} />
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
        message="Olá Alexandre, preciso de fotografia de bastidores em São Paulo. Produção e datas: "
        title="Orçamento para making of"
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
            Perguntas frequentes sobre fotografia de bastidores
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

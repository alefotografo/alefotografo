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

const URL_PATH = "/totem-fotografico-para-eventos/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Totem Fotográfico para Eventos em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Totem fotográfico e cabine de fotos para eventos corporativos em São Paulo: fotos impressas na hora, personalizadas com a marca do evento — entretenimento que gera lembrança física e alcance nas redes.";

const HERO_CATEGORY = "totem-fotografico-totem-mania";
const GALLERY_SLUGS = [
  "totem-fotografico-totem-mania",
  "foto-impressa-na-hora",
  "fotografo-festa-de-confraternizacao",
];

const pageFaqs: Faq[] = [
  {
    q: "O que é um totem fotográfico para eventos corporativos?",
    a: "É uma cabine de fotos autônoma instalada no evento: os convidados fotografam sozinhos, recebem a foto impressa na hora com a arte do evento e ainda levam a versão digital por QR code ou e-mail — entretenimento instantâneo com a marca em todas as lembranças.",
  },
  {
    q: "A impressão é realmente na hora?",
    a: "Sim: em segundos. A foto sai impressa em alta qualidade, personalizada com o logotipo, cores e a arte visual do evento. O convidado leva para casa uma lembrança física — e o evento fica presente na casa dele por anos.",
  },
  {
    q: "O totem atrapalha o evento ou ocupa muito espaço?",
    a: "Não: ocupa pouco mais de um metro quadrado, é silencioso e tem assistente dedicado durante todo o evento para orientar os convidados e manter a operação impecável — a equipe de produção do evento não se preocupa com nada.",
  },
  {
    q: "Funciona para confraternizações e eventos de empresa?",
    a: "É o uso mais comum: confraternizações de fim de ano, convenções de vendas, lançamentos, premiações e festas internas. O totem vira ponto de encontro do evento e cada foto impressa sai com a marca da empresa.",
  },
  {
    q: "Qual o investimento no totem fotográfico?",
    a: "O valor varia com a duração do evento, quantidade de impressões e personalização da arte. Eventos corporativos de até 4 horas seguem a faixa de R$ 3.500+. Envie a data e o perfil do evento pelo WhatsApp para proposta em até 1 dia útil.",
  },
];

const ANSWER_BLOCK =
  "Totem fotográfico para eventos é uma cabine de fotos instalada no evento corporativo: convidados fotografam sozinhos, recebem a foto impressa na hora personalizada com a marca e levam a versão digital — entretenimento que gera lembrança física, alcance nas redes e presença de marca. Atendemos eventos corporativos em São Paulo com equipe dedicada.";

const blocos = [
  {
    h: "Impressão instantânea",
    p: "Foto impressa em segundos, com a arte do evento: logotipo, cores e identidade visual aplicados em cada lembrança entregue.",
  },
  {
    h: "Personalização total",
    p: "A arte da moldura é criada para o evento: marca, tema, hashtag e mensagem — cada foto vira peça de comunicação da empresa.",
  },
  {
    h: "Versão digital por QR code",
    p: "Além do print, o convidado recebe a foto digital na hora — pronta para postar com a hashtag do evento e ampliar o alcance.",
  },
  {
    h: "Assistência dedicada",
    p: "Um profissional acompanha o totem durante todo o evento: orienta os convidados, reposi insumos e garante a operação impecável.",
  },
  {
    h: "Instalação descomplicada",
    p: "Pouco mais de 1 m², silencioso e montado antes do evento começar: a produção não se envolve em nada.",
  },
  {
    h: "Combinável com cobertura",
    p: "O totem pode ser combinado com cobertura fotográfica do evento — entretenimento para os convidados e registro completo para a empresa.",
  },
];

export const Route = createFileRoute("/totem-fotografico-para-eventos")({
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
              name: "Totem fotográfico para eventos corporativos em São Paulo",
              serviceType: "Cabine de fotos com impressão na hora",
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
                { "@type": "ListItem", position: 3, name: "Totem fotográfico", item: CANONICAL },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: TotemFotograficoParaEventos,
});

function TotemFotograficoParaEventos() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Totem fotográfico" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Totem fotográfico em evento corporativo em São Paulo"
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
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-ember">Eventos</p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Totem fotográfico para eventos corporativos
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Fotos impressas na hora, personalizadas com a sua marca: o entretenimento que gera
            lembrança física e alcance nas redes.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, preciso de totem fotográfico para um evento. Data e tipo: ")}`}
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
              Ver galeria do totem
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip photos={SERVICE_PHOTO_STRIPS["/totem-fotografico-para-eventos/"] ?? []} />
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
        <h2 className="font-display text-2xl font-semibold md:text-4xl">Como o totem funciona</h2>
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
        message="Olá Alexandre, preciso de um totem fotográfico para evento em São Paulo. Data e tipo de evento: "
        title="Orçamento para totem fotográfico"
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
            Perguntas frequentes sobre totem fotográfico
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

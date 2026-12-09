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

const URL_PATH = "/fotografia-de-times-e-equipes/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotografia de Times e Equipes em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Fotografia de equipes e times corporativos em São Paulo: foto oficial de grupo, retratos individuais padronizados e registros de celebração — para site, intranet, onboarding e apresentações comerciais.";

const HERO_CATEGORY = "fotografo-de-grupos-times-e-equipes";
const GALLERY_SLUGS = [
  "fotografo-de-grupos-times-e-equipes",
  "fotografia-corporativa-em-sao-paulo",
  "retrato-corporativo",
];

const pageFaqs: Faq[] = [
  {
    q: "Como organizar a foto oficial de uma equipe grande?",
    a: "Com planejamento de logística: altura e posição do fotógrafo, arranjo em fileiras, acesso para todos os rostos e uma sessão rápida — equipes de 50, 100 ou 300 pessoas são fotografadas em minutos com resultado profissional, sem tirar a tarde do time.",
  },
  {
    q: "Dá para fotografar no nosso escritório ou precisa ser em estúdio?",
    a: "Ambos funcionam. No escritório, montamos fundo e iluminação de estúdio no hall ou área comum; no estúdio da Alameda Santos, a equipe se desloca para uma sessão com produção completa. O padrão visual é o mesmo nos dois casos.",
  },
  {
    q: "E quando alguém faltar no dia da foto?",
    a: "Incluímos janela de reposição: a pessoa é fotografada depois e inserida no acervo no mesmo padrão — ninguém fica de fora do site da empresa por ter faltado no dia.",
  },
  {
    q: "Vocês fazem foto de equipe com clima descontraído?",
    a: "Sim. Além da foto oficial séria, produzimos variações espontâneas: comemoração, gesto do time, versões com e sem óculos, braços cruzados ou naturais — o RH escolhe o uso por canal.",
  },
  {
    q: "Qual o investimento para fotografar uma equipe?",
    a: "Equipes de até 10 pessoas: entre R$ 2.400 e R$ 3.200. De 10 a 30: entre R$ 3.900 e R$ 5.200. Acima de 30 pessoas, o valor depende do volume e da logística — use a calculadora do site ou envie o número de pessoas pelo WhatsApp.",
  },
];

const ANSWER_BLOCK =
  "Fotografia de times e equipes é a produção da imagem oficial de grupo: foto coletiva profissional, retratos individuais padronizados e registros de celebração — para site, intranet, onboarding e apresentações. Atendemos equipes de 10 a 300+ pessoas em São Paulo, com logística de sessão rápida.";

const blocos = [
  {
    h: "Foto oficial de grupo",
    p: "A imagem que representa a empresa: arranjo em fileiras, todos os rostos visíveis, iluminação uniforme — produzida em minutos, sem paralisar a operação.",
  },
  {
    h: "Retratos individuais",
    p: "Cada pessoa com retrato no mesmo padrão da equipe: para o site, assinatura de e-mail, intranet e LinkedIn corporativo.",
  },
  {
    h: "Variações de clima",
    p: "Versões sérias e descontraídas: comemoração, gesto do time, sorrisos naturais — o RH escolhe o tom por canal de uso.",
  },
  {
    h: "Novos integrantes",
    p: "Protocolo de padrão documentado: quem entra na equipe é fotografado depois no mesmo estilo, mantendo o acervo consistente ao longo dos anos.",
  },
  {
    h: "Celebrações e conquistas",
    p: "Registro de momentos de time: metas batidas, aniversários da empresa, confraternizações e celebrações internas.",
  },
  {
    h: "Logística sem transtorno",
    p: "Montagem rápida no hall ou sala do escritório, com agendamento por blocos — a empresa não para para a foto.",
  },
];

export const Route = createFileRoute("/fotografia-de-times-e-equipes")({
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
              name: "Fotografia de times e equipes em São Paulo",
              serviceType: "Foto oficial de grupo e retratos padronizados",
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
                  name: "Fotografia de times e equipes",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografiaDeTimesEEquipes,
});

function FotografiaDeTimesEEquipes() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotografia de times e equipes" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Foto oficial de equipe corporativa em São Paulo"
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
            Equipes e pessoas
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotografia de times e equipes
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Foto oficial de grupo, retratos padronizados e celebrações — a equipe inteira com padrão
            profissional, sem parar a operação.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, preciso fotografar minha equipe. Quantas pessoas: ")}`}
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
              Ver galeria de equipes
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip photos={SERVICE_PHOTO_STRIPS["/fotografia-de-times-e-equipes/"] ?? []} />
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
        message="Olá Alexandre, preciso fotografar minha equipe em São Paulo. Número de pessoas e local: "
        title="Orçamento para foto de equipe"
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
            Perguntas frequentes sobre fotografia de equipes
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

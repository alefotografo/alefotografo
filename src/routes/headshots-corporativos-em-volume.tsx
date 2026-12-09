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

const URL_PATH = "/headshots-corporativos-em-volume/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Headshots Corporativos em Volume: 10 a 300+ Colaboradores | Alê Fotógrafo SP";
const DESCRIPTION =
  "Produção de headshots corporativos em grande volume para empresas em São Paulo: estúdio móvel no escritório, fluxo por agendamento, padrão visual único para toda a equipe — de 10 a mais de 300 colaboradores em um ou mais dias.";

const HERO_CATEGORY = "retrato-corporativo";
const GALLERY_SLUGS = [
  "retrato-corporativo",
  "fotografo-de-retratos-profissionais",
  "banco-de-imagens-para-empresas",
];

const pageFaqs: Faq[] = [
  {
    q: "Como funciona um dia de headshots para a equipe inteira?",
    a: "Montamos um estúdio compacto no escritório (fundo, iluminação contínua e direção de pose) e atendemos por agendamento em slots de 5 a 10 minutos por pessoa. A pessoa chega, é dirigida em duas ou três poses, aprova no visor e segue o dia — sem fila e sem perder a manhã de trabalho.",
  },
  {
    q: "Quantas pessoas conseguem fotografar por dia?",
    a: "Com um estúdio móvel e agendamento, entre 60 e 120 pessoas por dia dependendo do tempo de slot e da logística do escritório. Equipes maiores são distribuídas em dois dias ou mais unidades — já produzimos para centenas de colaboradores em operações com várias sedes.",
  },
  {
    q: "Todo mundo vai ter a mesma foto?",
    a: "Não — o padrão é de iluminação, fundo e enquadramento, não de expressão. Cada pessoa é dirigida individualmente para uma pose natural e autoritária, e o resultado é um acervo com identidade visual única: a equipe inteira com cara de equipe, cada um com a própria cara.",
  },
  {
    q: "E quem não puder estar no dia da foto?",
    a: "Organizamos uma janela de reposição — um segundo mini-estúdio dias depois ou sessões avulsas no estúdio da Alameda Santos — para que ninguém fique com o avatar antigo no site da empresa. O acervo fecha 100% da equipe.",
  },
  {
    q: "Quanto custa headshot corporativo em volume?",
    a: "Headshot individual a partir de R$ 800; sessão de equipe de até 10 pessoas entre R$ 2.400 e R$ 3.200; operações de 10 a 30 pessoas entre R$ 3.900 e R$ 5.200; acima de 30 pessoas, o valor depende do volume, da logística e do prazo — simule na calculadora do site ou envie o número de pessoas pelo WhatsApp para orçamento fechado em até 1 dia útil.",
  },
];

const ANSWER_BLOCK =
  "Headshot corporativo em volume é a produção de retratos padronizados para equipes inteiras: estúdio móvel montado no escritório, atendimento por agendamento e direção individual de pose — de 10 a mais de 300 colaboradores com padrão visual único. Atendemos empresas em São Paulo e Grande SP há 35 anos.";

const blocos = [
  {
    h: "Estúdio móvel no escritório",
    p: "Fundo neutro ou de marca, iluminação de estúdio e direção de pose montados em uma sala ou área comum — a equipe não sai do prédio e a rotina da empresa quase não para.",
  },
  {
    h: "Agendamento sem fila",
    p: "Slots de 5 a 10 minutos com lista organizada por RH: cada pessoa é chamada na hora, fotografada em duas ou três poses e aprova no visor. Sem espera, sem produtividade perdida.",
  },
  {
    h: "Padrão visual único",
    p: "Mesmo fundo, mesma luz, mesmo enquadramento para todo mundo — o site institucional, o LinkedIn dos colaboradores e a apresentação comercial ganham consistência de marca.",
  },
  {
    h: "Direção para quem odeia foto",
    p: "A maioria das pessoas não gosta de ser fotografada. O trabalho de direção tira da pose engessada o retrato natural e seguro que funciona no LinkedIn e na intranet.",
  },
  {
    h: "Entrega organizada por pessoa",
    p: "Acervo entregue com arquivo nomeado por colaborador, versões em alta resolução e otimizadas para web, e tratamento profissional em todas as imagens — sem trabalho extra para o RH.",
  },
  {
    h: "Reposição para quem faltou",
    p: "Janela de reposição programada para quem estava fora no dia principal, em estúdio próprio ou em nova passada — o banco de imagens fecha completo.",
  },
];

export const Route = createFileRoute("/headshots-corporativos-em-volume")({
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
              name: "Headshots corporativos em volume em São Paulo",
              serviceType: "Produção de retratos corporativos para equipes inteiras",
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
                  name: "Headshots corporativos em volume",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: HeadshotsVolumePage,
});

function HeadshotsVolumePage() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Headshots corporativos em volume" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Headshots corporativos em volume para equipes em São Paulo"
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
            Retratos para equipes inteiras
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Headshots corporativos em volume: 10 a 300+ colaboradores
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Estúdio móvel no escritório, atendimento por agendamento e padrão visual único para toda
            a empresa — sem filas e sem parar a operação.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, preciso de headshots para a equipe inteira. Quantos colaboradores: ")}`}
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
              Ver galeria de retratos
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip photos={SERVICE_PHOTO_STRIPS["/headshots-corporativos-em-volume/"] ?? []} />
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
        <h2 className="font-display text-2xl font-semibold md:text-4xl">Como organizamos</h2>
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
        message="Olá Alexandre, preciso de headshots corporativos em volume para minha equipe. Número aproximado de pessoas: "
        title="Orçamento para headshots em volume"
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
            Perguntas frequentes sobre headshots em volume
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

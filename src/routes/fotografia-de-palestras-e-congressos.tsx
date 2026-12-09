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

const URL_PATH = "/fotografia-de-palestras-e-congressos/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotografia de Palestras e Congressos em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Cobertura fotográfica de palestras, congressos, fóruns e seminários corporativos em São Paulo: palestrantes no palco, plateia, painéis, networking e patrocinadores — com entrega rápida para divulgação.";

const HERO_CATEGORY = "fotografo-feiras-stands";
const GALLERY_SLUGS = ["fotografo-feiras-stands", "eventos-corporativos", "fotos-aereas"];

const pageFaqs: Faq[] = [
  {
    q: "O que está incluído na cobertura de um congresso?",
    a: "Palestrantes em ação no palco, plateia e reações, painéis de debate, sessões paralelas, networking nos corredores, estandes de patrocinadores e a estrutura do evento. O acervo final entrega o evento completo para relatórios, patrocinadores e divulgação da próxima edição.",
  },
  {
    q: "Vocês conseguem entregar fotos durante o evento?",
    a: "Sim. Para congressos, a seleção das melhores imagens do primeiro bloco pode ser entregue ainda pela manhã para alimentar redes sociais e assessorias de imprensa — combinamos o fluxo de entrega no briefing.",
  },
  {
    q: "Como funciona a cobertura de várias salas simultâneas?",
    a: "Com um fotógrafo, priorizamos os momentos-chave do roteiro principal; para múltiplas salas em paralelo, recomendamos equipe adicional — cada profissional cobre uma trilha e o acervo é consolidado no final do dia.",
  },
  {
    q: "Fotografam estandes de patrocinadores também?",
    a: "Sim, e isso é um dos principais motivos de patrocínio: cada patrocinador recebe imagens de alto padrão do próprio estande em operação — argumento forte para renovar o patrocínio na próxima edição.",
  },
  {
    q: "Qual o investimento para cobrir um congresso?",
    a: "Depende do número de dias, de salas simultâneas e da urgência de entrega. Congressos de um dia em São Paulo partem de R$ 3.500; eventos de múltiplos dias e salas têm proposta fechada por briefing. Envie o roteiro pelo WhatsApp.",
  },
];

const ANSWER_BLOCK =
  "Fotografia de palestras e congressos é a cobertura profissional de fóruns e seminários corporativos: palestrantes, painéis, plateia, networking e patrocinadores — com entrega rápida para divulgação. Atendemos congressos em São Paulo, com equipe dimensionável para múltiplas salas.";

const blocos = [
  {
    h: "Palestrantes no palco",
    p: "O palestrante no momento de maior impacto: gestos, slides contextuais e conexão com a plateia — o retrato de autoridade que ele mesmo usa depois.",
  },
  {
    h: "Painéis e debates",
    p: "Dinâmica de mesa-redonda registrada sem retratos amadores: cada participante individualmente e o conjunto do painel, para divulgação por todos os lados.",
  },
  {
    h: "Plateia e engajamento",
    p: "Público atento, perguntas, anotações e reações — a prova social que os organizadores usam para mostrar o sucesso do evento.",
  },
  {
    h: "Networking nos corredores",
    p: "Os encontros que justificam o evento: conversas, trocas de cartão e conexões nos intervalos, registrados com discrição.",
  },
  {
    h: "Estandes de patrocinadores",
    p: "Cada patrocinador com imagens profissionais do estande em operação — entregável que valoriza o pacote de patrocínio.",
  },
  {
    h: "Estrutura e branding",
    p: "O evento como produto: cenografia, sinalização, credenciamento e os bastidores da produção, para o portfólio da organizadora.",
  },
];

export const Route = createFileRoute("/fotografia-de-palestras-e-congressos")({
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
              name: "Fotografia de palestras e congressos em São Paulo",
              serviceType: "Cobertura fotográfica de congressos e fóruns corporativos",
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
                  name: "Fotografia de palestras e congressos",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografiaDePalestrasECongressos,
});

function FotografiaDePalestrasECongressos() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotografia de palestras e congressos" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Fotografia de palestras e congressos corporativos em São Paulo"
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
            Eventos e conhecimento
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotografia de palestras e congressos
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Do keynote ao painel, da plateia ao networking: o congresso inteiro documentado para
            divulgação, patrocinadores e a próxima edição.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, estou organizando um congresso/palestra e preciso de fotografia. Data, local e número de salas: ")}`}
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
              Ver galeria de feiras e eventos
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip photos={SERVICE_PHOTO_STRIPS["/fotografia-de-palestras-e-congressos/"] ?? []} />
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
        message="Olá Alexandre, estou organizando um congresso em São Paulo e preciso de cobertura fotográfica. Datas, local e estrutura: "
        title="Orçamento para congresso"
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
            Perguntas frequentes sobre cobertura de congressos
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

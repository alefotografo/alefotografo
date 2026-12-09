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

const URL_PATH = "/fotografia-para-farmaceuticas-e-saude/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotografia para Farmacêuticas e Indústria da Saúde em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Fotografia industrial e institucional para farmacêuticas, laboratórios e indústria da saúde em São Paulo: plantas fabris, linhas de produção, laboratórios, equipes e eventos — registro técnico com estética corporativa.";

const HERO_CATEGORY = "fotos-para-clinicas-medicas";
const GALLERY_SLUGS = [
  "fotos-para-clinicas-medicas",
  "fotografia-industrial",
  "fotografia-de-logistica",
];

const pageFaqs: Faq[] = [
  {
    q: "Por que uma farmacêutica precisa de fotografia profissional?",
    a: "Porque a imagem da indústria de saúde é regulada e escrutinada: instalações fotografadas com precisão técnica sustentam credibilidade em licitações, relatórios, comunicação com órgãos e apresentações para parceiros. Imagens amadoras comprometem a percepção de qualidade que o setor exige.",
  },
  {
    q: "Vocês fotografam plantas fabris e linhas de produção?",
    a: "Sim: é a especialidade industrial aplicada à saúde — linhas de produção, salas limpas, laboratórios de controle de qualidade, centros de pesquisa e logística, com fotógrafos preparados para os protocolos de acesso (EPI, treinamento, biossegurança) do setor.",
  },
  {
    q: "Como funciona o acesso a áreas controladas?",
    a: "Antes do dia de produção, alinhamos com o cliente os requisitos do local: EPI obrigatório, treinamentos, acompanhamento interno e limites de circulação. A equipe chega preparada e respeita cada protocolo — a produção não para por nossa causa.",
  },
  {
    q: "Além da planta, o que mais entra no escopo?",
    a: "Equipes em trabalho, liderança executiva, eventos científicos e corporativos, retratos do corpo técnico e imagens de tecnologia e pesquisa — o acervo completo da operação para relatórios, site institucional e comunicação.",
  },
  {
    q: "Qual o investimento em fotografia para a indústria da saúde?",
    a: "Projetos industriais são fechados por briefing: número de plantas, áreas controladas, dias de produção e entregáveis definem o valor. Envie a estrutura pelo WhatsApp e receba proposta em até 1 dia útil.",
  },
];

const ANSWER_BLOCK =
  "Fotografia para farmacêuticas e indústria da saúde é o registro técnico da operação com estética corporativa: plantas fabris, linhas de produção, laboratórios, equipes e eventos — imagens que sustentam credibilidade em licitações, relatórios e comunicação do setor. Atendemos a indústria da saúde em São Paulo, com respeito total aos protocolos de biossegurança.";

const blocos = [
  {
    h: "Plantas e linhas de produção",
    p: "Salas limpas, envase, controle de qualidade e logística fotografados com precisão técnica — a operação documentada para relatórios e credibilidade.",
  },
  {
    h: "Laboratórios e pesquisa",
    p: "Ciência em ação: pesquisadores, equipamentos e processos de P&D com estética limpa que comunica inovação e rigor.",
  },
  {
    h: "Protocolos de acesso",
    p: "Equipe preparada para EPI, treinamentos e acompanhamento interno: a produção fotográfica nunca interrompe a produção industrial.",
  },
  {
    h: "Liderança e corpo técnico",
    p: "Retratos executivos e do corpo técnico no mesmo padrão da planta — a indústria apresentada por quem a opera.",
  },
  {
    h: "Eventos científicos",
    p: "Simpósios, congressos, lançamentos de produto e convenções com cobertura completa de foto e vídeo.",
  },
  {
    h: "Acervo regulado",
    p: "Imagens com gestão de direitos e licenças adequadas ao setor — uso em materiais regulatórios e institucionais sem risco.",
  },
];

export const Route = createFileRoute("/fotografia-para-farmaceuticas-e-saude")({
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
              name: "Fotografia para farmacêuticas e indústria da saúde em São Paulo",
              serviceType: "Fotografia industrial e institucional para saúde",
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
                  name: "Fotografia para farmacêuticas",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografiaParaFarmaceuticasESaude,
});

function FotografiaParaFarmaceuticasESaude() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotografia para farmacêuticas" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Fotografia industrial para indústria farmacêutica em São Paulo"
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
            Indústria da saúde
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotografia para farmacêuticas e indústria da saúde
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Plantas fabris, laboratórios e equipes registrados com precisão técnica e estética
            corporativa — credibilidade para o setor mais escrutinado.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, sou da indústria da saúde e preciso de fotografia. Estrutura: ")}`}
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
              Ver galeria de fotografia industrial
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip
          photos={SERVICE_PHOTO_STRIPS["/fotografia-para-farmaceuticas-e-saude/"] ?? []}
        />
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
        message="Olá Alexandre, sou da indústria da saúde em São Paulo e preciso de fotografia. Estrutura e necessidade: "
        title="Orçamento para indústria da saúde"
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
            Perguntas frequentes sobre fotografia para a indústria da saúde
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

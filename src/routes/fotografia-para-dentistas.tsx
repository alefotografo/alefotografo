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

const URL_PATH = "/fotografia-para-dentistas/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotografia para Dentistas e Clínicas Odontológicas em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Fotografia profissional para dentistas e clínicas odontológicas em São Paulo: retratos da equipe, ambientes, atendimento e sorrisos — imagens que transmitem confiança e tecnologia para pacientes que pesquisam antes de agendar.";

const HERO_CATEGORY = "ensaio-fotografico-para-dentistas";
const GALLERY_SLUGS = [
  "ensaio-fotografico-para-dentistas",
  "fotos-para-clinicas-medicas",
  "retrato-corporativo",
];

const pageFaqs: Faq[] = [
  {
    q: "Por que um dentista precisa de fotografia profissional?",
    a: "Porque o paciente pesquisa antes de agendar: compara o site, o Instagram e o Google da clínica. Imagens de consultório, equipe e atendimento com qualidade profissional comunicam biossegurança, tecnologia e cuidado — e convertem a pesquisa em agendamento.",
  },
  {
    q: "O que fotografamos em uma clínica odontológica?",
    a: "O conjunto completo: recepção e consultórios, equipamentos e tecnologia instalada, equipe em ação, atendimento ao paciente (com autorização) e retratos do corpo clínico — tudo no padrão visual que a clínica usa no site e nas redes.",
  },
  {
    q: "Vocês fotografam casos clínicos (antes e depois)?",
    a: "Sim, com protocolo: casos documentados com autorização do paciente, luz padronizada e enquadramento consistente para comparação honesta — a prova técnica do trabalho do dentista.",
  },
  {
    q: "Retratos da equipe também entram no pacote?",
    a: "Sim: dentistas, ortodontistas, assistentes e recepção com o mesmo padrão visual — o rosto da clínica consistente no site, no Google e no LinkedIn. Sessões de reposição mantêm o padrão quando a equipe muda.",
  },
  {
    q: "Qual o investimento para fotografar uma clínica odontológica?",
    a: "Projetos de clínica são fechados por briefing: número de consultórios, equipe e necessidade de casos clínicos definem o escopo. Sessões de retrato da equipe seguem a faixa corporativa. Envie a estrutura pelo WhatsApp para proposta em até 1 dia útil.",
  },
];

const ANSWER_BLOCK =
  "Fotografia para dentistas é o conjunto de imagens que apresenta a clínica odontológica: consultórios, tecnologia, equipe em atendimento e retratos do corpo clínico — prova visual de biossegurança e cuidado que converte a pesquisa do paciente em agendamento. Atendemos clínicas em São Paulo, com protocolo de privacidade.";

const blocos = [
  {
    h: "Consultórios e tecnologia",
    p: "Cadeiras, equipamentos e estrutura fotografados com estética limpa e precisa — tecnologia instalada como argumento de escolha.",
  },
  {
    h: "Equipe em atendimento",
    p: "Dentistas e assistentes em situações reais de atendimento, com naturalidade e respeito ao paciente — o cuidado visto de perto.",
  },
  {
    h: "Casos clínicos documentados",
    p: "Antes e depois com luz e enquadramento padronizados: comparação honesta que sustenta a reputação técnica da clínica.",
  },
  {
    h: "Retratos do corpo clínico",
    p: "Dentistas e especialistas com direção de pose e padrão único — a confiança que o paciente procura no primeiro contato.",
  },
  {
    h: "Protocolo de privacidade",
    p: "Nenhum paciente fotografado sem autorização formal; combinamos setores e regras com a clínica antes do dia de produção.",
  },
  {
    h: "Entrega para todos os canais",
    p: "Imagens em alta para o site e versões para Instagram e Google, tratadas em todas as fotografias.",
  },
];

export const Route = createFileRoute("/fotografia-para-dentistas")({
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
              name: "Fotografia para dentistas e clínicas odontológicas em São Paulo",
              serviceType: "Fotografia institucional para odontologia",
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
                  name: "Fotografia para dentistas",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografiaParaDentistas,
});

function FotografiaParaDentistas() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotografia para dentistas" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Fotografia de clínica odontológica em São Paulo"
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
            Saúde odontológica
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotografia para dentistas e clínicas odontológicas
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Consultórios, equipe e casos clínicos com o padrão visual que transforma a pesquisa do
            paciente em agendamento.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, sou de uma clínica odontológica e preciso de fotografia. Estrutura: ")}`}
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
              Ver galeria para dentistas
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip photos={SERVICE_PHOTO_STRIPS["/fotografia-para-dentistas/"] ?? []} />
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
        message="Olá Alexandre, sou de uma clínica odontológica em São Paulo e preciso de fotografia. Estrutura e necessidade: "
        title="Orçamento para clínica odontológica"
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
            Perguntas frequentes sobre fotografia para dentistas
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

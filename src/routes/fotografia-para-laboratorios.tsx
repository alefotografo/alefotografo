import { createFileRoute, Link } from "@tanstack/react-router";
import { categories } from "@/data/catalog";
import { site } from "@/data/site";
import { buildMeta, SITE_ORIGIN } from "@/lib/seo";
import { FaqList } from "@/components/site/Faq";
import { aggregateRatingSchema, reviewSchema } from "@/data/reviews";
import type { Faq } from "@/lib/faqs";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { StatsBand } from "@/components/site/StatsBand";
import { serviceStats } from "@/data/stats";
import { BlockText } from "@/components/site/BlockText";
import { SectionCta } from "@/components/site/SectionCta";

const URL_PATH = "/fotografia-para-laboratorios/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotografia para Laboratórios e Saúde Corporativa em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Fotografia para laboratórios, clínicas e empresas de saúde em São Paulo: equipamentos, ambientes técnicos, equipes e processos registrados com precisão, organização e respeito à rotina do local.";

const GALLERY_SLUGS = [
  "fotos-para-clinicas-medicas",
  "fotografia-industrial",
  "fotografia-institucional-em-saopaulo",
];

const pageFaqs: Faq[] = [
  {
    q: "O que a fotografia de laboratório registra?",
    a: "Equipamentos e instrumentos, ambientes técnicos, equipes em atividade, processos de análise e áreas de atendimento. O objetivo é apresentar a estrutura e a capacidade técnica da instituição com clareza e precisão visual.",
  },
  {
    q: "A captação interfere na rotina do laboratório?",
    a: "Não. O cronograma é montado com o responsável pelo local: fotografamos entre os atendimentos e processos, respeitando biossegurança, áreas restritas e normas do local. Em ambientes sensíveis, o acesso segue as orientações da equipe técnica.",
  },
  {
    q: "Vocês fotografam também as instalações de atendimento?",
    a: "Sim. Recepções, salas de coleta, salas de atendimento e ambientes de espera fazem parte do escopo — são as imagens que apresentam a estrutura ao paciente antes da primeira visita, além de equipes e retratos dos profissionais.",
  },
  {
    q: "Quanto custa fotografia para laboratórios em São Paulo?",
    a: "Depende do número de unidades, da área a fotografar e da combinação com retratos da equipe. Envie o endereço e o escopo pelo WhatsApp e receba o valor em até 1 dia útil.",
  },
];

const ANSWER_BLOCK =
  "Fotografia para laboratórios registra equipamentos, ambientes técnicos, equipes e processos com precisão e sem interromper a rotina do local, respeitando normas de biossegurança. Atendemos laboratórios, clínicas e empresas de saúde em São Paulo e região, com entrega tratada em até 3 dias úteis.";

const blocos = [
  {
    h: "Equipamentos e tecnologia",
    p: "Instrumentos, analisadores e áreas técnicas fotografados com enquadramento preciso e iluminação controlada — a imagem que comprova a estrutura diante de clientes e parceiros.",
  },
  {
    h: "Equipes e processos",
    p: "Profissionais em atividade real, com postura segura e EPI, documentando a capacidade técnica da operação para comunicação institucional e materiais comerciais.",
  },
  {
    h: "Ambientes de atendimento",
    p: "Recepção, salas de coleta e espera fotografadas com organização e acolhimento — a apresentação da estrutura antes da primeira visita do paciente ou cliente.",
  },
  {
    h: "Retratos dos profissionais",
    p: "Retratos individuais e de equipe, em ambiente de trabalho ou com fundo neutro, padronizados para site, diretório e materiais de apresentação.",
  },
  {
    h: "Redes de unidades",
    p: "Padronização visual entre unidades: a mesma direção de foto aplicada em cada endereço, para marcas que precisam de consistência em todo o grupo.",
  },
  {
    h: "Banco de imagens de saúde",
    p: "Acervo organizado por unidade e tema para alimentar site, campanhas, propostas comerciais e comunicação interna ao longo do ano.",
  },
];

export const Route = createFileRoute("/fotografia-para-laboratorios")({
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
              name: "Fotografia para laboratórios e empresas de saúde em São Paulo",
              serviceType: "Fotografia laboratorial, clínica e de saúde corporativa",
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
                  name: "Fotografia para laboratórios",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografiaParaLaboratoriosPage,
});

function FotografiaParaLaboratoriosPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotografia para laboratórios" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/85 to-background/50" />
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-ember">
            Laboratórios e saúde corporativa
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotografia para laboratórios e empresas de saúde em São Paulo
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Equipamentos, ambientes técnicos, equipes e processos registrados com precisão — sem
            interromper a rotina e com respeito total às normas do local.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, preciso de fotografia para nosso laboratório. Pode orçar?")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-sm bg-ember px-6 py-3 text-sm font-medium text-accent-foreground hover:bg-ember-glow"
            >
              Solicitar orçamento
            </a>
            <Link
              to="/fotografia-para-clinicas/"
              className="inline-flex rounded-sm border border-border px-6 py-3 text-sm font-medium hover:border-ember"
            >
              Ver fotografia para clínicas
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <section className="mx-auto max-w-7xl px-5 pt-14 md:px-8 md:pt-16">
        <p
          data-answer-block
          className="max-w-3xl border-l-2 border-ember pl-5 text-lg font-medium text-foreground md:text-xl"
        >
          {ANSWER_BLOCK}
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <h2 className="font-display text-2xl font-semibold md:text-4xl">O que fotografamos</h2>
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
        message="Olá Alexandre, preciso de fotografia para laboratório/saúde em São Paulo. Pode me enviar um orçamento?"
        title="Orçamento para laboratórios"
      />

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <h2 className="font-display text-2xl font-semibold md:text-4xl">Galerias relacionadas</h2>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          Produções publicadas em áreas correlatas de saúde, indústria e institucional.
        </p>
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
            Perguntas frequentes sobre fotografia para laboratórios
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

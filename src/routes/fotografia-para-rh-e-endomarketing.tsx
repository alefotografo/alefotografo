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

const URL_PATH = "/fotografia-para-rh-e-endomarketing/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotografia para RH e Endomarketing em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Fotografia corporativa para RH e endomarketing em São Paulo: colaboradores em situações reais de trabalho, treinamentos, programas internos e campanhas de employer branding — imagens que valorizam as pessoas da empresa.";

const HERO_CATEGORY = "fotografia-corporativa-em-sao-paulo";
const GALLERY_SLUGS = [
  "fotografia-corporativa-em-sao-paulo",
  "fotografo-de-grupos-times-e-equipes",
  "eventos-corporativos",
];

const pageFaqs: Faq[] = [
  {
    q: "Para que o RH usa fotografia profissional?",
    a: "Para employer branding (site de carreiras, LinkedIn de recrutamento), comunicação interna (intranet, murais, campanhas), documentação de programas (treinamentos, onboarding, SIPAT), endomarketing e ações de reconhecimento. Pessoas reais da empresa em situações reais superam qualquer banco de imagem.",
  },
  {
    q: "Vocês fotografam colaboradores no dia a dia, sem produção?",
    a: "Sim, e é o formato mais valioso para endomarketing: o fotógrafo circula pela empresa registrando o trabalho real — operação, reuniões, treinamento e interação — com interferência mínima na rotina. O resultado transmite autenticidade que cena posada não tem.",
  },
  {
    q: "Como convencer colaboradores que não gostam de foto?",
    a: "Trabalhamos com abordagem discreta e respeitosa: ninguém é forçado, os avisos são combinados com o RH e as imagens são aprovadas antes do uso quando solicitado. A experiência mostra que a resistência cai quando as pessoas se reconhecem bem fotografadas.",
  },
  {
    q: "Dá para contratar um banco de imagens contínuo do RH?",
    a: "Sim. Contratos mensais ou trimestrais mantêm o acervo sempre atualizado: novos colaboradores, novos programas, campanhas sazonais e eventos internos entram no banco continuamente — ideal para empresas com comunicação interna ativa.",
  },
  {
    q: "Qual o investimento para projetos de RH?",
    a: "Dias de produção interna seguem a faixa de diária corporativa (R$ 2.000–3.500 para até 4h; jornada completa conforme escopo); contratos contínuos mensais têm valor fechado por volume de demanda. Envie o plano de uso pelo WhatsApp para proposta.",
  },
];

const ANSWER_BLOCK =
  "Fotografia para RH e endomarketing é a produção de imagens com e sobre as pessoas da empresa: colaboradores em trabalho real, treinamentos, programas internos e campanhas de employer branding — autenticidade que valoriza o time e atrai talentos. Atendemos empresas em São Paulo com produção única ou contrato contínuo.";

const blocos = [
  {
    h: "Gente real em trabalho real",
    p: "O dia a dia registrado com discrição: operação, reuniões e interações autênticas — nada de sorrisos forçados para a câmera.",
  },
  {
    h: "Employer branding",
    p: "Imagens para site de carreiras, LinkedIn de recrutamento e campanhas de atração: a cultura da empresa mostrada por quem vive ela.",
  },
  {
    h: "Programas e treinamentos",
    p: "Onboarding, academias, SIPAT, programas de desenvolvimento e workshops documentados — cada edição com registro profissional.",
  },
  {
    h: "Reconhecimento e premiação interna",
    p: "Mérito, aniversários, tempo de casa e celebrações internas: momentos que constroem pertencimento registrados com carinho.",
  },
  {
    h: "Banco de imagens contínuo",
    p: "Contratos mensais mantêm o acervo sempre fresco: novos colaboradores, campanhas e eventos alimentam o banco continuamente.",
  },
  {
    h: "Respeito e aprovação",
    p: "Ninguém fotografado contra a vontade; uso das imagens aprovado com o RH e pela pessoa quando solicitado — política clara de privacidade.",
  },
];

export const Route = createFileRoute("/fotografia-para-rh-e-endomarketing")({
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
              name: "Fotografia para RH e endomarketing em São Paulo",
              serviceType: "Banco de imagens de pessoas para comunicação interna",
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
                  name: "Fotografia para RH e endomarketing",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografiaParaRhEEndomarketing,
});

function FotografiaParaRhEEndomarketing() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotografia para RH e endomarketing" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Colaboradores em trabalho real fotografados para endomarketing"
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
            Pessoas e cultura
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotografia para RH e endomarketing
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Colaboradores em trabalho real, programas internos e employer branding — a imagem que
            atrai talento e fortalece a cultura.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, sou do RH/comunicação e preciso de fotografia. Uso: ")}`}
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
              Ver galeria corporativa
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip photos={SERVICE_PHOTO_STRIPS["/fotografia-para-rh-e-endomarketing/"] ?? []} />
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
        message="Olá Alexandre, sou de RH/comunicação interna e preciso de fotografia. O que precisamos: "
        title="Orçamento para projeto de RH"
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
            Perguntas frequentes sobre fotografia para RH
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

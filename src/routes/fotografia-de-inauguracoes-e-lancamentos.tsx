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

const URL_PATH = "/fotografia-de-inauguracoes-e-lancamentos/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotografia de Inaugurações e Lançamentos em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Cobertura fotográfica de inaugurações, lançamentos e aberturas corporativas em São Paulo: autoridades, descerramento de placa, coquetel, público e a estrutura do evento — com entrega expressa para imprensa e redes.";

const HERO_CATEGORY = "eventos-corporativos";
const GALLERY_SLUGS = [
  "eventos-corporativos",
  "fotografia-institucional-em-saopaulo",
  "fotos-aereas",
];

const pageFaqs: Faq[] = [
  {
    q: "O que não pode faltar na cobertura de uma inauguração?",
    a: "O momento central — descerramento de placa, corte de fita ou botão de acionamento — com autoridades e o logotipo visíveis; a presença de convidados, o coquetel e a estrutura montada. São essas imagens que vão para imprensa, relatórios e histórico da empresa.",
  },
  {
    q: "Como garantir a foto do momento do descerramento?",
    a: "Preparo prévio: posição definida antes do momento, leitura do roteiro com o cerimonialista e câmera pronta com a lente certa. O momento acontece uma vez só — ele é tratado como o ponto crítico da cobertura.",
  },
  {
    q: "Vocês entregam fotos ainda no dia da inauguração?",
    a: "Sim, com o serviço de entrega expressa: uma seleção das principais imagens é enviada algumas horas após o evento para imprensa, redes sociais e release — combinado no briefing.",
  },
  {
    q: "Atendem inaugurações fora da capital?",
    a: "Sim, atendemos Grande São Paulo, interior e outras cidades com acréscimo de deslocamento combinado no orçamento. O endereço e o horário do evento entram no briefing para logística de deslocamento.",
  },
  {
    q: "Qual o investimento para cobrir uma inauguração?",
    a: "Coberturas de 4 horas partem de R$ 3.500; eventos com estrutura maior, múltiplos ambientes ou equipe de vídeo têm proposta fechada. Envie data, local e estimativa de convidados pelo WhatsApp.",
  },
];

const ANSWER_BLOCK =
  "Fotografia de inaugurações é a cobertura do grande dia da empresa: autoridades, descerramento de placa, coquetel, público e estrutura — com preparo prévio para o momento central e entrega expressa para imprensa. Atendemos inaugurações e lançamentos em São Paulo e região.";

const blocos = [
  {
    h: "O momento central",
    p: "Descerramento de placa, corte de fita ou acionamento: posição preparada, autoridades e logotipo no enquadramento — o registro histórico do marco da empresa.",
  },
  {
    h: "Autoridades e convidados",
    p: "Prefeitos, secretários, diretores e parceiros recebidos e registrados com protocolo — cada um sai com imagem profissional do evento.",
  },
  {
    h: "Coquetel e recepção",
    p: "A celebração: convidados circulando, brindes, decoração e atrações — a atmosfera do sucesso em imagem.",
  },
  {
    h: "Estrutura e branding",
    p: "A fachada, a sinalização, o stand e cada detalhe de produção do evento — o investimento documentado para relatório e histórico.",
  },
  {
    h: "Entrega expressa",
    p: "Seleção das principais imagens enviadas horas após o evento para imprensa, release e redes sociais — a notícia sai no mesmo dia.",
  },
  {
    h: "Vídeo e aéreas",
    p: "Cobertura em vídeo do evento, depoimentos de autoridades e imagens aéreas da fachada e do entorno, quando contratados.",
  },
];

export const Route = createFileRoute("/fotografia-de-inauguracoes-e-lancamentos")({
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
              name: "Fotografia de inaugurações e lançamentos em São Paulo",
              serviceType: "Cobertura fotográfica de inaugurações corporativas",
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
                  name: "Fotografia de inaugurações",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografiaDeInauguracoesELancamentos,
});

function FotografiaDeInauguracoesELancamentos() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotografia de inaugurações" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Cobertura de inauguração corporativa em São Paulo"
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
            Eventos de marca
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotografia de inaugurações e lançamentos
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            O grande dia da empresa registrado por inteiro: do descerramento de placa ao coquetel,
            com entrega expressa para imprensa.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, temos uma inauguração/lançamento e precisamos de fotografia. Data e local: ")}`}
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
        <PhotoStrip
          photos={SERVICE_PHOTO_STRIPS["/fotografia-de-inauguracoes-e-lancamentos/"] ?? []}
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
        message="Olá Alexandre, vamos inaugurar um espaço em São Paulo e precisamos de cobertura fotográfica. Data, local e porte: "
        title="Orçamento para inauguração"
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
            Perguntas frequentes sobre cobertura de inaugurações
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

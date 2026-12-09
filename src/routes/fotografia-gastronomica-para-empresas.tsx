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

const URL_PATH = "/fotografia-gastronomica-para-empresas/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Fotografia Gastronômica para Empresas em SP | Alê Fotógrafo";
const DESCRIPTION =
  "Fotografia gastronômica corporativa em São Paulo: cardápios de restaurantes empresariais, catering de eventos, produtos alimentícios e bebidas — still apetitoso para cardápios, e-commerce e marketing de food service.";

const HERO_CATEGORY = "fotografo-de-culinaria";
const GALLERY_SLUGS = [
  "fotografo-de-culinaria",
  "fotos-para-restaurantes",
  "fotografo-de-drinks-coqueteis",
];

const pageFaqs: Faq[] = [
  {
    q: "Que tipo de empresa contrata fotografia gastronômica?",
    a: "Restaurantes corporativos e bandejões, empresas de catering e eventos, fabricantes de alimentos e bebidas, dark kitchens, redes de restaurantes e hotéis — qualquer negócio cuja vitrine é o prato. O material atende cardápios, e-commerce, redes sociais e catálogos de venda.",
  },
  {
    q: "Como é feita a sessão de fotos de pratos?",
    a: "Em estúdio com luz controlada ou no próprio ambiente da empresa, com food stylist quando contratado. Cada prato é composto para a câmera: ângulo, textura, vapor, brilho e frescor — o prato do dia a dia fotografado como o prato da capa.",
  },
  {
    q: "Vocês fotografam bebidas e drinks também?",
    a: "Sim. Bebidas com gelo real, cristal de condensação, backlight de transparência e composição de bar — para cartas de drinks, lançamentos de produto e campanhas de bares e restaurantes.",
  },
  {
    q: "O catering de eventos corporativos pode ser fotografado em ação?",
    a: "Sim: a equipe montando o bufê, a mesa posta, o serviço durante o evento e o resultado final — imagens que a empresa de catering usa para vender o próximo evento.",
  },
  {
    q: "Qual o investimento em fotografia gastronômica?",
    a: "Sessões de still partem de R$ 1.500 para um lote de pratos em estúdio; projetos de cardápio completo, bebidas e cobertura de operação em eventos têm proposta por briefing. Envie a quantidade de itens e o uso das imagens pelo WhatsApp.",
  },
];

const ANSWER_BLOCK =
  "Fotografia gastronômica para empresas é o still profissional de pratos, bebidas e operações de food service: cardápios de restaurantes corporativos, catering de eventos e produtos alimentícios — imagens que dão fome e vendem. Atendemos restaurantes, caterings e indústrias de alimentos em São Paulo.";

const blocos = [
  {
    h: "Pratos e cardápios",
    p: "Cada prato composto para a câmera: ângulo certo, textura, frescor e brilho — do cardápio impresso ao delivery, a imagem que fecha pedido.",
  },
  {
    h: "Bebidas e drinks",
    p: "Gelo cristalino, condensação real e luz de transparência: cartas de drinks, lançamentos e campanhas de bares e restaurantes.",
  },
  {
    h: "Catering em eventos",
    p: "A operação de food service em ação: bufê montando, mesa posta, serviço e resultado final — o portfólio que vende o próximo evento.",
  },
  {
    h: "Produtos alimentícios",
    p: "Embalagens, linhas de produto e ingredientes para e-commerce, catálogos e materiais de venda de indústrias e marcas.",
  },
  {
    h: "Ambientes de alimentação",
    p: "Restaurantes corporativos, copas e áreas de convivência fotografadas para projetos de arquitetura e facility management.",
  },
  {
    h: "Entrega por canal",
    p: "Versões otimizadas para cardápio impresso, redes sociais, iFood/e-commerce e apresentações comerciais — cada canal com seu corte e resolução.",
  },
];

export const Route = createFileRoute("/fotografia-gastronomica-para-empresas")({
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
              name: "Fotografia gastronômica para empresas em São Paulo",
              serviceType: "Still de pratos, bebidas e food service",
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
                  name: "Fotografia gastronômica",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografiaGastronomicaParaEmpresas,
});

function FotografiaGastronomicaParaEmpresas() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Fotografia gastronômica" },
        ]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Fotografia gastronômica corporativa em São Paulo"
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
            Gastronomia e food service
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Fotografia gastronômica para empresas
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Pratos, bebidas e catering em imagem profissional: o still que dá fome e transforma
            cardápio em ferramenta de venda.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá Alexandre, preciso de fotografia gastronômica. Tipo de projeto: ")}`}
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
              Ver galeria de culinária
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip
          photos={SERVICE_PHOTO_STRIPS["/fotografia-gastronomica-para-empresas/"] ?? []}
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
        message="Olá Alexandre, preciso de fotografia gastronômica em São Paulo. Quantidade de itens e uso: "
        title="Orçamento para fotografia gastronômica"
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
            Perguntas frequentes sobre fotografia gastronômica
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

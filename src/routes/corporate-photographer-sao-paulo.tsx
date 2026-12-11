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
import { serviceStatsEn } from "@/data/stats";
import { BlockText } from "@/components/site/BlockText";
import { SectionCta } from "@/components/site/SectionCta";
import { PhotoStrip } from "@/components/site/PhotoStrip";
import { SERVICE_PHOTO_STRIPS } from "@/data/servicePhotoStrips";

const URL_PATH = "/corporate-photographer-sao-paulo/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE =
  "Corporate Photographer in São Paulo, Brazil | Alê Fotógrafo — Business, Events & Executive Portraits";
const DESCRIPTION =
  "Corporate photographer in São Paulo for executive portraits, business events, industrial and logistics photography, architecture and aerial drone imagery. English-speaking service, invoice issued, 35 years of experience.";

const HERO_CATEGORY = "banco-de-imagens-para-empresas";
const GALLERY_SLUGS = [
  "fotografo-de-retratos-corporativos",
  "fotografo-de-eventos-corporativos",
  "fotografia-industrial",
];

const pageFaqs: Faq[] = [
  {
    q: "Do you work with international companies visiting São Paulo?",
    a: "Yes. I cover trade shows, conferences and corporate events for international teams visiting São Paulo, with English-speaking coordination, briefing before the event and delivery organized for global marketing teams. Invoicing and contracts are available for foreign companies.",
  },
  {
    q: "What corporate photography services do you offer?",
    a: "Executive portraits and headshots, team photography, corporate event coverage, industrial and logistics photography, architecture and interiors, product photography, aerial drone imagery and corporate video production.",
  },
  {
    q: "How fast is the delivery?",
    a: "The edited selection is delivered within up to 3 business days. For events, a same-day preview can be arranged for social media and press use. Final files are delivered in high resolution with commercial usage rights.",
  },
  {
    q: "Do you issue invoices and contracts?",
    a: "Yes. The company has an active CNPJ (Brazilian business registration) for 25 years and issues official invoices (nota fiscal) for every project, along with a service contract and image usage agreement.",
  },
];

const ANSWER_BLOCK =
  "Alê Fotógrafo is a corporate photography studio in São Paulo, Brazil, with 35 years of professional experience: executive portraits, corporate events, industrial, logistics and architecture photography, aerial drone imagery and corporate video. English-speaking service, contracts and official invoicing for Brazilian and international companies.";

const blocos = [
  {
    h: "Executive portraits & headshots",
    p: "Board members, directors and teams photographed at your office, at the studio near Av. Paulista, or on location — consistent, natural, ready for LinkedIn, annual reports and press.",
  },
  {
    h: "Corporate events & trade shows",
    p: "Conferences, conventions, trade show booths and company celebrations covered with a documentary eye: keynotes, networking, awards and the moments that matter, delivered within days.",
  },
  {
    h: "Industrial & logistics",
    p: "Plants, warehouses, fleets and teams in operation — imagery that proves scale and capability for B2B marketing, proposals and annual reports, captured without stopping your operation.",
  },
  {
    h: "Architecture & aerials",
    p: "Buildings, offices, real estate developments and drone aerials with corrected perspectives and controlled light — for architects, developers and corporate marketing teams.",
  },
  {
    h: "Corporate video",
    p: "Institutional films, event videos and testimonials produced by the same team, in up to 4K, with aerials and editing included — one crew, one schedule, one delivery.",
  },
  {
    h: "Image banks for companies",
    p: "Custom photo banks that keep your website, campaigns and sales materials supplied for months — no generic stock photos, only your real operation.",
  },
];

export const Route = createFileRoute("/corporate-photographer-sao-paulo")({
  head: () => ({
    meta: buildMeta({ title: TITLE, description: DESCRIPTION, path: URL_PATH }),
    links: [
      { rel: "canonical", href: CANONICAL },
      { rel: "alternate", hrefLang: "en", href: CANONICAL },
      { rel: "alternate", hrefLang: "pt-BR", href: `${SITE_ORIGIN}/fotografo-corporativo/` },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: "Corporate photographer in São Paulo, Brazil",
              serviceType: "Corporate photography, executive portraits and business events",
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
              inLanguage: "en",
              speakable: {
                "@type": "SpeakableSpecification",
                cssSelector: ["[data-answer-block]", "[data-faq-question]", "[data-faq-answer]"],
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE_ORIGIN },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Corporate photographer (EN)",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: CorporatePhotographerPage,
});

function CorporatePhotographerPage() {
  const hero = categories.find((c) => c.slug === HERO_CATEGORY)?.cover;

  return (
    <>
      <Breadcrumbs
        items={[{ label: "Início", to: "/" }, { label: "Corporate photographer (EN)" }]}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          {hero ? (
            <img
              src={imgUrl(hero, 1440)}
              srcSet={imgSrcSet(hero)}
              alt="Corporate photographer in São Paulo"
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
            English · Serving international companies in São Paulo
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Corporate photographer in São Paulo, Brazil
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Executive portraits, business events, industrial and logistics photography, architecture
            and aerial drone imagery — one experienced team, English-speaking coordination, official
            invoicing.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi Alexandre, I need a corporate photographer in São Paulo. Can you send a quote?")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-sm bg-ember px-6 py-3 text-sm font-medium text-accent-foreground hover:bg-ember-glow"
            >
              Request a quote
            </a>
            <Link
              to="/fotografo-corporativo/$slug/"
              params={{ slug: HERO_CATEGORY }}
              className="inline-flex rounded-sm border border-border px-6 py-3 text-sm font-medium hover:border-ember"
            >
              View work gallery
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStatsEn()} />

      <div className="pt-10">
        <PhotoStrip photos={SERVICE_PHOTO_STRIPS[URL_PATH] ?? []} />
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
        <h2 className="font-display text-2xl font-semibold md:text-4xl">Services</h2>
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
        message="Hi Alexandre, I need a corporate photographer in São Paulo. Can you send me a quote?"
        title="Quote for corporate photography"
        locale="en"
      />

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <h2 className="font-display text-2xl font-semibold md:text-4xl">Related galleries</h2>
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
            Frequently asked questions
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

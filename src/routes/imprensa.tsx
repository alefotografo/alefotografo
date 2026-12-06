import { createFileRoute, Link } from "@tanstack/react-router";
import { site } from "@/data/site";
import { buildMeta, SITE_ORIGIN } from "@/lib/seo";
import { aggregateRatingSchema, reviewSchema } from "@/data/reviews";
import { CASES } from "@/data/cases";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

const URL_PATH = "/imprensa/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Imprensa e Media Kit — Alê Fotógrafo | São Paulo";
const DESCRIPTION =
  "Fact sheet de imprensa de Alexandre Machado (Alê Fotógrafo): 35 anos de fotografia profissional desde 1991, CNPJ ativo há 25 anos, cases corporativos publicados, depoimentos com cargo e contato para pautas.";

const fatos = [
  { k: "Nome profissional", v: "Alexandre Machado — Alê Fotógrafo" },
  { k: "Especialidade", v: "Fotografia e vídeo corporativo para empresas" },
  { k: "Experiência", v: "Fotografia profissional desde 1991 (35 anos)" },
  { k: "Empresa", v: "CNPJ ativo há 25 anos (mesma empresa desde 2001)" },
  { k: "Base", v: "Alameda Santos, 1165 — Jardim Paulista, São Paulo (região da Av. Paulista)" },
  { k: "Reputação", v: "Nota 4,9 de 5 em 144 avaliações no Google" },
  { k: "Volume", v: "Mais de 300 executivos fotografados e 200+ empresas atendidas" },
  { k: "Atendimento", v: "São Paulo, Grande SP e outras regiões, com contrato e nota fiscal" },
];

const depoimentos = [
  {
    quote:
      "Alexandre tem a rara combinação de experiência, competência e simpatia. Sem abdicar do rigor técnico, consegue fazer as fotos de forma leve, e assim extrai o melhor resultado.",
    name: "Silvio Valente",
    role: "Cliente corporativo — avaliação publicada no Google",
  },
  {
    quote:
      "Profissional ético, paciente, dedicado, detalhista, preciso, com sensibilidade apurada e muito empenhado em entregar o melhor. Respeita o seu tempo.",
    name: "Julio Cesar Ponte Ferreira",
    role: "Associado ao IBGC — Instituto Brasileiro de Governança Corporativa",
  },
  {
    quote:
      "Profissional rápido, pontual, sério e focado em obter a melhor foto. O senso estético apurado permite a ele usar da expertise para direcionar o cliente a fotografar com naturalidade.",
    name: "Carolina Sasdelli Marani",
    role: "Marketing Sector Manager LATAM — Sealed Air Corporation",
  },
];

export const Route = createFileRoute("/imprensa")({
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
              "@type": "AboutPage",
              "@id": CANONICAL,
              url: CANONICAL,
              name: TITLE,
              description: DESCRIPTION,
              inLanguage: "pt-BR",
              about: {
                "@type": "LocalBusiness",
                name: site.name,
                url: SITE_ORIGIN,
                telephone: `+${site.whatsapp}`,
                aggregateRating: aggregateRatingSchema,
                review: reviewSchema,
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
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Início", item: SITE_ORIGIN },
                { "@type": "ListItem", position: 2, name: "Imprensa", item: CANONICAL },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: ImprensaPage,
});

function ImprensaPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Início", to: "/" }, { label: "Imprensa" }]} />
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-ember">
            Imprensa
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Imprensa e media kit
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Tudo o que a imprensa e parceiros precisam saber sobre Alexandre Machado e o Alê
            Fotógrafo — fatos verificáveis, cases publicados e contato direto para pautas.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <h2 className="font-display text-2xl font-semibold md:text-4xl">Fact sheet</h2>
        <dl className="mt-10 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2">
          {fatos.map((f) => (
            <div key={f.k} className="bg-surface p-6">
              <dt className="text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                {f.k}
              </dt>
              <dd className="mt-2 font-display text-lg font-semibold">{f.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="font-display text-2xl font-semibold md:text-4xl">
            Cases corporativos publicados
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
            Produções com vídeo institucional ou cobertura publicada no site — cada case com
            cliente, segmento e material real à mostra.
          </p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CASES.map((c) => (
              <li key={c.to}>
                <Link
                  to={c.to}
                  className="group block rounded-sm border border-border bg-background p-5 transition-colors hover:border-ember"
                >
                  <p className="font-display text-base font-semibold group-hover:text-ember">
                    {c.client}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.15em] text-muted-foreground">
                    {c.segment}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{c.services}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <h2 className="font-display text-2xl font-semibold md:text-4xl">
          O que dizem profissionais e clientes
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {depoimentos.map((d) => (
            <figure key={d.name} className="rounded-sm border border-border bg-surface p-6">
              <blockquote className="text-sm leading-relaxed text-foreground">
                “{d.quote}”
              </blockquote>
              <figcaption className="mt-4">
                <p className="font-display text-sm font-semibold">{d.name}</p>
                <p className="text-xs text-muted-foreground">{d.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          Depoimentos completos com nome, cargo e empresa na página{" "}
          <Link to="/depoimentos/" className="text-ember hover:underline">
            Depoimentos
          </Link>
          .
        </p>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="font-display text-2xl font-semibold md:text-4xl">
            Para pautas e parcerias
          </h2>
          <p className="mt-4 text-muted-foreground">
            Fotos de acervo para publicação (com crédito), entrevistas sobre fotografia corporativa,
            imagem profissional e mercado B2B, e parcerias editoriais:
          </p>
          <ul className="mt-6 space-y-2 text-sm">
            <li>
              E-mail:{" "}
              <a href={`mailto:${site.email}`} className="text-ember hover:underline">
                {site.email}
              </a>
            </li>
            <li>
              WhatsApp:{" "}
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ember hover:underline"
              >
                +{site.whatsapp}
              </a>
            </li>
            <li>
              Perfil completo:{" "}
              <Link to="/sobre/" className="text-ember hover:underline">
                Sobre o Alexandre
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}

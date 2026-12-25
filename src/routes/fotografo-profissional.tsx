import { createFileRoute, Link } from "@tanstack/react-router";
import { categories } from "@/data/catalog";
import { site } from "@/data/site";
import { imgSrcSet, imgUrl } from "@/lib/img";
import { buildMeta, SITE_ORIGIN } from "@/lib/seo";
import { FaqList } from "@/components/site/Faq";
import { aggregateRatingSchema, reviewSchema } from "@/data/reviews";
import { waLink } from "@/lib/whatsapp";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { StatsBand } from "@/components/site/StatsBand";
import { SectionCta } from "@/components/site/SectionCta";
import { PhotoStrip } from "@/components/site/PhotoStrip";
import { SERVICE_PHOTO_STRIPS } from "@/data/servicePhotoStrips";
import { serviceStats, statsLead } from "@/data/stats";
import { FormatsTable, type SessionFormat } from "@/components/site/FormatsTable";
import type { Faq } from "@/lib/faqs";
import { BlockText } from "@/components/site/BlockText";

const URL_PATH = "/fotografo-profissional/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

// Página consolidada do termo "fotógrafo profissional" (decisão do sprint
// 23–29/12, CANAL.md 22/12): concentra o sinal que estava dividido entre a
// categoria legada /fotografo-corporativo/fotografo-profissional-em-sao-paulo
// (agora 301 para cá).
const TITLE = "Fotógrafo Profissional em São Paulo | 35 Anos, Sem Terceirização";
const DESCRIPTION =
  "Alexandre Machado fotografa pessoalmente há 35 anos: retratos, eventos, indústria e vídeo para empresas. 200+ empresas atendidas, nota 4,9 (146 avaliações). Orçamento em 1 dia útil.";

const GALLERY_SLUGS = [
  "retrato-corporativo",
  "fotografo-de-retratos-corporativos",
  "fotografia-para-escritorios-de-advocacia",
  "retratos-de-medicos",
  "ensaio-fotografico-para-redes-sociais",
];

const diferenciais = [
  {
    h: "Quem fotografa é quem assina",
    p: "Não terceirizo: a produção é conduzida por mim, do briefing à entrega. Quem contrata sabe exatamente quem estará atrás da câmera — e recebe o mesmo padrão nas fotos e no atendimento.",
  },
  {
    h: "35 anos de ofício",
    p: "Desde 1991 fotografando executivos, empresas, eventos e operações industriais. São mais de 200 empresas e 300 executivos fotografados — experiência que aparece na direção de pose e na leitura do ambiente.",
  },
  {
    h: "Reputação verificável",
    p: "Nota 4,9 no Google em 146 avaliações públicas, com depoimentos nomeados de clientes que voltam há anos. Reputação se constrói entrega após entrega — e é ela que sustenta a promessa.",
  },
  {
    h: "Entrega em até 1 dia útil",
    p: "Retratos e equipes entregues em até 1 dia útil após a seleção; em eventos, a prévia chega em tempo real. Você não fica esperando o material para publicar.",
  },
  {
    h: "Estúdio e estrutura próprios",
    p: "Estúdio na Alameda Santos, 1165 (Bela Vista, região da Av. Paulista), com luz, fundos e camarim — além de estúdio móvel para fotografar na sua empresa em toda a Grande São Paulo.",
  },
  {
    h: "Atendimento em três idiomas",
    p: "Produções conduzidas em português, inglês e espanhol, com contrato e nota fiscal — padrão exigido por conferências internacionais e empresas multinacionais.",
  },
];

const oQueFotografa = [
  {
    h: "Retratos e equipes",
    p: "Retrato executivo, headshot para LinkedIn, foto profissional e sessões de equipe com padrão visual único — no estúdio, no escritório ou em locação.",
    to: "/foto-profissional/",
    label: "Ver foto profissional",
  },
  {
    h: "Eventos corporativos",
    p: "Convenções, feiras, premiações, conferências e confraternizações, com prévia em tempo real e aftermovie. Cases como eLAC2028 (ONU, no Serpro) e SQ Química.",
    to: "/eventos-corporativos/",
    label: "Ver eventos corporativos",
  },
  {
    h: "Indústria, logística e operações",
    p: "Fábricas, armazéns, obras e processos produtivos fotografados sem interromper a operação — com credenciais de segurança e equipamento próprio.",
    to: "/fotografia-industrial/",
    label: "Ver fotografia industrial",
  },
  {
    h: "Vídeo institucional e corporativo",
    p: "Vídeo institucional com locução e drone, cobertura de eventos em vídeo e aftermovie, com roteiro, captação e edição na mesma equipe.",
    to: "/videos/",
    label: "Ver vídeos corporativos",
  },
];

const comoFunciona = [
  {
    h: "1. Briefing pelo WhatsApp",
    p: "Você conta o objetivo, o local, a data e o volume. Respondo pessoalmente com orçamento fechado em até 1 dia útil — sem reunião obrigatória, sem proposta que nunca chega.",
  },
  {
    h: "2. Planejamento da produção",
    p: "Definimos escopo, figurino, locação e cronograma. Para eventos, mapeamos palco, credenciamento e pontos-chave antes do dia; para retratos, orientações de roupa e pose.",
  },
  {
    h: "3. Captação conduzida por mim",
    p: "Eu mesmo fotografo ou dirijo a equipe em campo, com iluminação e fundo portáteis quando a produção é na sua empresa. Direção de pose contínua, inclusive para quem não se sente à vontade.",
  },
  {
    h: "4. Seleção e tratamento",
    p: "Você escolhe as imagens em galeria online. O tratamento — cor, luz e retoque profissional no Photoshop — é feito sem descaracterizar o rosto ou a cena.",
  },
  {
    h: "5. Entrega ágil, uso liberado",
    p: "Arquivos em alta resolução e versões para web e redes, com uso comercial liberado sem prazo de expiração. Em eventos, a prévia acontece ainda durante o acontecimento.",
  },
];

const casesNomeados = [
  { to: "/cases/elac2028/", label: "eLAC2028 — conferência ministerial da ONU no Serpro" },
  { to: "/cases/sq-quimica/", label: "SQ Química — premiações e jantar da diretoria" },
  { to: "/cases/tecnisa/", label: "Tecnisa — convenções, obras e ações institucionais" },
  { to: "/cases/abradilan/", label: "ABRADILAN — convenções e fóruns do setor farma" },
  { to: "/cases/ativa-logistica/", label: "Ativa Logística — 25 anos e cobertura de operações" },
];

const pageFaqs: Faq[] = [
  {
    q: "O que diferencia um fotógrafo profissional de um fotógrafo iniciante?",
    a: "Experiência em situações reais: dirigir pessoas que nunca foram fotografadas, ler luz difícil, antecipar momentos que acontecem uma única vez e entregar imagem tratada pronta para uso. São 35 anos e mais de 200 empresas fotografadas — a diferença aparece na direção de pose, na previsibilidade da entrega e no acabamento final.",
  },
  {
    q: "Quem fotografa de fato: você ou uma equipe?",
    a: "Eu, Alexandre Machado, fotografo pessoalmente a maior parte das produções e dirijo pessoalmente as que exigem equipe ampliada (grande evento, vídeo com locução e drone). Não terceirizo: quem você contrata é quem aparece para fotografar.",
  },
  {
    q: "Quanto custa contratar um fotógrafo profissional em São Paulo?",
    a: "Depende do escopo: retrato individual começa a partir de R$ 850, sessão de equipe de até 10 pessoas a partir de R$ 2.400 e cobertura de evento corporativo de 4 horas a partir de R$ 3.500. O valor fecha por briefing, em até 1 dia útil, sem surpresa depois.",
  },
  {
    q: "Você atende fora de São Paulo capital?",
    a: "Sim. O estúdio fica na Alameda Santos, 1165 (Bela Vista), e a base de atendimento é São Paulo e Grande São Paulo, incluindo o ABC. Produções em outras cidades e no exterior são orçadas com deslocamento — como a cobertura da conferência internacional eLAC2028, realizada em São Paulo.",
  },
  {
    q: "Em quanto tempo recebo as fotos?",
    a: "Retratos e equipes em até 1 dia útil após a sua seleção. Em eventos, a prévia chega em tempo real, durante o acontecimento, e o acervo final segue o prazo do escopo contratado.",
  },
  {
    q: "Como confirmo a qualidade antes de contratar?",
    a: "Pelas avaliações públicas — nota 4,9 em 146 avaliações no Google, com nomes e empresas —, pelos cases nomeados publicados neste site e pelo portfólio com trabalhos reais para empresas como Tecnisa, SQ Química, ABRADILAN e CEPAL/ONU. O briefing também serve para alinhar expectativas antes de qualquer contratação.",
  },
];

const ANSWER_BLOCK =
  "Fotógrafo profissional em São Paulo com 35 anos de experiência, que fotografa pessoalmente e não terceiriza: Alexandre Machado produz retratos de executivos, cobertura de eventos corporativos, fotografia industrial e vídeo institucional para empresas. Atende da base na Alameda Santos, 1165 (Bela Vista) para São Paulo, Grande SP e exterior, com orçamento em até 1 dia útil e entrega em até 1 dia útil.";

const FORMATS: SessionFormat[] = [
  {
    formato: "Retrato individual (headshot)",
    onde: "Estúdio na Bela Vista, seu escritório ou locação externa",
    duracao: "Cerca de 1 hora de captação",
    entrega: "Imagens tratadas em até 1 dia útil",
  },
  {
    formato: "Sessão de equipe (até 10 pessoas)",
    onde: "Na sua empresa, em blocos de horário",
    duracao: "Cerca de 15 minutos por pessoa",
    entrega: "Mesmo padrão visual para todos, em até 1 dia útil",
  },
  {
    formato: "Evento corporativo (4 horas)",
    onde: "Em qualquer venue da Grande São Paulo",
    duracao: "Meio período de cobertura contínua",
    entrega: "Prévia em tempo real + acervo final tratado",
  },
  {
    formato: "Produção completa foto + vídeo",
    onde: "Evento, operação ou campanha",
    duracao: "Escopo definido no briefing",
    entrega: "Fotos, vídeo institucional e aftermovie com prazo contratado",
  },
];

export const Route = createFileRoute("/fotografo-profissional")({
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
              name: "Fotógrafo profissional em São Paulo",
              serviceType: "Fotografia corporativa, retrato profissional e vídeo para empresas",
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
                  name: "Fotógrafo profissional",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FotografoProfissionalPage,
});

const WA_MAIN =
  "Olá Alexandre, vi sua página de fotógrafo profissional e quero um orçamento. Meu projeto é:";

// Faixas extras de prova visual (foto inteira, regra do dono 22/12/2026).
// Mesmas fotos já inspecionadas nas rodadas de curadoria — galerias 90047 e 129397.
const stripMeioFotografoProfissional: { src: string; alt: string }[] = [
  {
    src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90047/fotografia-de-retrato-profissional-em-sao-paulo_paulo-henrique-gomes-camara-8.jpg",
    alt: "Retrato profissional masculino em estúdio — fotógrafo profissional em São Paulo",
  },
  {
    src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90047/fotografia-de-retrato-profissional-em-sao-paulo_dr-marcelo-braga-3.jpg",
    alt: "Retrato profissional masculino em fundo escuro — estúdio em São Paulo",
  },
  {
    src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/129397/foto-de-perfil-profissional-feminino_vanessa-45.jpg",
    alt: "Retrato profissional feminino — foto de perfil corporativa",
  },
];

const stripFimFotografoProfissional: { src: string; alt: string }[] = [
  {
    src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90047/retratos-corporativos-em-sao-paulo_eduardo-5.jpg",
    alt: "Retrato corporativo em ambiente de trabalho — São Paulo",
  },
  {
    src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/129397/foto-de-perfil-profissional-feminino_dra-andrea-friaca-25.jpg",
    alt: "Retrato profissional feminino em estúdio — médica",
  },
  {
    src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90047/fotografo-de-retratos-corporativos_yuri-71.jpg",
    alt: "Retrato corporativo com braços cruzados — fotógrafo profissional",
  },
];

function FotografoProfissionalPage() {
  const gallery = GALLERY_SLUGS.map((slug) => categories.find((c) => c.slug === slug)).filter(
    (c): c is NonNullable<typeof c> => Boolean(c?.cover),
  );
  /* Hero dedicado (não repete a capa helio-martins-borges-filho-4, que fica
     como capa da galeria "retrato-corporativo" e é o hero da página
     /foto-profissional/ — regra: nenhuma foto repetida na página nem de capa
     entre as duas páginas). */
  const heroImg =
    "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66874/retrato-corporativo_helio-martins-borges-filho-8.jpg";

  return (
    <>
      <Breadcrumbs items={[{ label: "Início", to: "/" }, { label: "Fotógrafo profissional" }]} />

      <section className="border-b border-border">
        <div className="relative">
          {heroImg && (
            <figure className="relative m-0">
              <img
                src={imgUrl(heroImg, 1440)}
                srcSet={imgSrcSet(heroImg)}
                alt="Fotógrafo profissional em São Paulo — Alexandre Machado em produção corporativa"
                width={1600}
                height={1067}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                sizes="100vw"
                className="block h-auto w-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-background via-background/85 to-background/40 xl:block"
              />
            </figure>
          )}
          <div className="xl:absolute xl:inset-0 xl:flex xl:items-center">
            <div className="mx-auto w-full max-w-7xl px-5 py-20 md:px-8 md:py-28">
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-ember">
                Fotógrafo profissional em São Paulo
              </p>
              <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
                Fotógrafo Profissional em São Paulo — 35 Anos de Ofício
              </h1>
              <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
                Eu sou Alexandre Machado e fotografo pessoalmente: retratos de executivos, eventos
                corporativos, indústria, logística e vídeo institucional. Sem terceirização, com
                entrega em até 1 dia útil e reputação pública verificável.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={waLink(WA_MAIN)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-sm bg-ember px-6 py-3 text-sm font-medium text-accent-foreground hover:bg-ember-glow"
                >
                  Solicitar orçamento no WhatsApp
                </a>
                <Link
                  to="/portfolio/"
                  className="inline-flex rounded-sm border border-border-strong px-6 py-3 text-sm font-medium hover:border-ember"
                >
                  Ver portfólio completo
                </Link>
              </div>
              <p className="mt-6 text-sm text-muted-foreground">
                200+ empresas · 300+ executivos · Nota 4,9 (146 avaliações no Google) · Desde 1991
              </p>
            </div>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-10">
        <PhotoStrip photos={SERVICE_PHOTO_STRIPS["/foto-profissional/"] ?? []} />
      </div>

      <div className="pt-10">
        <PhotoStrip photos={stripMeioFotografoProfissional} />
      </div>

      <SectionCta message={WA_MAIN} title="Falar com o fotógrafo diretamente" />

      <section className="mx-auto max-w-7xl px-5 pt-14 md:px-8 md:pt-16">
        <p
          data-answer-block
          className="max-w-3xl border-l-2 border-ember pl-5 text-lg font-medium text-foreground md:text-xl"
        >
          {ANSWER_BLOCK}
        </p>
        <p className="mt-4 max-w-3xl text-muted-foreground md:text-lg">{statsLead()}</p>
      </section>

      <FormatsTable items={FORMATS} />

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <h2 className="font-display text-2xl font-semibold md:text-4xl">
          Por que contratar um fotógrafo profissional experiente
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          A imagem da sua empresa ou do seu cargo circula antes de você: no LinkedIn, no site, na
          imprensa. Estes são os critérios que separam um profissional sênior de um iniciante — e
          que você pode verificar antes de contratar.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {diferenciais.map((b) => (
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

      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="font-display text-2xl font-semibold md:text-4xl">O que eu fotografo</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {oQueFotografa.map((s) => (
              <article key={s.h} className="rounded-sm border border-border bg-background p-6">
                <h3 className="font-display text-lg font-semibold">{s.h}</h3>
                <BlockText
                  text={s.p}
                  className="mt-3 text-sm leading-relaxed text-muted-foreground"
                />
                <Link
                  to={s.to}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-ember hover:underline"
                >
                  {s.label} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <h2 className="font-display text-2xl font-semibold md:text-4xl">
          Como é contratar e trabalhar comigo
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {comoFunciona.map((s) => (
            <article key={s.h} className="rounded-sm border border-border bg-surface p-6">
              <h3 className="font-display text-lg font-semibold">{s.h}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.p}</p>
            </article>
          ))}
        </div>
        <div className="mt-10">
          <a
            href={waLink(WA_MAIN)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-sm bg-ember px-6 py-3 text-sm font-medium text-accent-foreground hover:bg-ember-glow"
          >
            Iniciar meu orçamento
          </a>
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="font-display text-2xl font-semibold md:text-4xl">
            Cases nomeados com empresas reais
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
            Prova verificável: coberturas completas publicadas com o nome dos clientes e os detalhes
            de cada produção.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {casesNomeados.map((c) => (
              <li key={c.to}>
                <Link
                  to={c.to}
                  className="block rounded-sm border border-border bg-background p-4 text-sm font-medium hover:border-ember hover:text-ember"
                >
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pt-14 md:pt-20">
        <PhotoStrip photos={stripFimFotografoProfissional} />
      </div>

      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="font-display text-2xl font-semibold md:text-4xl">Portfólio de retratos</h2>{" "}
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
            Exemplos reais de produções em estúdio, em empresas e em locações em São Paulo.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((c) => (
              <Link
                key={c.slug}
                to="/fotografo-corporativo/$slug/"
                params={{ slug: c.slug }}
                className="group block overflow-hidden rounded-sm border border-border bg-background transition-colors hover:border-ember"
              >
                {/* REGRA DO SITE (dono, 22/12/2026): foto sempre inteira —
                    moldura acompanha a proporção real, sem object-cover. */}
                <div className="w-full overflow-hidden">
                  <img
                    src={imgUrl(c.cover as string, 768)}
                    srcSet={imgSrcSet(c.cover as string, [480, 768, 1024])}
                    alt={`Fotógrafo profissional — ${c.title}`}
                    width={900}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="h-auto w-full object-contain transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-base font-semibold group-hover:text-ember">
                    {c.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="mb-8 font-display text-2xl font-semibold md:text-4xl">
            Perguntas frequentes sobre contratação
          </h2>
          <FaqList items={pageFaqs} />
          <div className="mt-12 flex flex-wrap gap-3">
            <a
              href={waLink(WA_MAIN)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-sm bg-ember px-6 py-3 text-sm font-medium text-accent-foreground hover:bg-ember-glow"
            >
              Solicitar orçamento no WhatsApp
            </a>
            <Link
              to="/contato/"
              className="inline-flex rounded-sm border border-border-strong px-6 py-3 text-sm font-medium hover:border-ember"
            >
              Outras formas de contato
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

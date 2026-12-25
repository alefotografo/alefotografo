import { createFileRoute, Link } from "@tanstack/react-router";
import { videoBySlug } from "@/data/catalog";
import { site } from "@/data/site";
import { buildMeta, SITE_ORIGIN } from "@/lib/seo";
import { videoThumb, ytFallback } from "@/lib/videoThumb";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { FaqList } from "@/components/site/Faq";
import { LazySection } from "@/components/site/LazySection";
import { faqJsonLd } from "@/lib/faqs";
import { waLink } from "@/lib/whatsapp";
import { PhotoStrip } from "@/components/site/PhotoStrip";
import { imgSrcSet, imgUrl } from "@/lib/img";
import type { Faq } from "@/lib/faqs";

const PATH = "/video-corporativo/";
const TITLE = "Vídeo Corporativo em São Paulo | Produção para Empresas";
const DESCRIPTION =
  "Produção de vídeo corporativo em São Paulo: institucional, eventos, treinamento e redes sociais, com roteiro, captação, direção e edição. Orçamento pelo WhatsApp.";
const WA = "Olá Alexandre, quero um orçamento de vídeo corporativo para minha empresa.";

const ANSWER_BLOCK =
  "Vídeo corporativo é a produção audiovisual que apresenta a empresa, seus serviços, estrutura e pessoas para vender, treinar e comunicar melhor. Produzo vídeo institucional, cobertura de eventos, treinamento e conteúdo para redes em São Paulo, com roteiro, captação, direção e edição na mesma equipe — orçamento fechado pelo WhatsApp a partir do briefing.";

/* Hero dedicado: foto inteira, no tema, sem repetir nenhuma outra imagem da página. */
const HERO_IMG =
  "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66941/fotografo-de-eventos-corporativos-em-sao-paulo_jantar-abradilan-2019-184.jpg";

/* Faixa de prova visual: fotos grandes, inteiras e no tema (regra do dono). */
const STRIP: { src: string; alt: string }[] = [
  {
    src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66941/fotografo-de-eventos-corporativos-em-sao-paulo_angem-130.jpg",
    alt: "Palco de evento corporativo gravado em vídeo em São Paulo",
  },
  {
    src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66941/eventos-corporativos_dasa-107.jpg",
    alt: "Plateia em convenção corporativa durante captação de vídeo",
  },
  {
    src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/66941/eventos-corporativos_fotografo-de-eventos-corporativos-eventos-pessoas-em-evento-fotos-de-eventos-corporaticos-alefotografo0176.jpg",
    alt: "Participantes em evento de empresa registrado em vídeo",
  },
  {
    src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_jantar-de-posse-e-comemoracao-de-25-anos-460.jpg",
    alt: "Cerimônia de comemoração de 25 anos filmada em vídeo corporativo",
  },
  {
    src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_hinode-568.jpg",
    alt: "Palestrante no palco de convenção durante gravação de vídeo",
  },
  {
    src: "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_jantar-e-encontro-febrafar-2024-532.JPG",
    alt: "Jantar corporativo de premiação coberto em vídeo em São Paulo",
  },
];

const FORMATOS: { h: string; p: string; to: string; label: string }[] = [
  {
    h: "Vídeo institucional",
    p: "A apresentação completa da empresa: estrutura, equipe, serviços e diferenciais, com roteiro e locução quando o projeto pede.",
    to: "/video-institucional/",
    label: "Ver vídeo institucional",
  },
  {
    h: "Vídeo de eventos corporativos",
    p: "Cobertura de convenções, congressos, premiações e confraternizações, com aftermovie e cortes para redes.",
    to: "/video-de-eventos-corporativos/",
    label: "Ver vídeo de eventos",
  },
  {
    h: "Vídeo para feiras e stands",
    p: "Registro do estande, das ativações e dos produtos em feiras de negócios — material para relatório de patrocínio e divulgação.",
    to: "/video-para-feiras-e-stands/",
    label: "Ver vídeo para feiras",
  },
  {
    h: "Treinamento e comunicação interna",
    p: "Vídeos de integração, boas-vindas, processos e mensagens da liderança, em versões prontas para o portal de RH.",
    to: "/videos/",
    label: "Ver portfólio de vídeos",
  },
];

const PROCESSO: { h: string; p: string }[] = [
  {
    h: "1. Briefing",
    p: "Você conta o objetivo do vídeo, o público e os canais de uso. O orçamento sai fechado em até 1 dia útil.",
  },
  {
    h: "2. Roteiro e planejamento",
    p: "Estruturamos a narrativa, as locações, os entrevistados e o cronograma de captação.",
  },
  {
    h: "3. Captação",
    p: "Gravação conduzida por mim e/ou pela minha equipe, com direção para quem não está acostumado à câmera.",
  },
  {
    h: "4. Edição",
    p: "Montagem, tratamento de imagem e som, trilha, locução e gráficos conforme o escopo.",
  },
  {
    h: "5. Entrega",
    p: "Versão principal aprovada e cortes adaptados para cada canal, conforme o combinado.",
  },
];

/* Cases reais do catálogo — seleção diferente da página /video-institucional/. */
const CASES: { slug: string; label: string; segmento: string }[] = [
  { slug: "11-forum-abradilan-2026", label: "11º Fórum ABRADILAN", segmento: "Evento setorial" },
  { slug: "ibde-rio2026", label: "IBDE Rio 2026", segmento: "Congresso jurídico" },
  {
    slug: "convencao-de-vendas-2023-tecnisa",
    label: "Tecnisa — Convenção de Vendas",
    segmento: "Incorporação",
  },
  { slug: "galena-35-anos", label: "Galena 35 anos", segmento: "Indústria farmacêutica" },
  { slug: "unipac-50-anos", label: "Unipac 50 anos", segmento: "Indústria" },
  { slug: "abradilan-25-anos", label: "ABRADILAN 25 anos", segmento: "Associação setorial" },
  {
    slug: "video-manifesto-empreendimento-estrutura-e-proposito",
    label: "Vídeo Manifesto",
    segmento: "Institucional",
  },
  {
    slug: "tecnisa-almoco-com-fornecedores",
    label: "Tecnisa — Almoço com Fornecedores",
    segmento: "Relacionamento",
  },
];

const FAQS: Faq[] = [
  {
    q: "O que é um vídeo corporativo?",
    a: "É a produção audiovisual feita para empresas: apresenta a estrutura, os serviços, a equipe e os diferenciais da organização, ou registra eventos e treinamentos. Serve para site, apresentações comerciais, redes sociais e comunicação interna.",
  },
  {
    q: "Quanto custa produzir um vídeo corporativo em São Paulo?",
    a: "O valor depende do formato, das locações, dos dias de captação e das versões de entrega. Envie o objetivo do vídeo pelo WhatsApp e receba o orçamento fechado em até 1 dia útil.",
  },
  {
    q: "Qual é a diferença entre vídeo corporativo e vídeo institucional?",
    a: "Vídeo corporativo é o guarda-chuva: reúne todos os formatos para empresas — institucional, eventos, treinamento e conteúdo para redes. O vídeo institucional é um desses formatos, focado em apresentar a empresa de forma completa e duradoura.",
  },
  {
    q: "Vocês fazem foto e vídeo na mesma produção?",
    a: "Sim. A mesma equipe pode cobrir fotografia corporativa e vídeo na mesma diária, o que reduz o custo total e aproveita a preparação já feita no local.",
  },
  {
    q: "O material rende cortes para redes sociais?",
    a: "Sim. Além da versão principal, a edição pode gerar cortes curtos e verticais para LinkedIn, Instagram e comunicação interna, definidos no escopo antes da produção.",
  },
  {
    q: "Atendem fora de São Paulo?",
    a: "Sim. A base é São Paulo, com produções em toda a Grande São Paulo e viagens para outras cidades quando previstas no orçamento.",
  },
];

export const Route = createFileRoute("/video-corporativo")({
  head: () => ({
    meta: buildMeta({ title: TITLE, description: DESCRIPTION, path: PATH, type: "article" }),
    links: [
      { rel: "canonical", href: `${SITE_ORIGIN}${PATH}` },
      { rel: "dns-prefetch", href: "https://i.ytimg.com" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Produção de vídeo corporativo em São Paulo",
          serviceType: "Produção de vídeo corporativo",
          description: ANSWER_BLOCK,
          disambiguatingDescription: DESCRIPTION,
          url: `${SITE_ORIGIN}${PATH}`,
          areaServed: { "@type": "City", name: site.city },
          provider: {
            "@type": "Organization",
            name: site.name,
            telephone: `+${site.whatsapp}`,
            email: site.email,
            url: SITE_ORIGIN,
          },
        }),
      },
      { type: "application/ld+json", children: JSON.stringify(faqJsonLd(FAQS)) },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: SITE_ORIGIN },
            { "@type": "ListItem", position: 2, name: "Vídeos", item: `${SITE_ORIGIN}/videos/` },
            {
              "@type": "ListItem",
              position: 3,
              name: "Vídeo corporativo",
              item: `${SITE_ORIGIN}${PATH}`,
            },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".answer-block", "article p:first-of-type"],
        }),
      },
    ],
  }),
  component: VideoCorporativo,
});

function VideoCorporativo() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Vídeos", to: "/videos" },
          { label: "Vídeo corporativo" },
        ]}
      />

      {/* Herói com foto grande, inteira e no tema */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          <img
            src={imgUrl(HERO_IMG, 1440)}
            srcSet={imgSrcSet(HERO_IMG)}
            alt="Jantar corporativo da ABRADILAN coberto em vídeo em São Paulo"
            width={1600}
            height={1067}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            sizes="100vw"
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/50" />
        </div>
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-ember">
            Vídeo corporativo para empresas
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Vídeo corporativo em {site.city}: produção completa para empresas
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg text-pretty">
            Produção de vídeo corporativo em {site.city} para apresentar a empresa, registrar
            eventos, treinar equipes e alimentar os canais digitais. Roteiro, captação, direção e
            edição na mesma equipe.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={waLink(WA)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm bg-ember px-5 py-3 text-sm font-medium text-accent-foreground hover:bg-ember-glow"
            >
              Solicitar orçamento no WhatsApp
            </a>
            <a
              href="#trabalhos"
              className="rounded-sm border border-border-strong px-5 py-3 text-sm font-medium hover:bg-surface"
            >
              Ver trabalhos
            </a>
          </div>
        </div>
      </section>

      {/* Resposta direta */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <p className="answer-block max-w-3xl border-l-2 border-ember pl-5 text-lg font-medium text-foreground md:text-xl">
            {ANSWER_BLOCK}
          </p>
          <p className="mt-6 max-w-3xl text-muted-foreground text-pretty">
            Cada produção começa pelo objetivo comercial: o que o vídeo precisa resolver, onde ele
            será usado e quem vai assistir. A partir daí definimos formato, roteiro e cronograma — e
            o mesmo material rende a versão principal e os cortes para cada canal.
          </p>
        </div>
      </section>

      <PhotoStrip photos={STRIP.slice(0, 3)} />

      {/* Formatos */}
      <section className="border-y border-border" aria-labelledby="formatos">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <h2
            id="formatos"
            className="max-w-3xl font-display text-3xl font-semibold md:text-4xl text-balance"
          >
            Formatos de vídeo corporativo que produzo
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {FORMATOS.map((f) => (
              <article key={f.h} className="rounded-sm border border-border bg-surface p-6">
                <h3 className="font-display text-lg font-semibold">{f.h}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">
                  {f.p}
                </p>
                <Link
                  to={f.to}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-ember hover:underline"
                >
                  {f.label} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PhotoStrip photos={STRIP.slice(3)} />

      {/* Processo */}
      <section className="border-b border-border bg-surface" aria-labelledby="processo">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <h2
            id="processo"
            className="max-w-3xl font-display text-3xl font-semibold md:text-4xl text-balance"
          >
            Como funciona a produção
          </h2>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESSO.map((p) => (
              <li key={p.h} className="rounded-sm border border-border bg-background p-6">
                <h3 className="font-display text-base font-semibold">{p.h}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Cases */}
      <section
        id="trabalhos"
        className="border-b border-border scroll-mt-20"
        aria-labelledby="trabalhos-titulo"
      >
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-ember">
            Portfólio
          </p>
          <h2
            id="trabalhos-titulo"
            className="max-w-3xl font-display text-3xl font-semibold md:text-4xl text-balance"
          >
            Vídeos corporativos realizados
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground text-pretty">
            Produções reais, publicadas com o nome dos clientes. Para o catálogo completo, veja o{" "}
            <Link to="/videos/" className="text-ember underline underline-offset-4">
              portfólio de vídeos
            </Link>
            .
          </p>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CASES.map((c, i) => {
              const video = videoBySlug(c.slug);
              if (!video) return null;
              const thumb = videoThumb(video, "sm");
              return (
                <li key={c.slug}>
                  <Link
                    to="/videos/"
                    hash={`v-${c.slug}`}
                    preload="intent"
                    className="group block overflow-hidden rounded-sm bg-surface ring-1 ring-border transition-all hover:ring-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                    aria-label={`Assistir: ${video.title}`}
                  >
                    <div className="relative aspect-video overflow-hidden bg-black">
                      {thumb && (
                        <img
                          src={thumb}
                          alt={`Capa do vídeo corporativo ${c.label}`}
                          width={320}
                          height={180}
                          loading={i < 2 ? "eager" : "lazy"}
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            const el = e.currentTarget;
                            const next = ytFallback(el.src);
                            if (next && next !== el.src) el.src = next;
                          }}
                          className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="rounded-full bg-ember/90 p-4 text-accent-foreground shadow-lg transition-transform group-hover:scale-110">
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="h-6 w-6 translate-x-0.5"
                            aria-hidden="true"
                          >
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-display text-sm font-semibold leading-snug">{c.label}</h3>
                      <p className="mt-1 text-xs text-muted-foreground">{c.segmento}</p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <LazySection minHeight={420}>
        <section className="border-b border-border bg-surface" aria-labelledby="faq-vc">
          <div className="mx-auto max-w-4xl px-5 py-16 md:px-8 md:py-20">
            <h2 id="faq-vc" className="mb-8 font-display text-3xl font-semibold md:text-4xl">
              Perguntas frequentes sobre vídeo corporativo
            </h2>
            <FaqList items={FAQS} />
          </div>
        </section>
      </LazySection>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="rounded-sm border border-ember/40 bg-surface p-8 md:p-10">
          <h2 className="font-display text-2xl font-semibold md:text-3xl">
            Vamos produzir o vídeo corporativo da sua empresa?
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground text-pretty">
            Envie o objetivo do vídeo, a data e o local pretendidos. Respondo pessoalmente com o
            orçamento fechado em até 1 dia útil.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={waLink(WA)}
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
              Enviar briefing pelo formulário
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { site } from "@/data/site";
import { buildMeta, SITE_ORIGIN } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { FaqList } from "@/components/site/Faq";
import { faqJsonLd } from "@/lib/faqs";
import type { Faq } from "@/lib/faqs";
import { SmartImage } from "@/components/site/SmartImage";
import { waLink } from "@/lib/whatsapp";

const PATH = "/cases/elac2028/";
const TITLE = "Case eLAC2028 | Cobertura Foto e Vídeo de Evento Internacional";
const DESCRIPTION =
  "Registro audiovisual da X Conferência Ministerial eLAC2028 e do Dia da Aliança Digital UE-ALC, no Serpro (São Paulo): fotografia, vídeo e aftermovie de um encontro que reuniu autoridades de toda a América Latina e do Caribe.";
const WA =
  "Olá Alexandre, vi o case da eLAC2028 e quero um orçamento de cobertura foto e vídeo para meu evento corporativo internacional.";

const FOTOS = [
  {
    src: "/img/eu-lac-digital-2026-852.jpg",
    alt: "Vista ampla da plenária da eLAC2028 no Serpro, em São Paulo, mostrando delegações, palco e identidade visual do evento",
  },
  {
    src: "/img/eu-lac-digital-2026-920.webp",
    alt: "Ministra do MCTI fala ao microfone durante painel da X Conferência Ministerial eLAC2028",
  },
  {
    src: "/img/eu-lac-digital-2026-1243.jpg",
    alt: "Autoridades e delegações durante a X Conferência Ministerial eLAC2028, no Serpro, São Paulo",
  },
  {
    src: "/img/eu-lac-digital-2026-1050.jpg",
    alt: "Plenária da eLAC2028 no Serpro com delegações da América Latina e do Caribe",
  },
  {
    src: "/img/eu-lac-digital-1334.jpg",
    alt: "Coletiva de imprensa durante a X Conferência Ministerial eLAC2028, em São Paulo",
  },
];

const FATOS = [
  ["Evento", "Dia da Aliança Digital UE-ALC (30/11) + X Conferência Ministerial eLAC2028 (1–2/12)"],
  ["Local", "Serpro, São Paulo"],
  ["Organização", "CEPAL (ONU) + Ministério da Ciência, Tecnologia e Inovação do Brasil"],
  ["Apoio", "União Europeia, CGI.br, UNESCO, Serpro"],
  ["Participação", "Mais de 300 presenciais e 400+ acompanhando ao vivo"],
  [
    "Resultado",
    "Agenda Digital e de IA eLAC2028 aprovada (36 objetivos) e Declaração de São Paulo",
  ],
] as const;

const APLICACOES = [
  "Comunicação oficial da conferência",
  "Imprensa e assessorias",
  "Redes sociais em tempo real",
  "Relatórios e documentos oficiais",
  "Acervo institucional da organização",
];

const FAQS: Faq[] = [
  {
    q: "O que a Ale Fotógrafo produziu na eLAC2028?",
    a: "A cobertura audiovisual completa dos três dias: fotografia de plenárias, autoridades e delegações, captação de vídeo e o aftermovie do evento. As 190 fotos oficiais publicadas pela CEPAL no Flickr da organização são de autoria de Alexandre Machado, creditadas pela própria ONU.",
  },
  {
    q: "Vocês cobrem eventos internacionais e institucionais?",
    a: "Sim. A eLAC2028 é o exemplo mais recente: uma conferência ministerial da ONU em São Paulo, com tradução simultânea, autoridades de toda a região e fluxo de imprensa constante. A equipe atua em português, inglês e espanhol, com entrega ágil de imagem pronta para uso oficial.",
  },
  {
    q: "O que um pacote de cobertura de evento corporativo inclui?",
    a: "Fotografia profissional do evento, captação de vídeo, aftermovie e opções de entrega em tempo real para redes sociais. O escopo é montado por evento — veja a página de fotografia de palestras e congressos e a de vídeo de eventos corporativos para detalhes.",
  },
];

export const Route = createFileRoute("/cases/elac2028")({
  head: () => ({
    meta: buildMeta({ title: TITLE, description: DESCRIPTION, path: PATH }),
    links: [{ rel: "canonical", href: `${SITE_ORIGIN}${PATH}` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: TITLE,
          description: DESCRIPTION,
          url: `${SITE_ORIGIN}${PATH}`,
          mainEntityOfPage: `${SITE_ORIGIN}${PATH}`,
          inLanguage: "pt-BR",
          author: { "@type": "Organization", name: site.name, url: SITE_ORIGIN },
          publisher: { "@type": "Organization", name: site.name, url: SITE_ORIGIN },
          // "Thing", não "Event": o Google valida qualquer Event como evento público
          // (exige location e startDate) e apontava erro no Search Console.
          about: { "@type": "Thing", name: "eLAC2028 — X Conferencia Ministerial" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: "Aftermovie eLAC2028 — X Conferência Ministerial",
          description:
            "Resumo em vídeo da X Conferência Ministerial eLAC2028 e do Dia da Aliança Digital UE-ALC, produzido pela Ale Fotógrafo.",
          uploadDate: "2026-12-12",
          contentUrl: `${SITE_ORIGIN}/videos/elac2028-aftermovie.mp4`,
          thumbnailUrl: `${SITE_ORIGIN}/img/eu-lac-digital-2026-852.jpg`,
          inLanguage: "pt-BR",
        }),
      },
      { type: "application/ld+json", children: JSON.stringify(faqJsonLd(FAQS)) },
    ],
  }),
  component: CaseElac2028,
});

function CaseElac2028() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Cases", to: "/cases" },
          { label: "eLAC2028" },
        ]}
      />
      <article className="mx-auto max-w-5xl px-5 py-14 md:px-8 md:py-20">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-ember">
          Evento internacional · São Paulo
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight md:text-5xl">
          Case eLAC2028 — a conferência que definiu a agenda digital da América Latina
        </h1>
        <p className="case-lead mt-5 text-lg leading-relaxed text-muted-foreground">
          Entre 30 de novembro e 2 de dezembro de 2026, a Ale Fotógrafo foi responsável pelo
          registro audiovisual do Dia da Aliança Digital União Europeia–América Latina e Caribe
          (UE-ALC) e da X Conferência Ministerial sobre a Sociedade da Informação e a Transformação
          Digital da América Latina e do Caribe (eLAC2028), na sede do Serpro, em São Paulo — evento
          organizado pela CEPAL (comissão regional da ONU) e pelo MCTI, com apoio da União Europeia.
        </p>

        <figure className="my-10 overflow-hidden rounded-sm ring-1 ring-border">
          <SmartImage
            src="/img/eu-lac-digital-2026-852.webp"
            alt="Vista ampla da plenária da eLAC2028 no Serpro, São Paulo, com delegações, palco e identidade visual do evento"
            className="w-full"
            width={1600}
            height={1067}
            baseWidth={1024}
            widths={[640, 1024, 1600]}
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
          />
          <figcaption className="bg-surface px-4 py-2 text-xs text-muted-foreground">
            Foto: Alê Fotógrafo — o registro oficial do evento (190 fotos) está publicado e
            creditado no{" "}
            <a
              href="https://www.flickr.com/photos/cepal/albums/72177720337121705/"
              className="underline hover:text-ember"
              rel="noopener"
            >
              Flickr da CEPAL
            </a>
            .
          </figcaption>
        </figure>

        <section className="grid gap-3 rounded-sm bg-surface p-6 ring-1 ring-border md:grid-cols-2 md:p-8">
          {FATOS.map(([k, v]) => (
            <div key={k}>
              <p className="text-xs font-medium uppercase tracking-[0.15em] text-ember">{k}</p>
              <p className="mt-1 text-sm leading-relaxed text-foreground/90">{v}</p>
            </div>
          ))}
        </section>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-semibold md:text-3xl">O desafio</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Uma conferência ministerial com mais de 300 participantes presenciais, autoridades em
            circulação, tradução simultânea e janelas curtas de coletiva exige um registro que não
            atrapalhe o andamento do evento — e que ainda entregue imagem pronta para uso no mesmo
            dia. A organização precisava de um único parceiro responsável por todo o registro
            audiovisual, com padrão institucional compatível com a comunicação oficial de uma
            conferência da ONU.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold md:text-3xl">O que foi produzido</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Nos três dias de evento, a equipe conduziu captação contínua de fotos e vídeos com
            leitura de ambiente, discrição e velocidade de entrega — imagem pronta para imprensa,
            redes sociais e relatórios oficiais, incluindo tradução simultânea, autoridades em
            circulação e janelas curtas de coletiva. O pacote final incluiu o aftermovie do evento.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {FOTOS.slice(1).map((f) => (
              <figure key={f.src} className="overflow-hidden rounded-sm ring-1 ring-border">
                <SmartImage
                  src={f.src}
                  alt={f.alt}
                  className="w-full"
                  baseWidth={768}
                  widths={[400, 640, 768]}
                  sizes="(max-width: 768px) 100vw, 768px"
                />
                <figcaption className="bg-surface px-4 py-2 text-xs text-muted-foreground">
                  {f.alt}
                  <span className="mt-1 block italic">Foto: Alê Fotógrafo</span>
                </figcaption>
              </figure>
            ))}
          </div>

          <figure className="my-10 overflow-hidden rounded-sm ring-1 ring-border">
            <div className="aspect-video bg-black">
              <video
                src="/videos/elac2028-aftermovie.mp4"
                title="Aftermovie eLAC2028"
                controls
                preload="metadata"
                playsInline
                className="h-full w-full"
              />
            </div>
            <figcaption className="bg-surface px-4 py-2 text-xs text-muted-foreground">
              Aftermovie eLAC2028 — produzido pela Ale Fotógrafo
            </figcaption>
          </figure>

          <h3 className="mt-10 text-sm font-medium uppercase tracking-[0.15em] text-ember">
            Aplicações do material
          </h3>
          <ul className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
            {APLICACOES.map((a) => (
              <li key={a} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
                {a}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 rounded-sm border border-border bg-surface p-6 md:p-8">
          <h2 className="font-display text-2xl font-semibold md:text-3xl">Resultado</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            O registro oficial — 190 fotos publicadas e creditadas no Flickr da CEPAL — alimentou a
            comunicação da conferência em tempo real e o acervo institucional da organização. O
            pacote final, com fotos, vídeos e aftermovie, cobriu imprensa, redes sociais e
            documentos oficiais de um evento que aprovou a Agenda Digital e de IA eLAC2028, com 36
            objetivos, e a Declaração de São Paulo.
          </p>
        </section>

        <section className="mt-14 rounded-sm border border-border bg-surface p-6 md:p-8">
          <h2 className="font-display text-xl font-semibold">English summary</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Between November 30 and December 2, 2026, Ale Fotógrafo produced the full photo and
            video coverage of the EU-LAC Digital Alliance Day and the Tenth Ministerial Conference
            on the Information Society and Digital Transformation of Latin America and the Caribbean
            (eLAC2028) at Serpro headquarters in São Paulo — a ministerial conference organized by
            ECLAC (UN) and Brazil's Ministry of Science, Technology and Innovation, with support
            from the European Union. The official 190-photo record published by ECLAC on Flickr is
            credited to Alexandre Machado. The package included event photography, video and the
            official aftermovie.{" "}
            <a href="/corporate-photographer-sao-paulo/" className="underline hover:text-ember">
              Corporate photography and video in São Paulo — in English.
            </a>
          </p>
        </section>

        <section className="mt-8">
          <FaqList items={FAQS} />
        </section>

        <section className="mt-12 flex flex-col items-start gap-4 rounded-sm bg-ember/10 p-6 ring-1 ring-ember/30 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold">
              Vai organizar um evento corporativo ou internacional?
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Cobertura completa em foto e vídeo, com aftermovie e entrega ágil — em português,
              inglês e espanhol.
            </p>
          </div>
          <a
            href={waLink(WA)}
            className="inline-flex items-center gap-2 rounded-sm bg-ember px-5 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-ember/90"
            rel="noopener"
          >
            Pedir orçamento
          </a>
        </section>

        <p className="mt-10 text-sm text-muted-foreground">
          Leia também o{" "}
          <Link
            to="/blog/cobertura-fotografia-elac2028-conferencia-ministerial"
            className="underline hover:text-ember"
          >
            artigo completo sobre a cobertura eLAC2028 no blog
          </Link>
          .
        </p>
      </article>
    </>
  );
}

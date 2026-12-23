import { createFileRoute, Link } from "@tanstack/react-router";
import { site } from "@/data/site";
import { buildMeta, SITE_ORIGIN } from "@/lib/seo";
import { googleReviewsSummary } from "@/data/reviews";
import { FaqList } from "@/components/site/Faq";
import type { Faq } from "@/lib/faqs";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { StatsBand } from "@/components/site/StatsBand";
import { serviceStats, statsLead } from "@/data/stats";
import { FormatsTable, type SessionFormat } from "@/components/site/FormatsTable";
import { PhotoStrip } from "@/components/site/PhotoStrip";

const CDN =
  "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem";

// Retratos reais (galerias 66874 e 90047), todos horizontais — inspecionados
// visualmente antes de entrar na página. Galeria 66933 fica fora: mistura
// fotos de equipe de limpeza/vigia entre os retratos.
const stripAntes: { src: string; alt: string }[] = [
  {
    src: `${CDN}/66874/retrato-corporativo_mila-rodrigues-da-silva-4.jpg`,
    alt: "Retrato profissional para LinkedIn — mulher sorrindo em close-up",
  },
  {
    src: `${CDN}/66874/retrato-corporativo_murilo-e-francisco-adv-8.jpg`,
    alt: "Retrato corporativo de advogados em São Paulo",
  },
  {
    src: `${CDN}/90047/fotografo-de-retratos-corporativos_yuri-71.jpg`,
    alt: "Headshot corporativo com braços cruzados",
  },
];
const stripMeio: { src: string; alt: string }[] = [
  {
    src: `${CDN}/66874/retrato-corporativo_helio-martins-borges-filho-8.jpg`,
    alt: "Retrato de executivo de terno em escritório",
  },
  {
    src: `${CDN}/90047/fotografo-de-retratos-corporativos_retratos-corporativos-30.jpg`,
    alt: "Retrato profissional ao ar livre, mulher de camisa social",
  },
  {
    src: `${CDN}/66874/retrato-corporativo_helio-martins-borges-filho-4.jpg`,
    alt: "Retrato profissional em consultório, homem sorrindo",
  },
];
const stripFim: { src: string; alt: string }[] = [
  {
    src: `${CDN}/90047/fotografo-de-retratos-corporativos_retratos-corporativos-27.jpg`,
    alt: "Retrato corporativo externo em ambiente urbano",
  },
  {
    src: `${CDN}/66874/retrato-corporativo_mila-rodrigues-da-silva-1.jpg`,
    alt: "Retrato profissional de médica em consultório",
  },
];

const URL_PATH = "/foto-profissional-para-linkedin/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

// MISSÃO-CTR-003 (teste 28 dias a partir de 2026-11-30): título com benefício +
// prazo no padrão vencedor do GSC 16 meses (29/11/2026). Meta sem WhatsApp —
// CTA principal é o formulário. Rollback: reverter este commit. Não alterar H1.
const TITLE = "Foto para LinkedIn em SP: Orçamento em 1 Dia Útil | Alê";
const DESCRIPTION =
  "Sessão curta com direção profissional: foto de perfil que passa autoridade antes da primeira reunião. Estúdio em SP ou no seu escritório.";

const pageFaqs: Faq[] = [
  {
    q: "Como deve ser a foto profissional do LinkedIn?",
    a: "Enquadramento do peito para cima, rosto ocupando cerca de 60% do quadro, fundo limpo e sem distrações, luz suave no rosto, olhar direto para a câmera e expressão acessível. Roupa alinhada ao seu setor e recorte quadrado, já que o LinkedIn exibe a foto em círculo.",
  },
  {
    q: "Qual o tamanho ideal da foto de perfil no LinkedIn?",
    a: "O LinkedIn recomenda imagem quadrada a partir de 400x400 px (ideal 1.000x1.000 px), em JPG ou PNG com até 8 MB. Entregamos a foto já cortada nesse formato, além da versão ampla para site e apresentações.",
  },
  {
    q: "Quanto tempo dura a sessão?",
    a: "Entre 20 e 40 minutos por pessoa, com direção de pose e revisão das imagens na hora. Para times, organizamos uma agenda contínua no escritório, com poucos minutos por colaborador.",
  },
  {
    q: "Posso fazer a foto no escritório da empresa?",
    a: "Sim. Levamos iluminação e fundo portátil até seu escritório em toda a Grande São Paulo, o que padroniza os retratos de todo o time no mesmo dia.",
  },
  {
    q: "Quantas fotos eu recebo?",
    a: "Você escolhe as favoritas do ensaio e recebe as imagens tratadas em alta resolução, com versão quadrada para o LinkedIn e versão horizontal para site, currículo e apresentações.",
  },
  {
    q: "Foto de perfil e foto de capa do LinkedIn são a mesma coisa?",
    a: "Não. A foto de perfil é o retrato circular que acompanha seu nome em toda a plataforma; a capa é a faixa horizontal no topo do perfil, que pode mostrar sua empresa, sua atuação ou um ambiente de trabalho. Produzimos os dois formatos, e temos um artigo sobre como explorar a foto de capa do perfil.",
  },
  {
    q: "Que roupa usar na foto do LinkedIn?",
    a: "A roupa deve espelhar o padrão do seu setor: terno ou camisa social para ambientes corporativos e jurídicos; camisa polo ou social sem gravata para tecnologia e negócios menos formais. Cores neutras e lisas funcionam melhor no recorte circular. Se houver dúvida, levamos opções de fundo que combinam com o look escolhido.",
  },
  {
    q: "Em quanto tempo recebo a foto de perfil pronta?",
    a: "As fotos tratadas são entregues em até 1 dia útil, conforme o escopo contratado. A sessão em si leva entre 20 e 40 minutos, e você já revisa as imagens no dia da captação.",
  },
];

const ANSWER_BLOCK =
  "Foto profissional para LinkedIn (também chamada de headshot ou foto de perfil profissional) é o retrato enquadrado para o formato circular da plataforma, com fundo neutro, expressão profissional e recorte que mantém o rosto legível em miniatura. É indicada para executivos, profissionais liberais e quem busca recolocação. Fotografo em São Paulo e entrego as imagens tratadas em até 1 dia útil, conforme o escopo.";

const FORMATS: SessionFormat[] = [
  {
    formato: "Retrato para LinkedIn",
    onde: "Meu estúdio, o seu escritório ou locação externa",
    duracao: "Cerca de 1 hora de captação",
    entrega: "Recorte quadrado, vertical e horizontal em até 1 dia útil",
  },
  {
    formato: "Retrato individual",
    onde: "Meu estúdio, o seu escritório ou locação externa",
    duracao: "Cerca de 1 hora de captação",
    entrega: "Imagens tratadas em até 1 dia útil",
  },
  {
    formato: "Retratos de equipe ou diretoria",
    onde: "No escritório da empresa, em blocos de horário",
    duracao: "Cerca de 15 minutos por pessoa",
    entrega: "Mesmo padrão visual para todos, em até 1 dia útil",
  },
];

export const Route = createFileRoute("/foto-profissional-para-linkedin")({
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
              name: "Foto profissional para LinkedIn em São Paulo",
              serviceType: "Retrato profissional / headshot",
              description: ANSWER_BLOCK,
              disambiguatingDescription: DESCRIPTION,
              url: CANONICAL,
              areaServed: { "@type": "City", name: "São Paulo" },
              provider: {
                "@type": "LocalBusiness",
                name: site.name,
                url: SITE_ORIGIN,
                telephone: `+${site.whatsapp}`,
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
                  name: "Foto profissional para LinkedIn",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Por que ter uma foto profissional no LinkedIn?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Perfis com foto profissional recebem até 14x mais visualizações no LinkedIn. Uma imagem de qualidade transmite credibilidade, aumenta conexões aceitas e melhora a percepção de autoridade profissional.",
              },
            },
            {
              "@type": "Question",
              name: "Como deve ser a foto para LinkedIn?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "A foto ideal para LinkedIn é um enquadramento de busto em fundo neutro, com boa iluminação e expressão confiante. Evite selfies, fotos de eventos ou imagens recortadas. Um fotógrafo profissional garante resultado consistente.",
              },
            },
            {
              "@type": "Question",
              name: "Quanto tempo leva a sessão de foto para LinkedIn?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "A sessão de foto profissional para LinkedIn dura entre 20 e 40 minutos. As fotos editadas são entregues em até 1 dia útil, conforme o escopo, prontas para upload na plataforma.",
              },
            },
          ],
        }),
      },
    ],
  }),
  component: LinkedinPage,
});

const passos = [
  {
    h: "1. Briefing rápido",
    p: "Definimos o objetivo do perfil, o estilo de fundo e o figurino mais adequado ao seu setor.",
  },
  {
    h: "2. Sessão de 20 a 40 min",
    p: "Direção de pose e expressão em estúdio ou no seu escritório, com revisão das fotos na hora.",
  },
  { h: "3. Seleção", p: "Você escolhe as favoritas em uma galeria online, sem pressa." },
  {
    h: "4. Tratamento e entrega",
    p: "Retoque natural, ajuste de cor e recortes prontos para LinkedIn, site e currículo em até 1 dia útil, conforme o escopo.",
  },
];

const checklist = [
  "Roupa lisa, sem estampas fortes ou logos grandes",
  "Cabelo e barba como você usa no dia a dia de trabalho",
  "Evite óculos com lentes muito reflexivas (ou traga a armação sem lente)",
  "Leve duas opções de figurino: uma formal e uma smart casual",
  "Descanse bem na véspera — a luz revela cansaço",
];

function LinkedinPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Serviços", to: "/servicos" },
          { label: "Foto para LinkedIn" },
        ]}
      />
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-ember">
            Retrato profissional
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Foto profissional para LinkedIn em São Paulo
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Um retrato bem feito muda a primeira impressão do seu perfil. Sessão rápida, direção de
            pose, tratamento natural e arquivos no formato exato do LinkedIn — em estúdio ou no seu
            escritório, com {site.fullName}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/contato/"
              className="inline-flex rounded-sm bg-ember px-6 py-3 text-sm font-medium text-accent-foreground hover:bg-ember-glow"
            >
              Agendar minha foto
            </Link>
            <Link
              to="/fotos-corporativas/"
              className="inline-flex rounded-sm border border-border px-6 py-3 text-sm font-medium hover:border-ember"
            >
              Fotos para o time todo
            </Link>
            <Link
              to="/fotografia-para-clinicas/"
              className="inline-flex rounded-sm border border-border px-6 py-3 text-sm font-medium hover:border-ember"
            >
              Sou da área da saúde
            </Link>
          </div>
        </div>
      </section>

      <StatsBand items={serviceStats()} />

      <div className="pt-14 md:pt-16">
        <PhotoStrip photos={stripAntes} />
      </div>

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

      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="font-display text-2xl font-semibold md:text-4xl">Quem já fez foto aqui</h2>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
            Executivos e times de empresas como{" "}
            <Link to="/cases/tecnisa" className="font-medium text-ember hover:underline">
              Tecnisa
            </Link>
            ,{" "}
            <Link to="/cases/sq-quimica" className="font-medium text-ember hover:underline">
              SQ Química
            </Link>
            ,{" "}
            <Link to="/cases/abradilan" className="font-medium text-ember hover:underline">
              ABRADILAN
            </Link>{" "}
            e a conferência internacional{" "}
            <Link to="/cases/elac2028" className="font-medium text-ember hover:underline">
              eLAC2028 (CEPAL/ONU)
            </Link>{" "}
            já passaram por aqui. No Google, a nota é {googleReviewsSummary.ratingValue} de 5 em{" "}
            {googleReviewsSummary.reviewCount} avaliações publicadas por clientes.
          </p>
          <p className="mt-6 text-sm">
            <Link
              to="/depoimentos/"
              className="font-medium text-ember underline-offset-4 hover:underline"
            >
              Ler depoimentos de clientes →
            </Link>
          </p>
        </div>
      </section>

      <div className="py-16 md:py-20">
        <PhotoStrip photos={stripMeio} />
      </div>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8 md:pb-20">
        <h2 className="font-display text-2xl font-semibold md:text-4xl">Como funciona</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {passos.map((s) => (
            <article key={s.h} className="rounded-sm border border-border bg-surface p-6">
              <h3 className="font-display text-lg font-semibold">{s.h}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.p}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="pb-16 md:pb-20">
        <PhotoStrip photos={stripFim} />
      </div>

      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="font-display text-2xl font-semibold md:text-4xl">
            Como se preparar para o ensaio
          </h2>
          <ul className="mt-8 space-y-3 text-muted-foreground">
            {checklist.map((c) => (
              <li key={c} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ember"
                />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
        <h2 className="mb-8 font-display text-2xl font-semibold md:text-4xl">
          Perguntas frequentes
        </h2>
        <FaqList items={pageFaqs} />
        <div className="mt-12 text-center">
          <Link
            to="/contato/"
            className="inline-flex rounded-sm bg-ember px-6 py-3 text-sm font-medium text-accent-foreground hover:bg-ember-glow"
          >
            Quero minha foto de LinkedIn
          </Link>
        </div>
      </section>
    </>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { site } from "@/data/site";
import { buildMeta, SITE_ORIGIN } from "@/lib/seo";
import { FaqList } from "@/components/site/Faq";
import type { Faq } from "@/lib/faqs";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { SectionCta } from "@/components/site/SectionCta";

const URL_PATH = "/quanto-custa/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Quanto Custa um Fotógrafo Corporativo em SP (2026) | Guia";
const DESCRIPTION =
  "Preços de fotografia corporativa em São Paulo em 2026: diária, hora avulsa, eventos e feiras, o que influencia o valor e como pedir orçamento sem surpresa.";

const pageFaqs: Faq[] = [
  {
    q: "Quanto custa um fotógrafo corporativo em São Paulo em 2026?",
    a: "Como referência de mercado atual: hora avulsa entre R$ 350 e R$ 450; diária de 8 horas entre R$ 1.200 e R$ 4.000; eventos e feiras com equipe, vídeo e drone entre R$ 2.290 e R$ 7.400 por diária. Profissionais com mais de 5 anos costumam cobrar R$ 2.000 a R$ 3.500 por diária de 4 horas. O valor final depende do escopo: tempo de captação, número de pessoas, ambientes, tratamento e prazo de entrega.",
  },
  {
    q: "Por que um fotógrafo cobra R$ 900 e outro R$ 3.000 pelo mesmo dia?",
    a: "A diferença está em experiência comprovada no segmento, equipamento, capacidade de dirigir executivos, consistência de entrega e agilidade. Fotógrafo corporativo resolve luz difícil de pavilhão, reconhece o momento decisivo de um evento sem ser avisado e entrega material pronto para marketing — critérios que valem mais que o número de megapixels.",
  },
  {
    q: "O que faz o preço subir?",
    a: "Horas contratadas, número de profissionais em campo, vídeo além da foto, drone, estúdio de retratos montado no local, tratamento avançado, entrega expressa e deslocamento para fora da região atendida. Assistente adicional costuma somar R$ 200 a R$ 500; drone, R$ 300 a R$ 800; hora extra, R$ 200 a R$ 400.",
  },
  {
    q: "Como pedir orçamento sem surpresa?",
    a: "Envie o objetivo (retratos, evento, banco de imagens), o local, a data, a quantidade de pessoas e o uso das imagens. Com esses dados, o fotógrafo entrega valor fechado por escrito, com escopo de entrega e prazo. Desconfie de orçamento sem briefing: é nele que aparecem cobranças extras depois.",
  },
  {
    q: "Vale a pena o mais barato?",
    a: "Para imagem de diretoria, marca empregadora e campanha, não. A diferença de custo entre o mais barato e um profissional experiente é menor que o custo de refazer sessões com executivos agendados — e de publicar imagem amadora no canal oficial da empresa.",
  },
];

const FAIXAS = [
  {
    servico: "Hora avulsa",
    detalhe: "Captação avulsa em escritório ou evento pequeno",
    faixa: "R$ 350 – 450/hora",
  },
  {
    servico: "Diária (8 horas)",
    detalhe: "Jornada completa com seleção e tratamento",
    faixa: "R$ 1.200 – 4.000",
  },
  {
    servico: "Diária profissional sênior (4h)",
    detalhe: "Profissional com 5+ anos no segmento corporativo",
    faixa: "R$ 2.000 – 3.500",
  },
  {
    servico: "Eventos e feiras",
    detalhe: "Equipe, vídeo, drone, entrega em tempo real",
    faixa: "R$ 2.290 – 7.400/diária",
  },
  {
    servico: "Assistente adicional",
    detalhe: "Operação com segundo profissional em campo",
    faixa: "+ R$ 200 – 500",
  },
  {
    servico: "Drone / imagens aéreas",
    detalhe: "Captação aérea regulamentada do empreendimento",
    faixa: "+ R$ 300 – 800",
  },
  {
    servico: "Hora extra",
    detalhe: "Prorrogação além da jornada contratada",
    faixa: "+ R$ 200 – 400/hora",
  },
];

const fatores = [
  {
    h: "Tempo de captação e logística",
    p: "Meia diária resolve a maioria dos escritórios; eventos de dia inteiro, feiras com múltiplos estandes e obras exigem jornada completa ou equipe.",
  },
  {
    h: "Número de pessoas e ambientes",
    p: "Retratos de 5 executivos e de 150 colaboradores são produções diferentes: fila de atendimento, estúdio móvel, direção de pose e pós-produção escalam com o volume.",
  },
  {
    h: "Tratamento e prazo de entrega",
    p: "Seleção curada e tratamento por imagem levam tempo de edição. Entrega expressa para campanha ou imprensa costuma ter adicional combinado no orçamento.",
  },
  {
    h: "Uso das imagens",
    p: "Uso institucional interno, campanha de mídia paga ou licenciamento para agência têm valorações diferentes — a cessão de direitos entra no contrato.",
  },
  {
    h: "Vídeo e drone",
    p: "Aftermovie, depoimentos e imagens aéreas elevam a produção e o orçamento, mas entregam ativos que a foto sozinha não gera.",
  },
  {
    h: "Experiência comprovada",
    p: "Portfólio no mesmo segmento, cases publicados e avaliações verificáveis justificam faixas maiores — e reduzem o risco de refazer a produção.",
  },
];

export const Route = createFileRoute("/quanto-custa")({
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
              "@type": "WebPage",
              "@id": CANONICAL,
              url: CANONICAL,
              inLanguage: "pt-BR",
              name: TITLE,
              description: DESCRIPTION,
              speakable: {
                "@type": "SpeakableSpecification",
                cssSelector: ["[data-answer-block]", "[data-faq-question]", "[data-faq-answer]"],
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
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Início", item: SITE_ORIGIN },
                { "@type": "ListItem", position: 2, name: "Quanto custa", item: CANONICAL },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: QuantoCustaPage,
});

function QuantoCustaPage() {
  return (
    <>
      <Breadcrumbs
        items={[{ label: "Início", to: "/" }, { label: "Quanto custa" }]}
      />
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-ember">
            Guia de preços 2026
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Quanto custa um fotógrafo corporativo em São Paulo?
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Faixas de preço praticadas no mercado paulista em 2026, os fatores que movem o valor
            e como pedir orçamento fechado sem surpresa — com ou sem a gente.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-14 md:px-8 md:pt-16">
        <p
          data-answer-block
          className="max-w-3xl border-l-2 border-ember pl-5 text-lg font-medium text-foreground md:text-xl"
        >
          Em São Paulo, uma diária de fotógrafo corporativo custa entre R$ 1.200 e R$ 4.000,
          hora avulsa entre R$ 350 e R$ 450, e cobertura de eventos e feiras com equipe e vídeo
          entre R$ 2.290 e R$ 7.400. O valor final depende de escopo, prazo e experiência.
        </p>
        <p className="mt-4 max-w-3xl text-xs text-muted-foreground">
          Faixas compiladas de levantamentos públicos de mercado de novembro/2026 e da prática
          comercial na Grande São Paulo. Servem como referência — o orçamento fechado sai do
          briefing.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <h2 className="font-display text-2xl font-semibold md:text-4xl">
          Faixas de preço por formato
        </h2>
        <div className="mt-10 overflow-x-auto rounded-sm border border-border">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface">
                <th className="px-5 py-3 font-medium">Formato</th>
                <th className="px-5 py-3 font-medium">Quando entra</th>
                <th className="px-5 py-3 font-medium">Faixa de mercado (2026)</th>
              </tr>
            </thead>
            <tbody>
              {FAIXAS.map((f) => (
                <tr key={f.servico} className="border-b border-border last:border-0">
                  <td className="px-5 py-3 font-display font-semibold">{f.servico}</td>
                  <td className="px-5 py-3 text-muted-foreground">{f.detalhe}</td>
                  <td className="px-5 py-3 whitespace-nowrap text-ember">{f.faixa}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="font-display text-2xl font-semibold md:text-4xl">
            O que faz o preço variar tanto
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {fatores.map((f) => (
              <article key={f.h} className="rounded-sm border border-border bg-background p-6">
                <h3 className="font-display text-lg font-semibold">{f.h}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SectionCta
        message="Olá Alexandre, li o guia de preços e quero um orçamento fechado para fotografia corporativa. Meu briefing: "
        title="Quer um valor fechado para o seu caso?"
        lead="Envie o briefing pelo WhatsApp e receba orçamento com valor, escopo e prazo em até 1 dia útil. Atendimento com contrato e nota fiscal."
      />

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <h2 className="font-display text-2xl font-semibold md:text-4xl">Leia também</h2>
        <ul className="mt-8 flex flex-wrap gap-2">
          <li>
            <Link
              to="/blog/$slug/"
              params={{ slug: "quanto-custa-sessao-fotos-corporativas" }}
              className="inline-flex rounded-full border border-border px-4 py-2 text-sm hover:border-ember hover:text-ember"
            >
              Quanto custa uma sessão de fotos corporativas
            </Link>
          </li>
          <li>
            <Link
              to="/blog/$slug/"
              params={{ slug: "quanto-custa-sessao-fotos-corporativas-sao-paulo" }}
              className="inline-flex rounded-full border border-border px-4 py-2 text-sm hover:border-ember hover:text-ember"
            >
              Preço de sessão corporativa em São Paulo
            </Link>
          </li>
          <li>
            <Link
              to="/blog/$slug/"
              params={{ slug: "como-escolher-fotografo-corporativo" }}
              className="inline-flex rounded-full border border-border px-4 py-2 text-sm hover:border-ember hover:text-ember"
            >
              Como escolher um fotógrafo corporativo
            </Link>
          </li>
          <li>
            <Link
              to="/fotos-corporativas/"
              className="inline-flex rounded-full border border-border px-4 py-2 text-sm hover:border-ember hover:text-ember"
            >
              Fotos corporativas
            </Link>
          </li>
        </ul>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="mb-8 font-display text-2xl font-semibold md:text-4xl">
            Perguntas frequentes sobre preço
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

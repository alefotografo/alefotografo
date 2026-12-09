import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { site } from "@/data/site";
import { buildMeta, SITE_ORIGIN } from "@/lib/seo";
import { FaqList } from "@/components/site/Faq";
import type { Faq } from "@/lib/faqs";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

const URL_PATH = "/calculadora-de-orcamento/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const TITLE = "Calculadora de Orçamento de Fotografia Corporativa (2026) | Alê Fotógrafo";
const DESCRIPTION =
  "Simule em 30 segundos quanto custa sua produção corporativa em São Paulo: retratos e headshots, eventos, feiras e estandes, acompanhamento contínuo — com faixas de mercado 2026 e orçamento fechado por briefing.";

const pageFaqs: Faq[] = [
  {
    q: "A calculadora dá o preço final?",
    a: "Não — ela mostra a faixa de mercado 2026 para a sua combinação de tipo, tamanho e adicionais. O valor fechado sai do briefing: escopo, data, local, uso das imagens e prazo de entrega. O orçamento final é enviado por escrito em até 1 dia útil, com contrato e nota fiscal.",
  },
  {
    q: "As faixas da calculadora são as mesmas do guia de preços?",
    a: "Sim. Os valores seguem o guia /quanto-custa/, compilado de levantamentos públicos de mercado de novembro/2026 e da prática comercial na Grande São Paulo: diária entre R$ 1.200 e R$ 4.000, eventos com equipe entre R$ 2.290 e R$ 7.400, assistente +R$ 200–500, drone +R$ 300–800 e hora extra +R$ 200–400.",
  },
  {
    q: "Por que produções grandes não têm valor único?",
    a: "Acima de ~100 pessoas ou de um dia de captação, o preço depende de fatores que variam muito: número de ambientes, equipe necessária, volume de tratamento, logística entre unidades e licenciamento de uso. Nessas faixas a calculadora indica o ponto de partida e o orçamento fechado define o valor.",
  },
  {
    q: "O que mais entra no orçamento além da captação?",
    a: "Seleção curada das melhores imagens, tratamento profissional, organização do acervo por pessoa ou tema, licença de uso comercial e prazo de entrega. Entrega expressa em 48h e uso em mídia paga/agência costumam ter adicional combinado antes do fechamento.",
  },
  {
    q: "Vale mais barato que a faixa mínima?",
    a: "Para retrato de diretoria, marca empregadora e campanha, o custo de refazer uma sessão com executivos agendados supera a diferença entre o mais barato e um profissional sênior com cases e avaliações verificáveis. As faixas mínimas da calculadora já refletem o piso do mercado profissional em SP.",
  },
];

type TipoKey = "headshots" | "evento" | "feira" | "continuo";

const TIPOS: { key: TipoKey; label: string; hint: string }[] = [
  {
    key: "headshots",
    label: "Retratos e headshots",
    hint: "Sessão em escritório ou estúdio móvel, por pessoa",
  },
  {
    key: "evento",
    label: "Evento corporativo",
    hint: "Confraternização, convenção, premiação, palestra",
  },
  {
    key: "feira",
    label: "Feira ou estande",
    hint: "Cobertura de pavilhão, estande e networking",
  },
  {
    key: "continuo",
    label: "Acompanhamento contínuo",
    hint: "Obra, banco de imagens mensal, rotina da empresa",
  },
];

function faixaHeadshots(pessoas: number): [number, number] | null {
  if (pessoas <= 0) return null;
  if (pessoas <= 3) return [800, 1200];
  if (pessoas <= 10) return [2400, 3200];
  if (pessoas <= 30) return [3900, 5200];
  if (pessoas <= 100) return [6500, 9800];
  return null; // sob consulta
}

function brl(n: number) {
  return n.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

export const Route = createFileRoute("/calculadora-de-orcamento")({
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
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Quanto custa",
                  item: `${SITE_ORIGIN}/quanto-custa/`,
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "Calculadora de orçamento",
                  item: CANONICAL,
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: CalculadoraPage,
});

function CalculadoraPage() {
  const [tipo, setTipo] = useState<TipoKey>("headshots");
  const [pessoas, setPessoas] = useState(10);
  const [horas, setHoras] = useState(4);
  const [diasFeira, setDiasFeira] = useState(1);
  const [meses, setMeses] = useState(6);
  const [comVideo, setComVideo] = useState(false);
  const [comDrone, setComDrone] = useState(false);
  const [expressa, setExpressa] = useState(false);

  const resultado = useMemo(() => {
    let min = 0;
    let max = 0;
    let sobConsulta = false;
    if (tipo === "headshots") {
      const f = faixaHeadshots(pessoas);
      if (!f) {
        sobConsulta = true;
      } else {
        [min, max] = f;
      }
    } else if (tipo === "evento") {
      // Base: evento 4h (R$ 3.500); horas extras R$ 400/hora.
      const extraHoras = Math.max(0, horas - 4);
      min = 3500 + extraHoras * 400;
      max = 4500 + extraHoras * 500;
    } else if (tipo === "feira") {
      // Faixa de mercado R$ 2.290–7.400/diária; equipe completa R$ 4.900–7.400.
      if (diasFeira === 1) {
        min = 2900;
        max = 7400;
      } else {
        min = 2900 + (diasFeira - 1) * 2400;
        max = 7400 * Math.min(diasFeira, 2);
      }
    } else {
      // contínuo: contrato mensal (obra/banco de imagens).
      min = 2400 * Math.min(meses, 3);
      max = 3800 * Math.min(meses, 3);
    }
    if (!sobConsulta) {
      if (comVideo) {
        min += 1800;
        max += 3500;
      }
      if (comDrone) {
        min += 500;
        max += 800;
      }
      if (expressa) {
        min = Math.round(min * 1.15);
        max = Math.round(max * 1.15);
      }
    }
    return { min, max, sobConsulta };
  }, [tipo, pessoas, horas, diasFeira, meses, comVideo, comDrone, expressa]);

  const waMessage = useMemo(() => {
    const partes = [
      "Olá Alexandre, usei a calculadora do site e quero orçamento fechado.",
      `Tipo: ${TIPOS.find((t) => t.key === tipo)?.label}.`,
    ];
    if (tipo === "headshots") partes.push(`Pessoas: ${pessoas}.`);
    if (tipo === "evento") partes.push(`Duração: ${horas}h.`);
    if (tipo === "feira") partes.push(`Dias de feira: ${diasFeira}.`);
    if (tipo === "continuo") partes.push(`Prazo estimado: ${meses} meses.`);
    const adds = [
      comVideo ? "vídeo" : "",
      comDrone ? "drone" : "",
      expressa ? "entrega expressa" : "",
    ]
      .filter(Boolean)
      .join(", ");
    if (adds) partes.push(`Adicionais: ${adds}.`);
    if (!resultado.sobConsulta) {
      partes.push(`Faixa estimada no site: ${brl(resultado.min)} – ${brl(resultado.max)}.`);
    }
    return partes.join(" ");
  }, [tipo, pessoas, horas, diasFeira, meses, comVideo, comDrone, expressa, resultado]);

  const fmt = (n: number) => brl(n);

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Início", to: "/" },
          { label: "Quanto custa", to: "/quanto-custa" },
          { label: "Calculadora de orçamento" },
        ]}
      />
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-ember">
            Simulador de orçamento 2026
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Quanto vai custar a sua produção corporativa?
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Três escolhas e você vê a faixa de mercado em São Paulo — antes da primeira reunião.
            Depois, envie o briefing e receba o valor fechado por escrito.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-14 md:px-8 md:pt-16">
        <p
          data-answer-block
          className="max-w-3xl border-l-2 border-ember pl-5 text-lg font-medium text-foreground md:text-xl"
        >
          Em 2026, em São Paulo: headshot individual a partir de R$ 800, sessão de equipe (até 10
          pessoas) entre R$ 2.400 e R$ 3.200, evento corporativo de 4 horas a partir de R$ 3.500 e
          cobertura de feira entre R$ 2.900 e R$ 7.400 por diária — antes de adicionais como vídeo,
          drone e entrega expressa.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16 md:px-8">
        <div className="rounded-sm border border-border bg-surface p-6 md:p-10">
          {/* Tipo de produção */}
          <fieldset>
            <legend className="font-display text-lg font-semibold">1. Tipo de produção</legend>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {TIPOS.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTipo(t.key)}
                  aria-pressed={tipo === t.key}
                  className={`rounded-sm border p-4 text-left transition-colors ${
                    tipo === t.key
                      ? "border-ember bg-ember/10"
                      : "border-border bg-background hover:border-ember"
                  }`}
                >
                  <span className="font-display font-semibold">{t.label}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">{t.hint}</span>
                </button>
              ))}
            </div>
          </fieldset>

          {/* Tamanho */}
          <fieldset className="mt-10">
            <legend className="font-display text-lg font-semibold">2. Tamanho da produção</legend>
            {tipo === "headshots" ? (
              <label className="mt-4 block">
                <span className="text-sm text-muted-foreground">
                  Pessoas fotografadas: <strong className="text-foreground">{pessoas}</strong>
                </span>
                <input
                  type="range"
                  min={1}
                  max={100}
                  value={pessoas}
                  onChange={(e) => setPessoas(Number(e.target.value))}
                  className="mt-2 w-full accent-ember"
                />
              </label>
            ) : null}
            {tipo === "evento" ? (
              <label className="mt-4 block">
                <span className="text-sm text-muted-foreground">
                  Duração do evento: <strong className="text-foreground">{horas}h</strong>
                </span>
                <input
                  type="range"
                  min={2}
                  max={12}
                  value={horas}
                  onChange={(e) => setHoras(Number(e.target.value))}
                  className="mt-2 w-full accent-ember"
                />
              </label>
            ) : null}
            {tipo === "feira" ? (
              <label className="mt-4 block">
                <span className="text-sm text-muted-foreground">
                  Dias de feira: <strong className="text-foreground">{diasFeira}</strong>
                </span>
                <input
                  type="range"
                  min={1}
                  max={4}
                  value={diasFeira}
                  onChange={(e) => setDiasFeira(Number(e.target.value))}
                  className="mt-2 w-full accent-ember"
                />
              </label>
            ) : null}
            {tipo === "continuo" ? (
              <label className="mt-4 block">
                <span className="text-sm text-muted-foreground">
                  Meses de contrato: <strong className="text-foreground">{meses}</strong>
                </span>
                <input
                  type="range"
                  min={1}
                  max={12}
                  value={meses}
                  onChange={(e) => setMeses(Number(e.target.value))}
                  className="mt-2 w-full accent-ember"
                />
              </label>
            ) : null}
          </fieldset>

          {/* Adicionais */}
          <fieldset className="mt-10">
            <legend className="font-display text-lg font-semibold">3. Adicionais</legend>
            <div className="mt-4 flex flex-wrap gap-3">
              {(
                [
                  ["video", "Vídeo / aftermovie", comVideo, setComVideo],
                  ["drone", "Imagens aéreas (drone)", comDrone, setComDrone],
                  ["expressa", "Entrega expressa (48h)", expressa, setExpressa],
                ] as const
              ).map(([key, label, value, setter]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setter(!value)}
                  aria-pressed={value}
                  className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                    value
                      ? "border-ember bg-ember text-accent-foreground"
                      : "border-border hover:border-ember"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Resultado */}
          <div
            className="mt-10 rounded-sm border border-border bg-background p-6"
            aria-live="polite"
          >
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
              Faixa estimada de mercado (2026)
            </p>
            {resultado.sobConsulta ? (
              <p className="mt-3 font-display text-2xl font-semibold md:text-3xl">
                Sob consulta — produção acima de 100 pessoas
              </p>
            ) : (
              <p className="mt-3 font-display text-2xl font-semibold text-ember md:text-4xl">
                {fmt(resultado.min)} – {fmt(resultado.max)}
              </p>
            )}
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Faixa de referência compilada de levantamentos públicos de mercado (nov/2026) e da
              prática comercial na Grande São Paulo. Não é proposta comercial: o valor fechado sai
              do briefing, por escrito, em até 1 dia útil.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(waMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-sm bg-ember px-6 py-3 text-sm font-medium text-accent-foreground hover:bg-ember-glow"
              >
                Enviar briefing e fechar orçamento
              </a>
              <Link
                to="/quanto-custa"
                className="inline-flex rounded-sm border border-border px-6 py-3 text-sm font-medium hover:border-ember"
              >
                Ver o guia de preços completo
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <h2 className="font-display text-2xl font-semibold md:text-4xl">
          O que está dentro de cada faixa
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              h: "Captação com direção",
              p: "Direção de pose para executivos, leitura de luz de ambiente e estúdio móvel quando o escritório não comporta a produção — sem retratar pessoas desprevenidas.",
            },
            {
              h: "Seleção e tratamento",
              p: "Curadoria das melhores imagens e tratamento profissional por arquivo, com entrega organizada por pessoa, tema ou data.",
            },
            {
              h: "Licença comercial e nota fiscal",
              p: "Cessão de direitos de uso corporativo em contrato, CNPJ ativo há 25 anos e nota fiscal em todos os projetos.",
            },
          ].map((c) => (
            <article key={c.h} className="rounded-sm border border-border bg-surface p-6">
              <h3 className="font-display text-lg font-semibold">{c.h}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.p}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="mb-8 font-display text-2xl font-semibold md:text-4xl">
            Perguntas frequentes sobre a calculadora
          </h2>
          <FaqList items={pageFaqs} />
        </div>
      </section>
    </>
  );
}

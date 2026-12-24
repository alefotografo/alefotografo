import { Link } from "@tanstack/react-router";
import { SmartImage } from "@/components/site/SmartImage";
import { CARD_COVERS, coverAlt, dailyCover } from "@/data/homeCardCovers";

// Três entradas por perfil de comprador (direção aprovada em 22/12):
// retratos executivos / fotografia corporativa / eventos e audiovisual.
// Capas vêm da mesma rotação diária dos cards da home (homeCardCovers.ts).
// O salt 7 descorrelaciona esta seção dos cards de "Soluções" (mesma página),
// garantindo foto diferente em cada seção todos os dias.
const cover = (card: (typeof CARD_COVERS)[number]["card"]) =>
  dailyCover(
    CARD_COVERS.find((c) => c.card === card)!,
    7,
  );

const CAMINHOS = [
  {
    titulo: "Preciso de retratos",
    subtitulo: "Executivos, equipes e LinkedIn",
    texto:
      "Retratos profissionais de executivos e fotos de equipe para LinkedIn, sites, imprensa e apresentações, conduzidos pessoalmente pelo Alexandre Machado.",
    to: "/fotografo-profissional/",
    img: cover("retratos-profissionais").current,
    alt: coverAlt(
      cover("retratos-profissionais"),
      "Retrato profissional de executivo em São Paulo",
    ),
  },
  {
    titulo: "Quero fotografia corporativa",
    subtitulo: "Empresa, operações e banco de imagens",
    texto:
      "Produções para empresas: ambientes, operações, produtos e acervos exclusivos para sites, campanhas, redes sociais e comunicação interna.",
    to: "/fotografo-corporativo/",
    img: cover("fotografia-corporativa").current,
    alt: coverAlt(cover("fotografia-corporativa"), "Fotografia corporativa em São Paulo"),
  },
  {
    titulo: "Vou realizar um evento",
    subtitulo: "Corporativo e audiovisual",
    texto:
      "Cobertura fotográfica e vídeo para congressos, convenções, feiras, palestras e encontros empresariais, com entrega ágil de prévias.",
    to: "/eventos-corporativos/",
    img: cover("eventos-corporativos").current,
    alt: coverAlt(cover("eventos-corporativos"), "Cobertura fotográfica de evento corporativo"),
  },
] as const;

const LINK_CLASS =
  "rounded-sm after:absolute after:inset-0 after:content-[''] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export default function CaminhosComprador() {
  return (
    <section className="border-b border-border bg-surface/40">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 md:px-6 md:py-20 lg:px-8">
        <h2 className="font-display text-[24px] font-semibold leading-[1.2] text-foreground md:text-[32px]">
          Por onde você quer começar?
        </h2>
        <p className="mt-3 max-w-[68ch] text-[16px] leading-[1.6] text-muted-foreground">
          Três caminhos diretos, sem menu infinito: proposta em até 1 dia útil, com escopo e preço
          fechados antes da produção.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CAMINHOS.map((c) => (
            <article
              key={c.titulo}
              className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-border bg-card"
            >
              <div className="overflow-hidden bg-surface">
                <SmartImage
                  src={c.img}
                  alt={c.alt}
                  width={640}
                  height={480}
                  baseWidth={640}
                  sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1279px) calc(33vw - 40px), 400px"
                  placeholderRatio="4 / 3"
                  className="h-auto w-full object-contain"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {c.subtitulo}
                </p>
                <h3 className="mt-2 font-display text-[18px] font-semibold leading-[1.3] text-foreground md:text-[20px]">
                  <Link to={c.to} className={LINK_CLASS}>
                    {c.titulo}
                  </Link>
                </h3>
                <p className="mt-4 text-[15px] leading-[1.6] text-muted-foreground">{c.texto}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

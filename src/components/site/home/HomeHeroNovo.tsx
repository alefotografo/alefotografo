import { Link } from "@tanstack/react-router";
import { companiesStat, experienceStat, ratingStat } from "@/data/stats";
import {
  HERO_JPG_FALLBACK,
  HERO_JPG_SRCSET,
  HERO_WEBP_SRCSET,
} from "@/components/site/home/heroAssets";
import { WA_DEFAULT, waLink } from "@/lib/whatsapp";

// Foto de origem: /fotografo-corporativo/fotografo-de-grupos-times-e-equipes (grupos-1, horizontal).
// Os arquivos servidos são cópias otimizadas locais (src/assets/hero) — ver heroAssets.ts.
const HERO = {
  alt: "Foto de grupo de grande equipe corporativa nos jardins do Museu do Ipiranga, em São Paulo",
  width: 1920,
  height: 1539,
};

const HERO_STATS = [
  { value: experienceStat.value.replace(" anos", ""), label: "anos de experiência" },
  { value: companiesStat.value, label: "empresas atendidas" },
  { value: ratingStat.value, label: "no Google" },
];

export default function HomeHeroNovo() {
  return (
    <section className="border-b border-border">
      <div className="relative">
        <figure className="relative m-0">
          <picture>
            <source type="image/webp" srcSet={HERO_WEBP_SRCSET} sizes="100vw" />
            <img
              src={HERO_JPG_FALLBACK}
              srcSet={HERO_JPG_SRCSET}
              sizes="100vw"
              alt={HERO.alt}
              width={HERO.width}
              height={HERO.height}
              loading="eager"
              fetchPriority="high"
              decoding="sync"
              referrerPolicy="no-referrer"
              className="block h-auto w-full"
            />
          </picture>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden bg-background/90 xl:block"
          />
        </figure>

        <div className="xl:absolute xl:inset-0 xl:flex xl:items-start">
          <div className="mx-auto w-full max-w-7xl px-4 py-14 md:px-6 lg:px-8 xl:py-16">
            <div className="max-w-[660px]">
              <h1 className="font-display text-[32px] font-semibold leading-[1.1] text-foreground md:text-[48px]">
                Fotógrafo profissional e corporativo em São Paulo
              </h1>
              <p className="mt-6 text-[16px] leading-[1.6] text-foreground/85 md:text-[17px]">
                Fotografia e produção audiovisual para empresas, executivos e profissionais. Nossa
                equipe realiza fotografia corporativa, retratos profissionais, eventos, banco de
                imagens e vídeos para empresas em São Paulo e região.
              </p>
              <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={waLink(WA_DEFAULT)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Solicitar orçamento de fotografia pelo WhatsApp"
                  className="inline-flex w-full items-center justify-center rounded-sm bg-ember px-6 py-3.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-ember-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:w-auto"
                >
                  Solicitar orçamento
                </a>
                <Link
                  to="/fotografo-corporativo/"
                  className="inline-flex w-full items-center justify-center rounded-sm border border-border-strong bg-background/40 px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:w-auto"
                >
                  Ver portfólio corporativo
                </Link>
              </div>
              <div className="mt-10 grid grid-cols-1 gap-2 min-[376px]:grid-cols-3 min-[376px]:gap-4">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label} className="flex items-baseline gap-2 min-[376px]:block">
                    <p className="font-display text-xl font-semibold text-foreground md:text-2xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-foreground/70">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

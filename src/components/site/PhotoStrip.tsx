import { imgSrcSet, imgUrl } from "@/lib/img";

export type StripPhoto = { src: string; alt: string };

/**
 * Faixa de fotos distribuída no meio das páginas de serviço — quebra o bloco
 * de texto e mostra prova visual cedo. Todas lazy (só o hero fica eager).
 */
export function PhotoStrip({ photos }: { photos: StripPhoto[] }) {
  if (photos.length === 0) return null;
  return (
    <section aria-label="Fotos do serviço" className="mx-auto max-w-7xl px-5 md:px-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((p) => (
          <figure key={p.src} className="overflow-hidden rounded-sm border border-border">
            <img
              src={imgUrl(p.src, 768)}
              srcSet={imgSrcSet(p.src, [480, 768, 1024])}
              alt={p.alt}
              width={900}
              height={600}
              loading="lazy"
              decoding="async"
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="aspect-[3/2] h-full w-full object-cover"
            />
          </figure>
        ))}
      </div>
    </section>
  );
}

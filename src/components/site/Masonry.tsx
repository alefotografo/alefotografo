import { useState } from "react";
import { SmartImage } from "@/components/site/SmartImage";
import categoryDims from "@/data/categoryImageDims.json";

// Dimensões reais medidas nas fotos das galerias (scripts/gen-category-image-dims.py).
// Cada item reserva, antes de carregar, a proporção real da própria foto —
// é o que elimina o reflow/tremor quando a imagem conclui o download.
const GALLERY_DIMS = categoryDims as unknown as Record<string, number[]>;

// Alt específico por foto: deriva um descritor do nome do arquivo
// ("…_cristalia-latino-farma-convencao-2022-169.jpg" → "cristalia latino farma convencao").
// Tokens genéricos (fotografo, dsc0123, números de sequência no fim) são
// descartados; quando não há descritor útil, usa só o título base — nunca o
// padrão "foto 1", que não descreve nada para SEO nem para leitor de tela.
const STOP_TOKENS = new Set([
  "fotografo",
  "fotografia",
  "fotos",
  "foto",
  "de",
  "da",
  "do",
  "das",
  "dos",
  "para",
  "em",
  "e",
  "com",
  "no",
  "na",
  "o",
  "a",
  "os",
  "as",
  "um",
  "uma",
  "ensaio",
  "alefotografo",
  "profissional",
  "profissionais",
  "corporativo",
  "corporativa",
  "corporativos",
  "corporativas",
  "sao",
  "paulo",
  "sp",
]);
const CAMERA_TOKEN = /^(dscn?|img|image|pxl|whatsapp|whats|jpe?g|screenshot|captura)\d*[a-z]*\d*$/i;

function fileDescriptor(src: string): string {
  const file = src.split("/").pop() ?? "";
  const base = file.replace(/\.(jpe?g|png|webp)$/i, "");
  const part = base.includes("_") ? base.slice(base.indexOf("_") + 1) : base;
  const tokens = part.split("-");
  while (tokens.length && /^\d+$/.test(tokens[tokens.length - 1]!)) tokens.pop();
  const clean: string[] = [];
  for (const t of tokens) {
    const stem = t.replace(/\d+$/, "");
    if (!stem || STOP_TOKENS.has(stem) || CAMERA_TOKEN.test(t)) continue;
    clean.push(t);
  }
  return clean.join(" ");
}

// Todas as figuras são renderizadas de uma vez: com as proporções reais
// reservadas, o CSS columns balanceia as colunas uma única vez, antes da
// pintura. A paginação incremental foi removida porque cada lote adicionado
// rebalanceava as colunas e fazia fotos visíveis pularem de posição.
// O lazy loading nativo das imagens mantém o custo de rede sob controle.
export function Masonry({ images, alt }: { images: string[]; alt: string | string[] }) {
  const [broken, setBroken] = useState<Set<string>>(new Set());

  const visible = Array.from(new Set(images)).filter((src) => !broken.has(src));

  if (!visible.length) return null;

  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
      {visible.map((src, i) => {
        const d = GALLERY_DIMS[src];
        return (
          <figure
            key={src}
            className="group break-inside-avoid overflow-hidden rounded-sm bg-surface ring-1 ring-border transition-[box-shadow] duration-200 hover:ring-border-strong"
          >
            <SmartImage
              src={src}
              alt={
                Array.isArray(alt)
                  ? alt[i]
                  : (() => {
                      const d = fileDescriptor(src);
                      return d ? `${alt} — ${d}` : alt;
                    })()
              }
              priority={i === 0}
              baseWidth={768}
              placeholderRatio={d && d.length >= 2 ? `${d[0]} / ${d[1]}` : "4 / 3"}
              width={d?.[0] ?? 1200}
              height={d?.[1] ?? 900}
              fade={false}
              sizes="(max-width: 640px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 400px"
              onBroken={() =>
                setBroken((prev) => {
                  if (prev.has(src)) return prev;
                  const next = new Set(prev);
                  next.add(src);
                  return next;
                })
              }
              className="h-auto w-full [content-visibility:visible]"
            />
          </figure>
        );
      })}
    </div>
  );
}

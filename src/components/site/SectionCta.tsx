import { Link } from "@tanstack/react-router";
import { site } from "@/data/site";
import { useTrackConversion } from "@/hooks/useTrackConversion";

type Props = {
  /** Pergunta pré-preenchida do WhatsApp, contextualizada com o serviço da página. */
  message: string;
  title?: string;
  lead?: string;
};

/**
 * CTA de seção: WhatsApp direto + formulário de orçamento. Complementa o
 * botão flutuante global com um convite contextual no meio da página.
 */
export function SectionCta({ message, title, lead }: Props) {
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
  const track = useTrackConversion();

  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-3xl px-5 py-14 text-center md:px-8 md:py-16">
        <h2 className="font-display text-2xl font-semibold md:text-3xl">
          {title ?? "Solicite um orçamento"}
        </h2>
        <p className="mt-3 text-sm text-muted-foreground md:text-base">
          {lead ??
            "Resposta em até 1 dia útil, com valor fechado e prazo de entrega. Atendimento com nota fiscal."}
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("whatsapp")}
            className="inline-flex items-center gap-2 rounded-sm bg-[#075E54] px-6 py-3 text-sm font-medium text-white hover:opacity-90"
          >
            Chamar no WhatsApp — {site.phoneDisplay}
          </a>
          <Link
            to="/contato/"
            className="inline-flex rounded-sm border border-border px-6 py-3 text-sm font-medium hover:border-ember"
          >
            Preencher formulário
          </Link>
        </div>
      </div>
    </section>
  );
}

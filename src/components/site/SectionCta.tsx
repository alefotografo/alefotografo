import { Link } from "@tanstack/react-router";
import { site } from "@/data/site";
import { useTrackConversion } from "@/hooks/useTrackConversion";

type Props = {
  /** Pergunta pré-preenchida do WhatsApp, contextualizada com o serviço da página. */
  message: string;
  title?: string;
  lead?: string;
  /** Idioma do bloco. Páginas EN usam locale="en" para não vazar textos PT. */
  locale?: "pt" | "en";
};

/**
 * CTA de seção: WhatsApp direto + formulário de orçamento. Complementa o
 * botão flutuante global com um convite contextual no meio da página.
 */
export function SectionCta({ message, title, lead, locale = "pt" }: Props) {
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
  const track = useTrackConversion();

  const copy = {
    pt: {
      title: "Solicite um orçamento",
      lead: "Resposta em até 1 dia útil, com valor fechado e prazo de entrega. Atendimento com nota fiscal.",
      whatsapp: "Chamar no WhatsApp",
      form: "Preencher formulário",
      call: "Prefere ligar?",
    },
    en: {
      title: "Request a quote",
      lead: "Response within 1 business day, with a closed quote and delivery deadline. Invoicing available.",
      whatsapp: "Chat on WhatsApp",
      form: "Fill out the form",
      call: "Prefer to call?",
    },
  }[locale];

  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-3xl px-5 py-14 text-center md:px-8 md:py-16">
        <h2 className="font-display text-2xl font-semibold md:text-3xl">{title ?? copy.title}</h2>
        <p className="mt-3 text-sm text-muted-foreground md:text-base">{lead ?? copy.lead}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("whatsapp")}
            className="inline-flex items-center gap-2 rounded-sm bg-[#075E54] px-6 py-3 text-sm font-medium text-white hover:opacity-90"
          >
            {copy.whatsapp} — {site.phoneDisplay}
          </a>
          <Link
            to="/contato/"
            className="inline-flex rounded-sm border border-border px-6 py-3 text-sm font-medium hover:border-ember hover:text-ember"
          >
            {copy.form}
          </Link>
        </div>
        <p className="mt-5 text-xs text-muted-foreground">
          {copy.call}{" "}
          <a
            href={`tel:+${site.whatsapp}`}
            onClick={() => track("telefone")}
            className="font-medium text-ember hover:underline"
          >
            {site.phoneDisplay}
          </a>
        </p>
      </div>
    </section>
  );
}

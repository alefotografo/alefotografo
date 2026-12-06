import { createFileRoute } from "@tanstack/react-router";
import {
  HEADER,
  PAGINAS,
  CASES_SECTION,
  FAQ,
  CONTATO,
  coberturaBlock,
  blogBlock,
} from "./llms[.]txt";
import { renderFullPages } from "@/data/llmsFullPages";

/**
 * Versão completa do llms.txt para agentes de IA: inclui o índice do
 * llms.txt mais o texto integral das páginas dedicadas de serviço.
 * Padrão equivalente a phmarx.com.br/llms-full.txt.
 */
export const Route = createFileRoute("/llms-full.txt")({
  server: {
    handlers: {
      GET: async () => {
        const body = [
          HEADER,
          coberturaBlock(),
          PAGINAS,
          CASES_SECTION,
          blogBlock(),
          FAQ,
          renderFullPages(),
          CONTATO,
        ].join("\n");
        return new Response(body, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});

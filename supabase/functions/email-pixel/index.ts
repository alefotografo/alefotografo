/**
 * Edge Function: email-pixel
 *
 * Registra abertura de email via pixel 1x1 transparente.
 * URL: /functions/v1/email-pixel?id=<prospex_id>
 *
 * O script de email incorpora <img src="<url>?id=<id>"> no HTML.
 * Clientes de email carregam a imagem → esta função registra a abertura.
 */
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// GIF 1x1 pixel transparente (base64 → bytes)
const PIXEL_GIF = Uint8Array.from(
  atob("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"),
  (c) => c.charCodeAt(0),
);

Deno.serve(async (req: Request) => {
  const url = new URL(req.url);
  const id = url.searchParams.get("id");

  // Sempre retorna o pixel — não bloqueia por erro
  const headers = {
    "Content-Type": "image/gif",
    "Cache-Control": "no-store, no-cache, must-revalidate",
    Pragma: "no-cache",
  };

  if (id) {
    try {
      const supabase = createClient(
        Deno.env.get("SUPABASE_URL")!,
        Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
      );

      // Incrementa contador de aberturas e registra primeiro acesso
      const { data: row } = await supabase
        .from("prospex_blackweek")
        .select("email_aberturas, email_aberto_at")
        .eq("id", id)
        .single();

      if (row) {
        await supabase
          .from("prospex_blackweek")
          .update({
            email_aberturas: (row.email_aberturas || 0) + 1,
            email_aberto_at: row.email_aberto_at || new Date().toISOString(),
            // Avança status se ainda estava em 'email_enviado'
            status: row.email_aberto_at ? undefined : "email_aberto",
          })
          .eq("id", id);
      }
    } catch (_) {
      // Silencia erros — o pixel sempre retorna
    }
  }

  return new Response(PIXEL_GIF, { headers });
});

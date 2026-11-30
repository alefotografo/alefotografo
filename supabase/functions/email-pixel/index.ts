/**
 * Edge Function: email-pixel
 *
 * Dois modos via ?action=:
 *   (omitido)      → pixel 1x1 de rastreamento de abertura
 *   unsubscribe    → marca status=sem_interesse e retorna página de confirmação
 *
 * URLs:
 *   /functions/v1/email-pixel?id=<uuid>
 *   /functions/v1/email-pixel?id=<uuid>&action=unsubscribe
 */
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const PIXEL_GIF = Uint8Array.from(
  atob("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"),
  (c) => c.charCodeAt(0),
);

const UNSUBSCRIBE_PAGE = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Descadastrado — Alê Fotógrafo</title>
<style>
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;
       background:#F4F1EB;font-family:Georgia,serif;padding:24px;box-sizing:border-box}
  .card{max-width:480px;text-align:center}
  h1{font-size:28px;font-weight:400;color:#1A1612;margin:0 0 16px;line-height:1.2}
  p{font-size:16px;color:#5A4E45;line-height:1.75;margin:0 0 12px;font-family:system-ui,sans-serif}
  a{color:#B8955A;font-family:system-ui,sans-serif;font-size:14px}
</style>
</head>
<body>
<div class="card">
  <h1>Pronto.</h1>
  <p>Você não receberá mais emails desta campanha.</p>
  <p>Se mudar de ideia, é só entrar em contato:<br>
     <a href="https://wa.me/5511913550533">wa.me/5511913550533</a>
  </p>
</div>
</body>
</html>`;

Deno.serve(async (req: Request) => {
  const url = new URL(req.url);
  const id = url.searchParams.get("id");
  const action = url.searchParams.get("action");

  // ── Unsubscribe ──────────────────────────────
  if (action === "unsubscribe") {
    if (id) {
      try {
        const supabase = createClient(
          Deno.env.get("SUPABASE_URL")!,
          Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
        );
        await supabase
          .from("prospex_blackweek")
          .update({ status: "sem_interesse" })
          .eq("id", id);
      } catch (_) {
        // Silencia — a página de confirmação sempre retorna
      }
    }
    return new Response(UNSUBSCRIBE_PAGE, {
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  }

  // ── Pixel de abertura (padrão) ───────────────
  const pixelHeaders = {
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
            status: row.email_aberto_at ? undefined : "email_aberto",
          })
          .eq("id", id);
      }
    } catch (_) {
      // Silencia erros
    }
  }

  return new Response(PIXEL_GIF, { headers: pixelHeaders });
});

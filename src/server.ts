import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { resolveLegacyPath } from "./lib/legacy-redirects";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// O navegador cancelar a requisição no meio do SSR (reload, navegação, HMR)
// chega aqui como "aborted"/ECONNRESET. Não é erro da aplicação: não deve ser
// logado como falha nem virar página de erro.
function isClientAbort(request: Request, error?: unknown): boolean {
  if (request.signal?.aborted) return true;
  for (let err: unknown = error, depth = 0; err && depth < 5; depth++) {
    const e = err as { name?: string; code?: string; message?: string; cause?: unknown };
    if (e.name === "AbortError") return true;
    if (e.code === "ECONNRESET" || e.code === "ECONNABORTED") return true;
    if (typeof e.message === "string" && /\baborted\b/i.test(e.message)) return true;
    err = e.cause;
  }
  return false;
}

const CLIENT_CLOSED_REQUEST = 499;

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(
  request: Request,
  response: Response,
): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"')) {
    return response;
  }

  const captured = consumeLastCapturedError();
  if (isClientAbort(request, captured)) {
    return new Response(null, { status: CLIENT_CLOSED_REQUEST });
  }

  console.error(captured ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function redirectHttps(request: Request): Response | undefined {
  const url = new URL(request.url);
  // Não redirecionar em ambiente local (dev/preview) — evita loop de SSL.
  if (url.hostname === "localhost" || url.hostname === "127.0.0.1" || url.hostname === "[::1]") {
    return undefined;
  }
  const proto = request.headers.get("x-forwarded-proto") ?? url.protocol.slice(0, -1);
  if (proto === "http") {
    url.protocol = "https:";
    return new Response(null, {
      status: 301,
      headers: {
        location: url.toString(),
        "cache-control": "max-age=3600",
      },
    });
  }
  return undefined;
}

// Host canônico final: SEM www (alefotografo.com.br) — mesmo comportamento da
// borda Netlify (domínio primário é o apex; www → apex). O fallback em código
// existe para requisições que chegam à function sem passar pela regra de domínio.
const REDIRECT_WWW_TO_APEX = true;

function redirectCanonicalHost(request: Request): Response | undefined {
  if (!REDIRECT_WWW_TO_APEX) return undefined;
  const url = new URL(request.url);
  if (url.hostname !== "www.alefotografo.com.br") return undefined;

  url.hostname = "alefotografo.com.br";
  url.protocol = "https:";
  return new Response(null, {
    status: 301,
    headers: {
      location: url.toString(),
      "cache-control": "public, max-age=86400",
    },
  });
}

function redirectLegacy(request: Request): Response | undefined {
  const url = new URL(request.url);
  const target = resolveLegacyPath(url.pathname);
  if (!target || target === url.pathname) return undefined;
  url.pathname = target;
  return new Response(null, {
    status: 301,
    headers: {
      location: url.toString(),
      "cache-control": "public, max-age=86400",
    },
  });
}

// Páginas públicas montadas na hora (detalhes de galeria/blog/vídeo) ficavam com
// no-cache, então cada visita pagava o SSR inteiro (TTFB ~1,2s no campo). Com
// s-maxage + stale-while-revalidate a borda entrega a cópia guardada na hora e
// revalida em segundo plano. Nunca aplicar em área logada nem em APIs.
const HTML_EDGE_CACHE = "public, max-age=0, s-maxage=86400, stale-while-revalidate=86400";
// Sem `durable`, um nó da CDN sem cópia local chama a function mesmo quando
// outro nó já gerou a mesma página. O cache durável compartilha essa resposta
// entre os nós e elimina essas chamadas frias; cada deploy continua invalidando
// automaticamente o conteúdo anterior. Cache-Control do navegador não muda.
const HTML_NETLIFY_EDGE_CACHE = `${HTML_EDGE_CACHE}, durable`;
const NO_EDGE_CACHE = /^\/(auth|admin|api)(\/|$)/;

// ─── CSP com nonce por requisição ────────────────────────────────────────────
// Política completa de Content-Security-Policy: bloqueia XSS injetado e scripts
// de terceiros não autorizados. Cada resposta HTML recebe um nonce único,
// injetado em TODAS as tags <script> (os scripts do próprio TanStack, os
// blocos JSON-LD e os scripts inline de analytics). 'strict-dynamic' permite
// que esses scripts insiram outros (gtm.js, gtag.js, pixel) sem nonce;
// navegadores antigos sem suporte caem para a lista de hosts.
// Só é possível porque TODO HTML agora vem do SSR — páginas estáticas
// pré-renderizadas não teriam como receber nonce por requisição.

function generateCspNonce(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

function buildCsp(nonce: string): string {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' https://www.googletagmanager.com https://www.google-analytics.com https://connect.facebook.net`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self'",
    "frame-src https://www.youtube-nocookie.com https://www.youtube.com https://www.openstreetmap.org https://www.facebook.com",
    "media-src 'self'",
    "connect-src 'self' https:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' https://www.facebook.com",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests",
  ].join("; ");
}

async function withCsp(request: Request, response: Response): Promise<Response> {
  const nonce = generateCspNonce();
  const headers = new Headers(response.headers);
  headers.set("content-security-policy", buildCsp(nonce));

  // Headers de segurança estáticos. public/_headers e netlify.toml só se
  // aplicam a arquivos servidos direto da CDN — como o HTML agora é 100% SSR,
  // as respostas da function precisam defini-los aqui (espelho de _headers).
  // HSTS fica de fora de propósito: vem do painel Netlify (Site settings → HTTPS).
  headers.set("x-content-type-options", "nosniff");
  headers.set("x-frame-options", "DENY");
  headers.set("referrer-policy", "strict-origin-when-cross-origin");
  headers.set("permissions-policy", "camera=(), microphone=(), geolocation=()");

  const isHtml = (headers.get("content-type") ?? "").includes("text/html");
  if (!isHtml || !response.body || request.method === "HEAD") {
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }

  // Injeta o nonce em cada <script> que ainda não tem um. O HTML é gerado por
  // nós (SSR), com padrão estável de atributos — regex segura aqui.
  const html = (await response.text()).replace(
    /<script(?=\s|>)(?![^>]*\snonce=)/g,
    `<script nonce="${nonce}"`,
  );
  headers.delete("content-length");
  return new Response(html, { status: response.status, statusText: response.statusText, headers });
}

// URL canônica com barra final: antes a borda servia arquivos estáticos e
// fazia esse 301 sozinha; com HTML 100% SSR o redirecionamento passa a ser
// nosso. Sem extensão = página; com extensão = arquivo/rota de arquivo
// (sitemap.xml, rss.xml), que não se redireciona.
function redirectTrailingSlash(request: Request): Response | undefined {
  const url = new URL(request.url);
  const path = url.pathname;
  if (request.method !== "GET" && request.method !== "HEAD") return undefined;
  if (NO_EDGE_CACHE.test(path) || path.startsWith("/_serverFn")) return undefined;
  // Barra dupla (ex.: // ou /blog//post): normaliza para barra única com 301
  // (backlog "f" — a home respondia 200 para https://alefotografo.com.br//).
  if (path.includes("//")) {
    url.pathname = path.replace(/\/{2,}/g, "/");
    return new Response(null, {
      status: 301,
      headers: {
        location: url.toString(),
        "cache-control": "public, max-age=86400",
      },
    });
  }
  if (path === "/" || path.endsWith("/")) return undefined;
  if (/\.[a-zA-Z0-9]{1,5}$/.test(path)) return undefined;
  url.pathname = `${path}/`;
  return new Response(null, {
    status: 301,
    headers: {
      location: url.toString(),
      "cache-control": "public, max-age=86400",
    },
  });
}

function withEdgeCache(request: Request, response: Response): Response {
  if (response.status !== 200) return response;
  if (!(response.headers.get("content-type") ?? "").includes("text/html")) return response;
  const { pathname } = new URL(request.url);
  if (NO_EDGE_CACHE.test(pathname)) return response;
  if (request.method !== "GET" && request.method !== "HEAD") return response;

  const headers = new Headers(response.headers);
  headers.set("cache-control", HTML_EDGE_CACHE);
  headers.set("netlify-cdn-cache-control", HTML_NETLIFY_EDGE_CACHE);
  headers.set("vary", "Accept-Encoding");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

// Fontes e imagens da pasta pública têm nome estável e conteúdo imutável, mas a
// borda não estava aplicando as regras do _headers: sem cache-control, cada
// visita rebaixa o LCP. Aplicado aqui, no mesmo caminho de resposta.
const IMMUTABLE_ASSETS = /^\/(fonts|img|assets)\//;

function withStaticCache(request: Request, response: Response): Response {
  if (response.status !== 200) return response;
  if (request.method !== "GET" && request.method !== "HEAD") return response;
  const { pathname } = new URL(request.url);
  if (!IMMUTABLE_ASSETS.test(pathname)) return response;
  if (response.headers.get("cache-control")) return response;

  const headers = new Headers(response.headers);
  headers.set("cache-control", "public, max-age=31536000, immutable");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const hostRedirect = redirectCanonicalHost(request);
    if (hostRedirect) return hostRedirect;

    const httpsRedirect = redirectHttps(request);
    if (httpsRedirect) return httpsRedirect;

    const legacyRedirect = redirectLegacy(request);
    if (legacyRedirect) return legacyRedirect;

    const slashRedirect = redirectTrailingSlash(request);
    if (slashRedirect) return slashRedirect;

    try {
      const handler = await getServerEntry();
      const response = await withCsp(request, await handler.fetch(request, env, ctx));
      return withStaticCache(
        request,
        withEdgeCache(request, await normalizeCatastrophicSsrResponse(request, response)),
      );
    } catch (error) {
      if (isClientAbort(request, error)) {
        return new Response(null, { status: CLIENT_CLOSED_REQUEST });
      }
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};

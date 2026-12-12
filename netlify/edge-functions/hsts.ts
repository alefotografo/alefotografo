// Sobrescreve o HSTS padrão da plataforma Netlify (max-age=31536000, sem
// includeSubDomains/preload) para cumprir o padrão hstspreload.org.
// Necessário porque o _headers/netlify.toml com STS é ignorado pela plataforma
// em domínios customizados (verificado em 12/12: todos os demais headers do
// _headers chegam ao navegador, apenas o STS é substituído).
export default async (_request: Request, context: { next: () => Promise<Response> }) => {
  const response = await context.next();
  response.headers.set(
    "Strict-Transport-Security",
    "max-age=63072000; includeSubDomains; preload",
  );
  return response;
};

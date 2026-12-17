import { Link } from "@tanstack/react-router";

/**
 * Faixa "Na imprensa" da home — só veículos com link verificável na página
 * /imprensa/ (regra: sem link verificável, veículo não entra).
 */
const MENCIONES: { veiculo: string; url: string }[] = [
  {
    veiculo: "Terra",
    url: "https://www.terra.com.br/noticias/margem-em-queda-mais-marketing-pode-nao-ser-a-solucao,7e8ecf6d1761e9dc3963598c4f5cca08flfw9u2b.html",
  },
  {
    veiculo: "Estado de Minas",
    url: "https://www.em.com.br/mundo-corporativo/2026/12/7552315-margem-em-queda-mais-marketing-pode-nao-ser-a-solucao.html",
  },
  {
    veiculo: "Folhapress",
    url: "https://folhapress.folha.com.br/texto/2641559?releaseId=340748",
  },
  {
    veiculo: "Estadão Conteúdo",
    url: "https://es.estadaoconteudo.com.br/midia-ec/noticiasAgencias.php?guid=577_20261210",
  },
  {
    veiculo: "Rádio Tupi FM",
    url: "https://www.tupi.fm/mundo-corporativo/margem-em-queda-mais-marketing-pode-nao-ser-a-solucao/",
  },
  {
    veiculo: "Mundo do Marketing",
    url: "https://mundodomarketing.com.br/institucional?slug=margem-em-queda-mais-marketing-pode-nao-ser-a-solucao",
  },
];

export function HomeImprensa() {
  return (
    <section className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-16">
        <h2 className="font-display text-2xl font-semibold md:text-3xl">Na imprensa</h2>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          Retratos executivos com crédito de Alê Fotógrafo publicados em veículos nacionais em
          dezembro de 2026.
        </p>
        <ul className="mt-8 flex flex-wrap gap-3">
          {MENCIONES.map((m) => (
            <li key={m.veiculo}>
              <a
                href={m.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-sm border border-border bg-surface px-4 py-2 font-display text-sm font-semibold transition-colors hover:border-ember hover:text-ember"
              >
                {m.veiculo}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm">
          <Link
            to="/imprensa"
            className="font-medium text-ember underline-offset-4 hover:underline"
          >
            Ver media kit completo e todas as menções →
          </Link>
        </p>
      </div>
    </section>
  );
}

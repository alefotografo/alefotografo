import { Link } from "@tanstack/react-router";
import { CASES } from "@/data/cases";

/**
 * Parede de clientes corporativos — nomes reais comprovados por cases
 * publicados (nunca inventar cliente). Cada nome linka para o case.
 */
export function ClientsWall() {
  return (
    <section className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <h2 className="font-display text-2xl font-semibold md:text-4xl">
          Empresas que já contrataram
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          Clientes corporativos com produção real publicada no site — cada um com case, vídeo
          institucional ou cobertura no portfólio.
        </p>
        <ul className="mt-10 flex flex-wrap gap-3">
          {CASES.map((c) => (
            <li key={c.to}>
              <Link
                to={c.to}
                className="group inline-flex flex-col rounded-sm border border-border bg-background px-5 py-3 transition-colors hover:border-ember"
              >
                <span className="font-display text-base font-semibold group-hover:text-ember">
                  {c.client}
                </span>
                <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  {c.segment}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-muted-foreground">
          Atendimento com contrato, nota fiscal e cessão de uso das imagens. CNPJ ativo há 25 anos —
          a mesma empresa desde 2001.
        </p>
      </div>
    </section>
  );
}

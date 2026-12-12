import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { AdminNav } from "@/components/site/AdminNav";

type CarteiraJob = Database["public"]["Tables"]["carteira_jobs"]["Row"];
type Status = CarteiraJob["status"];

export const Route = createFileRoute("/_authenticated/admin/carteira")({
  head: () => ({
    meta: [
      { title: "Carteira de Jobs | Alê Fotógrafo" },
      { name: "robots", content: "noindex, nofollow" },
      { name: "description", content: "Carteira de jobs orçados e executados." },
    ],
  }),
  component: CarteiraPage,
});

const STATUS_LABEL: Record<Status, string> = {
  pendente: "Pendente",
  orcado: "Orçado",
  confirmado: "Confirmado",
  executado: "Executado",
  faturado: "Faturado",
  cancelado: "Cancelado",
};

const STATUS_COLOR: Record<Status, string> = {
  pendente: "bg-zinc-100 text-zinc-500",
  orcado: "bg-amber-100 text-amber-700",
  confirmado: "bg-blue-100 text-blue-700",
  executado: "bg-cyan-100 text-cyan-700",
  faturado: "bg-green-100 text-green-700",
  cancelado: "bg-red-100 text-red-700",
};

function fmtData(iso: string | null) {
  if (!iso) return "—";
  return new Date(`${iso}T00:00:00`).toLocaleDateString("pt-BR");
}

function fmtValor(v: number | null) {
  if (v == null) return "—";
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

const db = () => supabase.from("carteira_jobs");

function useJobs(ano: string, status: string, busca: string) {
  return useQuery({
    queryKey: ["carteira-jobs", ano, status, busca],
    queryFn: async () => {
      let q = db().select("*").order("data", { ascending: false });
      if (ano && ano !== "todos") q = q.eq("ano", Number(ano));
      if (status && status !== "todos") q = q.eq("status", status as Status);
      const termo = busca.replace(/[,%*()]/g, "").trim();
      if (termo)
        q = q.or(
          `cliente.ilike.%${termo}%,contato.ilike.%${termo}%,email.ilike.%${termo}%,telefone.ilike.%${termo}%`,
        );
      const { data, error } = await q;
      if (error) throw error;
      return (data ?? []) as CarteiraJob[];
    },
  });
}

function useAnos() {
  return useQuery({
    queryKey: ["carteira-jobs-anos"],
    queryFn: async () => {
      const { data, error } = await db().select("ano").order("ano", { ascending: false });
      if (error) throw error;
      return Array.from(new Set((data ?? []).map((r) => r.ano)));
    },
  });
}

function useAtualizarStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: Status }) => {
      const { error } = await db().update({ status }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["carteira-jobs"] }),
  });
}

function CarteiraPage() {
  const [ano, setAno] = useState("todos");
  const [status, setStatus] = useState("todos");
  const [busca, setBusca] = useState("");
  const [erro, setErro] = useState<string | null>(null);

  const { data: jobs = [], isLoading } = useJobs(ano, status, busca);
  const { data: anos = [] } = useAnos();
  const { mutate: atualizar } = useAtualizarStatus();

  const total = jobs.reduce((acc, j) => acc + (j.valor ?? 0), 0);

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Margem lateral mínima — o essencial é caber todas as colunas sem
          cortar nada; o espaço interno da tabela importa mais aqui do que
          respiro nas bordas da página. */}
      <div className="mx-auto max-w-[1600px] px-2 py-6 sm:px-3">
        <AdminNav />

        <div className="mb-5">
          <h1 className="text-xl font-semibold tracking-tight text-zinc-900">Carteira de Jobs</h1>
          <p className="mt-0.5 text-sm text-zinc-500">
            {jobs.length} job{jobs.length !== 1 ? "s" : ""} · total {fmtValor(total)}
          </p>
          {erro && (
            <p className="mt-2 text-sm text-red-600" role="alert">
              {erro}
            </p>
          )}
        </div>

        <div className="mb-3 flex flex-wrap gap-2">
          <input
            className="w-64 rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-300"
            placeholder="Buscar cliente, contato, e-mail ou telefone…"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
          <select
            className="rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-300"
            value={ano}
            onChange={(e) => setAno(e.target.value)}
          >
            <option value="todos">Todos os anos</option>
            {anos.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
          <select
            className="rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-300"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="todos">Todos os status</option>
            {(Object.keys(STATUS_LABEL) as Status[]).map((s) => (
              <option key={s} value={s}>
                {STATUS_LABEL[s]}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="border-b border-zinc-200 bg-zinc-50">
                <tr>
                  {[
                    "Ano",
                    "Data",
                    "Tipo de serviço",
                    "Cliente",
                    "Contato",
                    "E-mail",
                    "Telefone",
                    "Trabalho",
                    "Valor",
                    "NF",
                    "Status",
                    "Data do job",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-1.5 py-2 text-left text-[10px] font-medium tracking-wide text-zinc-400 uppercase"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan={12} className="py-16 text-center text-zinc-400">
                      Carregando…
                    </td>
                  </tr>
                ) : jobs.length === 0 ? (
                  <tr>
                    <td colSpan={12} className="py-16 text-center text-zinc-400">
                      Nenhum job encontrado.
                    </td>
                  </tr>
                ) : (
                  jobs.map((j) => (
                    <tr key={j.id} className="border-b border-zinc-100 hover:bg-zinc-50">
                      <td className="px-1.5 py-2 whitespace-nowrap">{j.ano}</td>
                      <td className="px-1.5 py-2 whitespace-nowrap">{fmtData(j.data)}</td>
                      <td className="px-1.5 py-2">{j.tipo_servico}</td>
                      <td className="px-1.5 py-2 font-medium text-zinc-900">{j.cliente}</td>
                      <td className="px-1.5 py-2">{j.contato ?? "—"}</td>
                      <td className="px-1.5 py-2">
                        <span className="block max-w-[160px] truncate">{j.email ?? "—"}</span>
                      </td>
                      <td className="px-1.5 py-2 font-mono whitespace-nowrap">
                        {j.telefone ?? "—"}
                      </td>
                      <td className="px-1.5 py-2">
                        <span className="block max-w-[220px] truncate" title={j.trabalho ?? ""}>
                          {j.trabalho ?? "—"}
                        </span>
                      </td>
                      <td className="px-1.5 py-2 text-right tabular-nums whitespace-nowrap">
                        {fmtValor(j.valor)}
                      </td>
                      <td className="px-1.5 py-2 whitespace-nowrap">{j.nota_fiscal ?? "—"}</td>
                      <td className="px-1.5 py-2 whitespace-nowrap">
                        <select
                          value={j.status}
                          onChange={(e) =>
                            atualizar(
                              { id: j.id, status: e.target.value as Status },
                              { onError: () => setErro("Não salvou a mudança de status.") },
                            )
                          }
                          className={`cursor-pointer rounded-full border-0 px-1.5 py-0.5 text-[10px] font-medium focus:outline-none focus:ring-1 focus:ring-zinc-300 ${STATUS_COLOR[j.status]}`}
                        >
                          {(Object.keys(STATUS_LABEL) as Status[]).map((s) => (
                            <option key={s} value={s}>
                              {STATUS_LABEL[s]}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-1.5 py-2 whitespace-nowrap">{fmtData(j.data_job)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

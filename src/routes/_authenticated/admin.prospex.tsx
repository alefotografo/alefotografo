import { createFileRoute } from "@tanstack/react-router";
import { useState, useCallback, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { AdminNav } from "@/components/site/AdminNav";

type ProspexStatus = Database["public"]["Enums"]["prospex_status"];

export const Route = createFileRoute("/_authenticated/admin/prospex")({
  head: () => ({
    meta: [
      { title: "Prospex Black Week | Alê Fotógrafo" },
      { name: "robots", content: "noindex, nofollow" },
      { name: "description", content: "Pipeline de prospecção Black Week 2026." },
    ],
  }),
  component: ProspexPage,
});

// ── Tipos ──────────────────────────────────────────────────────────
interface Contato {
  id: string;
  nome: string;
  email: string | null;
  telefone: string | null;
  status: ProspexStatus;
  email_enviado_at: string | null;
  whatsapp_enviado_at: string | null;
  email_aberto_at: string | null;
  email_aberturas: number;
  whatsapp_respondido_at: string | null;
  notas: string | null;
}

// ── Helpers ────────────────────────────────────────────────────────
const STATUS_LABEL: Record<ProspexStatus, string> = {
  pendente: "Pendente",
  email_enviado: "E-mail enviado",
  whatsapp_enviado: "WhatsApp enviado",
  ambos_enviados: "Ambos enviados",
  email_aberto: "Abriu e-mail",
  respondido: "Respondeu",
  agendado: "Agendado",
  convertido: "Convertido",
  sem_interesse: "Sem interesse",
};

const STATUS_COLOR: Record<ProspexStatus, string> = {
  pendente: "bg-zinc-100 text-zinc-600",
  email_enviado: "bg-blue-100 text-blue-700",
  whatsapp_enviado: "bg-emerald-100 text-emerald-700",
  ambos_enviados: "bg-cyan-100 text-cyan-700",
  email_aberto: "bg-amber-100 text-amber-700",
  respondido: "bg-purple-100 text-purple-700",
  agendado: "bg-orange-100 text-orange-700",
  convertido: "bg-green-200 text-green-800",
  sem_interesse: "bg-zinc-100 text-zinc-400",
};

function fmt(iso: string | null) {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const db = () => supabase.from("prospex_blackweek");

// PostgREST usa `,` para separar condições do or() e `%`/`*` como wildcards
// do ilike — qualquer um desses caracteres na busca livre quebrava o filtro
// ou mudava seu significado. Removemos os que não fazem sentido em nome/
// e-mail/telefone de contato.
function sanitizeBusca(busca: string) {
  return busca.replace(/[,%*()]/g, "").trim();
}

// ── Hooks ──────────────────────────────────────────────────────────
function useContatos(filtro: string, busca: string) {
  return useQuery({
    queryKey: ["prospex", filtro, busca],
    queryFn: async () => {
      let q = db().select("*").order("created_at", { ascending: true });
      if (filtro && filtro !== "todos") q = q.eq("status", filtro as ProspexStatus);
      const termo = sanitizeBusca(busca);
      if (termo) q = q.or(`nome.ilike.%${termo}%,email.ilike.%${termo}%,telefone.ilike.%${termo}%`);
      const { data, error } = await q;
      if (error) throw error;
      return (data ?? []) as Contato[];
    },
    refetchInterval: 30_000,
  });
}

function useStats() {
  return useQuery({
    queryKey: ["prospex-stats"],
    queryFn: async () => {
      const { data, error } = await db().select("status");
      if (error) throw error;
      const counts = {} as Record<string, number>;
      data.forEach((r) => {
        const status = r.status ?? "pendente";
        counts[status] = (counts[status] || 0) + 1;
      });
      return { total: data.length, counts };
    },
    refetchInterval: 30_000,
  });
}

function useAtualizarStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      status,
      notas,
    }: {
      id: string;
      status: ProspexStatus;
      notas?: string;
    }) => {
      const payload: Database["public"]["Tables"]["prospex_blackweek"]["Update"] = { status };
      if (notas !== undefined) payload.notas = notas;
      if (status === "agendado" || status === "convertido") {
        payload.whatsapp_respondido_at = new Date().toISOString();
      }
      const { error } = await db().update(payload).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["prospex"] });
      qc.invalidateQueries({ queryKey: ["prospex-stats"] });
    },
  });
}

// ── Componentes ────────────────────────────────────────────────────
function Stat({ label, n, pct }: { label: string; n: number; pct?: number }) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white px-4 py-3">
      <p className="text-[10px] text-zinc-400 uppercase tracking-widest">{label}</p>
      <p className="text-2xl font-semibold tabular-nums text-zinc-900">{n}</p>
      {pct !== undefined && <p className="text-xs text-zinc-400">{pct.toFixed(0)}%</p>}
    </div>
  );
}

function LinhaContato({
  c,
  onStatus,
}: {
  c: Contato;
  onStatus: (id: string, s: ProspexStatus) => void;
}) {
  const [nota, setNota] = useState(c.notas ?? "");
  const [erro, setErro] = useState<string | null>(null);
  const { mutate } = useAtualizarStatus();

  // Sincroniza a nota exibida quando chega um valor novo do servidor
  // (ex.: outra pessoa editou, ou o refetch de 30s trouxe outro valor),
  // mas só enquanto o campo não está sendo editado agora.
  const editando = useRef(false);
  useEffect(() => {
    if (!editando.current) setNota(c.notas ?? "");
  }, [c.notas]);

  const salvar = useCallback(() => {
    editando.current = false;
    setErro(null);
    mutate(
      { id: c.id, status: c.status, notas: nota },
      { onError: () => setErro("Não salvou — tente de novo") },
    );
  }, [c.id, c.status, nota, mutate]);

  return (
    <tr className="border-b border-zinc-100 hover:bg-zinc-50 transition-colors">
      {/* Nome */}
      <td className="py-2.5 px-3 font-medium text-sm text-zinc-900 whitespace-nowrap">{c.nome}</td>

      {/* Contato */}
      <td className="py-2.5 px-3 text-xs text-zinc-500 max-w-[200px]">
        {c.email && <div className="truncate">{c.email}</div>}
        {c.telefone && <div className="font-mono">{c.telefone}</div>}
      </td>

      {/* Status */}
      <td className="py-2.5 px-3">
        <select
          value={c.status}
          onChange={(e) => onStatus(c.id, e.target.value as ProspexStatus)}
          className="text-xs rounded-full border-0 bg-transparent py-0.5 cursor-pointer focus:outline-none focus:ring-1 focus:ring-zinc-300"
        >
          {(Object.keys(STATUS_LABEL) as ProspexStatus[]).map((s) => (
            <option key={s} value={s}>
              {STATUS_LABEL[s]}
            </option>
          ))}
        </select>
        <span
          className={`ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${STATUS_COLOR[c.status]}`}
        >
          {STATUS_LABEL[c.status]}
        </span>
      </td>

      {/* E-mail */}
      <td className="py-2.5 px-3 text-xs text-zinc-500 whitespace-nowrap">
        {c.email_enviado_at ? (
          <>
            <div className="text-zinc-700">{fmt(c.email_enviado_at)}</div>
            {c.email_aberto_at ? (
              <div className="text-amber-600">
                Aberto {fmt(c.email_aberto_at)}
                {c.email_aberturas > 1 && (
                  <span className="ml-1 text-zinc-400">×{c.email_aberturas}</span>
                )}
              </div>
            ) : (
              <div className="text-zinc-300">Não aberto</div>
            )}
          </>
        ) : (
          "—"
        )}
      </td>

      {/* WhatsApp */}
      <td className="py-2.5 px-3 text-xs text-zinc-500 whitespace-nowrap">
        {c.whatsapp_enviado_at ? (
          <>
            <div className="text-zinc-700">{fmt(c.whatsapp_enviado_at)}</div>
            {c.whatsapp_respondido_at && (
              <div className="text-purple-600">Respondeu {fmt(c.whatsapp_respondido_at)}</div>
            )}
          </>
        ) : (
          "—"
        )}
      </td>

      {/* Nota */}
      <td className="py-2.5 px-3">
        <input
          className={`text-xs border rounded px-2 py-1 w-36 focus:outline-none focus:ring-1 focus:ring-zinc-300 ${
            erro ? "border-red-300" : "border-zinc-200"
          }`}
          value={nota}
          placeholder="Anotação…"
          title={erro ?? undefined}
          onFocus={() => {
            editando.current = true;
          }}
          onChange={(e) => setNota(e.target.value)}
          onBlur={salvar}
          onKeyDown={(e) => e.key === "Enter" && salvar()}
        />
        {erro && <p className="mt-0.5 text-[10px] text-red-500">{erro}</p>}
      </td>
    </tr>
  );
}

// ── Página ─────────────────────────────────────────────────────────
function ProspexPage() {
  const [filtro, setFiltro] = useState("todos");
  const [busca, setBusca] = useState("");

  const { data: contatos = [], isLoading } = useContatos(filtro, busca);
  const { data: stats } = useStats();
  const { mutate: atualizar } = useAtualizarStatus();
  const [erroStatus, setErroStatus] = useState<string | null>(null);

  const c = stats?.counts ?? {};
  const tot = stats?.total ?? 0;
  const pct = (n: number) => (tot ? (n / tot) * 100 : 0);

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="max-w-screen-2xl mx-auto px-4 py-8">
        <AdminNav />

        {/* Cabeçalho */}
        <div className="mb-7">
          <h1 className="text-xl font-semibold tracking-tight text-zinc-900">
            Prospex · Black Week 2026
          </h1>
          <p className="text-sm text-zinc-500 mt-0.5">
            Rastreamento em tempo real dos envios, aberturas e follow-up. Atualiza a cada 30 s.
          </p>
          {erroStatus && (
            <p className="mt-2 text-sm text-red-600" role="alert">
              {erroStatus}
            </p>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 mb-7">
          <Stat label="Total" n={tot} />
          <Stat label="Pendentes" n={c.pendente ?? 0} />
          <Stat label="E-mail env." n={c.email_enviado ?? 0} />
          <Stat label="WA enviado" n={c.whatsapp_enviado ?? 0} />
          <Stat label="Abriram e-mail" n={c.email_aberto ?? 0} pct={pct(c.email_aberto ?? 0)} />
          <Stat label="Responderam" n={c.respondido ?? 0} />
          <Stat label="Agendados" n={c.agendado ?? 0} />
          <Stat label="Convertidos" n={c.convertido ?? 0} pct={pct(c.convertido ?? 0)} />
        </div>

        {/* Filtros */}
        <div className="flex flex-wrap gap-2 mb-4">
          <input
            className="text-sm border border-zinc-200 rounded-md px-3 py-1.5 w-64 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-300"
            placeholder="Buscar nome, e-mail ou telefone…"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
          <select
            className="text-sm border border-zinc-200 rounded-md px-3 py-1.5 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-300"
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
          >
            <option value="todos">Todos os status</option>
            {(Object.keys(STATUS_LABEL) as ProspexStatus[]).map((s) => (
              <option key={s} value={s}>
                {STATUS_LABEL[s]}
              </option>
            ))}
          </select>
          <span className="text-sm text-zinc-400 self-center">
            {contatos.length} contato{contatos.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Tabela */}
        <div className="rounded-xl border border-zinc-200 overflow-hidden bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-zinc-50 border-b border-zinc-200">
                <tr>
                  {["Nome", "Contato", "Status", "E-mail", "WhatsApp", "Nota"].map((h) => (
                    <th
                      key={h}
                      className="py-2.5 px-3 text-left text-[11px] font-medium text-zinc-400 uppercase tracking-wide"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan={6} className="py-16 text-center text-zinc-400">
                      Carregando…
                    </td>
                  </tr>
                ) : contatos.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-16 text-center text-zinc-400">
                      Nenhum contato encontrado.
                    </td>
                  </tr>
                ) : (
                  contatos.map((row) => (
                    <LinhaContato
                      key={row.id}
                      c={row}
                      onStatus={(id, s) =>
                        atualizar(
                          { id, status: s },
                          {
                            onError: () =>
                              setErroStatus("Não salvou a mudança de status — tente de novo."),
                          },
                        )
                      }
                    />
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

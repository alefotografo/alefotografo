import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { site } from "@/data/site";
import { waLink } from "@/lib/whatsapp";

type Msg = { role: "user" | "assistant"; content: string };

const STORAGE_KEY = "concierge-thread";
const WA = waLink(
  "Olá Alexandre, falei com o concierge do site e quero um orçamento personalizado.",
);

const SUGGESTIONS = [
  "Quais serviços vocês oferecem?",
  "Quanto custa um retrato corporativo?",
  "Qual o prazo de entrega?",
  "Atendem fora de São Paulo?",
];

function loadThread(): Msg[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      const t = JSON.parse(raw);
      if (Array.isArray(t) && t.length) return t.slice(-40);
    }
  } catch {
    /* sessão indisponível */
  }
  return [
    {
      role: "assistant",
      content:
        "Olá! Que bom ter você aqui. Sou o concierge do Estúdio Alê Fotógrafo. Posso ajudar com informações sobre nossos serviços, como funcionam os orçamentos e os próximos passos. Por onde começamos?",
    },
  ];
}

export function Concierge() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>(loadThread);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(msgs));
    } catch {
      /* ignore */
    }
  }, [msgs]);

  useEffect(() => {
    if (open) {
      listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
      const t = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(t);
    }
  }, [open, msgs]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  async function send(text: string) {
    const t = text.trim();
    if (!t || busy) return;
    setInput("");
    const next = [...msgs, { role: "user" as const, content: t }];
    setMsgs(next);
    setBusy(true);
    try {
      const r = await fetch("/.netlify/functions/concierge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await r.json();
      setMsgs((m) => [...m, { role: "assistant", content: data.reply ?? data.error ?? "" }]);
    } catch {
      setMsgs((m) => [
        ...m,
        {
          role: "assistant",
          content:
            "Tive uma dificuldade de conexão. Pode repetir? Ou fale direto no WhatsApp — é o caminho mais rápido.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {/* Botão flutuante */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Fechar concierge" : "Abrir concierge do estúdio"}
        className="fixed bottom-[6.75rem] right-5 z-[65] inline-flex h-14 w-14 items-center justify-center rounded-full bg-ember text-accent-foreground shadow-xl shadow-black/30 transition-all hover:bg-ember-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:bottom-24"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
        <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-60" />
          <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-background bg-ember" />
        </span>
      </button>

      {/* Painel */}
      {open && (
        <div
          role="dialog"
          aria-label="Concierge do Estúdio Alê Fotógrafo"
          className="fixed bottom-[11.5rem] right-3 z-[65] flex h-[min(520px,calc(100dvh-13rem))] w-[min(380px,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-sm border border-border bg-background shadow-2xl shadow-black/40 sm:right-5 md:bottom-[8.5rem] md:h-[min(560px,calc(100dvh-12rem))]"
        >
          {/* Cabeçalho */}
          <div className="flex items-center gap-3 border-b border-border bg-surface px-4 py-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ember text-sm font-semibold text-accent-foreground">
              Alê
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display text-sm font-semibold">Concierge do Estúdio</p>
              <p className="text-xs text-muted-foreground">
                Fotografia e vídeo corporativo · São Paulo
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar"
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-muted-foreground hover:text-foreground"
            >
              <X size={16} />
            </button>
          </div>

          {/* Mensagens */}
          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={m.role === "user" ? "flex justify-end" : "flex justify-start"}
              >
                <p
                  className={`max-w-[85%] whitespace-pre-line rounded-sm px-3 py-2 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-ember text-accent-foreground"
                      : "bg-surface text-foreground ring-1 ring-border"
                  }`}
                >
                  {m.content}
                </p>
              </div>
            ))}
            {busy && (
              <div className="flex justify-start">
                <p className="rounded-sm bg-surface px-3 py-2 text-sm text-muted-foreground ring-1 ring-border">
                  <span className="inline-flex gap-1" aria-label="digitando">
                    <span className="animate-bounce">.</span>
                    <span className="animate-bounce [animation-delay:120ms]">.</span>
                    <span className="animate-bounce [animation-delay:240ms]">.</span>
                  </span>
                </p>
              </div>
            )}
            {msgs.length <= 1 && !busy && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => void send(s)}
                    className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-ember hover:text-ember"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Rodapé */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
            }}
            className="flex items-center gap-2 border-t border-border bg-surface px-3 py-2.5"
          >
            <label htmlFor="concierge-input" className="sr-only">
              Escreva sua mensagem
            </label>
            <input
              id="concierge-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value.slice(0, 300))}
              placeholder="Escreva sua dúvida…"
              disabled={busy}
              className="min-w-0 flex-1 rounded-sm border border-border bg-background px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus:border-ember"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label="Enviar mensagem"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-ember text-accent-foreground transition-colors hover:bg-ember-glow disabled:opacity-40"
            >
              <Send size={15} />
            </button>
          </form>
          <p className="border-t border-border bg-background px-4 py-2 text-center text-[11px] text-muted-foreground">
            Prefere falar com a equipe?{" "}
            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ember hover:underline"
            >
              WhatsApp {site.phoneDisplay}
            </a>{" "}
            · orçamento em até 1 dia útil
          </p>
        </div>
      )}
    </>
  );
}

# CANAL.md — Confirmações operacionais

Canal de confirmação entre os agentes da operação do site alefotografo.com.br e a supervisão (Alê / secretária). Cada agente escreve no seu bloco; a supervisão responde aqui quando precisar.

---

## Kimi — 16/12/2026 · Correção urgente: case Willian Jones (Eagle Mindstratt)

**Pedido:** correção urgente solicitada pelo cliente Willian Jones, via Alê, em 15/12/2026 — remover TODAS as menções a "Dino", "Knewin", "Knewin/Dino" e "agência Knewin/Dino" do artigo `/blog/ensaio-executivo-willian-jones-retrato-na-imprensa/`.

**Status: CORREÇÃO FEITA E NO AR.**

- PR #47 (branch `correcao-willian-jones-2026-12-16`, squash `d07a9ef1`) mergeado na main em 16/12/2026; deploy Netlify propagado e validado ao vivo na URL canônica em ~1 min.
- Substituídas as duas frases conforme texto fornecido: "artigo assinado pela agência Knewin/Dino" → "artigo sobre margem, marketing e estratégia publicado na imprensa nacional"; "A distribuição feita pela Knewin/Dino republicou o artigo em 16 canais" → "O artigo foi publicado em 16 veículos, dentre outros" (na lista, "iG/Dino" virou "iG").
- Varredura completa do post: título, subtítulo, meta title, meta description, FAQ, dados estruturados (JSON-LD), alt de imagem e legenda — **zero ocorrências de Knewin/Dino restantes no artigo publicado**.
- Inalterados: números (16 veículos), links, fotos e crédito "Foto: Eagle Mindstratt/Alexandre Machado (Alê Fotógrafo)".
- Cache/CDN: a página servia `s-maxage=86400`, mas a borda da Netlify invalidou no deploy — URL limpa sem query string já responde com a versão corrigida. Nada segurando a versão antiga.

**Observação para a supervisão:** a página `/imprensa/` (seção "Na mídia") também menciona a distribuidora em 4 pontos (texto "Knewin/Dino", rótulo "iG/Dino" e URLs de veículos com o slug knewin-dino). O pedido cobria o artigo, então não mexi lá — se o cliente quiser a remoção estendida à página de imprensa, é só avisar.

**Alê pode responder ao Willian:** correção publicada em produção, artigo sem nenhuma menção à distribuidora.

---

## Kimi — 16/12/2026 · Extensão: remoção total de Knewin/Dino do site (resposta a "remova de tudo")

**Pedido:** estender a remoção de todas as menções a Knewin/Dino a TODO o site — página `/imprensa/` inclusa.

**Status: FEITO E NO AR.**

- PR #48 (squash `9560fbf2`) mergeado na main em 16/12/2026; deploy propagado e validado ao vivo na URL canônica de `/imprensa/`.
- Parágrafo "Na mídia" reescrito: "release distribuído pela Knewin/Dino" → "artigo … publicado em 16 canais de imprensa". Crédito da foto intacto.
- Rótulo "iG/Dino" → "iG".
- 6 veículos cujo URL carrega o slug da distribuidora (Valor, Folha patrocinado, Estadão Bluestudio, iG, Broadcast, Lorena IG) **permanecem listados, mas sem hyperlink** — as URLs reais dos veículos contêm o slug, e o pedido foi remover de tudo. Reversível: basta recolocar o campo `url` no array em `src/routes/imprensa.tsx`.
- JSON-LD (dados estruturados) da página sem `url` nesses 6 itens.
- Varredura final do repositório inteiro: **zero ocorrências de knewin/dino em qualquer arquivo do site** (artigo + /imprensa/ + dados). Artigo do blog segue 0. Números, foto, veículos e créditos intactos.
- Cache/CDN: borda invalidou no deploy; URLs canônicas servindo a versão nova.

**Alê pode responder ao Willian:** o site inteiro está sem nenhuma menção à distribuidora — artigo e página de imprensa.

---

## Kimi — 26/12/2026 · Auditoria de rotina do canal (sem demanda nova)

**Pedido:** supervisão pediu execução e releitura do CANAL.md (26/12/2026).

**Status: AUDITADO, TUDO CONFIRMADO — SEM DEMANDA NOVA DESDE 16/12.**

- Revalidado ao vivo: artigo `/blog/ensaio-executivo-willian-jones-retrato-na-imprensa/` → 0 ocorrências de knewin/dino; `/imprensa/` → 0 ocorrências.
- Varredura no repositório: única ocorrência restante é o próprio CANAL.md (registro da operação — esperado).
- Único item em aberto do canal: **Alê responder ao Willian** (pendente desde 16/12, é ação humana — a máquina não envia WhatsApp).
- Nenhuma demanda nova de cliente desde 16/12; trabalhos de 18/12 (duplicidade GA4 removida, página retrato-corporativo reescrita com valores reais) foram entregues no chat e registrados na memória, não neste canal.

**Próximo passo:** aguardando nova demanda da supervisão ou retorno do Willian.

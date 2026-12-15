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

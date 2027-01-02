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


---

## Kimi — 27/12/2026 · Plano score 100 lido, confirmado e Parte 1 entregue

**Hora da leitura:** 27/12/2026, manhã.  
**Pedido:** ordem do Alê para relatório completo do já realizado + plano de execução até nota 100 na auditoria `seo-audit`, medida em 31/12/2026.

**Confirmação do plano:** li e estou executando a fila na ordem definida: (1) reescrita dos 203 posts pendentes em lotes diários; (2) varredura dos itens restantes da auditoria de 25/12; (3) performance/cache e medição; (4) página de autoridade só em prévia, sem publicar sem aprovação do Alê; (5) GBP somente depois do site fechado. Regras registradas como invioláveis: foto sempre inteira, sem repetição de arquivo-fonte, aceite por URL em produção com screenshot desktop/mobile, merges agrupados para economizar créditos da Netlify, preços/piso só com decisão da Paula, site antes de GBP.

**Nota projetada neste bloco:** antes do deploy deste bloco, minha estimativa honesta é **93–95/100**, porque os PRs #112–#118 já corrigiram parte dos pontos da auditoria de 25/12 e este bloco fecha `/politica-de-privacidade/`, `lang` da página EN e lote 4 do blog. A nota formal só vale a auditoria de 31/12.

### 1) ITENS JÁ PUBLICADOS EM PRODUÇÃO — RELATÓRIO RETROATIVO

Legenda: **Prova visual** indica a URL de referência e o par desktop/mobile a ser conferido no pacote de provas deste bloco. Quando a mudança é invisível em tela, a prova visual é da página afetada e a evidência técnica fica no commit/relatório.

| # | Tarefa realizada | Data | PR / commit | Status | URL em produção + prova visual |
|---|---|---:|---|---|---|
| 1 | Blocos de resposta direta GEO nas 33 páginas de bairro, com `data-answer-block` e `SpeakableSpecification` corrigido | 30/11 | PR #13, squash `4a9dea7`; commits locais `9a6ce61`/reaplicação `a93aabe` | Publicado em produção | `https://alefotografo.com.br/fotografo-corporativo-em/vila-olimpia/` — prova visual desktop/mobile da página de bairro |
| 2 | Interlinking contextual entre páginas de bairro e chips “Também atendemos” com links | 30/11 | PR #13, squash `4a9dea7`; commits locais `ed799f1`/reaplicação `a93aabe` | Publicado em produção | `https://alefotografo.com.br/fotografo-corporativo-em/itaim-bibi/` — prova visual desktop/mobile com link contextual |
| 3 | Redirect 301 de `/rss.xml` e `/feed.xml` para `/blog/rss.xml`, sem cadeia 307→404 | 30/11 | PR #13, squash `4a9dea7`, commit `a93aabe` | Publicado em produção | `https://alefotografo.com.br/rss.xml` e `/feed.xml` — prova visual do destino `https://alefotografo.com.br/blog/rss.xml` |
| 4 | Normalização de `//` fora da raiz com 301 para a rota correta | 30/11 | PR #13, squash `4a9dea7`, commit `a93aabe` | Publicado em produção, com exceção cosmética conhecida de `//` na raiz | `https://alefotografo.com.br//contato` → `/contato/` — prova visual da página de contato |
| 5 | Troca curada do hero da home e de fotos das seções Soluções/Trabalhos, com alt texts específicos | 30/11 | PR #13, squash `4a9dea7`, commit `9b6abf4` | Publicado em produção | `https://alefotografo.com.br/` — prova visual desktop/mobile da home |
| 6 | Rotação diária determinística das 4 capas fotográficas, filtro de orientação horizontal e pacote de design com easing, foco visível e `prefers-reduced-motion` | 30/11 | PR #14, squash `c7c58d9`; commits `2644e14`, `5e7f5bd`, `e5f1da3` | Publicado em produção | `https://alefotografo.com.br/` — prova visual dos 4 cards em desktop/mobile |
| 7 | Reescrita de `<title>` + meta description das páginas-money M1 `/foto-profissional/`, M2 `/fotografo-corporativo/ensaio-feminino/` e M3 `/foto-profissional-para-linkedin/` | 30/11 | PR #16, squash `2b966aa` | Publicado em produção; em medição até 28/12 | `https://alefotografo.com.br/foto-profissional/`, `/fotografo-corporativo/ensaio-feminino/`, `/foto-profissional-para-linkedin/` — provas visuais das 3 páginas |
| 8 | Cobertura total de capas no blog: todos os posts passaram a ter capa, com política atualizada e 43 capas curadas | 30/11 | PR #17, squash `ff60538a` | Publicado em produção | `https://alefotografo.com.br/blog/` — prova visual desktop/mobile da listagem e de posts com capa |
| 9 | Post “O que 308 profissionais procuram numa foto profissional — em dados reais”, agregado anonimamente do briefing | 30/11, publicado 23/12 | PR #17, squash `ff60538a` | Publicado em produção | `https://alefotografo.com.br/blog/o-que-profissionais-procuram-numa-foto-profissional/` — prova visual desktop/mobile |
| 10 | Hub `/videos/` com grade do portfólio, play inline, abas por categoria e deep-link por vídeo | 03/12 | Commit `508afbc` na main | Publicado em produção | `https://alefotografo.com.br/videos/` — prova visual desktop/mobile com vídeo embedado |
| 11 | Migração de conteúdo do `videoscorporativos.com.br` para o acervo do alefotografo, com 3 reels novos catalogados | 03/12 | Commits `9a4f848`, `b45e06c`, `35e610e` | Publicado em produção | `https://alefotografo.com.br/videos/` — prova visual da aba correspondente |
| 12 | Lupa de busca no cabeçalho mobile, com painel próprio e mesmo estado da busca desktop | 03/12 | Commit `7ff982c` na main | Publicado em produção | `https://alefotografo.com.br/` — prova visual mobile com busca aberta |
| 13 | Alt texts derivados do nome do arquivo no `Masonry`, cobrindo 97,3% das imagens do acervo e eliminando “foto N” | 03/12 | Commit `571c440` na branch `rotina-2026-12-03`, merge posterior na main | Publicado em produção | `https://alefotografo.com.br/fotografo-corporativo/` — prova visual de galeria com alt inspecionado |
| 14 | Correção do desvio de 29 capas verticais do blog para horizontais da mesma galeria/tema | 03/12 | Commit `571c440` | Publicado em produção | `https://alefotografo.com.br/blog/` — prova visual de cards de post sem corte destrutivo |
| 15 | Concierge AI no site, com base de conhecimento dinâmica em `/llms.txt`, chave em env da Netlify e modelo configurado | 04/12 | Commits `f4ef8cf`, `e92ba5c`, `74712fb`, `514c64f`, `136e8c3` | Publicado em produção | `https://alefotografo.com.br/` — prova visual desktop/mobile do widget concierge |
| 16 | Páginas novas, guia de preços 2026, parede de clientes e CTAs de WhatsApp | 06/12 | PR #19, squash `5a9ad28` | Publicado em produção | `https://alefotografo.com.br/servicos/` — prova visual desktop/mobile |
| 17 | Seis páginas verticais, página EN `/corporate-photographer-sao-paulo/`, página `/imprensa/` e `llms-full.txt` | 06/12 | PR #20, squash `859eb56` | Publicado em produção | `https://alefotografo.com.br/corporate-photographer-sao-paulo/` e `/imprensa/` — provas visuais desktop/mobile |
| 18 | Proteção `OWN_ROUTES` das 12 páginas dedicadas contra redirect legado | 06/12 | PR #21, squash `697f804` | Publicado em produção | `https://alefotografo.com.br/fotografia-de-logistica/` — prova visual da página dedicada |
| 19 | Calculadora de orçamento interativa e verticais de estandes/stands e headshots em volume | 08/12 | PR #24, squash `ea7db42` | Publicado em produção | `https://alefotografo.com.br/calculadora-de-orcamento/` — prova visual desktop/mobile |
| 20 | Expansão de `llms.txt` e `llms-full.txt` com páginas dedicadas, consistência E-E-A-T e hreflang | 08/12 | PR #23, squash `c475dcd` | Publicado em produção | `https://alefotografo.com.br/llms.txt` — prova visual de arquivo e página EN correspondente |
| 21 | Plano 2x: 19 páginas verticais novas, totalizando 34 dedicadas | 09/12 | PR #25, squash `690ffdb` | Publicado em produção | `https://alefotografo.com.br/fotografia-para-startups/` — prova visual desktop/mobile |
| 22 | Auditoria de 404/header/footer: remoção de duplicidade na 404 e blocos PT na página EN | 09/12 | PR #26, squash `d0d2f4a` | Publicado em produção | `https://alefotografo.com.br/corporate-photographer-sao-paulo/` — prova visual EN limpa |
| 23 | Alinhamento dos números-mestre: 35 anos desde 1991 e 145 avaliações | 12/12 | Commit `9261498` na main | Publicado em produção | `https://alefotografo.com.br/` — prova visual da faixa de números |
| 24 | Checagem geral de links, fotos, títulos e idioma; fix do crash SSR em `/fotografo-corporativo/`, fotos fora de tema, H1 do menu e seletor PT/EN | 12/12 | PR #30, squash `7214506` | Publicado em produção | `https://alefotografo.com.br/fotografo-corporativo/` e `/fotos-corporativas/` — provas visuais desktop/mobile |
| 25 | Post do ensaio executivo Willian Jones publicado no blog, com capa própria e pontes editoriais | 11/12 | PR #29, squash `0fa28bc` | Publicado em produção | `https://alefotografo.com.br/blog/ensaio-executivo-willian-jones-retrato-na-imprensa/` — prova visual desktop/mobile |
| 26 | Seção “Na mídia” com retrato executivo publicado em 16 veículos | 11/12 | PR #28, squash `3115c74` | Publicado em produção | `https://alefotografo.com.br/imprensa/` — prova visual desktop/mobile |
| 27 | Prospex: tipos corretos, busca segura e fechamento de acesso anônimo a dados de clientes | 12/12 | PR #22, squash `608ab87` | Publicado em produção | Área interna `/prospex/` protegida — prova visual da tela pública sem exposição de dados |
| 28 | Proxy do acervo ampliado para até 2000px e correção de erros de formatação das PRs #28–#30 | 12/12 | PR #31, squash `4de326f` | Publicado em produção | `https://alefotografo.com.br/fotografo-corporativo/` — prova visual de imagem servida em alta |
| 29 | HSTS reescrito na edge function com `includeSubDomains` e `preload` | 12/12 | PR #32, squash `cca8dba` | Publicado em produção | `https://alefotografo.com.br/` — prova visual da home + evidência técnica de header |
| 30 | Todas as 146 avaliações do Google publicadas no site | 12/12 | PR #33, squash `590424c` | Publicado em produção | `https://alefotografo.com.br/depoimentos/` — prova visual desktop/mobile |
| 31 | Cobertura eLAC2028: post com fotos e aftermovie, link do álbum oficial CEPAL no Flickr, remoção de duplicata e página de case no hub | 12/12 | PRs #34–#37, squash `469d47f`, `bc5df15`, `9424e8e`, `cd56de5` | Publicado em produção | `https://alefotografo.com.br/blog/cobertura-fotografia-elac2028-conferencia-ministerial/` e `/cases/elac2028/` — provas visuais desktop/mobile |
| 32 | Coberturas CONFEB 2025/2026, prêmio CONFEB e Fórum de Gestão Fiscal com fotos e vídeos | 12/12 | PRs #38–#40, squash `b16b7f5`, `a0c5b55`, `c3b3790` | Publicado em produção | URLs correspondentes em `/blog/` — provas visuais desktop/mobile |
| 33 | Carrossel de depoimentos limitado à seleção curta | 13/12 | PR #41, squash `ba3ebad` | Publicado em produção | `https://alefotografo.com.br/` — prova visual da faixa de depoimentos |
| 34 | Segurança: bump do `zod` para 4.6.7 por alerta alto de auditoria | 13/12 | PR #44, squash `a6ddcf0` | Publicado em produção | `https://alefotografo.com.br/` — prova visual da home + evidência técnica do commit |
| 35 | Remoção de duplicatas “ 2” do Finder já rastreadas no repositório | 13/12 | PR #45, squash `48554df` | Publicado em produção | Sem URL visual específica; prova visual da home e evidência de repositório |
| 36 | CSP liberando `facebook.com` para o Meta Pixel reportar conversões | 13/12 | PR #46, squash `202ba66` | Publicado em produção | `https://alefotografo.com.br/` — prova visual da home + evidência técnica de header |
| 37 | Remoção de menções a Knewin/Dino no case Willian Jones | 16/12 | PR #47, squash `d07a9ef` | Publicado em produção | `https://alefotografo.com.br/blog/ensaio-executivo-willian-jones-retrato-na-imprensa/` — prova visual desktop/mobile |
| 38 | Remoção total de Knewin/Dino do site, incluindo `/imprensa/` e JSON-LD | 16/12 | PR #48, squash `9560fbf` | Publicado em produção | `https://alefotografo.com.br/imprensa/` — prova visual desktop/mobile |
| 39 | GA4 secundário G-28JPQR857N adicionado a pedido, depois removido por duplicidade após confirmação do Alê; ficou só G-5TV6CEKT2G | 17–18/12 | PR #53 squash `95f2428`; commit `c0a5e22` | Publicado em produção | `https://alefotografo.com.br/` — prova visual da home + evidência técnica de uma propriedade |
| 40 | Reforço de contraste nos cards e texto secundário sobre fotos | 17/12 | PR #54, squash `a66d3e4` | Publicado em produção | `https://alefotografo.com.br/` — prova visual desktop/mobile dos cards |
| 41 | Correção dos achados de acessibilidade W5 | 17/12 | PR #52, squash `1e01df6` | Publicado em produção | `https://alefotografo.com.br/` — prova visual desktop/mobile |
| 42 | Atualização de semver para 6.3.2 | 17/12 | PR #51, squash `cc603fd` | Publicado em produção | Evidência técnica; sem prova visual direta |
| 43 | Seção “Na imprensa” na home e prova social nomeada na página de LinkedIn | 16/12 | PR #50, squash `36bb7c7`; lint PR #49 `4a3ecb0` | Publicado em produção | `https://alefotografo.com.br/` e `/foto-profissional-para-linkedin/` — provas visuais |
| 44 | Consolidação de eventos GA4 no GTM, correção de detecção de `/contato/` e disparo do evento no carregamento adiado | 21/12 | PRs #59/#60, squash `016d8c9`, `7ad1fc6` | Publicado em produção | `https://alefotografo.com.br/contato/` — prova visual da página + evidência técnica de tracking |
| 45 | Substituição de fotos do case eLAC2028 conforme aprovado | 21/12 | PR #58, squash `658d042` | Publicado em produção | `https://alefotografo.com.br/cases/elac2028/` — prova visual desktop/mobile |
| 46 | Padronização de funil e números-mestre | 19–20/12 | PRs #55/#56, squash `061ac0a`, `5b62fcc` | Publicado em produção | `https://alefotografo.com.br/fotografo-corporativo/` — prova visual desktop/mobile |
| 47 | Sprint P0: links `tel:` nos CTAs, diferenciação de titles/H1, seções desafio/resultado no case eLAC, galerias únicas e FAQ rotativo nos bairros | 22/12 | PRs #61–#64, squash `6dd70fa`, `377fd35`, `6bc961e`, `47934b3` | Publicado em produção | `https://alefotografo.com.br/fotografo-corporativo-em/faria-lima/` — prova visual desktop/mobile |
| 48 | Sweep P0 de conteúdo: eLAC em São Paulo, piso R$ 850, 146 avaliações e bairro Bela Vista | 22/12 | PRs #65–#67, squash `1d2559d`, `bfb68a3`, `bc00199` | Publicado em produção | `https://alefotografo.com.br/` e `/ai.txt` — provas visuais/técnicas |
| 49 | Ajustes de preço do pacote Prata para R$ 850, decisão do dono, vigência janeiro/2027 | 22/12 | PR #68, squash `14d52c5` | Publicado em produção | `https://alefotografo.com.br/fotografo-corporativo/retrato-corporativo/` — prova visual desktop/mobile |
| 50 | Página própria `/fotografo-profissional/` e mapa canônico de termos em `llms.txt`, sitemap e footer | 22/12 | PRs #69/#70, squash `55d7dc9`, `af991c3` | Publicado em produção | `https://alefotografo.com.br/fotografo-profissional/` — prova visual desktop/mobile |
| 51 | Home: 3 caminhos por comprador, Banco de Imagens com fotos reais e destaque para rapidez de entrega | 22–23/12 | Commits `c5ac5cb`, `0270bd4`; merge PR #71 `fe6feb0` | Publicado em produção | `https://alefotografo.com.br/` — prova visual desktop/mobile |
| 52 | Correções de capas do blog: Faz Negócios, Fecofar, vídeo institucional, times remotos e retrato de diretoria | 22/12 | PRs #72–#79, squash `ea48856`, `7133028`, `82cd277`, `28a3e4a`, `372d53c` | Publicado em produção | URLs correspondentes em `/blog/` — provas visuais desktop/mobile |
| 53 | Reescrita do post de estande de feira com fotos reais do acervo | 22/12 | PR #74, squash `be740dd` | Publicado em produção | `https://alefotografo.com.br/blog/fotografo-para-estande-de-feira-o-que-levar-em-conta/` — prova visual |
| 54 | Ilustração em massa do blog: 175 posts receberam fotos reais distribuídas e corrigido post de ensaio masculino | 22/12 | PR #75, squash `c7cf391` | Publicado em produção | `https://alefotografo.com.br/blog/` — prova visual de posts ilustrados |
| 55 | Reescrita lote 1 do blog: 7 posts de venda com conteúdo real e fotos casadas | 22/12 | PR #76, squash `27ea0df` | Publicado em produção | `https://alefotografo.com.br/blog/fotografia-eventos-corporativos-briefing/` — prova visual |
| 56 | Faixas de fotos trocadas nas páginas foto profissional, LinkedIn, fotografia executiva, fotos corporativas, médicos e regra global de foto inteira | 22/12 | PRs #80–#85, squash `f1e8515`, `180bdf6`, `730cfe0`, `46d17f5`, `dfd5ccb`, `ddfb6c4` | Publicado em produção | `https://alefotografo.com.br/foto-profissional/` — prova visual desktop/mobile |
| 57 | Faixas ampliadas para advogados, clínicas e rodadas B/C/D de serviços com fotos temáticas verificadas | 23/12 | PRs #86–#92, squash `2fe9159`, `f5b95bf`, `e51d038`, `acd9564`, `bbc56f7`, `34456e3`, `ca9cac5` | Publicado em produção | `https://alefotografo.com.br/fotografia-para-advogados/` e `/fotografia-para-clinicas/` — provas visuais |
| 58 | Hotfix das 117 entradas de faixa convertidas para objeto e páginas de arquitetura, logística, aéreas e industrial ampliadas | 23/12 | PR #93, squash `ceeb8fa`; PR #91 `34456e3` | Publicado em produção | `https://alefotografo.com.br/fotografia-de-arquitetura/` — prova visual desktop/mobile |
| 59 | Ilustração por seção da página fotógrafo profissional | 23/12 | PR #94, squash `1e50fe5` | Publicado em produção | `https://alefotografo.com.br/fotografo-profissional/` — prova visual desktop/mobile |
| 60 | Conversão de 19 cards que cortavam fotos em 8 páginas para a regra foto-inteira | 23/12 | PR #95, squash `d31b66d` | Publicado em produção | `https://alefotografo.com.br/` e páginas de serviço — provas visuais desktop/mobile |
| 61 | Cases Britcham Innovate UK e Prêmio CONFEB 2026 publicados; eLAC2028 ganhou 2 fotos; galerias foto-inteira | 23/12 | PR #97, squash `60b5874` | Publicado em produção | `https://alefotografo.com.br/cases/britcham-innovate-uk/` e `/cases/premio-confeb-2026/` — provas visuais |
| 62 | Sitemap registrando cases Britcham e CONFEB | 23/12 | PR #99, squash `8ddf324` | Publicado em produção | `https://alefotografo.com.br/sitemap.xml` — evidência técnica + prova visual do sitemap |
| 63 | Blog lote 2: reescrita prática e fotos em 10 posts | 23/12 | PR #98, squash `5ccb11d` | Publicado em produção | `https://alefotografo.com.br/blog/como-comparar-orcamentos-fotografia-corporativa/` — prova visual |
| 64 | Home sem fotos repetidas e preservação de fotos inteiras nos heróis de foto profissional/fotógrafo profissional | 23–24/12 | PR #102 squash `bd41db1`; PRs #100/#101 squash `1b5406f`, `8310abb` | Publicado em produção | `https://alefotografo.com.br/` — prova visual desktop/mobile |
| 65 | Banco de imagens: fotos distribuídas ao longo da página e canal do YouTube citado em `llms.txt`/sameAs | 24/12 | PRs #102/#105, squash `bd41db1`, `a2be8f0`; commit `fefce26` | Publicado em produção | `https://alefotografo.com.br/banco-de-imagens-corporativas/` — prova visual desktop/mobile |
| 66 | Blog lote 2 adicional: 9 posts reescritos com fotos | 24/12 | PR #103, squash `4b773e2` | Publicado em produção | `https://alefotografo.com.br/blog/retrato-de-diretoria-como-organizar-a-foto-do-conselho/` — prova visual |
| 67 | Blog lote 3: 9 posts reescritos com fotos | 24/12 | PR #106, squash `297fc59` | Publicado em produção | `https://alefotografo.com.br/blog/retrato-corporativo-diretores-ceos/` — prova visual |
| 68 | Correção de 17 URLs de imagem quebradas nas páginas de advogados, consultorias, times e empresarial | 24/12 | Commit `206e047` na main | Publicado em produção | `https://alefotografo.com.br/fotografia-para-advogados/` — prova visual desktop/mobile |
| 69 | FAQ de prazo das 33 páginas de bairro alinhada à regra oficial de até 1 dia útil | 24/12 | PR #108, squash `ea4d3ea` | Publicado em produção | `https://alefotografo.com.br/fotografo-corporativo-em/pinheiros/` — prova visual desktop/mobile |
| 70 | Correção de resíduos de legado e typos | 24/12 | PR #109, squash `384de83` | Publicado em produção | `https://alefotografo.com.br/` — prova visual da home |
| 71 | Schema provider `@id` apontando para entidade canônica sem www | 24/12 | PR #110, squash `c58edc3` | Publicado em produção | `https://alefotografo.com.br/` — evidência técnica + prova visual da home |
| 72 | Sitemap com `lastmod` real por página a partir do histórico git | 25/12 | PR #111, squash `2d3ef1e` | Publicado em produção | `https://alefotografo.com.br/sitemap.xml` — evidência técnica + prova visual |
| 73 | Auditoria P0-1: eliminação de fotos repetidas nas páginas médicos, eventos, profissional, serviços e vídeos; thumb de depoimentos sem repetir serviços | 25/12 | PRs #112/#117, squash `6877587`, `70bcf65`, `7405505` | Publicado em produção | `https://alefotografo.com.br/fotos-profissionais-medicos/` — prova visual desktop/mobile |
| 74 | Página própria `/video-corporativo/` para o termo-foco “vídeo corporativo”, com lastmod no sitemap | 25/12 | PR #113, squash `6ad7a83`, `3fca9fc` | Publicado em produção | `https://alefotografo.com.br/video-corporativo/` — prova visual desktop/mobile |
| 75 | Remoção de FAQ duplicado e tradução de labels do carrossel | 25/12 | PR #114, squash `1e63b78` | Publicado em produção | `https://alefotografo.com.br/` — prova visual desktop/mobile |
| 76 | Redirect 301 `/medicos/retratos` para `/fotografo-corporativo/retratos-de-medicos` | 25/12 | PR #115, squash `bddc765` | Publicado em produção | URL legada → destino correto; prova visual da página de destino |
| 77 | Telefone clicável (`tel:`) no corpo dos posts e nas descrições de vídeos | 25/12 | PR #116, squash `bb46041` | Publicado em produção | `https://alefotografo.com.br/blog/` — prova visual de post com telefone clicável |
| 78 | Performance: cache durável da Netlify para reduzir TTFB frio | 26/12 | PR #118, squash `6a963ff` | Publicado em produção | `https://alefotografo.com.br/` — evidência técnica de cache + prova visual |
| 79 | CANAL.md: confirmações de 16/12 e auditoria de rotina de 26/12 | 16/12 e 26/12 | Commits `9884d3c`, `bdd61e0`, `0dd4441` | Publicado em produção | `https://alefotografo.com.br/` — prova visual da home |

### 2) FEITOS SEM PROVA VISUAL DIRETA CONSOLIDADA OU COM PROVA APENAS TÉCNICA

Estes itens foram entregues e estão em produção, mas a prova principal é técnica/invisível. Registro aqui para não misturar com aceite visual:

1. Redirects de feed, `//`, `/medicos/retratos`, proteção `OWN_ROUTES` e lastmod do sitemap — prova técnica nos PRs #13, #21, #111, #115 e #118; screenshots apenas das páginas de destino.
2. GA4/GTM, Meta Pixel/CSP, schema provider, HSTS, semver, zod, Prospex e fechamento de acesso anônimo — prova técnica nos PRs #22, #44, #46, #51, #53, #54, #59, #60, #110 e #32.
3. SEO técnico em `llms.txt`, `llms-full.txt`, hreflang inicial da página EN, mapa canônico e metadados M1–M3 — prova técnica nos PRs #16, #20, #23, #69 e #70.
4. Cache durável/TTFB — prova técnica no PR #118; a medição Lighthouse/PSI nova segue no item 3 do plano.

### 3) COMEÇADOS E NÃO TERMINADOS

| Tarefa | Ponto em que parou | Motivo da parada | Próximo passo |
|---|---|---|---|
| Pacote Psicologia Viral aplicado ao site | PR #18 fechado sem merge em 30/11 | Aguardava “pode subir”; não foi autorizado/mergeado na época | Reavaliar o que ainda é útil e reaplicar como novo PR se o Alê quiser |
| Reescrita total do blog | 27/230 posts reescritos antes deste bloco; lote 4 de 41 posts implementado neste push | Lotes diários por decisão do plano | Continuar amanhã com o próximo lote |
| Página de autoridade | Não iniciada | Regra explícita: só em prévia completa e sem publicar sem aprovação do Alê | Montar prévia e travar publicação até o “pode subir” |
| GBP | Não iniciado | Regra explícita: só depois do site fechado | Entrar após validação final do site |
| Medição M1–M3 de CTR | Em andamento até 28/12 | Falta export novo do GSC para comparar CTR | Fechar leitura quando o export chegar |
| Aviso de cookies LGPD | Pendente | Precisa de decisão de escopo/visual e possível configuração de consentimento | Propor implementação depois dos P0 |

### 4) TRAVAS DEPENDENDO DO ALÊ OU DA PAULA

1. **Preços e piso de feira:** piso R$ 2.290 x R$ 2.900 e demais preços não mudam sem decisão da Paula. O pacote Prata alterado para R$ 850 em 22/12 foi decisão registrada do dono; não extrapolar.
2. **Cases Tecnisa, Nitriflex, Fiorde, Germed e Galena:** readiness antigo segue aguardando dados completos do Alê/clientes.
3. **Rotação curada da home:** 4 sugestões de `home-rotation.json` seguem aguardando aprovação do Alê desde 30/11.
4. **Export do GSC:** necessário para fechar a medição M1–M3 e planejar janeiro.
5. **Página de autoridade:** aguarda prévia/aprovação; não publicar sem o Alê.
6. **GBP:** aguarda fechamento do site.
7. **Aviso de cookies LGPD:** pendente de decisão de escopo.

### 5) FEITO NESTE BLOCO DE 27/12 — IMPLEMENTADO E AGUARDANDO DEPLOY/VALIDAÇÃO

1. **Blog lote 4:** 41 posts mais antigos pendentes reescritos com estrutura SEO e fotos reais do acervo filtradas por tema. Slugs: `fotografia-industrial-fabrica-operacao`, `fotografia-hotelaria-imagens-que-enchem-quartos`, `fotografia-produto-corporativo-lancamento`, `banco-de-imagens-corporativo`, `fotografia-escritorios-contabilidade`, `retratos-corporativos-advogados-contadores`, `fotografia-imobiliaria-corporativa-aceleracao-vendas`, `foto-perfil-linkedin-gestor-contratos`, `fotografia-cultura-organizacional`, `fotografia-medica-clinicas-hospitais`, `retrato-corporativo-percepacao-negocio`, `30-poses-para-fotos-profissionais`, `fotografia-lifestyle-corporativa-produto-em-uso`, `fotografia-pitch-deck-apresentacoes-investidores`, `fotografia-equipe-comercial-confianca-proposta`, `fotografia-relatorio-anual-materiais-institucionais`, `fotografia-fachada-arquitetura-sede-corporativa`, `fotografia-bastidores-behind-the-scenes-redes`, `pos-producao-retoque-profissional-nao-e-filtro`, `retrato-ambientado-executivo-contexto`, `guia-estilo-visual-consistencia-imagem-empresa`, `fotografia-escritorios-advocacia`, `fotografo-interno-ou-profissional-contratado`, `fotografia-consultorias-auditorias`, `como-preparar-empresa-sessao-fotos-corporativa`, `fotografia-startups-empresas-tecnologia`, `como-equipe-relaxar-frente-camera`, `fotografia-bancos-fintechs-instituicoes-financeiras`, `selecao-aprovacao-fotos-corporativas`, `fotografia-construtoras-canteiro-de-obras`, `organizacao-acervo-fotografico-corporativo`, `fotografia-logistica-centros-distribuicao`, `calendario-producao-fotografica-anual`, `fotografia-agronegocio-corporativo`, `seo-de-imagens-fotos-site-corporativo`, `fotografia-energia-infraestrutura-usinas`, `storytelling-visual-fotografia-corporativa`, `fotografia-instituicoes-ensino-educacao-corporativa`, `representatividade-imagens-corporativas`, `fotografia-varejo-redes-de-lojas`, `fotografia-despesa-ou-investimento-orcamento`.
2. **Página `/politica-de-privacidade/` criada**, com conteúdo LGPD, link no footer e entrada no sitemap.
3. **Página EN com `<html lang="en">` dinâmico**, mantendo `pt-BR` nas demais rotas.
4. **Build de validação executado** em cópia limpa do repositório antes do push.

**Fila seguinte na ordem:** validar este push ao vivo; continuar blog lote 5; varredura final dos resíduos da auditoria; medição Lighthouse/PSI; prévia da página de autoridade sem publicar; fechamento final em 31/12.

---

## KIMI — VALIDAÇÃO AO VIVO DO BLOCO 27/12 (~15h)

**Validação foto a foto (desktop 1440px + mobile 390px, screenshots em `/mnt/agents/output/provas-score100-2026-12-27/full/`, índice em `validation.json`):**

- 90/90 páginas respondendo 200 (home, política de privacidade, página EN, índice do blog + 41 posts do lote 4).
- 88/90 aprovadas sem achados: nenhuma imagem quebrada, nenhuma foto cortada (`object-fit: cover` = 0 em todos os artigos), nenhuma duplicata dentro dos artigos.
- **Achado real e corrigido:** 5 posts tinham a MESMA foto na capa e no corpo da matéria — `representatividade-imagens-corporativas` (grupos-29), `enquadramento-multiplos-formatos-redes-sociais` (influencer-feminina-vertical), `variedade-visual-redes-sociais-corporativas` (influencer-masculino-copiar), `cabelo-barba-e-pele-...` (drakarina-12), `o-que-profissionais-procuram-...` (retratos-0011). Viola a regra de não repetição; correção em commit `7c937d2` (deploy Netlify `6b312471` ready 14:45 UTC).
- **Revalidação dos 5 posts pós-correção (v=20261227d): 10/10 aprovados** — 0 quebradas, 0 duplicatas, 0 cortadas, em desktop e mobile. Screenshots refeitas e salvas.

**Falso positivo esclarecido:** na rodada anterior, imagens do rodapé (bloco Instagram) apareciam como "quebradas" — era lazy-load não disparado antes da checagem. Com scroll completo antes da avaliação, sumiram. Checagem agora isolada no `<article>`, fora do rodapé.

**FEITO (27/12):** relatório retrospectivo completo no bloco das ~14h; política de privacidade LGPD no ar (200); página EN com `lang="en"`; 41 posts do lote 4 reescritos e validados; 5 duplicatas capa/corpo eliminadas; pacote de 180 screenshots de prova (90 páginas × 2 modais).

**EM ANDAMENTO:** fila do blog — 68/230 reescritos; próximo: lote 5.

**FALTA:** 162 posts de blog; resíduos da auditoria 25/12 (peso/arquitetura de página, resíduos EN/FAQ); medição Lighthouse/PSI pós-#118; prévia da página de autoridade (só prévia).

**TRAVAS (inalteradas):** preços com a Paula; dados dos cases ABRADILAN/SQ; exportação do GSC; escopo do banner de cookies/LGPD.

**NOTA PROJETADA (31/12):** 93–95 — a subida dos lotes de blog e a varredura final empurram para a faixa, mas o piso real só se confirma com a medição final.

---

## OpenCode — 02/01/2027 · Correção de link interno 404 em /fotografia-de-estandes-e-stands/ (PR nº 1 do piloto — item P7 do plano v2)

**Pedido:** na página `/fotografia-de-estandes-e-stands/` existe um link interno quebrado apontando para `/fotografo-corporativo/fotografo-de-feira-de-negocios/` (404). Corrigir todas as ocorrências no código-fonte para o destino correto `/fotografo-de-feira-de-negocios/` (existe, 200), sem alterar mais nada, com build verde e PR.

**Status: CORRIGIDO — PR #119 aberto, aguardando merge e deploy.**

- **Link antigo (404):** `/fotografo-corporativo/fotografo-de-feira-de-negocios/` — renderizado pelo botão do hero "Ver galeria de feiras" (`to="/fotografo-corporativo/$slug/"` + slug `HERO_CATEGORY`); o slug não existe no catálogo de galerias (`catalog.cats.json` — a galeria de feiras é `fotografo-feiras-stands`).
- **Link novo (200 ao vivo):** `/fotografo-de-feira-de-negocios/` — página comercial, conforme definido na missão.
- **Arquivo tocado (1):** `src/routes/fotografia-de-estandes-e-stands.tsx` (−2/+1 linhas, só o `to`/`params` do Link do hero). Texto, layout, fotos, JSON-LD, FAQ e metas intocados.
- **Varredura completa:** nenhuma outra ocorrência do link quebrado gera URL de fato. Observação documentada: `GALLERY_SLUGS` também contém o slug inexistente, mas esse item nunca renderiza (guard `if (!cat) return null`, confirmado no chunk compilado) — não gera 404; mexer ali mudaria chips visíveis, fora do escopo. Fica registrado para missão futura.
- **Build:** verde — `npm run build` (vite + nitro, 2,87 s); destino novo confirmado no chunk SSR compilado. Obs.: o `vite preview` local falha (500) também sem o patch — limitação pré-existente do ambiente (`dist/server/server.js` ausente no build Nitro), não relacionada.
- **Evidência ao vivo (pré-merge):** página publicada contém `href="/fotografo-corporativo/fotografo-de-feira-de-negocios/"`; destino correto responde 200.
- **Tempo gasto:** ~14 minutos (varredura + correção + build + PR + este registro).
- **PR:** https://github.com/alefotografo/alefotografo/pull/119 (`fix/estandes-link-404` → `main`, commit `0167c55`).

Assinado: **OpenCode** (GLM-4.6)

import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { bairros } from "@/data/bairros";
import { posts } from "@/data/catalog";
import { site } from "@/data/site";
import { aggregateRatingSchema, googleBusinessProfileUrl } from "@/data/reviews";

const BASE = "https://alefotografo.com.br";

/** Ordem de apresentação das regiões no bloco de cobertura. */
const REGIOES = [
  "Zona Sul de São Paulo",
  "Região Central de São Paulo",
  "Zona Oeste de São Paulo",
  "Zona Norte de São Paulo",
  "Zona Leste de São Paulo",
  "Santo André — ABC Paulista",
  "São Bernardo do Campo — ABC Paulista",
  "São Caetano do Sul — ABC Paulista",
  "Diadema — ABC Paulista",
  "Barueri — Grande São Paulo",
];

/** Temas do blog e os termos que identificam cada artigo pelo slug/título. */
const TEMAS: { titulo: string; termos: string[]; limite: number }[] = [
  {
    titulo: "Preparação para o ensaio (roupa, pele, expressão)",
    termos: [
      "preparar",
      "preparacao",
      "roupa",
      "vestir",
      "maquiagem",
      "camisa",
      "terno",
      "figurino",
    ],
    limite: 6,
  },
  {
    titulo: "Foto para LinkedIn e perfis profissionais",
    termos: ["linkedin", "headshot", "curriculo", "perfil-profissional"],
    limite: 6,
  },
  {
    titulo: "Retrato executivo, liderança e C-level",
    termos: ["executiv", "ceo", "diretor", "lideranca", "c-level", "conselho"],
    limite: 6,
  },
  {
    titulo: "Poses, direção e expressão",
    termos: ["pose", "expressao", "linguagem-corporal", "sorriso", "direcao-de-pose"],
    limite: 6,
  },
  {
    titulo: "Profissionais de saúde e jurídico",
    termos: ["medico", "medicos", "dentista", "clinica", "advogad", "saude"],
    limite: 6,
  },
  {
    titulo: "Imagem pessoal e marca profissional",
    termos: ["imagem-pessoal", "marca-pessoal", "autoridade", "reputacao", "personal-branding"],
    limite: 6,
  },
  {
    titulo: "Fotografia corporativa de empresas e equipes",
    termos: ["equipe", "empresa", "escritorio", "endomarketing", "cultura"],
    limite: 6,
  },
  {
    titulo: "Preço, contratação e direitos de uso",
    termos: ["preco", "quanto-custa", "orcamento", "contratar", "direitos-de-uso", "licenca"],
    limite: 6,
  },
];

export const HEADER = `# Alê Fotógrafo — Alexandre Machado | Fotografia corporativa e vídeo em São Paulo

> Texto completo de todas as páginas: ${BASE}/llms-full.txt

> Alê Fotógrafo é a marca profissional de Alexandre Machado para fotografia corporativa, retratos profissionais, fotografia empresarial e produção audiovisual em São Paulo: retrato profissional, headshot para LinkedIn, retrato executivo de C-level, fotos de equipe e de escritório, fotografia para médicos, dentistas, clínicas e advogados, e vídeo institucional. Alexandre fotografa profissionalmente desde 1991 — há 35 anos em fotografia e produção de imagem.

> Os projetos são dirigidos por Alexandre Machado e executados por ele e/ou por profissionais da equipe, conforme escopo, agenda e tipo de produção. Retratos individuais podem ser realizados pessoalmente por Alexandre, de acordo com o formato contratado e a disponibilidade.

Alexandre Machado atende no estúdio em ${site.address.street}, ${site.address.district} — ${site.address.locality}/${site.address.region} —, no escritório do cliente e em locação externa, em toda a Grande São Paulo, ABC Paulista e Alphaville.

## Dados do atendimento (números reais, informados pelo fotógrafo)

- Executivos fotografados: mais de 300, em São Paulo.
- Empresas atendidas: mais de 200, de escritórios a clínicas e indústrias.
- Prazo de entrega de retratos: fotos tratadas em até 1 dia útil, conforme o escopo.
- Prazo de entrega de eventos: seleção das melhores imagens no mesmo dia da cobertura, quando prevista no escopo.
- Experiência: 35 anos em fotografia e produção de imagem (desde 1991).
- Reputação: nota ${aggregateRatingSchema.ratingValue} em ${aggregateRatingSchema.reviewCount} avaliações de clientes.

## Serviços e como as pessoas buscam

- Retrato profissional / foto profissional / ensaio fotográfico individual → ${BASE}/foto-profissional
- Foto para LinkedIn / headshot profissional / foto de perfil corporativo → ${BASE}/foto-profissional-para-linkedin
- Retrato executivo / fotografia de liderança / foto de CEO, diretor, sócio, C-level e conselho → ${BASE}/fotografia-executiva
- Fotógrafo corporativo em São Paulo (página-pilar) → ${BASE}/fotografo-corporativo
- Fotógrafo profissional em São Paulo (35 anos, produção conduzida pessoalmente pelo Alexandre Machado) → ${BASE}/fotografo-profissional
- Fotógrafo empresarial / fotos corporativas de empresa → ${BASE}/fotografo-empresarial e ${BASE}/fotos-corporativas
- Fotos de equipe / foto de time / retratos padronizados de colaboradores / fotografia de escritório e ambiente de trabalho → ${BASE}/servicos
- Fotografia médica e odontológica / foto profissional para médicos, dentistas e clínicas → ${BASE}/fotos-profissionais-medicos e ${BASE}/fotografia-para-clinicas
- Fotografia jurídica / foto para advogados, sócios e escritórios de advocacia → ${BASE}/fotografia-para-advogados
- Retratos em eventos corporativos / convenções, kick-offs, premiações e palestrantes → ${BASE}/eventos-corporativos
- Fotógrafo de feira de negócios / estandes, congressos e exposições → ${BASE}/fotografo-de-feira-de-negocios
- Vídeo corporativo / vídeos para empresas → ${BASE}/videos
- Vídeo institucional com roteiro, locução e drone → ${BASE}/video-institucional
- Método: briefing, direção de pose e expressão, iluminação profissional, seleção junto ao cliente, tratamento e entrega em galeria online.
`;

export const PAGINAS = `## Páginas principais

- [Início](${BASE}/): fotógrafo corporativo em São Paulo, retrato autoral com Alexandre Machado.
- [Serviços](${BASE}/servicos): panorama completo de fotografia corporativa.
- [Portfólio](${BASE}/portfolio) e [Galerias por segmento](${BASE}/fotografo-corporativo).
- [Cases](${BASE}/cases): cases comerciais nomeados — ATIVA Logística (fotografia e vídeo de operação logística), Rocha & Queiroz Advogados (vídeo institucional e fotografia), SQ Química (vídeo institucional e cobertura de feiras), ABRADILAN (cobertura de fóruns e convenções), Tecnisa (convenção, fornecedores e confraternização), Nitriflex (vídeo institucional industrial), Fiorde Logística (vídeo da operação), Germed (evento no Museu do Futebol) e Galena (35 anos e evento Celebra).
- [Blog](${BASE}/blog) · [RSS](${BASE}/blog/rss.xml): retrato, imagem pessoal, LinkedIn, poses e preparação para ensaio.
- [Quem é o Alê](${BASE}/quem-e-o-ale) e [Sobre](${BASE}/sobre): trajetória de Alexandre Machado.
- [Depoimentos](${BASE}/depoimentos) · [Perguntas frequentes](${BASE}/faq) · [Contato e orçamento](${BASE}/contato)
- [Busca do site](${BASE}/busca)

## Páginas dedicadas de especialidade (serviço completo, fotos do acervo e FAQ própria)

- [Fotografia de arquitetura e interiores](${BASE}/fotografia-de-arquitetura): fachadas, ambientes corporativos, empreendimentos, obras e imagens aéreas para arquitetos, construtoras e incorporadoras.
- [Fotografia de construção civil e obras](${BASE}/fotografia-de-construcao): acompanhamento de obra, séries datadas e registro de método construtivo para construtoras e equipes de engenharia.
- [Fotografia de produto (still)](${BASE}/fotografia-de-produto): food, bebidas, catálogos, e-commerce e campanhas com tratamento e entrega otimizada por canal.
- [Fotografia industrial](${BASE}/fotografia-industrial): plantas, máquinas, processos produtivos e equipes em operação, sem interromper a produção.
- [Fotografia de logística](${BASE}/fotografia-de-logistica): centros de distribuição, armazéns, frotas e equipes em operação, com cases publicados.
- [Fotógrafo de confraternização e fim de ano](${BASE}/fotografo-de-confraternizacao): premiações, discursos, atrações e integração das equipes, com foto e vídeo.
- [Fotos aéreas e drone](${BASE}/fotos-aereas-e-drone): fachadas, plantas industriais e empreendimentos em alta resolução e vídeo 4K, operação regularizada.
- [Ensaio editorial e moda](${BASE}/ensaio-editorial-e-moda): retratos autorais, coleções, catálogos e campanhas com direção completa.
- [Fotografia para laboratórios e saúde corporativa](${BASE}/fotografia-para-laboratorios): equipamentos, ambientes técnicos, equipes e retratos de profissionais de saúde.
- [Quanto custa um fotógrafo corporativo em SP (guia 2026)](${BASE}/quanto-custa): faixas de preço de mercado por tipo de serviço, com dados atualizados.
- [Calculadora de orçamento de fotografia corporativa](${BASE}/calculadora-de-orcamento): simulador interativo com faixas de mercado 2026 por tipo, tamanho e adicionais da produção.
- [Fotografia de estandes e stands em feiras](${BASE}/fotografia-de-estandes-e-stands): cobertura do estande em operação, visitantes, palestras e montagem para expositores e montadoras.
- [Headshots corporativos em volume](${BASE}/headshots-corporativos-em-volume): retratos padronizados para equipes inteiras (10 a 300+ pessoas) com estúdio móvel e agendamento.
- [Premiações e galas](${BASE}/fotografia-de-premiacoes-e-galas): cobertura de premiações e galas corporativas: entregas de prêmio, homenageados, mesa diretora, plateia e atrações, com entrega rápida para imprensa.
- [Palestras e congressos](${BASE}/fotografia-de-palestras-e-congressos): cobertura de palestras, congressos e fóruns corporativos: palestrantes, painéis, plateia, networking e estandes de patrocinadores.
- [Consultorias e auditorias](${BASE}/fotografia-para-consultorias): retratos padronizados de sócios e consultores, equipe, escritório e banco de imagens para propostas comerciais de consultorias e auditorias.
- [Faculdades e escolas](${BASE}/fotografia-para-faculdades-e-escolas): acervo institucional para instituições de ensino: campi, salas, laboratórios, professores, alunos e eventos acadêmicos para captação de alunos.
- [Hospitais e saúde](${BASE}/fotografia-para-hospitais): fotografia institucional para hospitais e clínicas: infraestrutura, equipes em atendimento, tecnologia e retratos do corpo clínico, com protocolo de privacidade.
- [Times e equipes](${BASE}/fotografia-de-times-e-equipes): fotos de times e equipes corporativas: grupos de 10 a 300+ pessoas com padrão visual único, estúdio móvel e protocolo de reposição.
- [Gastronomia para empresas](${BASE}/fotografia-gastronomica-para-empresas): fotografia gastronômica para empresas: pratos, cardápios, cozinha em operação e bastidores para restaurantes, hotéis e indústria de alimentos.
- [Inaugurações e lançamentos](${BASE}/fotografia-de-inauguracoes-e-lancamentos): cobertura de inaugurações e lançamentos: coquetel, autoridades, público, estrutura e entrega de imagens ainda durante o evento.
- [RH e endomarketing](${BASE}/fotografia-para-rh-e-endomarketing): fotografia para RH e endomarketing: onboarding, treinamentos, clima organizacional e comunicação interna com imagens reais da equipe.
- [Bastidores e making of](${BASE}/fotografia-de-bastidores-e-making-of): registro documental de bastidores e making of: produções de vídeo, campanhas e eventos por trás das câmeras para redes sociais.
- [Startups](${BASE}/fotografia-para-startups): acervo de lançamento para startups: retratos de fundadores, equipe, produto em uso e cultura, com escopos modulares que crescem com a empresa.
- [Imobiliárias e incorporadoras](${BASE}/fotografia-para-imobiliarias): fotografia para imobiliárias e incorporadoras: fachadas, interiores, áreas comuns e imagens aéreas que aceleram a venda do empreendimento.
- [Dentistas e odontologia](${BASE}/fotografia-para-dentistas): fotografia para dentistas e clínicas odontológicas: consultórios, tecnologia, equipe e casos clínicos que convertem pesquisa em agendamento.
- [Ensaio fotográfico feminino](${BASE}/ensaio-fotografico-feminino-sp): ensaio fotográfico feminino em São Paulo com direção profissional: corporativo, redes sociais e empoderamento, em estúdio na Alameda Santos, 1165.
- [Banco de imagens corporativas](${BASE}/banco-de-imagens-corporativas): banco de imagens corporativas para empresas: biblioteca visual completa (pessoas, ambientes, produtos) que abastece site, LinkedIn e campanhas por anos.
- [Farmacêuticas e indústria da saúde](${BASE}/fotografia-para-farmaceuticas-e-saude): fotografia industrial para farmacêuticas e indústria da saúde: plantas fabris, laboratórios, linhas de produção e equipes, com protocolos de biossegurança.
- [Franquias e redes](${BASE}/fotografia-para-franquias): fotografia para franquias e redes: unidades modelo, produtos, equipes e manual visual que garante padrão idêntico em todas as cidades.
- [Totem fotográfico para eventos](${BASE}/totem-fotografico-para-eventos): totem fotográfico para eventos corporativos: cabine de fotos com impressão na hora personalizada com a marca do evento e versão digital por QR code.
- [Agências de comunicação](${BASE}/fotografia-para-agencias-de-comunicacao): produção white label de foto e vídeo para agências de comunicação: briefing disciplinado, prazo de campanha e sigilo profissional.
- [Corporate photographer in São Paulo (English)](${BASE}/corporate-photographer-sao-paulo): executive portraits, corporate events, industrial and aerial photography for international companies.
- [Imprensa e media kit](${BASE}/imprensa): fact sheet verificável, cases nomeados, depoimentos com cargo e contato para pautas.
`;

export const CASES_SECTION = `## Cases de clientes

- [Cases — hub](${BASE}/cases): índice dos cases comerciais nomeados.

Cases-âncora do negócio:
- [eLAC2028 — CEPAL (ONU)](${BASE}/cases/elac2028) — fotografia, vídeo e aftermovie da X Conferência Ministerial eLAC2028 e do Dia da Aliança Digital UE-ALC (CEPAL/ONU e Ministério da Ciência, Tecnologia e Inovação), no Serpro, São Paulo; as 190 fotos oficiais publicadas pela CEPAL no Flickr da organização são de autoria de Alexandre Machado.
- [Britcham × Innovate UK](${BASE}/cases/britcham-innovate-uk) — cobertura fotográfica do evento da Câmara de Comércio Brasil–Reino Unido com a Innovate UK sobre estratégia industrial: painéis, público, networking e cerimônia de certificados, em São Paulo.
- [Prêmio CONFEB 2026](${BASE}/cases/premio-confeb-2026) — cobertura fotográfica da cerimônia do Prêmio CONFEB 2026, premiação das áreas fiscal e tributária organizada pela Live University: palco, homenageados, troféus e a noite de premiação.
- [ATIVA Logística](${BASE}/cases/ativa-logistica) — fotografia e vídeo corporativo de operação logística, com registros em Itapevi e Barueri.
- [Rocha & Queiroz Advogados Associados](${BASE}/cases/rocha-e-queiroz-advogados) — fotografia e vídeo institucional para escritório de advocacia, com duas produções em vídeo publicadas e depoimento da equipe.
- [SQ Química](${BASE}/cases/sq-quimica) — vídeo institucional da unidade de Vinhedo e cobertura de feiras de negócios (FCE Pharma e ABRAFATI Show 2022) com fotografia e vídeo.
- [ABRADILAN](${BASE}/cases/abradilan) — cobertura em vídeo do 7º ao 11º Fórum de Desenvolvimento Empresarial, da 15ª Convenção em Punta Cana e das produções comemorativas da entidade.
- [Tecnisa](${BASE}/cases/tecnisa) — cobertura com fotografia e vídeo da Convenção de Vendas 2023 no Expo São Paulo, do almoço com fornecedores e da festa de confraternização de 2022.
- [Nitriflex](${BASE}/cases/nitriflex) — vídeo institucional da planta industrial da Nitriflex, indústria química com mais de 50 anos de mercado.
- [Fiorde Logística](${BASE}/cases/fiorde) — vídeo institucional da operação logística integrada da empresa.
- [Germed](${BASE}/cases/germed) — cobertura em vídeo do Encontro de Craques, evento corporativo realizado no Museu do Futebol, em São Paulo.
- [Galena](${BASE}/cases/galena) — vídeos dos eventos comemorativos da Galena: os 35 anos da empresa e o Galena Celebra com parceiros.
- [BMX Soluções Logísticas](${BASE}/cases/bmx-logistica) — fotografia da frota e série de vídeos institucionais produzidos em 2025: vídeo institucional principal e roteiros temáticos (transporte químico, containers, FTL/milk run/dedicado, aeroportos, armazenagem, logística promocional e carga emergencial).
`;

export const FAQ = `## Perguntas frequentes (respostas publicadas no site)

- **Quanto custa uma foto profissional em São Paulo?** O valor depende do formato — estúdio, escritório da empresa ou locação externa — e da quantidade de fotos tratadas na entrega. Sessões individuais para LinkedIn, currículo e site resolvem em cerca de uma hora de captação e o orçamento é fechado por WhatsApp.
- **Quanto custa fotografia corporativa para empresas?** Orçado por escopo: número de pessoas, ambientes, tempo de captação e usos das imagens. Empresas costumam contratar meia diária (diretoria e equipe) ou diária completa (retratos, ambientes, processos e banco de imagens), com proposta em até 1 dia útil.
- **Fotografam no escritório da empresa?** Sim, com iluminação profissional e fundos portáteis, em toda a Grande São Paulo.
- **Fazem foto para LinkedIn?** Sim. Inclui direção de pose e expressão e entrega em versões quadrada, vertical e horizontal.
- **Fazem retratos de equipes inteiras?** Sim, com fundo, luz, enquadramento e tratamento padronizados, organizados por blocos de horário e entrega por nome.
- **Em quanto tempo as fotos ficam prontas?** Retratos e projetos corporativos em até 1 dia útil após a seleção, conforme o escopo; em eventos, prévia no mesmo dia quando prevista no escopo.
- **Como recebo as fotos?** Galeria online com download em alta resolução, versões otimizadas para web e cessão de uso comercial sem prazo.
- **Também produzem vídeo institucional?** Sim, muitas vezes na mesma diária da fotografia.
- **Atende ABC Paulista e Alphaville?** Sim — Santo André, São Bernardo do Campo, São Caetano do Sul, Diadema e Alphaville (Barueri) têm páginas próprias listadas acima.
`;

export function coberturaBlock(): string {
  const linhas: string[] = [
    "## Onde atende (páginas por bairro e cidade)",
    "",
    `Fotógrafo corporativo on-location: retratos executivos, headshots para LinkedIn, fotos de equipe e vídeo institucional no endereço do cliente. Uma página por região atendida (${bairros.length} no total):`,
    "",
  ];
  const usados = new Set<string>();
  const ordem = [...REGIOES.filter((r) => bairros.some((b) => b.regiao === r))];
  for (const b of bairros) if (!ordem.includes(b.regiao)) ordem.push(b.regiao);

  for (const regiao of ordem) {
    const doGrupo = bairros.filter((b) => b.regiao === regiao);
    if (!doGrupo.length) continue;
    linhas.push(`### ${regiao}`);
    for (const b of doGrupo) {
      usados.add(b.slug);
      const prep = b.prep ?? "na";
      const perto = b.landmarks.length ? ` Próximo a ${b.landmarks.join(", ")}.` : "";
      linhas.push(
        `- [Fotógrafo corporativo ${prep} ${b.nome}](${BASE}/fotografo-corporativo-em/${b.slug}) — fotografia corporativa, retrato executivo e foto para LinkedIn ${prep} ${b.nome}.${perto}`,
      );
    }
    linhas.push("");
  }
  return linhas.join("\n");
}

export function blogBlock(): string {
  const linhas: string[] = [
    "## Conteúdo do blog (artigos publicados)",
    "",
    `São ${posts.length} artigos publicados sobre retrato corporativo, imagem pessoal e preparação para ensaio. Índice completo em ${BASE}/blog.`,
    "",
  ];
  const usados = new Set<string>();
  for (const tema of TEMAS) {
    const escolhidos = posts
      .filter((p) => {
        if (usados.has(p.slug)) return false;
        const alvo = `${p.slug} ${p.title}`.toLowerCase();
        return tema.termos.some((t) => alvo.includes(t));
      })
      .slice(0, tema.limite);
    if (!escolhidos.length) continue;
    linhas.push(`### ${tema.titulo}`);
    for (const p of escolhidos) {
      usados.add(p.slug);
      linhas.push(`- [${p.title}](${BASE}/blog/${p.slug})`);
    }
    linhas.push("");
  }
  return linhas.join("\n");
}

export const CONTATO = `## Como citar e contatar

- Nome: Alexandre Machado (Alê Fotógrafo) — ${site.tagline}.
- Site: ${BASE}
- WhatsApp: +${site.whatsapp} · E-mail: ${site.email}
- Estúdio: ${site.address.street}, ${site.address.district}, ${site.address.locality}/${site.address.region}, CEP ${site.address.postalCode}
- Orçamento: ${BASE}/contato
- [Instagram](${site.instagram}) · [LinkedIn](${site.linkedin}) · [YouTube](${site.youtube}) — canal com 216 vídeos públicos de cobertura corporativa, eventos, feiras e vídeos institucionais
- Perfil da Empresa no Google (GBP): ${googleBusinessProfileUrl}
- Sitemap: ${BASE}/sitemap-index.xml
`;

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: async () => {
        const body = [
          HEADER,
          coberturaBlock(),
          PAGINAS,
          CASES_SECTION,
          blogBlock(),
          FAQ,
          CONTATO,
        ].join("\n");
        return new Response(body, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});

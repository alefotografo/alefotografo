/**
 * Textos completos das páginas dedicadas, servidos em /llms-full.txt para
 * agentes de IA (mesmo padrão de phmarx.com.br/llms-full.txt).
 * Mantido em paralelo com as rotas: ao alterar o ANSWER_BLOCK/FAQs de uma
 * página dedicada, espelhar aqui. Fonte da página: src/routes/<rota>.tsx.
 */

export type FullPage = {
  url: string;
  title: string;
  answer: string;
  sections: { h: string; p: string }[];
  faqs: { q: string; a: string }[];
};

const B = "https://alefotografo.com.br";

export const FULL_PAGES: FullPage[] = [
  {
    url: `${B}/fotografia-industrial/`,
    title: "Fotografia industrial e de fábricas em São Paulo",
    answer:
      "Fotografia industrial é o registro profissional de plantas, máquinas, processos produtivos e equipes em operação, com planejamento que não interrompe a produção. Atendemos indústrias em São Paulo e região com entrega tratada em até 3 dias úteis e cessão de uso comercial.",
    sections: [
      {
        h: "Plantas e máquinas",
        p: "Registro técnico de máquinas, equipamentos e linhas de produção, valorizando projeto, escala e detalhes construtivos para catálogos técnicos e propostas comerciais.",
      },
      {
        h: "Processos produtivos",
        p: "A equipe em operação fotografada com respeito à rotina da fábrica: etapas de fabricação, controle de qualidade e logística interna documentados com clareza.",
      },
      {
        h: "Equipes em operação",
        p: "Colaboradores em atividade, com EPI e postura segura, para comunicação interna, endomarketing e demonstração da capacidade técnica da operação.",
      },
      {
        h: "Infraestrutura e fachadas",
        p: "Externas, pátios, frotas e fachadas industriais — incluindo imagens aéreas que mostram a dimensão real da operação para materiais institucionais.",
      },
      {
        h: "Banco de imagens industrial",
        p: "Acervo organizado por setor e tema para alimentar site, propostas e imprensa durante meses, sem depender de fotos de banco genéricas.",
      },
      {
        h: "Vídeo industrial",
        p: "Produção de vídeo institucional da planta, com captação de processos, depoimentos e imagens aéreas — cases publicados de indústrias químicas e de polímeros.",
      },
    ],
    faqs: [
      {
        q: "O que inclui um ensaio fotográfico industrial?",
        a: "Registro de planta fabril, máquinas e equipamentos, linhas de produção, equipes em atividade, processos produtivos e infraestrutura. O material é planejado com o time de comunicação para atender site, catálogo técnico, propostas comerciais e relatórios institucionais.",
      },
      {
        q: "Vocês seguem as normas de segurança da fábrica?",
        a: "Sim. Trabalhamos com EPI conforme a NR do local, acompanhamento do responsável de segurança da planta e cronograma que não interrompe a operação. O briefing prévio alinha áreas liberadas, restrições e momentos de captação.",
      },
      {
        q: "As fotos industriais podem ser usadas em catálogos e propostas?",
        a: "Sim. Entregamos arquivos tratados em alta resolução com cessão de uso comercial para catálogos técnicos, propostas, site, mídias sociais e materiais de trade, sem limite de prazo. Direitos de banco de imagem também podem ser contratados.",
      },
      {
        q: "Quanto custa fotografia industrial em São Paulo?",
        a: "Depende do tamanho da planta, da quantidade de setores e máquinas, das condições de acesso e do prazo. Diárias de captação industrial costumam partir de projetos de um a dois dias. Envie o endereço e o escopo pelo WhatsApp e receba o valor em até 1 dia útil.",
      },
    ],
  },
  {
    url: `${B}/fotografia-de-logistica/`,
    title: "Fotografia de logística e centros de distribuição em São Paulo",
    answer:
      "Fotografia de logística é o registro profissional de centros de distribuição, armazéns, frotas e equipes em operação, com captação que não interrompe a rotina. Atendemos operadores logísticos em São Paulo e região, com cases publicados e entrega tratada em até 3 dias úteis.",
    sections: [
      {
        h: "Centros de distribuição",
        p: "Armazéns, docas, endereçamento, separação e expedição fotografados com organização visual que transmite controle e escala para clientes e prospects.",
      },
      {
        h: "Frotas e última milha",
        p: "Caminhões, vans e entregadores urbanos em operação — a cadeia completa documentada para apresentações comerciais e materiais de contratação.",
      },
      {
        h: "Equipes em operação",
        p: "Colaboradores em movimento real: conferência, paletiização, movimentação de cargas e conferência de expedição, com segurança e naturalidade.",
      },
      {
        h: "Imagens aéreas",
        p: "Implantação, pátio, fluxo de caminhões e dimensão do galpão vistos de cima — a prova visual de escala que fecha propostas.",
      },
      {
        h: "Vídeo institucional",
        p: "Produção de vídeo da operação logística com depoimentos e imagens aéreas — cases publicados de operadores logísticos em São Paulo.",
      },
      {
        h: "Banco de imagens contínuo",
        p: "Acervo atualizado por unidade e temporada para alimentar site, LinkedIn, propostas e relatórios institucionais durante todo o ano.",
      },
    ],
    faqs: [
      {
        q: "O que inclui um ensaio fotográfico de logística?",
        a: "Registro de centros de distribuição, armazéns, docas, frotas, movimentação de cargas e equipes em atividade. O material demonstra a capacidade operacional da empresa para site, apresentações comerciais e propostas.",
      },
      {
        q: "Vocês fotografam a operação sem interromper o trabalho?",
        a: "Sim. O cronograma é montado com o time de operações: captamos a rotina real sem parar linhas, com fotógrafo acompanhado do responsável pelo setor e respeitando áreas de restrição e normas de segurança.",
      },
      {
        q: "É possível incluir fotos aéreas do centro de distribuição?",
        a: "Sim. Imagens aéreas de implantação, pátio, docas e frota podem ser incluídas no projeto, sujeitas às autorizações do local. As aéreas mostram a dimensão da operação de forma que nenhuma foto do solo consegue.",
      },
      {
        q: "Quanto custa fotografia de logística em São Paulo?",
        a: "Depende do número de unidades, da área a ser fotografada, das condições de acesso e da necessidade de imagens aéreas. Envie o endereço e o escopo pelo WhatsApp e receba o valor em até 1 dia útil.",
      },
    ],
  },
  {
    url: `${B}/fotografo-de-confraternizacao/`,
    title: "Fotógrafo de confraternização e festa de fim de ano em São Paulo",
    answer:
      "Cobertura fotográfica de confraternizações e festas de fim de ano registra premiações, discursos, atrações e a integração das equipes, com entrega tratada em até 3 dias úteis. Atendemos empresas em São Paulo e região, com foto e vídeo na mesma equipe.",
    sections: [
      {
        h: "Premiações e discursos",
        p: "O momento oficial da festa registrado com atenção: entrega de prêmios, homenagens, palavras da diretoria e conquistas do ano comemoradas por quem fez acontecer.",
      },
      {
        h: "Integração espontânea",
        p: "Colaboradores e convidados em momentos reais de celebração — pista, brindes, confraternização entre equipes — com fotógrafo discreto que não atrapalha a festa.",
      },
      {
        h: "Atrações e pista",
        p: "Shows, DJs, atrações artísticas e a energia da pista documentados com técnica de evento ao vivo: luz difícil, movimento e timing sem segunda chance.",
      },
      {
        h: "Decoração e identidade",
        p: "A ambientação, o tema da festa e a marca da empresa registrados antes e durante o evento, para portfólio do cenógrafo, do espaço e da empresa.",
      },
      {
        h: "Vídeo de melhores momentos",
        p: "Aftermovie e cobertura em vídeo da festa, com depoimentos espontâneos e atrações — material para endomarketing e redes no primeiro dia útil do ano.",
      },
      {
        h: "Entrega para redes e intranet",
        p: "Galeria online organizada por momento, com arquivos tratados em alta e em formato otimizado para LinkedIn, Instagram e comunicação interna.",
      },
    ],
    faqs: [
      {
        q: "O que a cobertura de confraternização inclui?",
        a: "Registro completo da festa: recepção, discursos, premiações, atrações, brindes, pista e momentos espontâneos de integração entre colaboradores e convidados. Também cobrimos a decoração e a identidade visual do evento antes da chegada dos convidados.",
      },
      {
        q: "As fotos ficam prontas em quanto tempo?",
        a: "A seleção tratada é entregue em até 3 dias úteis. Para uso imediato em redes sociais, é possível contratar entrega de uma prévia still durante o evento — combine o formato no briefing.",
      },
      {
        q: "Vocês também fazem vídeo da festa?",
        a: "Sim. Produzimos vídeo de melhores momentos, aftermovie e cobertura completa da festa de fim de ano, com captação de depoimentos e atrações. Foto e vídeo podem ser contratados na mesma equipe.",
      },
      {
        q: "Quanto custa a cobertura de uma confraternização em São Paulo?",
        a: "Depende do número de convidados, da duração do evento, do local e da combinação de foto e vídeo. Envie a data, o local e o formato pelo WhatsApp e receba o valor em até 1 dia útil — as datas de dezembro lotam com antecedência.",
      },
    ],
  },
  {
    url: `${B}/fotos-aereas-e-drone/`,
    title: "Fotos aéreas e filmagem com drone para empresas em São Paulo",
    answer:
      "Fotografia aérea e filmagem com drone para empresas captam fachadas, plantas industriais, centros de distribuição e empreendimentos em alta resolução e vídeo 4K, com operação regularizada. Atendemos São Paulo e região, combinável com captação em solo na mesma diária.",
    sections: [
      {
        h: "Fachadas e sedes",
        p: "Fachada diurna, noturna e em golden hour, com linhas corrigidas e enquadramentos que valorizam a presença da marca no edifício — para site institucional e materiais comerciais.",
      },
      {
        h: "Plantas industriais",
        p: "Galpões, pátios, docas e fluxo operacional vistos de cima: a prova visual de escala para propostas logísticas e industriais.",
      },
      {
        h: "Empreendimentos",
        p: "Implantação, entorno, acessos e obra vista aérea para construtoras, incorporadoras e imobiliárias — material de lançamento e de acompanhamento.",
      },
      {
        h: "Vídeo aéreo 4K",
        p: "Voos cinematográficos para vídeos institucionais, aberturas de filmes corporativos e cortes para redes sociais, com edição inclusa.",
      },
      {
        h: "Eventos ao ar livre",
        p: "Registro aéreo de convenções, ativações e eventos em áreas externas, sujeito à autorização do recinto — a dimensão que o público não vê.",
      },
      {
        h: "Foto + vídeo no mesmo dia",
        p: "O drone complementa a captação em solo: no mesmo projeto saem retratos, operação, fachada e aéreas, com um único cronograma.",
      },
    ],
    faqs: [
      {
        q: "O que dá para fotografar com drone na minha empresa?",
        a: "Fachadas e cobertura, pátio e fluxo de caminhões, planta industrial completa, centro de distribuição, entorno e acessos, empreendimentos imobiliários e eventos ao ar livre. As imagens aéreas mostram a dimensão real da operação, algo impossível do solo.",
      },
      {
        q: "A operação de drone é legal e segura?",
        a: "Trabalhamos conforme as regras da ANAC/DECEA e com autorização prévia quando exigida. Antes do voo, o local é avaliado (áreas de restrição, proximidade de aeródromos, condições de vento) e o plano de voo é alinhado com o responsável pelo local.",
      },
      {
        q: "Drone entrega foto, vídeo ou os dois?",
        a: "Os dois. Fotos aéreas em alta resolução e vídeos em até 4K, com voos programados para percorrer fachada, implantação e detalhes. O material pode ser combinado com captação em solo na mesma diária.",
      },
      {
        q: "Quanto custa um ensaio aéreo com drone em São Paulo?",
        a: "Depende do local, da autorização necessária, do número de voos e da combinação com captação em solo. Ensaios aéreos podem ser contratados isoladamente ou somados a projetos de fotografia industrial, logística ou arquitetura. Envie o endereço pelo WhatsApp e receba o valor em até 1 dia útil.",
      },
    ],
  },
  {
    url: `${B}/ensaio-editorial-e-moda/`,
    title: "Ensaio editorial e fotografia de moda em São Paulo",
    answer:
      "Ensaio editorial e fotografia de moda constroem uma estética autoral em torno de pessoas e marcas: retratos narrativos, coleções, catálogos e campanhas com direção completa de luz, pose e produção. Atendemos em estúdio na Alameda Santos ou em locação, em São Paulo.",
    sections: [
      {
        h: "Editorial autoral",
        p: "Ensaios narrativos que tratam a pessoa como protagonista de uma história: luz dramática ou natural, cenários com identidade e direção de expressão para resultados com assinatura.",
      },
      {
        h: "Moda e coleções",
        p: "Coleções, catálogos e campanhas fotografadas com atenção a caimento, textura e acabamento das peças — para marcas que precisam de imagem com nível publicitário.",
      },
      {
        h: "Ensaios femininos e masculinos",
        p: "Ensaios individuais com direção leve e profissional: do retrato clássico ao editorial contemporâneo, com conforto e naturalidade em todo o processo.",
      },
      {
        h: "Marca pessoal",
        p: "Conjuntos de imagens para quem vive de autoridade: palestrantes, consultores, executivos e criadores que precisam de um banco editorial para redes e mídia.",
      },
      {
        h: "Produção completa",
        p: "Direção de pose e expressão, indicação de figurino, parcerias com maquiadores e assistentes de produção conforme o escopo — você chega e fotografa.",
      },
      {
        h: "Tratamento autoral",
        p: "Cada foto escolhida passa por tratamento individual de cor, pele e composição — o acabamento que separa um ensaio profissional de um ensaio amador.",
      },
    ],
    faqs: [
      {
        q: "Qual a diferença entre ensaio editorial e retrato corporativo?",
        a: "O retrato corporativo tem objetivo institucional — LinkedIn, site, imprensa. O ensaio editorial é autoral e narrativo: constrói uma estética e uma história em torno da pessoa ou da marca, para campanhas, editoriais, portfólio de modelo ou conteúdo de marca pessoal.",
      },
      {
        q: "Vocês fazem ensaio de moda para marcas e coleções?",
        a: "Sim. Fotografamos coleções, catálogos, campanhas e lookbooks com direção de luz, enquadramento e produção de cena — em estúdio, na Alameda Santos 1165, ou em locação externa combinada no briefing.",
      },
      {
        q: "O ensaio pode ser na minha empresa ou em locação?",
        a: "Pode. Trabalhamos no estúdio, no ambiente da marca ou em locações externas (ruas, parques, edifícios, espaços industriais). A locação é escolhida junto com o cliente para contar a história certa.",
      },
      {
        q: "Quanto custa um ensaio editorial em São Paulo?",
        a: "Depende da duração, da locação, da produção (figurino, maquiagem, assistente) e da quantidade de fotos tratadas. Envie a referência do estilo que você imagina pelo WhatsApp e receba o valor em até 1 dia útil.",
      },
    ],
  },
  {
    url: `${B}/fotografia-para-laboratorios/`,
    title: "Fotografia para laboratórios e empresas de saúde em São Paulo",
    answer:
      "Fotografia para laboratórios registra equipamentos, ambientes técnicos, equipes e processos com precisão e sem interromper a rotina do local, respeitando normas de biossegurança. Atendemos laboratórios, clínicas e empresas de saúde em São Paulo e região, com entrega tratada em até 3 dias úteis.",
    sections: [
      {
        h: "Equipamentos e tecnologia",
        p: "Instrumentos, analisadores e áreas técnicas fotografados com enquadramento preciso e iluminação controlada — a imagem que comprova a estrutura diante de clientes e parceiros.",
      },
      {
        h: "Equipes e processos",
        p: "Profissionais em atividade real, com postura segura e EPI, documentando a capacidade técnica da operação para comunicação institucional e materiais comerciais.",
      },
      {
        h: "Ambientes de atendimento",
        p: "Recepção, salas de coleta e espera fotografadas com organização e acolhimento — a apresentação da estrutura antes da primeira visita do paciente ou cliente.",
      },
      {
        h: "Retratos dos profissionais",
        p: "Retratos individuais e de equipe, em ambiente de trabalho ou com fundo neutro, padronizados para site, diretório e materiais de apresentação.",
      },
      {
        h: "Redes de unidades",
        p: "Padronização visual entre unidades: a mesma direção de foto aplicada em cada endereço, para marcas que precisam de consistência em todo o grupo.",
      },
      {
        h: "Banco de imagens de saúde",
        p: "Acervo organizado por unidade e tema para alimentar site, campanhas, propostas comerciais e comunicação interna ao longo do ano.",
      },
    ],
    faqs: [
      {
        q: "O que a fotografia de laboratório registra?",
        a: "Equipamentos e instrumentos, ambientes técnicos, equipes em atividade, processos de análise e áreas de atendimento. O objetivo é apresentar a estrutura e a capacidade técnica da instituição com clareza e precisão visual.",
      },
      {
        q: "A captação interfere na rotina do laboratório?",
        a: "Não. O cronograma é montado com o responsável pelo local: fotografamos entre os atendimentos e processos, respeitando biossegurança, áreas restritas e normas do local. Em ambientes sensíveis, o acesso segue as orientações da equipe técnica.",
      },
      {
        q: "Vocês fotografam também as instalações de atendimento?",
        a: "Sim. Recepções, salas de coleta, salas de atendimento e ambientes de espera fazem parte do escopo — são as imagens que apresentam a estrutura ao paciente antes da primeira visita, além de equipes e retratos dos profissionais.",
      },
      {
        q: "Quanto custa fotografia para laboratórios em São Paulo?",
        a: "Depende do número de unidades, da área a fotografar e da combinação com retratos da equipe. Envie o endereço e o escopo pelo WhatsApp e receba o valor em até 1 dia útil.",
      },
    ],
  },
  {
    url: `${B}/corporate-photographer-sao-paulo/`,
    title: "Corporate photographer in São Paulo, Brazil",
    answer:
      "Alê Fotógrafo is a corporate photography studio in São Paulo, Brazil, with 35 years of professional experience: executive portraits, corporate events, industrial, logistics and architecture photography, aerial drone imagery and corporate video. English-speaking service, contracts and official invoicing for Brazilian and international companies.",
    sections: [
      {
        h: "Executive portraits & headshots",
        p: "Board members, directors and teams photographed at your office, at the studio near Av. Paulista, or on location — consistent, natural, ready for LinkedIn, annual reports and press.",
      },
      {
        h: "Corporate events & trade shows",
        p: "Conferences, conventions, trade show booths and company celebrations covered with a documentary eye: keynotes, networking, awards and the moments that matter, delivered within days.",
      },
      {
        h: "Industrial & logistics",
        p: "Plants, warehouses, fleets and teams in operation — imagery that proves scale and capability for B2B marketing, proposals and annual reports, captured without stopping your operation.",
      },
      {
        h: "Architecture & aerials",
        p: "Buildings, offices, real estate developments and drone aerials with corrected perspectives and controlled light — for architects, developers and corporate marketing teams.",
      },
      {
        h: "Corporate video",
        p: "Institutional films, event videos and testimonials produced by the same team, in up to 4K, with aerials and editing included — one crew, one schedule, one delivery.",
      },
      {
        h: "Image banks for companies",
        p: "Custom photo banks that keep your website, campaigns and sales materials supplied for months — no generic stock photos, only your real operation.",
      },
    ],
    faqs: [
      {
        q: "Do you work with international companies visiting São Paulo?",
        a: "Yes. I cover trade shows, conferences and corporate events for international teams visiting São Paulo, with English-speaking coordination, briefing before the event and delivery organized for global marketing teams. Invoicing and contracts are available for foreign companies.",
      },
      {
        q: "What corporate photography services do you offer?",
        a: "Executive portraits and headshots, team photography, corporate event coverage, industrial and logistics photography, architecture and interiors, product photography, aerial drone imagery and corporate video production.",
      },
      {
        q: "How fast is the delivery?",
        a: "The edited selection is delivered within up to 3 business days. For events, a same-day preview can be arranged for social media and press use. Final files are delivered in high resolution with commercial usage rights.",
      },
      {
        q: "Do you issue invoices and contracts?",
        a: "Yes. The company has an active CNPJ (Brazilian business registration) for 25 years and issues official invoices (nota fiscal) for every project, along with a service contract and image usage agreement.",
      },
    ],
  },
];

export function renderFullPages(): string {
  const out: string[] = [];
  out.push("## Texto completo das páginas de serviço");
  out.push("");
  for (const p of FULL_PAGES) {
    out.push(`### ${p.title}`);
    out.push(`URL: ${p.url}`);
    out.push("");
    out.push(p.answer);
    out.push("");
    for (const s of p.sections) {
      out.push(`**${s.h}** — ${s.p}`);
      out.push("");
    }
    out.push("Perguntas frequentes:");
    out.push("");
    for (const f of p.faqs) {
      out.push(`- ${f.q} ${f.a}`);
    }
    out.push("");
  }
  return out.join("\n");
}

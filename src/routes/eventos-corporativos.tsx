import { createFileRoute } from "@tanstack/react-router";
import { buildMeta, SITE_ORIGIN } from "@/lib/seo";
import {
  ServicePage,
  servicePageSchema,
  type ServicePageConfig,
} from "@/components/site/ServicePage";

const TITLE = "Fotos em Eventos Corporativos em SP";
const DESCRIPTION =
  "Registro de pessoas em eventos de empresa em São Paulo: retratos no local, fotos de equipe, palestrantes e homenageados, com direção de pose e prévia no mesmo dia quando prevista no escopo. Orçamento em até 1 dia útil.";

const cfg: ServicePageConfig = {
  path: "/eventos-corporativos/",
  breadcrumb: "Eventos corporativos",
  eyebrow: "Pessoas em eventos",
  subtitle:
    "Retratos feitos no próprio evento, fotos da diretoria e do time completo, palestrantes e homenageados — com direção de pose no meio da programação.",
  h1: "Retratos e fotos de equipe em eventos de empresa",
  /** Bloco de resposta direta: 40–60 palavras, autocontido. */
  answerBlock:
    "Fotografia de evento corporativo é a cobertura de convenções, premiações, palestras e confraternizações de empresa, com retratos de convidados e fotos de equipe durante o evento. É indicada para empresas, agências e organizadores em São Paulo. Dirijo a cobertura, realizada por mim e/ou pela minha equipe conforme o escopo, e entrego a seleção das melhores imagens no mesmo dia quando prevista no escopo.",
  formats: [
    {
      formato: "Cobertura de evento",
      onde: "No local do evento, em São Paulo e região",
      duracao: "Pelo período contratado da cobertura",
      entrega: "Seleção das melhores imagens no mesmo dia, quando prevista no escopo",
    },
    {
      formato: "Retrato individual",
      onde: "Meu estúdio, o seu escritório ou locação externa",
      duracao: "Cerca de 1 hora de captação",
      entrega: "Imagens tratadas em até 1 dia útil",
    },
    {
      formato: "Retratos de equipe ou diretoria",
      onde: "No escritório da empresa, em blocos de horário",
      duracao: "Cerca de 15 minutos por pessoa",
      entrega: "Mesmo padrão visual para todos, em até 1 dia útil",
    },
  ],
  intro: [
    "Em eventos de empresa, o que costuma faltar depois é imagem das pessoas: o retrato do palestrante, a foto da diretoria reunida, o homenageado recebendo o prêmio, o time completo em um único enquadramento. É esse recorte que eu fotografo, com direção de pose no meio do evento.",
    "A cobertura é planejada a partir do roteiro, com os momentos de pessoas definidos antes e prévia de imagens liberada ainda durante ou logo após a realização.",
  ],
  teamSiteNote:
    "Precisa de cobertura completa de congresso, convenção ou vários ambientes ao mesmo tempo, com equipe de fotógrafos? Esse formato é atendido pela equipe Alê Fotógrafo em",
  serviceType: "Fotografia e vídeo de eventos corporativos",
  description: DESCRIPTION,
  blocks: [
    {
      h: "Congressos e convenções",
      p: "Cobertura de palco, plateia, credenciamento, estandes e ativações ao longo de todo o evento.",
    },
    {
      h: "Palestras e painéis",
      p: "Registro de palestrantes em ação, reações do público e detalhes de cenografia e projeção.",
    },
    {
      h: "Premiações e confraternizações",
      p: "Momentos de entrega, homenagens, fotos de grupo e registro descontraído da equipe.",
    },
    {
      h: "Kick-offs e convenções de vendas",
      p: "Imagens de alinhamento, dinâmicas, metas e integração da equipe comercial.",
    },
    {
      h: "Patrocinadores e marcas",
      p: "Registro de marca aplicada no evento, entregável essencial para relatório de contrapartidas.",
    },
    {
      h: "Foto e vídeo na mesma diária",
      p: "Cobertura integrada que reduz o custo total e gera conteúdo curto para redes e anúncios.",
    },
  ],
  paraQuem: [
    "Empresas e departamentos de marketing",
    "Agências e produtoras de eventos",
    "RH e comunicação interna",
    "Associações e entidades setoriais",
    "Patrocinadores e expositores",
    "Palestrantes e organizadores",
  ],
  ondeUsar: [
    "Redes sociais e publicação no mesmo dia",
    "Relatório para patrocinadores e diretoria",
    "Divulgação da próxima edição",
    "Site institucional e comunicação interna",
    "Imprensa e assessoria",
    "Anúncios e conteúdo em vídeo",
  ],
  comoFunciona: [
    {
      h: "1. Briefing rápido",
      p: "Você informa data, local, duração, roteiro e o que é prioridade registrar.",
    },
    {
      h: "2. Planejamento da cobertura",
      p: "Definimos horários, pontos de captação e necessidade de segundo fotógrafo ou vídeo.",
    },
    {
      h: "3. Cobertura no evento",
      p: "Captação discreta, com iluminação adequada ao ambiente e atenção aos momentos-chave.",
    },
    {
      h: "4. Prévia rápida",
      p: "Seleção de imagens liberada no mesmo dia para publicação rápida, quando prevista no escopo.",
    },
    {
      h: "5. Tratamento profissional",
      p: "Ajuste de cor e luz em todas as imagens entregues, com padrão uniforme.",
    },
    {
      h: "6. Entrega digital",
      p: "Galeria online com download em alta resolução e versões otimizadas para web e redes.",
    },
  ],
  gallerySlugs: [
    "fotografo-de-grupos-times-e-equipes",
    "fotografo-de-eventos-corporativos",
    "fotografia-corporativa-em-sao-paulo",
    "fotografo-festa-de-confraternizacao",
    "totem-fotografico-totem-mania",
  ],
  heroSrc:
    "https://292aa00292a014763d1b-96a84504aed2b25fc1239be8d2b61736.ssl.cf1.rackcdn.com/GaleriaImagem/90046/fotografo-de-eventos-corporativos_hinode-293.jpg",
  heroAlt: "Palestrante no palco de evento corporativo em São Paulo",
  caseLinks: [
    {
      to: "/cases/abradilan",
      label: "ABRADILAN",
      desc: "cobertura em vídeo do 7º ao 11º Fórum de Desenvolvimento Empresarial, da 15ª Convenção em Punta Cana e das comemorações de 25 anos.",
    },
  ],
  faqs: [
    {
      q: "Fazem cobertura de eventos corporativos?",
      a: "Sim: congressos, convenções, palestras, premiações, kick-offs, lançamentos e confraternizações, em foto e vídeo.",
    },
    {
      q: "Quanto custa a cobertura de um evento?",
      a: "O valor depende da duração, do número de ambientes, da necessidade de vídeo e de segundo fotógrafo. Envie data, local e horário pelo WhatsApp e receba o orçamento fechado.",
    },
    {
      q: "Atendem fora de São Paulo?",
      a: "Sim. A base é São Paulo, com atendimento em toda a Grande São Paulo e viagens para eventos em outras cidades quando previsto no orçamento.",
    },
    {
      q: "Consigo fotos no mesmo dia?",
      a: "Sim. Uma prévia tratada pode ser liberada durante ou logo após o evento para publicação rápida.",
    },
    {
      q: "Em quanto tempo recebo o material completo?",
      a: "O prazo é definido conforme duração e escopo do evento, informado no orçamento.",
    },
    {
      q: "Como pedir orçamento pelo WhatsApp?",
      a: "Envie a data, o local, o horário de início e fim e se o evento precisa de foto, vídeo ou os dois.",
    },
  ],
  wa: "Olá Alexandre, quero orçamento para cobertura de um evento corporativo em São Paulo.",
  ctaLabel: "Orçar cobertura de evento corporativo",
};

export const Route = createFileRoute("/eventos-corporativos")({
  head: () => ({
    meta: buildMeta({ title: TITLE, description: DESCRIPTION, path: cfg.path }),
    links: [{ rel: "canonical", href: `${SITE_ORIGIN}${cfg.path}` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(servicePageSchema(cfg)) }],
  }),
  component: () => <ServicePage cfg={cfg} />,
});

import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { buildMeta, SITE_ORIGIN } from "@/lib/seo";
import { site } from "@/data/site";
import { waLink } from "@/lib/whatsapp";

const URL_PATH = "/politica-de-privacidade/";
const CANONICAL = `${SITE_ORIGIN}${URL_PATH}`;

const SECTIONS = [
  {
    title: "1. Quem é responsável pelos dados",
    body: `O site ${SITE_ORIGIN.replace("https://", "")} é operado por Alexandre Machado Fotografia, CNPJ ${site.cnpj}, com sede em ${site.address.street}, ${site.address.district}, ${site.address.locality} — ${site.address.region}, CEP ${site.address.postalCode}. Esta política explica, em linguagem direta, como informações são tratadas quando você navega, solicita orçamento ou conversa com a equipe.`,
  },
  {
    title: "2. Quais dados podem ser coletados",
    body: "Ao usar o site, você pode fornecer nome, e-mail, telefone, empresa, data pretendida do serviço e detalhes do briefing em formulários, WhatsApp, e-mail ou concierge. Em navegação, ferramentas de medida podem registrar endereço IP, tipo de dispositivo, navegador, páginas visitadas, origem da visita e interações com botões e formulários.",
  },
  {
    title: "3. Para que usamos essas informações",
    body: "Usamos as informações para responder solicitações, preparar propostas, agendar ensaios e eventos, melhorar o desempenho do site, entender quais conteúdos ajudam os visitantes e proteger a operação contra abuso. Não vendemos dados pessoais nem usamos suas informações para finalidades incompatíveis com o motivo do contato.",
  },
  {
    title: "4. WhatsApp, formulários e concierge",
    body: "Quando você clica em um botão de WhatsApp, a conversa passa a acontecer na plataforma do WhatsApp, sujeita às políticas do provedor. O concierge do site usa as informações digitadas apenas para responder à solicitação e sugerir o próximo passo de orçamento. Mensagens trocadas fora do site são tratadas com confidencialidade comercial.",
  },
  {
    title: "5. Cookies, medição e remarketing",
    body: "O site pode usar cookies e tecnologias semelhantes para funcionamento, segurança, estatísticas de audiência e remarketing. Algumas ferramentas carregam de forma adiada, após interação ou tempo de navegação, para reduzir impacto de performance. Você pode bloquear cookies no navegador; parte da navegação pode mudar, mas o conteúdo principal continua disponível.",
  },
  {
    title: "6. Compartilhamento e operadores",
    body: "Dados podem passar por serviços operacionais que sustentam o site e a comunicação, como hospedagem, formulários, agendamento, analytics, CRM e plataformas de mensageria. Esses fornecedores atuam para viabilizar o serviço contratado, sob limites de acesso e finalidade. Não autorizamos venda ou uso comercial dos seus dados por terceiros.",
  },
  {
    title: "7. Retenção e segurança",
    body: "Conservamos informações pelo tempo necessário para responder solicitações, cumprir obrigações legais, prestar serviços contratados e manter histórico comercial pertinente. Adotamos medidas técnicas e organizacionais razoáveis de proteção, incluindo acesso restrito, comunicação segura e políticas internas de uso responsável.",
  },
  {
    title: "8. Seus direitos na LGPD",
    body: "Nos termos da Lei Geral de Proteção de Dados, você pode solicitar confirmação de tratamento, acesso, correção, anonimização, portabilidade, eliminação de dados desnecessários e informação sobre compartilhamento. Para exercer direitos, fale pelo WhatsApp ou e-mail indicado abaixo. Responderemos dentro do prazo legal e esclareceremos eventuais limitações.",
  },
  {
    title: "9. Imagens, retratos e direitos de uso",
    body: "Fotografias de pessoas, empresas e eventos são produzidas sob escopo, autorização e licença de uso combinados. A existência de uma imagem no site não autoriza download, reprodução ou uso comercial sem permissão. Para solicitar revisão, crédito ou tratamento de imagem publicada, entre em contato com o estúdio.",
  },
  {
    title: "10. Atualização desta política",
    body: "Esta política pode ser atualizada quando houver mudança de ferramentas, funcionalidades ou obrigações legais. A versão vigente fica publicada nesta página, com data de revisão indicada abaixo. Em caso de mudança relevante, buscamos deixar o aviso claro no próprio site.",
  },
] as const;

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    meta: buildMeta({
      title: "Política de Privacidade | Alê Fotógrafo",
      description:
        "Como o site Alê Fotógrafo trata dados pessoais, cookies, WhatsApp, formulários, imagens e direitos previstos na LGPD.",
      path: URL_PATH,
    }),
    links: [{ rel: "canonical", href: CANONICAL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": CANONICAL,
          url: CANONICAL,
          name: "Política de Privacidade | Alê Fotógrafo",
          inLanguage: "pt-BR",
          dateModified: "2026-12-27",
          isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
          about: { "@id": `${SITE_ORIGIN}/#business` },
        }),
      },
    ],
  }),
  component: PoliticaPrivacidadePage,
});

function PoliticaPrivacidadePage() {
  return (
    <>
      <Breadcrumbs
        items={[{ label: "Início", to: "/" }, { label: "Política de Privacidade" }]}
      />
      <section className="border-b border-border">
        <div className="mx-auto max-w-4xl px-5 py-20 md:px-8 md:py-28">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-ember">
            Privacidade e LGPD
          </p>
          <h1 className="font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
            Política de Privacidade
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground md:text-lg">
            Resumo objetivo sobre dados coletados no site, uso de cookies, contato por WhatsApp,
            direitos de imagem e como exercer seus direitos.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-14 md:px-8 md:py-18">
        <div className="rounded-sm border border-border bg-surface p-5 text-sm leading-relaxed text-muted-foreground md:p-6">
          <p>
            <strong className="text-foreground">Última revisão:</strong> 27/12/2026. Esta página é
            a referência oficial do site para privacidade. Se algo não estiver claro, fale com a
            gente antes de enviar dados sensíveis.
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {SECTIONS.map((section) => (
            <article key={section.title} className="border-b border-border pb-8 last:border-0">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                {section.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{section.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-sm border border-ember/30 bg-surface p-6">
          <h2 className="font-display text-2xl font-semibold">Fale sobre privacidade</h2>
          <p className="mt-3 text-muted-foreground">
            Para solicitar acesso, correção, exclusão ou esclarecimento sobre dados e imagens,
            use o canal direto do estúdio.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={waLink("Olá Alexandre, tenho uma dúvida sobre a Política de Privacidade.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-sm bg-ember px-6 py-3 text-sm font-medium text-accent-foreground hover:bg-ember-glow"
            >
              Falar no WhatsApp
            </a>
            <a
              href={`mailto:${site.email}?subject=Pol%C3%ADtica%20de%20Privacidade`}
              className="inline-flex rounded-sm border border-border px-6 py-3 text-sm font-medium hover:bg-background"
            >
              Enviar e-mail
            </a>
            <Link
              to="/contato/"
              className="inline-flex rounded-sm border border-border px-6 py-3 text-sm font-medium hover:bg-background"
            >
              Ir para contato
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

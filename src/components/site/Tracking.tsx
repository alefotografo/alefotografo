const GTM_ID = "GTM-WLQWBP2";

/**
 * Trackeamento de campanhas — Alê Fotógrafo.
 *
 * - Carrega o Google Tag Manager (container "Alefotografo") com a mesma
 *   filosofia do GA4: só na primeira interação do visitante (ou 10 s),
 *   para não pesar na janela inicial de renderização.
 * - Os eventos do funil são empurrados para o dataLayer antes do GTM carregar
 *   (a fila acumula os eventos): 'cta_orcamento_click', 'whatsapp_click',
 *   'telefone_click', 'email_click' e 'form_submit'. Cliques em WhatsApp
 *   também disparam 'Contact' no Pixel do Meta quando disponível.
 *
 * Nota: o ID do Meta Pixel é carregado via GTM (tag base do Pixel), não
 * aqui — centraliza o trackeamento no container.
 */
export function Tracking() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
(function() {
  window.dataLayer = window.dataLayer || [];

  var started = false;
  function startTracking() {
    if (started) return;
    started = true;
    events.forEach(function(ev) { window.removeEventListener(ev, startTracking); });
    // Evento gtm.js: dispara o processamento de início do container (regra "Todas as páginas").
    // Sem esse push, o gtm.js carregado de forma adiada processa gtm.dom/gtm.load,
    // mas nenhuma tag é avaliada/disparada (comportamento confirmado em 21/12/2026).
    window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
    var s = document.createElement('script');
    s.src = 'https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';
    s.async = true;
    document.head.appendChild(s);
  }
  var events = ['pointerdown', 'keydown', 'touchstart', 'wheel', 'scroll'];
  events.forEach(function(ev) {
    window.addEventListener(ev, startTracking, { once: true, passive: true });
  });
  var arm = function() { window.setTimeout(startTracking, 10000); };
  if (document.readyState === 'complete') arm();
  else window.addEventListener('load', arm, { once: true });

  // Cliques delegados no documento cobrem todos os botões/links do site, SPA incluído.
  // Funil padronizado: cta_orcamento_click → whatsapp_click/form_submit.
  function pushEvent(event, payload) {
    window.dataLayer.push(Object.assign({ event: event, page_path: location.pathname }, payload || {}));
  }

  document.addEventListener('click', function(e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var a = t.closest('a[href]');
    if (!a) return;

    var href = a.href || '';
    var path = a.pathname || '';
    var isWhatsapp =
      href.indexOf('wa.me') !== -1 ||
      href.indexOf('api.whatsapp.com') !== -1 ||
      href.indexOf('whatsapp.com') !== -1;
    var isContactForm = path === '/contato' || path === '/contato/';

    // Todo CTA primário de orçamento (WhatsApp ou página de contato) entra no funil.
    if (isWhatsapp) pushEvent('cta_orcamento_click', { link_url: href, cta_location: 'whatsapp' });
    if (isContactForm) pushEvent('cta_orcamento_click', { link_url: href, cta_location: 'contact_form' });

    if (isWhatsapp) {
      pushEvent('whatsapp_click', { link_url: href });
      if (window.fbq) window.fbq('track', 'Contact', { content_name: 'whatsapp_click' });
    } else if (href.indexOf('tel:') === 0) {
      pushEvent('telefone_click', { link_url: href });
    } else if (href.indexOf('mailto:') === 0) {
      pushEvent('email_click', { link_url: href });
    }
  }, true);

  // Envio do formulário de orçamento (antes do preventDefault do React).
  document.addEventListener('submit', function(e) {
    var form = e.target;
    if (!form || !form.getAttribute) return;
    var formId = form.getAttribute('toolname') || form.id || 'formulario';
    if (formId === 'solicitar-orcamento' && form.checkValidity()) {
      pushEvent('form_submit', { form_id: formId, page_path: location.pathname });
    }
  }, true);
})();
        `,
      }}
    />
  );
}

// QA 2026-12-21: deteccao de /contato/ validada no deploy preview.

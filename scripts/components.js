(function () {
  function initHeaderBehavior() {
    var header = document.querySelector('[data-header]');
    if (!header) return;

    function syncScroll() {
      if (window.scrollY > 36) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
    }
    syncScroll();
    window.addEventListener('scroll', syncScroll, { passive: true });

    var toggle = header.querySelector('[data-menu-toggle]');
    var drawer = header.querySelector('[data-mobile-drawer]');
    if (!toggle || !drawer) return;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      drawer.classList.toggle('is-open', open);
    }

    toggle.addEventListener('click', function () {
      var isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setOpen(false); });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
  }

  // Header e footer já vêm no HTML de cada página (scripts/sync-partials.mjs).
  initHeaderBehavior();

  /* ── Analytics (GA4) ──────────────────────────────────────── */
  var GA_ID = '';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  if (GA_ID) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA_ID);
  }
  window.trackEvent = function (name, params) {
    try { gtag('event', name, params || {}); } catch (_) {}
  };

  /* ── Botão flutuante de WhatsApp ──────────────────────────── */
  function injectWhatsAppFloat() {
    if (document.querySelector('.whatsapp-float')) return;
    var a = document.createElement('a');
    a.className = 'whatsapp-float';
    a.href = 'https://wa.me/5567992641136?text=' +
      encodeURIComponent('Olá, vim pelo site da UP e gostaria de falar com a equipe.');
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.setAttribute('aria-label', 'Falar no WhatsApp');
    a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"/></svg>';
    document.body.appendChild(a);

    var hasHeroDock = !!document.querySelector('.hero-dock');
    function syncFloat() {
      if (!hasHeroDock || window.scrollY > 280) a.classList.add('is-visible');
      else a.classList.remove('is-visible');
    }
    syncFloat();
    window.addEventListener('scroll', syncFloat, { passive: true });
  }
  if (document.body) injectWhatsAppFloat();
  else document.addEventListener('DOMContentLoaded', injectWhatsAppFloat);

  /* ── Tracking de cliques ──────────────────────────────────── */
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('a, button');
    if (!t) return;
    if (t.classList.contains('whatsapp-float') || t.classList.contains('btn--whatsapp')) {
      window.trackEvent('whatsapp_click');
    } else if (t.classList.contains('dock-cta') || t.classList.contains('btn--primary') || t.classList.contains('btn--cobalt')) {
      window.trackEvent('cta_click', { texto: (t.textContent || '').trim().slice(0, 60) });
    }
  });
})();

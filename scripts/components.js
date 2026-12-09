(function () {
  var base = document.documentElement.getAttribute('data-base') || '';

  function rewriteRelativeUrls(container, prefix) {
    if (!prefix) return;
    container.querySelectorAll('a[href], img[src]').forEach(function (el) {
      var attr = el.hasAttribute('href') ? 'href' : 'src';
      var val = el.getAttribute(attr);
      if (!val || /^(https?:|mailto:|tel:|#|\/)/.test(val)) return;
      el.setAttribute(attr, prefix + val);
    });
  }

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

  async function inject(id, path, onDone) {
    var el = document.getElementById(id);
    if (!el) return;
    try {
      var res = await fetch(base + path);
      if (!res.ok) return;
      var tpl = document.createElement('template');
      tpl.innerHTML = await res.text();
      rewriteRelativeUrls(tpl.content, base);
      el.replaceWith(tpl.content);
      if (onDone) onDone();
    } catch (_) {}
  }

  inject('site-header', 'partials/header.html', initHeaderBehavior);
  inject('site-footer', 'partials/footer.html');

  // If header is already inline (e.g. fallback), wire it immediately
  if (document.querySelector('[data-header]')) initHeaderBehavior();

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

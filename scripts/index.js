document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';

  // Mesma máscara do CSS (type-set): o texto sobe da própria linha de base.
  const TYPE_SET = reduceMotion
    ? [{ opacity: 0 }, { opacity: 1 }]
    : [
        { transform: 'translateY(140%)', clipPath: 'inset(-20% -6% 120% -6%)' },
        { transform: 'none', clipPath: 'inset(-20% -6% -20% -6%)' }
      ];

  function setType(el, delay) {
    if (!el || !el.animate) return;
    el.getAnimations().forEach((a) => a.cancel());
    el.animate(TYPE_SET, { duration: reduceMotion ? 160 : 340, delay: reduceMotion ? 0 : delay, easing: EASE_OUT, fill: 'backwards' });
  }

  /* ── 1. Interactive Hero Specification Dock ──────────────── */
  const dockData = {
    software: {
      scope: 'ERP, sistemas web e integrações',
      ownership: '100% código-fonte seu',
      href: 'erp-sob-medida.html',
      linkLabel: 'Ver ERP sob medida',
      waText: 'Olá, vim pelo site da UP e gostaria de agendar um diagnóstico gratuito com a UP Software.'
    },
    agro: {
      scope: 'Rastreabilidade e gestão pecuária',
      ownership: 'Plataforma pronta: Fehu',
      href: 'fehu.html',
      linkLabel: 'Conhecer o Fehu',
      waText: 'Olá, vim pelo site da UP e gostaria de agendar uma demonstração da UP Agro (Fehu).'
    },
    ia: {
      scope: 'Assistentes no WhatsApp e automações',
      ownership: 'Métrica definida antes',
      href: 'ia-personalizada.html',
      linkLabel: 'Ver a UP IA',
      waText: 'Olá, vim pelo site da UP e gostaria de agendar um diagnóstico gratuito com a UP IA.'
    }
  };

  const dockTabs = document.querySelectorAll('[data-dock-tab]');
  const elScope = document.querySelector('[data-dock-scope]');
  const elOwnership = document.querySelector('[data-dock-ownership]');
  const elDetail = document.querySelector('[data-dock-detail]');
  const elDetailLabel = document.querySelector('[data-dock-detail-label]');
  const elCta = document.querySelector('[data-dock-cta]');
  const dock = document.querySelector('.hero-dock');
  const indicator = document.querySelector('.hero-dock__indicator');

  function placeIndicator() {
    const active = document.querySelector('[data-dock-tab][aria-selected="true"]');
    if (!indicator || !active) return;
    indicator.style.width = active.offsetWidth + 'px';
    indicator.style.transform = 'translateX(' + active.offsetLeft + 'px)';
  }

  if (dock && indicator && dockTabs.length) {
    placeIndicator();
    void indicator.offsetWidth; // fixa a posição inicial antes de ligar a transição
    dock.classList.add('has-indicator');
    window.addEventListener('resize', placeIndicator);
    if (document.fonts) document.fonts.ready.then(placeIndicator);
  }

  dockTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-dock-tab');
      const spec = dockData[key];
      if (!spec || tab.getAttribute('aria-selected') === 'true') return;

      dockTabs.forEach((t) => t.setAttribute('aria-selected', t === tab ? 'true' : 'false'));
      placeIndicator();
      if (dock) dock.setAttribute('data-front', key);
      if (elScope) elScope.textContent = spec.scope;
      if (elOwnership) elOwnership.textContent = spec.ownership;
      if (elDetail) elDetail.href = spec.href;
      if (elDetailLabel) elDetailLabel.textContent = spec.linkLabel;
      if (elCta) {
        elCta.href = 'https://wa.me/5567992641136?text=' + encodeURIComponent(spec.waText);
      }
      setType(elScope, 0);
      setType(elOwnership, 40);
      setType(elDetail, 80); // link inteiro (rótulo + seta) entra como uma peça
    });
  });

  /* ── 2. Staggered Gallery Navigation (Mobile Scroll + Desktop Staging) ─ */
  const track = document.querySelector('[data-gallery-track]');
  const plates = track ? Array.from(track.querySelectorAll('.gallery-plate')) : [];
  const prevBtn = document.querySelector('[data-gallery-prev]');
  const nextBtn = document.querySelector('[data-gallery-next]');
  const statusEl = document.querySelector('[data-gallery-status]');
  let activeSlide = 0;

  function updateGalleryStatus(index) {
    if (!plates.length) return;
    activeSlide = (index + plates.length) % plates.length;
    plates.forEach((p, idx) => p.classList.toggle('is-active', idx === activeSlide));
    if (statusEl) {
      statusEl.textContent = `${activeSlide + 1} / ${plates.length}`;
    }
    const target = plates[activeSlide];
    if (track && target && window.innerWidth < 900) {
      track.scrollTo({ left: target.offsetLeft - track.offsetLeft, behavior: 'smooth' });
    }
  }

  if (plates.length) plates[0].classList.add('is-active');
  if (prevBtn) prevBtn.addEventListener('click', () => updateGalleryStatus(activeSlide - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => updateGalleryStatus(activeSlide + 1));

  /* ── 3. Solutions Catalog Filter ─────────────────────────── */
  const filterBtns = document.querySelectorAll('[data-filter]');
  const solutionsGrid = document.querySelector('[data-solutions-grid]');
  const solutionCards = document.querySelectorAll('[data-category]');

  // Links "Ver soluções da UP …" nas placas de frente aplicam o filtro correspondente.
  document.querySelectorAll('[data-front-filter]').forEach((link) => {
    link.addEventListener('click', () => {
      const btn = document.querySelector('[data-filter="' + link.getAttribute('data-front-filter') + '"]');
      if (btn) btn.click();
    });
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      if (solutionsGrid) solutionsGrid.classList.toggle('is-filtered', cat !== 'all');
      let shown = 0;
      solutionCards.forEach((card) => {
        const match = cat === 'all' || card.getAttribute('data-category') === cat;
        card.hidden = !match;
        if (match && card.animate) {
          card.getAnimations().forEach((a) => a.cancel());
          card.animate(
            // começa em 0.35 para a grade nunca ficar quase vazia na troca
            reduceMotion
              ? [{ opacity: 0.35 }, { opacity: 1 }]
              : [{ opacity: 0.35, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }],
            { duration: reduceMotion ? 160 : 360, delay: reduceMotion ? 0 : Math.min(shown++ * 50, 150), easing: EASE_OUT, fill: 'backwards' }
          );
        }
      });
    });
  });

  /* ── 4. Progressive Scroll Reveals (Restrained Ease-Out) ─── */
  const revealNodes = document.querySelectorAll('[data-reveal], [data-draw]');
  if (!reduceMotion && 'IntersectionObserver' in window && revealNodes.length) {
    document.documentElement.classList.add('js-reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );
    revealNodes.forEach((el) => io.observe(el));
  }
});

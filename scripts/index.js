document.addEventListener('DOMContentLoaded', () => {
  /* ── 1. Interactive Hero Specification Dock ──────────────── */
  const dockData = {
    erp: {
      scope: 'Vendas, estoque, financeiro e NF-e',
      ownership: '100% código-fonte seu',
      href: 'erp-sob-medida.html',
      linkLabel: 'Ver ERP sob medida',
      waText: 'Olá, vim pelo site da UP e gostaria de agendar um diagnóstico gratuito para ERP sob medida.'
    },
    software: {
      scope: 'Sistemas prontos ou sob medida',
      ownership: '100% seu no sob medida',
      href: 'desenvolvimento-software.html',
      linkLabel: 'Ver Desenvolvimento de Software',
      waText: 'Olá, vim pelo site da UP e gostaria de agendar um diagnóstico gratuito para desenvolvimento de software sob medida.'
    },
    ia: {
      scope: 'Modelos treinados nos seus dados',
      ownership: 'Métrica definida antes',
      href: 'ia-personalizada.html',
      linkLabel: 'Ver IA Personalizada',
      waText: 'Olá, vim pelo site da UP e gostaria de agendar um diagnóstico gratuito para IA personalizada.'
    },
    consultoria: {
      scope: 'Auditoria técnica e plano de ROI',
      ownership: 'Relatório + execução',
      href: 'consultoria-ti.html',
      linkLabel: 'Ver Consultoria em TI',
      waText: 'Olá, vim pelo site da UP e gostaria de agendar um diagnóstico gratuito para consultoria em TI.'
    }
  };

  const dockTabs = document.querySelectorAll('[data-dock-tab]');
  const elScope = document.querySelector('[data-dock-scope]');
  const elOwnership = document.querySelector('[data-dock-ownership]');
  const elDetail = document.querySelector('[data-dock-detail]');
  const elDetailLabel = document.querySelector('[data-dock-detail-label]');
  const elCta = document.querySelector('[data-dock-cta]');

  dockTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-dock-tab');
      const spec = dockData[key];
      if (!spec) return;

      dockTabs.forEach((t) => t.setAttribute('aria-selected', t === tab ? 'true' : 'false'));
      if (elScope) elScope.textContent = spec.scope;
      if (elOwnership) elOwnership.textContent = spec.ownership;
      if (elDetail) elDetail.href = spec.href;
      if (elDetailLabel) elDetailLabel.textContent = spec.linkLabel;
      if (elCta) {
        elCta.href = 'https://wa.me/5567992641136?text=' + encodeURIComponent(spec.waText);
      }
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

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      if (solutionsGrid) solutionsGrid.classList.toggle('is-filtered', cat !== 'all');
      solutionCards.forEach((card) => {
        const match = cat === 'all' || card.getAttribute('data-category') === cat;
        card.hidden = !match;
      });
    });
  });

  /* ── 4. Progressive Scroll Reveals (Restrained Ease-Out) ─── */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealNodes = document.querySelectorAll('[data-reveal]');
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

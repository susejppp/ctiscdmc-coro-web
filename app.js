/* ==========================================================================
   C.T.I.S.C.D.M.C · Mobile-First Architectural Monograph Logic
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- 1. Scroll Progress, Navbar Glass & Parallax ---------- */
  const scrollProgress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const heroBgImg = document.getElementById('heroBgImg');
  const navLinks = document.getElementById('navLinks');
  const navToggle = document.getElementById('navToggle');

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;
    if (navbar) navbar.classList.toggle('is-scrolled', scrollTop > 32);

    if (heroBgImg && window.innerWidth > 820 && scrollTop < window.innerHeight * 1.2) {
      heroBgImg.style.transform = `scale(1.06) translateY(${scrollTop * 0.13}px)`;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- 2. Reveal Observer + Anchor-Jump Safety + Scroll-Spy ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const navSectionLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const dockItems = Array.from(document.querySelectorAll('.mobile-dock [data-dock-target]'));
  const observedSections = navSectionLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  function revealAboveOrInView() {
    const triggerY = window.innerHeight + 90;
    revealEls.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) el.classList.add('is-visible');
      }
    });
  }

  function updateScrollSpy() {
    const scrollPos = window.scrollY + 140;
    let activeId = '';
    observedSections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) activeId = sec.id;
    });
    navSectionLinks.forEach((a) => {
      a.classList.toggle('is-active', a.getAttribute('href').slice(1) === activeId);
    });
    dockItems.forEach((d) => {
      d.classList.toggle('is-active', d.dataset.dockTarget === activeId);
    });
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -15px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  window.addEventListener('scroll', () => {
    revealAboveOrInView();
    updateScrollSpy();
  }, { passive: true });
  window.addEventListener('hashchange', () => {
    setTimeout(() => {
      revealAboveOrInView();
      updateScrollSpy();
    }, 60);
  });
  revealAboveOrInView();
  updateScrollSpy();

  /* ---------- 2b. Central Render Video Player ---------- */
  const centralVideo = document.getElementById('centralVideo');
  const videoPlayCover = document.getElementById('videoPlayCover');
  const videoStatusPill = document.getElementById('videoStatusPill');

  if (videoPlayCover && centralVideo) {
    videoPlayCover.addEventListener('click', () => {
      centralVideo.controls = true;
      videoPlayCover.classList.add('is-hidden');
      centralVideo.play().catch(() => {});
    });

    centralVideo.addEventListener('play', () => {
      centralVideo.controls = true;
      videoPlayCover.classList.add('is-hidden');
      if (videoStatusPill) videoStatusPill.textContent = 'REPRODUCIENDO';
    });

    centralVideo.addEventListener('pause', () => {
      if (videoStatusPill && !centralVideo.ended) videoStatusPill.textContent = 'PAUSADO';
    });

    centralVideo.addEventListener('ended', () => {
      videoPlayCover.classList.remove('is-hidden');
      if (videoStatusPill) videoStatusPill.textContent = 'VER DE NUEVO';
    });
  }

  /* ---------- 3. Master Plan Scale Switcher (ONLY 1:1000 & 1:500) ---------- */
  const planData = {
    tecnico1000: {
      img: 'assets/img/plan-tecnico-1000.jpg',
      plateTitle: 'PLANTA DE CONJUNTO URBANO · PROPUESTA GENERAL · ESCALA 1:1000',
      scale: 'ESC. 1 : 1000',
      caption: 'Planta técnica de intervención mostrando la estructura vial jerarquizada, el sistema de áreas verdes continuas, las manzanas de borde recalificadas y la inserción directa del complejo frente a la Av. Los Médanos.'
    },
    conjunto500: {
      img: 'assets/img/plan-conjunto-500.jpg',
      plateTitle: 'CONJUNTO ARQUITECTÓNICO Y PLAZA CENTRAL · ESCALA 1:500',
      scale: 'ESC. 1 : 500',
      caption: 'Acercamiento a escala 1:500 del Complejo Turístico y de Intercambio Socio-Cultural: dos alas orgánicas que enmarcan la plaza circular con fuente central, senderos peatonales paisajísticos y estacionamiento integrado.'
    }
  };

  const planActiveImg = document.getElementById('planActiveImg');
  const planPlateTitle = document.getElementById('planPlateTitle');
  const planScalePill = document.getElementById('planScalePill');
  const planCaption = document.getElementById('planCaption');
  const planExpandBtn = document.getElementById('planExpandBtn');
  const planViewport = document.getElementById('planViewport');
  let currentPlanKey = 'tecnico1000';

  function switchPlanTab(key) {
    const item = planData[key];
    if (!item || !planActiveImg) return;
    currentPlanKey = key;
    document.querySelectorAll('[data-plan-tab]').forEach((btn) => {
      const active = btn.dataset.planTab === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    planActiveImg.style.opacity = '0.2';
    setTimeout(() => {
      planActiveImg.src = item.img;
      planActiveImg.alt = item.plateTitle;
      planActiveImg.style.opacity = '1';
    }, 130);
    planPlateTitle.textContent = item.plateTitle;
    planScalePill.textContent = item.scale;
    planCaption.textContent = item.caption;
  }

  document.querySelectorAll('[data-plan-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchPlanTab(btn.dataset.planTab));
  });

  function openCurrentPlanLightbox() {
    const item = planData[currentPlanKey];
    openSingleLightbox(item.img, item.plateTitle, item.scale);
  }
  if (planExpandBtn) planExpandBtn.addEventListener('click', openCurrentPlanLightbox);
  if (planViewport) planViewport.addEventListener('click', openCurrentPlanLightbox);

  /* ---------- 4. Fullscreen Lightbox (STRICT SINGLE MODE vs GALLERY MODE) ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxMeta = document.getElementById('lightboxMeta');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxHint = document.getElementById('lightboxHint');
  const lightboxScroller = document.getElementById('lightboxScroller');
  const lightboxStage = document.getElementById('lightboxStage');
  const lbCloseBtn = document.getElementById('lbCloseBtn');
  const lbZoomBtn = document.getElementById('lbZoomBtn');
  const lbPrevBtn = document.getElementById('lbPrevBtn');
  const lbNextBtn = document.getElementById('lbNextBtn');

  // ONLY the 8 gallery renders belong to navigable gallery mode
  const galleryItems = Array.from(document.querySelectorAll('[data-gallery-src]')).map((el) => ({
    src: el.getAttribute('data-gallery-src'),
    title: el.getAttribute('data-gallery-title') || '',
    meta: el.getAttribute('data-gallery-meta') || ''
  }));

  let activeMode = 'single'; // 'single' (Poster / Map / Plan) or 'gallery' (8 Renders)
  let currentGalleryIndex = -1;

  function setZoom(zoomed) {
    if (!lightboxScroller || !lbZoomBtn) return;
    lightboxScroller.classList.toggle('is-zoomed', zoomed);
    lbZoomBtn.classList.toggle('is-active', zoomed);
    lbZoomBtn.textContent = zoomed ? 'Ajustar 1x' : 'Zoom 2x';
  }

  function showLightboxView(src, title, meta, isGallery, index) {
    if (!lightbox || !lightboxImg) return;
    activeMode = isGallery ? 'gallery' : 'single';
    currentGalleryIndex = isGallery ? index : -1;

    lightboxImg.src = src;
    lightboxImg.alt = title;
    lightboxTitle.textContent = title;
    lightboxMeta.textContent = meta || 'C.T.I.S.C.D.M.C · ARCHIVO GRÁFICO';
    setZoom(false);

    if (lbPrevBtn) lbPrevBtn.style.display = isGallery ? 'flex' : 'none';
    if (lbNextBtn) lbNextBtn.style.display = isGallery ? 'flex' : 'none';
    if (lightboxCounter) {
      lightboxCounter.textContent = isGallery ? `${index + 1} / ${galleryItems.length}` : '';
    }
    if (lightboxHint) {
      lightboxHint.textContent = isGallery
        ? 'Desliza ← → para cambiar de render · Toca la imagen para Zoom 2x'
        : 'Toca la imagen o usa el botón Zoom 2x para inspeccionar detalles';
    }

    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function openSingleLightbox(src, title, meta) {
    showLightboxView(src, title, meta, false, -1);
  }

  function openGalleryLightbox(index) {
    const item = galleryItems[index];
    if (!item) return;
    showLightboxView(item.src, item.title, item.meta, true, index);
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setZoom(false);
  }

  function stepGallery(delta) {
    if (activeMode !== 'gallery' || galleryItems.length < 2) return;
    const nextIdx = (currentGalleryIndex + delta + galleryItems.length) % galleryItems.length;
    openGalleryLightbox(nextIdx);
  }

  // Bind single-view triggers (Poster, Map) — strictly shows ONLY that image, zero arrows!
  document.querySelectorAll('[data-single-lightbox-src]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openSingleLightbox(
        trigger.getAttribute('data-single-lightbox-src'),
        trigger.getAttribute('data-single-lightbox-title') || '',
        trigger.getAttribute('data-single-lightbox-meta') || ''
      );
    });
  });

  // Bind gallery render cards (navigable among the 8 renders only)
  document.querySelectorAll('[data-gallery-src]').forEach((card, idx) => {
    card.addEventListener('click', () => openGalleryLightbox(idx));
  });

  if (lbCloseBtn) lbCloseBtn.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lbZoomBtn) {
    lbZoomBtn.addEventListener('click', () => {
      const isZoomed = lightboxScroller && lightboxScroller.classList.contains('is-zoomed');
      setZoom(!isZoomed);
    });
  }
  if (lightboxImg) {
    lightboxImg.addEventListener('click', () => {
      const isZoomed = lightboxScroller && lightboxScroller.classList.contains('is-zoomed');
      setZoom(!isZoomed);
    });
  }
  if (lbPrevBtn) lbPrevBtn.addEventListener('click', () => stepGallery(-1));
  if (lbNextBtn) lbNextBtn.addEventListener('click', () => stepGallery(1));

  // Touch Swipe Support (only active in Gallery mode, never on Poster!)
  let touchStartX = 0;
  let touchStartY = 0;
  if (lightboxStage) {
    lightboxStage.addEventListener('touchstart', (e) => {
      if (activeMode !== 'gallery' || (lightboxScroller && lightboxScroller.classList.contains('is-zoomed'))) return;
      const t = e.changedTouches[0];
      touchStartX = t.clientX;
      touchStartY = t.clientY;
    }, { passive: true });

    lightboxStage.addEventListener('touchend', (e) => {
      if (activeMode !== 'gallery' || (lightboxScroller && lightboxScroller.classList.contains('is-zoomed'))) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        stepGallery(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (activeMode === 'gallery' && e.key === 'ArrowLeft') stepGallery(-1);
    if (activeMode === 'gallery' && e.key === 'ArrowRight') stepGallery(1);
  });
})();

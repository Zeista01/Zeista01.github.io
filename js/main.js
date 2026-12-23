import { BIBTEX_GEOSHIELD, GEOSHIELD_RESULTS, VBOC_DECK_SLIDES, PROJECT_DOSSIERS } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. Theme Switcher (Obsidian Dark Default + Gallery Ivory Light + Dynamic Sun/Moon)
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('aks-theme-v3');
  let currentTheme = savedTheme || 'dark';

  const SUN_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"></path></svg>`;
  const MOON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;

  const applyTheme = (theme) => {
    currentTheme = theme;
    root.setAttribute('data-theme', theme);
    if (themeBtn) {
      themeBtn.innerHTML = theme === 'dark' ? SUN_SVG : MOON_SVG;
      themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      themeBtn.setAttribute('title', theme === 'dark' ? 'Switch to Gallery Ivory (Light)' : 'Switch to Obsidian (Dark)');
    }
  };
  applyTheme(currentTheme);

  themeBtn?.addEventListener('click', () => {
    const next = currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('aks-theme-v3', next);
    applyTheme(next);
  });

  /* ------------------------------------------------------------------------
     2. Hero 4-Plate Live Motion Showcase Controller
     ------------------------------------------------------------------------ */
  const heroPlates = Array.from(document.querySelectorAll('.hero-plate'));
  const stageButtons = Array.from(document.querySelectorAll('.stage-btn'));
  const heroStage = document.querySelector('.hero-stage');
  let activePlate = 0;
  let stageTimer = null;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const setHeroPlate = (idx) => {
    activePlate = idx;
    heroPlates.forEach((plate, i) => {
      const active = i === idx;
      plate.classList.toggle('is-active', active);
      plate.querySelectorAll('video').forEach((v) => {
        if (active && !reducedMotion) v.play().catch(() => {});
        else v.pause();
      });
    });
    stageButtons.forEach((btn, i) => {
      btn.classList.toggle('is-active', i === idx);
      btn.setAttribute('aria-selected', String(i === idx));
    });
  };

  stageButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      setHeroPlate(idx);
      stopStageAuto();
    });
  });

  const startStageAuto = () => {
    if (reducedMotion || stageTimer) return;
    stageTimer = setInterval(() => {
      setHeroPlate((activePlate + 1) % heroPlates.length);
    }, 6800);
  };

  const stopStageAuto = () => {
    if (stageTimer) {
      clearInterval(stageTimer);
      stageTimer = null;
    }
  };

  heroStage?.addEventListener('mouseenter', stopStageAuto);
  heroStage?.addEventListener('mouseleave', startStageAuto);
  if (heroPlates.length) {
    setHeroPlate(0);
    startStageAuto();
  }

  /* ------------------------------------------------------------------------
     3. Smart Viewport Video Playback
     ------------------------------------------------------------------------ */
  if (!reducedMotion) {
    const vidObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const vid = entry.target;
          if (vid.closest('.hero-plate') && !vid.closest('.hero-plate.is-active')) {
            vid.pause();
            return;
          }
          if (entry.isIntersecting) vid.play().catch(() => {});
          else vid.pause();
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('video[data-autoloop]').forEach((v) => vidObserver.observe(v));
  }

  /* ------------------------------------------------------------------------
     4. Mobile Drawer (Morphing = ↔ × Icon) & Deterministic Scrollspy
     ------------------------------------------------------------------------ */
  const menuBtn = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const MENU_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M4 8h16M4 16h16"></path></svg>`;
  const CLOSE_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"></path></svg>`;

  const setDrawerState = (open) => {
    if (!drawer || !menuBtn) return;
    drawer.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuBtn.innerHTML = open ? CLOSE_SVG : MENU_SVG;
    document.body.classList.toggle('modal-open', open);
  };

  menuBtn?.addEventListener('click', () => {
    setDrawerState(!drawer.classList.contains('is-open'));
  });

  drawer?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => setDrawerState(false));
  });

  // Deterministic Scrollspy — Clears Active Pill Cleanly at Top/Hero (Fixes P0 #4!)
  const navLinks = Array.from(document.querySelectorAll('.nav-pill__link'));
  const navSections = navLinks
    .map((link) => ({ link, el: document.querySelector(link.getAttribute('href')) }))
    .filter((item) => item.el);

  const updateScrollspy = () => {
    if (!navSections.length) return;
    const scrollY = window.scrollY;
    const firstTop = navSections[0].el.offsetTop;

    if (scrollY < firstTop - 190) {
      navLinks.forEach((l) => l.classList.remove('is-active'));
      return;
    }

    let current = navSections[0].link;
    const probe = scrollY + 210;
    for (const item of navSections) {
      if (item.el.offsetTop <= probe) current = item.link;
    }
    // If scrolled right to page bottom, activate Contact
    if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40) {
      current = navSections[navSections.length - 1].link;
    }
    navLinks.forEach((l) => l.classList.toggle('is-active', l === current));
  };

  let spyTicking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!spyTicking) {
        spyTicking = true;
        requestAnimationFrame(() => {
          updateScrollspy();
          spyTicking = false;
        });
      }
    },
    { passive: true }
  );
  updateScrollspy();

  /* ------------------------------------------------------------------------
     5. Publication 4-Mode Scientific Exhibit + Architecture Vector Switcher + BibTeX
     ------------------------------------------------------------------------ */
  const exhibitTabs = Array.from(document.querySelectorAll('[data-exhibit-tab]'));
  const exhibitPanels = Array.from(document.querySelectorAll('[data-exhibit-panel]'));

  exhibitTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.exhibitTab;
      exhibitTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      exhibitPanels.forEach((p) => {
        p.classList.toggle('is-active', p.dataset.exhibitPanel === target);
      });
    });
  });

  // Scoped multi-tab exhibits for Ongoing Research monographs (Co-Design & VBOC)
  document.querySelectorAll('[data-scoped-exhibit]').forEach((container) => {
    const tabs = Array.from(container.querySelectorAll('[data-scoped-tab]'));
    const panels = Array.from(container.querySelectorAll('[data-scoped-panel]'));
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.scopedTab;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        panels.forEach((p) => {
          const active = p.dataset.scopedPanel === target;
          p.classList.toggle('is-active', active);
          p.querySelectorAll('video').forEach((v) => {
            if (active && !reducedMotion) v.play().catch(() => {});
            else v.pause();
          });
        });
      });
    });
  });

  const gsResultBtns = Array.from(document.querySelectorAll('[data-gs-result-key]'));
  const gsResultPlate = document.getElementById('gs-result-plate');
  const gsResultImg = document.getElementById('gs-result-img');
  const gsResultTitle = document.getElementById('gs-result-title');
  const gsResultCap = document.getElementById('gs-result-cap');

  gsResultBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const spec = GEOSHIELD_RESULTS[btn.dataset.gsResultKey];
      if (!spec || !gsResultImg) return;
      gsResultBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      gsResultImg.src = spec.src;
      gsResultImg.alt = spec.alt;
      if (gsResultTitle) gsResultTitle.textContent = spec.title;
      if (gsResultCap) gsResultCap.textContent = spec.caption;
      if (gsResultPlate) {
        gsResultPlate.dataset.zoomSrc = spec.src;
        gsResultPlate.dataset.zoomTitle = spec.zoomTitle || spec.title;
      }
    });
  });

  const bibBtn = document.getElementById('copy-bibtex-btn');
  bibBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(BIBTEX_GEOSHIELD);
      const orig = bibBtn.textContent;
      bibBtn.textContent = 'BibTeX Copied ✓';
      setTimeout(() => { bibBtn.textContent = orig; }, 2200);
    } catch {
      bibBtn.textContent = 'Copy Failed';
    }
  });

  /* ------------------------------------------------------------------------
     6. Full-Screen High-Resolution Archival Plate & IROS '26 Poster Lightbox
     ------------------------------------------------------------------------ */
  const posterModal = document.getElementById('poster-lightbox');
  const posterImg = document.getElementById('poster-lightbox-img');
  const posterTitleEl = document.getElementById('poster-lightbox-title');
  const posterDownloadEl = document.getElementById('poster-lightbox-download');
  const posterZoomBtn = document.getElementById('poster-zoom-toggle');
  const posterCloseBtn = document.getElementById('poster-lightbox-close');
  let posterTrigger = null;

  const openPlateLightbox = ({ src, alt, title, downloadHref = '', downloadLabel = '' }, trigger) => {
    if (!posterModal || !posterImg) return;
    posterTrigger = trigger || document.activeElement;
    posterImg.src = src;
    posterImg.alt = alt || title || 'Full-resolution research figure';
    posterImg.classList.remove('is-zoomed');
    if (posterTitleEl) posterTitleEl.textContent = title || 'High-Resolution Research Plate';
    if (posterDownloadEl) {
      if (downloadHref) {
        posterDownloadEl.href = downloadHref;
        posterDownloadEl.textContent = downloadLabel || 'Download Vector PDF ↗';
        posterDownloadEl.hidden = false;
      } else {
        posterDownloadEl.hidden = true;
      }
    }
    if (posterZoomBtn) posterZoomBtn.textContent = 'Zoom 165%';
    posterModal.classList.add('is-open');
    posterModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    posterCloseBtn?.focus();
  };

  const openPosterLightbox = (trigger) => {
    openPlateLightbox(
      {
        src: 'media/img/geoshield_poster.png',
        alt: 'Full-resolution IEEE IROS 2026 AIM-Ctrl workshop poster for GeoShield-LfD',
        title: 'GeoShield-LfD · IEEE IROS 2026 AIM-Ctrl Workshop Poster (2807×1984 · Scannable QR)',
        downloadHref: 'papers/GeoShield-LfD_AIM-Ctrl_poster.pdf',
        downloadLabel: 'Download Vector PDF ↗'
      },
      trigger
    );
  };

  const closePosterLightbox = () => {
    if (!posterModal) return;
    posterModal.classList.remove('is-open');
    posterModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (posterTrigger && typeof posterTrigger.focus === 'function') posterTrigger.focus();
  };

  const togglePosterZoom = () => {
    if (!posterImg) return;
    const zoomed = posterImg.classList.toggle('is-zoomed');
    if (posterZoomBtn) posterZoomBtn.textContent = zoomed ? 'Fit to Screen' : 'Zoom 165%';
  };

  document.querySelectorAll('[data-open-poster]').forEach((el) => {
    el.addEventListener('click', () => openPosterLightbox(el));
  });

  document.querySelectorAll('[data-zoom-plate]').forEach((el) => {
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
    if (!el.hasAttribute('role')) el.setAttribute('role', 'button');
    const launchZoom = () => {
      const img = el.querySelector('img');
      const src = el.dataset.zoomSrc || img?.getAttribute('src');
      if (!src) return;
      openPlateLightbox(
        {
          src,
          alt: img?.getAttribute('alt') || '',
          title: el.dataset.zoomTitle || img?.getAttribute('alt') || 'High-Resolution Research Plate'
        },
        el
      );
    };
    el.addEventListener('click', launchZoom);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        launchZoom();
      }
    });
  });

  posterZoomBtn?.addEventListener('click', togglePosterZoom);
  posterImg?.addEventListener('click', togglePosterZoom);
  posterCloseBtn?.addEventListener('click', closePosterLightbox);
  posterModal?.addEventListener('click', (e) => {
    if (e.target === posterModal) closePosterLightbox();
  });

  /* ------------------------------------------------------------------------
     6b. VBOC Interactive 2.5K Keynote Deck & Architecture Plate Switcher
     ------------------------------------------------------------------------ */
  const vbocDeckRoot = document.querySelector('[data-vboc-deck]');
  if (vbocDeckRoot && VBOC_DECK_SLIDES.length) {
    const deckBtns = Array.from(vbocDeckRoot.querySelectorAll('[data-vboc-slide]'));
    const deckImg = document.getElementById('vboc-deck-img');
    const deckTitle = document.getElementById('vboc-deck-title');
    const deckCap = document.getElementById('vboc-deck-cap');
    const deckCounter = document.getElementById('vboc-deck-counter');
    const deckPrev = document.getElementById('vboc-deck-prev');
    const deckNext = document.getElementById('vboc-deck-next');
    const deckStage = document.getElementById('vboc-deck-stage');
    const deckZoom = document.getElementById('vboc-deck-zoom');
    let slideIdx = 0;

    const setVbocSlide = (idx) => {
      slideIdx = (idx + VBOC_DECK_SLIDES.length) % VBOC_DECK_SLIDES.length;
      const slide = VBOC_DECK_SLIDES[slideIdx];
      if (deckImg) {
        deckImg.src = slide.src;
        deckImg.alt = slide.alt;
      }
      if (deckTitle) deckTitle.textContent = slide.title;
      if (deckCap) deckCap.textContent = slide.caption;
      if (deckCounter) {
        deckCounter.textContent = `${String(slideIdx + 1).padStart(2, '0')} / ${String(VBOC_DECK_SLIDES.length).padStart(2, '0')}`;
      }
      deckBtns.forEach((b, i) => {
        const active = i === slideIdx;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
    };

    deckBtns.forEach((b) => {
      b.addEventListener('click', () => setVbocSlide(Number(b.dataset.vbocSlide || 0)));
    });
    deckPrev?.addEventListener('click', () => setVbocSlide(slideIdx - 1));
    deckNext?.addEventListener('click', () => setVbocSlide(slideIdx + 1));

    const openCurrentSlideZoom = (trigger) => {
      const slide = VBOC_DECK_SLIDES[slideIdx];
      if (!slide) return;
      openPlateLightbox({ src: slide.src, alt: slide.alt, title: `${slide.title} (2560×1440)` }, trigger);
    };
    deckStage?.addEventListener('click', () => openCurrentSlideZoom(deckStage));
    deckStage?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCurrentSlideZoom(deckStage);
      }
    });
    deckZoom?.addEventListener('click', () => openCurrentSlideZoom(deckZoom));
    setVbocSlide(0);
  }

  /* ------------------------------------------------------------------------
     7. Work Domain Filter Tabs (Scoped strictly to core Selected Work list)
     ------------------------------------------------------------------------ */
  const filterTabs = Array.from(document.querySelectorAll('[data-work-filter]'));
  const spreads = Array.from(document.querySelectorAll('.work-list .work-spread'));
  const workCount = document.getElementById('work-count');

  filterTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.workFilter;
      filterTabs.forEach((b) => b.classList.toggle('is-active', b === btn));

      let count = 0;
      spreads.forEach((s) => {
        const cats = (s.dataset.category || '').split(' ');
        const show = filter === 'all' || cats.includes(filter);
        s.classList.toggle('is-hidden', !show);
        if (show) {
          s.classList.add('is-visible');
          count++;
        }
      });

      if (workCount) {
        workCount.textContent = `${String(count).padStart(2, '0')} / ${String(spreads.length).padStart(2, '0')} verified projects`;
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. Technical Dossier Modal
     ------------------------------------------------------------------------ */
  const backdrop = document.getElementById('dossier-modal');
  const closeBtn = document.getElementById('dossier-close');
  const dKicker = document.getElementById('dossier-kicker');
  const dTitle = document.getElementById('dossier-title');
  const dSubtitle = document.getElementById('dossier-subtitle');
  const dStage = document.getElementById('dossier-stage');
  const dCaption = document.getElementById('dossier-caption');
  const dCounter = document.getElementById('dossier-counter');
  const dThumbs = document.getElementById('dossier-thumbs');
  const dKpis = document.getElementById('dossier-kpis');
  const dOverview = document.getElementById('dossier-overview');
  const dHighlights = document.getElementById('dossier-highlights');
  const dFormulaWrap = document.getElementById('dossier-formula-wrap');
  const dFormula = document.getElementById('dossier-formula');
  const dBenchWrap = document.getElementById('dossier-bench-wrap');
  const dBenchTitle = document.getElementById('dossier-bench-title');
  const dBenchTable = document.getElementById('dossier-bench-table');
  const dStack = document.getElementById('dossier-stack');
  const dActions = document.getElementById('dossier-actions');

  let activeDossier = null;
  let activeMediaIdx = 0;
  let lastTrigger = null;

  const renderDossierMedia = (idx) => {
    if (!activeDossier) return;
    const item = activeDossier.media[idx];
    if (!item) return;
    activeMediaIdx = idx;

    dStage.innerHTML = '';
    dStage.classList.toggle('dossier__stage--plate', Boolean(item.plate));

    if (item.type === 'video') {
      const vid = document.createElement('video');
      vid.src = item.src;
      if (item.poster) vid.poster = item.poster;
      vid.muted = true;
      vid.loop = true;
      vid.controls = true;
      vid.playsInline = true;
      vid.autoplay = !reducedMotion;
      dStage.appendChild(vid);
      if (!reducedMotion) vid.play().catch(() => {});
    } else {
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.caption;
      dStage.appendChild(img);
    }

    dCaption.textContent = item.caption;
    dCounter.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(activeDossier.media.length).padStart(2, '0')}`;
    dThumbs.querySelectorAll('.dossier-tab').forEach((b, i) => b.classList.toggle('is-active', i === idx));
  };

  const openDossier = (id, trigger) => {
    const data = PROJECT_DOSSIERS[id];
    if (!data || !backdrop) return;
    activeDossier = data;
    lastTrigger = trigger || document.activeElement;

    dKicker.textContent = data.kicker;
    dTitle.textContent = data.title;
    dSubtitle.textContent = data.subtitle;

    dKpis.innerHTML = data.kpis
      .map(
        (k) => `
        <div class="dossier__kpi">
          <div class="dossier__kpi-val">${k.value}</div>
          <span class="dossier__kpi-lbl">${k.label}</span>
        </div>`
      )
      .join('');

    dThumbs.innerHTML = '';
    data.media.forEach((m, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `dossier-tab${i === 0 ? ' is-active' : ''}`;
      btn.textContent = m.label;
      btn.addEventListener('click', () => renderDossierMedia(i));
      dThumbs.appendChild(btn);
    });
    renderDossierMedia(0);

    dOverview.textContent = data.overview;
    dHighlights.innerHTML = data.highlights.map((h) => `<li>${h}</li>`).join('');

    if (data.formula) {
      dFormulaWrap.hidden = false;
      dFormula.textContent = data.formula;
    } else {
      dFormulaWrap.hidden = true;
    }

    if (data.benchmarkRows && data.benchmarkRows.length) {
      dBenchWrap.hidden = false;
      dBenchTitle.textContent = data.benchmarkTitle || 'Verified Benchmarks';
      const th = `<thead><tr>${data.benchmarkHeaders.map((h) => `<th>${h}</th>`).join('')}</tr></thead>`;
      const tb = `<tbody>${data.benchmarkRows
        .map((r) => `<tr class="${r.highlight ? 'is-highlight' : ''}">${r.cells.map((c) => `<td>${c}</td>`).join('')}</tr>`)
        .join('')}</tbody>`;
      dBenchTable.innerHTML = th + tb;
    } else {
      dBenchWrap.hidden = true;
    }

    dStack.innerHTML = data.stack.map((s) => `<span class="tag">${s}</span>`).join('');
    dActions.innerHTML = data.links
      .map((l) => `<a class="btn ${l.primary ? 'btn--solid' : 'btn--line'} btn--sm" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} ↗</a>`)
      .join('');

    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    closeBtn?.focus();
  };

  const closeDossier = () => {
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    dStage.innerHTML = '';
    activeDossier = null;
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
  };

  document.querySelectorAll('[data-open-dossier]').forEach((btn) => {
    btn.addEventListener('click', () => openDossier(btn.dataset.openDossier, btn));
  });

  closeBtn?.addEventListener('click', closeDossier);
  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) closeDossier();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (posterModal?.classList.contains('is-open')) closePosterLightbox();
      if (activeDossier) closeDossier();
      if (drawer?.classList.contains('is-open')) setDrawerState(false);
    }
    if (activeDossier && activeDossier.media.length > 1) {
      if (e.key === 'ArrowRight') renderDossierMedia((activeMediaIdx + 1) % activeDossier.media.length);
      if (e.key === 'ArrowLeft') renderDossierMedia((activeMediaIdx - 1 + activeDossier.media.length) % activeDossier.media.length);
    }
  });

  /* ------------------------------------------------------------------------
     9. One-Click Email Copy & Early Scroll Reveal (Zero Empty Voids!)
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const emailStatus = document.getElementById('email-copy-status');
  copyEmailBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('aniket21singh07@gmail.com');
      copyEmailBtn.textContent = 'Copied ✓';
      if (emailStatus) emailStatus.textContent = 'Copied aniket21singh07@gmail.com to clipboard.';
      setTimeout(() => {
        copyEmailBtn.textContent = 'Copy address';
        if (emailStatus) emailStatus.textContent = '';
      }, 2400);
    } catch {
      if (emailStatus) emailStatus.textContent = 'aniket21singh07@gmail.com';
    }
  });

  const reveals = document.querySelectorAll('.reveal');
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: '0px 0px 140px 0px' }
  );
  reveals.forEach((el) => revealObs.observe(el));
});

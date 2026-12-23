/**
 * ============================================================================
 * CILOK FAMS — Main Interactive Script
 * ============================================================================
 * Fitur:
 * 1. Dark Mode Toggle + localStorage persistence
 * 2. Mobile Navigation Drawer
 * 3. Dynamic Rendering (Squad, Ventures, Moments) dari js/data.js
 * 4. Squad Profile Modal (click, backdrop, Escape)
 * 5. Moments Category Filter + Lightbox (prev/next, backdrop, Escape)
 * 6. Scroll Reveal via IntersectionObserver
 */

(function () {
  'use strict';

  const THEME_STORAGE_KEY = 'cilok-fams-theme';
  let currentFilter = 'Semua';
  let filteredGallery = [];
  let currentLightboxIndex = 0;
  let lastFocusedElement = null;
  let revealObserver = null;

  /* ================= HELPER: IMAGE FALLBACK ================= */
  function createFallbackSvg(label) {
    const safeLabel = encodeURIComponent(label || 'CILOK FAMS');
    return (
      'data:image/svg+xml;charset=UTF-8,' +
      `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">` +
      `<rect width="600" height="450" fill="%2338B6FF"/>` +
      `<rect x="20" y="20" width="560" height="410" fill="%23F4F4F0" stroke="%23111111" stroke-width="6"/>` +
      `<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="28" fill="%23111111">${safeLabel}</text>` +
      `</svg>`
    );
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ================= 1. DARK MODE ================= */
  function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    const applyTheme = (theme) => {
      if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.setAttribute('aria-label', 'Ganti ke Light Mode');
        themeToggle.setAttribute('title', 'Ganti ke Light Mode');
      } else {
        document.documentElement.removeAttribute('data-theme');
        themeToggle.setAttribute('aria-label', 'Ganti ke Dark Mode');
        themeToggle.setAttribute('title', 'Ganti ke Dark Mode');
      }
    };

    let savedTheme = 'light';
    try {
      savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || 'light';
    } catch (e) {}
    applyTheme(savedTheme);

    themeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const nextTheme = isDark ? 'light' : 'dark';
      applyTheme(nextTheme);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      } catch (e) {}
    });
  }

  /* ================= 2. MOBILE NAVIGATION ================= */
  function initMobileMenu() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    if (!hamburgerBtn || !mobileDrawer) return;

    const closeDrawer = () => {
      mobileDrawer.hidden = true;
      hamburgerBtn.setAttribute('aria-expanded', 'false');
      hamburgerBtn.setAttribute('aria-label', 'Buka Menu Navigasi');
    };

    const toggleDrawer = () => {
      const isOpen = !mobileDrawer.hidden;
      if (isOpen) {
        closeDrawer();
      } else {
        mobileDrawer.hidden = false;
        hamburgerBtn.setAttribute('aria-expanded', 'true');
        hamburgerBtn.setAttribute('aria-label', 'Tutup Menu Navigasi');
      }
    };

    hamburgerBtn.addEventListener('click', toggleDrawer);

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && !mobileDrawer.hidden) {
        closeDrawer();
      }
    });
  }

  /* ================= 3. SCROLL REVEAL (IntersectionObserver) ================= */
  function initScrollReveal() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = document.querySelectorAll('.reveal');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px'
      }
    );

    targets.forEach((el) => revealObserver.observe(el));
  }

  function observeNewReveals(container) {
    if (!container) return;
    const items = container.querySelectorAll('.reveal');
    if (!revealObserver) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    items.forEach((el) => revealObserver.observe(el));
  }

  /* ================= 4. ACTIVE NAV LINK ON SCROLL ================= */
  function initActiveNavObserver() {
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.navbar__link');
    if (!sections.length || !navLinks.length || !('IntersectionObserver' in window)) return;

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const isMatch = link.getAttribute('href') === `#${id}`;
              link.classList.toggle('is-active', isMatch);
            });
          }
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px'
      }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  /* ================= 5. RENDER SQUAD & MODAL ================= */
  function renderSquad() {
    const grid = document.getElementById('squadGrid');
    if (!grid || typeof CILOK_DATA === 'undefined') return;

    grid.innerHTML = CILOK_DATA.squad
      .map((member) => {
        const hasFullName = Boolean(member.name && member.name.trim());
        const displayName = hasFullName ? member.name : member.nickname;
        const nickBadge =
          hasFullName && member.nickname
            ? `<span class="squad-card__nick">${escapeHtml(member.nickname)}</span>`
            : '';

        return `
        <button
          type="button"
          class="neo-card neo-card--interactive squad-card reveal"
          data-squad-id="${escapeHtml(member.id)}"
          aria-label="Lihat profil ${escapeHtml(displayName)} - ${escapeHtml(member.role)}"
        >
          <div class="squad-card__media">
            <img
              src="${escapeHtml(member.avatar)}"
              alt="${escapeHtml(displayName)}"
              class="squad-card__img"
              loading="lazy"
            />
            ${nickBadge}
          </div>
          <div class="squad-card__body">
            <span class="squad-card__role">${escapeHtml(member.role)}</span>
            <h3 class="squad-card__name">${escapeHtml(displayName)}</h3>
            <p class="squad-card__quote">&ldquo;${escapeHtml(member.quote)}&rdquo;</p>
            <div class="squad-card__footer">
              <span>Lihat Bio</span>
              <span aria-hidden="true">&rarr;</span>
            </div>
          </div>
        </button>
      `;
      })
      .join('');

    // Image fallback handlers
    grid.querySelectorAll('.squad-card__img').forEach((img) => {
      img.addEventListener('error', function () {
        this.src = createFallbackSvg(this.alt);
      });
    });

    // Click handler for modal
    grid.querySelectorAll('.squad-card').forEach((card) => {
      card.addEventListener('click', () => {
        const memberId = card.getAttribute('data-squad-id');
        const member = CILOK_DATA.squad.find((item) => item.id === memberId);
        if (member) openSquadModal(member, card);
      });
    });

    observeNewReveals(grid);
  }

  function openSquadModal(member, triggerEl) {
    const modal = document.getElementById('squadModal');
    const img = document.getElementById('squadModalImg');
    const role = document.getElementById('squadModalRole');
    const name = document.getElementById('squadModalName');
    const nick = document.getElementById('squadModalNick');
    const quote = document.getElementById('squadModalQuote');
    const bio = document.getElementById('squadModalBio');
    const igLink = document.getElementById('squadModalIg');
    const igText = document.getElementById('squadModalIgText');
    const closeBtn = document.getElementById('squadModalClose');

    if (!modal) return;

    lastFocusedElement = triggerEl || document.activeElement;

    const hasFullName = Boolean(member.name && member.name.trim());
    const displayName = hasFullName ? member.name : member.nickname;
    const hasInstagram = Boolean(member.instagram && member.instagram.trim());

    img.src = member.avatar;
    img.alt = displayName;
    img.onerror = function () {
      this.src = createFallbackSvg(displayName);
    };
    role.textContent = member.role;
    name.textContent = displayName;

    if (hasFullName && member.nickname) {
      nick.textContent = `A.K.A "${member.nickname}"`;
      nick.hidden = false;
    } else {
      nick.textContent = '';
      nick.hidden = true;
    }

    quote.textContent = `"${member.quote}"`;
    bio.textContent = member.bio;

    if (hasInstagram) {
      const handle = member.instagram
        .replace(/^https?:\/\/(www\.)?instagram\.com\//i, '@')
        .replace(/\/$/, '');
      igLink.href = member.instagram;
      igText.textContent = handle || 'Instagram';
      igLink.hidden = false;
    } else {
      igLink.href = '#';
      igLink.hidden = true;
    }

    modal.hidden = false;
    document.body.classList.add('no-scroll');
    if (closeBtn) closeBtn.focus();
  }

  function closeSquadModal() {
    const modal = document.getElementById('squadModal');
    if (!modal || modal.hidden) return;

    modal.hidden = true;
    document.body.classList.remove('no-scroll');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  function initSquadModalEvents() {
    const modal = document.getElementById('squadModal');
    const closeBtn = document.getElementById('squadModalClose');
    if (!modal) return;

    if (closeBtn) {
      closeBtn.addEventListener('click', closeSquadModal);
    }

    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeSquadModal();
      }
    });
  }

  /* ================= 6. RENDER VENTURES ================= */
  function getStatusClass(status) {
    const normalized = String(status).toLowerCase();
    if (normalized === 'active') return 'status-badge--active';
    if (normalized === 'coming soon') return 'status-badge--soon';
    return 'status-badge--progress';
  }

  function renderVentures() {
    const grid = document.getElementById('venturesGrid');
    if (!grid || typeof CILOK_DATA === 'undefined') return;

    grid.innerHTML = CILOK_DATA.ventures
      .map(
        (item) => `
        <article class="neo-card venture-card reveal">
          <div class="venture-card__header">
            <span class="venture-card__code">${escapeHtml(item.code)}</span>
            <span class="status-badge ${getStatusClass(item.status)}">
              ${escapeHtml(item.status)}
            </span>
          </div>
          <h3 class="venture-card__title">${escapeHtml(item.title)}</h3>
          <p class="venture-card__desc">${escapeHtml(item.description)}</p>
          <div class="venture-card__tags">
            ${item.tags.map((tag) => `<span class="venture-tag">#${escapeHtml(tag)}</span>`).join('')}
          </div>
        </article>
      `
      )
      .join('');

    observeNewReveals(grid);
  }

  /* ================= 7. RENDER MOMENTS & FILTER + LIGHTBOX ================= */
  function renderGallery(category) {
    const grid = document.getElementById('galleryGrid');
    if (!grid || typeof CILOK_DATA === 'undefined') return;

    currentFilter = category;
    filteredGallery =
      category === 'Semua'
        ? CILOK_DATA.gallery.slice()
        : CILOK_DATA.gallery.filter((item) => item.category === category);

    grid.innerHTML = filteredGallery
      .map(
        (item, index) => `
        <button
          type="button"
          class="neo-card neo-card--interactive gallery-card"
          data-gallery-index="${index}"
          aria-label="Buka foto ${escapeHtml(item.title)}"
        >
          <div class="gallery-card__media">
            <img
              src="${escapeHtml(item.image)}"
              alt="${escapeHtml(item.title)}"
              class="gallery-card__img"
              loading="lazy"
            />
            <span class="gallery-card__cat">${escapeHtml(item.category)}</span>
          </div>
          <div class="gallery-card__body">
            <span class="gallery-card__date">${escapeHtml(item.date)}</span>
            <h3 class="gallery-card__title">${escapeHtml(item.title)}</h3>
          </div>
        </button>
      `
      )
      .join('');

    grid.querySelectorAll('.gallery-card__img').forEach((img) => {
      img.addEventListener('error', function () {
        this.src = createFallbackSvg(this.alt);
      });
    });

    grid.querySelectorAll('.gallery-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = Number(card.getAttribute('data-gallery-index'));
        openLightbox(idx, card);
      });
    });
  }

  function initGalleryFilters() {
    const filterBar = document.getElementById('galleryFilters');
    if (!filterBar) return;

    const buttons = filterBar.querySelectorAll('.filter-btn');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.getAttribute('data-filter');
        if (selected === currentFilter) return;

        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });

        renderGallery(selected);
      });
    });
  }

  function updateLightboxContent() {
    const item = filteredGallery[currentLightboxIndex];
    if (!item) return;

    const img = document.getElementById('lightboxImg');
    const title = document.getElementById('lightboxTitle');
    const caption = document.getElementById('lightboxCaption');
    const date = document.getElementById('lightboxDate');
    const cat = document.getElementById('lightboxCategory');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');

    img.src = item.image;
    img.alt = item.title;
    img.onerror = function () {
      this.src = createFallbackSvg(item.title);
    };
    title.textContent = item.title;
    caption.textContent = item.caption;
    date.textContent = item.date;
    cat.textContent = item.category;

    const hasMultiple = filteredGallery.length > 1;
    if (prevBtn) prevBtn.hidden = !hasMultiple;
    if (nextBtn) nextBtn.hidden = !hasMultiple;
  }

  function openLightbox(index, triggerEl) {
    const lightbox = document.getElementById('galleryLightbox');
    const closeBtn = document.getElementById('lightboxClose');
    if (!lightbox || !filteredGallery.length) return;

    lastFocusedElement = triggerEl || document.activeElement;
    currentLightboxIndex = index;
    updateLightboxContent();

    lightbox.hidden = false;
    document.body.classList.add('no-scroll');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const lightbox = document.getElementById('galleryLightbox');
    if (!lightbox || lightbox.hidden) return;

    lightbox.hidden = true;
    document.body.classList.remove('no-scroll');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  function stepLightbox(delta) {
    if (filteredGallery.length <= 1) return;
    currentLightboxIndex = (currentLightboxIndex + delta + filteredGallery.length) % filteredGallery.length;
    updateLightboxContent();
  }

  function initLightboxEvents() {
    const lightbox = document.getElementById('galleryLightbox');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');
    if (!lightbox) return;

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', () => stepLightbox(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepLightbox(1));

    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  /* ================= GLOBAL KEYBOARD SHORTCUTS ================= */
  function initKeyboardShortcuts() {
    document.addEventListener('keydown', (event) => {
      const squadModal = document.getElementById('squadModal');
      const lightbox = document.getElementById('galleryLightbox');

      if (event.key === 'Escape') {
        if (squadModal && !squadModal.hidden) closeSquadModal();
        if (lightbox && !lightbox.hidden) closeLightbox();
      }

      if (lightbox && !lightbox.hidden) {
        if (event.key === 'ArrowRight') stepLightbox(1);
        if (event.key === 'ArrowLeft') stepLightbox(-1);
      }
    });
  }

  /* ================= BOOTSTRAP ================= */
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileMenu();
    initScrollReveal();
    initActiveNavObserver();
    renderSquad();
    initSquadModalEvents();
    renderVentures();
    renderGallery('Semua');
    initGalleryFilters();
    initLightboxEvents();
    initKeyboardShortcuts();
  });
})();

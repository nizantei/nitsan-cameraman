/* ===================================
   NITSAN CINEMATOGRAPHER - MAIN JS
   =================================== */

(function () {
  'use strict';

  // ---- STATE ----
  let currentLang = localStorage.getItem('lang') || 'he';
  let config = null;
  let testimonialIndex = 0;

  // ---- CONFIG LOADER ----
  function loadConfig(lang) {
    config = SITE_CONFIG[lang];
    return config;
  }

  // ---- i18n: APPLY TRANSLATIONS ----
  function applyTranslations() {
    if (!config) return;

    // Set HTML attributes
    document.documentElement.lang = config.lang;
    document.documentElement.dir = config.dir;

    // Set title
    document.title = config.meta.title;

    // Set meta description
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', config.meta.description);

    // Translate all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const value = getNestedValue(config, key);
      if (value) el.textContent = value;
    });

    // Translate attributes
    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      const pairs = el.getAttribute('data-i18n-attr').split(',');
      pairs.forEach(pair => {
        const [attr, key] = pair.split(':');
        const value = getNestedValue(config, key.trim());
        if (value) el.setAttribute(attr.trim(), value);
      });
    });
  }

  function getNestedValue(obj, path) {
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
  }

  function escapeHtml(str) {
    if (typeof str !== 'string') return str;
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return str.replace(/[&<>"']/g, c => map[c]);
  }

  // ---- RENDER DYNAMIC SECTIONS ----
  function renderAll() {
    renderStats();
    renderServices();
    renderPortfolio();
    renderGear();
    renderTestimonials();
    renderContact();
    renderSocial();
    renderShowreel();
    setupCurrentYear();
  }

  function renderStats() {
    const container = document.getElementById('aboutStats');
    if (!container || !config.about.stats) return;
    container.innerHTML = config.about.stats.map(s => `
      <div class="stat-item">
        <span class="stat-number">${s.number}</span>
        <span class="stat-label">${s.label}</span>
      </div>
    `).join('');
  }

  function renderServices() {
    const grid = document.getElementById('servicesGrid');
    if (!grid || !config.services.items) return;

    const iconMap = {
      film: 'film',
      video: 'video',
      clapperboard: 'clapperboard',
      drone: 'navigation',
      palette: 'palette',
      music: 'music'
    };

    grid.innerHTML = config.services.items.map(s => `
      <div class="services-card">
        <div class="service-icon">
          <i data-lucide="${iconMap[s.icon] || s.icon}"></i>
        </div>
        <h3 class="service-title">${s.title}</h3>
        <p class="service-desc">${s.description}</p>
      </div>
    `).join('');
  }

  function renderPortfolio() {
    const filtersContainer = document.getElementById('portfolioFilters');
    const grid = document.getElementById('portfolioGrid');
    if (!filtersContainer || !grid || !config.portfolio) return;

    // Filters
    filtersContainer.innerHTML = config.portfolio.filters.map((f, i) => `
      <button class="filter-btn ${i === 0 ? 'active' : ''}" data-filter="${f}">${f}</button>
    `).join('');

    // Items - use YouTube thumbnail as preview image
    grid.innerHTML = config.portfolio.items.map(item => `
      <div class="portfolio-item" data-category="${escapeHtml(item.category)}" data-youtube="${escapeHtml(item.youtubeId)}">
        <img class="portfolio-thumbnail" src="https://img.youtube.com/vi/${encodeURIComponent(item.youtubeId)}/hqdefault.jpg" alt="${escapeHtml(item.title)}" loading="lazy">
        <div class="portfolio-overlay">
          <h3 class="portfolio-item-title">${escapeHtml(item.title)}</h3>
          <span class="portfolio-item-category">${escapeHtml(item.category)}</span>
          <p class="portfolio-item-desc">${escapeHtml(item.description)}</p>
        </div>
        <div class="portfolio-play">
          <i data-lucide="play"></i>
        </div>
      </div>
    `).join('');

    // Filter click handlers
    filtersContainer.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        filtersContainer.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        const allFilter = config.portfolio.filters[0]; // "All" or "הכל"
        grid.querySelectorAll('.portfolio-item').forEach(item => {
          if (filter === allFilter || item.dataset.category === filter) {
            item.style.display = '';
            setTimeout(() => item.classList.add('revealed'), 50);
          } else {
            item.style.display = 'none';
            item.classList.remove('revealed');
          }
        });
      });
    });

    // Portfolio click => open video modal
    grid.querySelectorAll('.portfolio-item').forEach(item => {
      item.addEventListener('click', () => {
        const ytId = item.dataset.youtube;
        if (ytId) openVideoModal(ytId);
      });
    });
  }

  function renderGear() {
    const list = document.getElementById('gearList');
    if (!list || !config.gear.items) return;
    list.innerHTML = config.gear.items.map(g => `
      <div class="gear-item">
        <span class="gear-item-name">${g.name}</span>
        <span class="gear-item-category">${g.category}</span>
      </div>
    `).join('');
  }

  function renderTestimonials() {
    const slider = document.getElementById('testimonialsSlider');
    const dotsContainer = document.getElementById('testimonialsDots');
    if (!slider || !config.testimonials.items) return;

    slider.innerHTML = `<div class="testimonials-track" id="testimonialsTrack">
      ${config.testimonials.items.map(t => `
        <div class="testimonial-card">
          <p class="testimonial-quote">${escapeHtml(t.quote)}</p>
          <div class="testimonial-author">
            <div class="testimonial-avatar">
              ${t.avatar
                ? `<img src="${escapeHtml(t.avatar)}" alt="${escapeHtml(t.name)}" onerror="this.style.display='none';this.nextElementSibling.style.display='block'"><i data-lucide="user" style="display:none"></i>`
                : `<i data-lucide="user"></i>`}
            </div>
            <div class="testimonial-info">
              <h4>${escapeHtml(t.name)}</h4>
              <p>${escapeHtml(t.role)}</p>
            </div>
          </div>
        </div>
      `).join('')}
    </div>`;

    // Dots
    dotsContainer.innerHTML = config.testimonials.items.map((_, i) => `
      <div class="dot ${i === 0 ? 'active' : ''}" data-index="${i}"></div>
    `).join('');

    testimonialIndex = 0;
    updateTestimonialSlider();

    // Dot clicks
    dotsContainer.querySelectorAll('.dot').forEach(dot => {
      dot.addEventListener('click', () => {
        testimonialIndex = parseInt(dot.dataset.index);
        updateTestimonialSlider();
      });
    });
  }

  function updateTestimonialSlider() {
    const track = document.getElementById('testimonialsTrack');
    const dots = document.querySelectorAll('.testimonials-dots .dot');
    if (!track) return;

    const dir = document.documentElement.dir;
    const offset = testimonialIndex * 100;

    if (dir === 'rtl') {
      track.style.transform = `translateX(${offset}%)`;
    } else {
      track.style.transform = `translateX(-${offset}%)`;
    }

    dots.forEach((d, i) => d.classList.toggle('active', i === testimonialIndex));
  }

  function renderContact() {
    if (!config.contact) return;

    // Contact info
    const emailEl = document.getElementById('contactEmail');
    const phoneEl = document.getElementById('contactPhone');
    const locationEl = document.getElementById('contactLocation');

    if (emailEl) {
      emailEl.textContent = config.contact.info.email;
      emailEl.href = `mailto:${config.contact.info.email}`;
    }
    if (phoneEl) {
      phoneEl.textContent = config.contact.info.phone;
      phoneEl.href = `tel:${config.contact.info.phone.replace(/[^+\d]/g, '')}`;
    }
    if (locationEl) {
      locationEl.textContent = config.contact.info.location;
    }

    // Project options in select
    const select = document.getElementById('formProject');
    if (select && config.contact.form.projectOptions) {
      select.innerHTML = '<option value="" disabled selected></option>' +
        config.contact.form.projectOptions.map(o => `<option value="${o}">${o}</option>`).join('');
    }
  }

  function renderSocial() {
    const container = document.getElementById('socialLinks');
    if (!container || !config.contact.social) return;

    const socialIcons = {
      youtube: 'youtube',
      instagram: 'instagram',
      vimeo: 'video',
      facebook: 'facebook'
    };

    container.innerHTML = Object.entries(config.contact.social).map(([key, url]) => `
      <a href="${url}" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="${key}">
        <i data-lucide="${socialIcons[key] || 'link'}"></i>
      </a>
    `).join('');
  }

  function renderShowreel() {
    if (!config.showreel) return;
    const overlay = document.getElementById('showreelOverlay');
    if (overlay) {
      overlay.addEventListener('click', () => {
        openVideoModal(config.showreel.youtubeId);
      });
    }
  }

  function setupCurrentYear() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  // ---- VIDEO MODAL ----
  function openVideoModal(youtubeId) {
    const modal = document.getElementById('videoModal');
    const videoContainer = document.getElementById('modalVideo');
    if (!modal || !videoContainer) return;

    videoContainer.innerHTML = `<iframe src="https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen></iframe>`;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    const videoContainer = document.getElementById('modalVideo');
    if (!modal) return;

    modal.classList.remove('active');
    videoContainer.innerHTML = '';
    document.body.style.overflow = '';
  }

  // ---- NAVIGATION ----
  function setupNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('navHamburger');
    const navLinks = document.getElementById('navLinks');
    const links = navLinks.querySelectorAll('.nav-link');

    // Scroll behavior
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
      updateActiveLink();
    });

    // Hamburger toggle
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    // Link clicks
    links.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  function updateActiveLink() {
    const sections = document.querySelectorAll('.section, .hero');
    const links = document.querySelectorAll('.nav-link');
    let current = '';

    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    links.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }

  // ---- LANGUAGE TOGGLE ----
  function setupLanguageToggle() {
    const toggle = document.getElementById('langToggle');
    toggle.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'he' : 'en';
      localStorage.setItem('lang', currentLang);
      loadConfig(currentLang);
      applyTranslations();
      renderAll();
      lucide.createIcons();
      setupScrollReveal();
    });
  }

  // ---- CUSTOM CURSOR ----
  function setupCursor() {
    const dot = document.getElementById('cursorDot');
    const outline = document.getElementById('cursorOutline');

    if (!dot || !outline || window.innerWidth < 768) return;

    let mouseX = 0, mouseY = 0;
    let outlineX = 0, outlineY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top = mouseY + 'px';
    });

    function animateOutline() {
      outlineX += (mouseX - outlineX) * 0.12;
      outlineY += (mouseY - outlineY) * 0.12;
      outline.style.left = outlineX + 'px';
      outline.style.top = outlineY + 'px';
      requestAnimationFrame(animateOutline);
    }
    animateOutline();

    // Hover effect on interactive elements
    const interactiveEls = 'a, button, .portfolio-item, .services-card, input, textarea, select';
    document.querySelectorAll(interactiveEls).forEach(el => {
      el.addEventListener('mouseenter', () => outline.classList.add('hover'));
      el.addEventListener('mouseleave', () => outline.classList.remove('hover'));
    });
  }

  // ---- SCROLL REVEAL ----
  function setupScrollReveal() {
    const revealElements = document.querySelectorAll(
      '.reveal-up, .reveal-text, .services-card, .portfolio-item, .gear-item'
    );

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  }

  // ---- TESTIMONIAL NAVIGATION ----
  function setupTestimonialNav() {
    const prevBtn = document.getElementById('testimonialPrev');
    const nextBtn = document.getElementById('testimonialNext');
    const slider = document.getElementById('testimonialsSlider');

    prevBtn.addEventListener('click', () => {
      const total = config.testimonials.items.length;
      testimonialIndex = (testimonialIndex - 1 + total) % total;
      updateTestimonialSlider();
    });

    nextBtn.addEventListener('click', () => {
      const total = config.testimonials.items.length;
      testimonialIndex = (testimonialIndex + 1) % total;
      updateTestimonialSlider();
    });

    // Touch swipe support
    let startX = 0;
    let startY = 0;
    let isDragging = false;

    slider.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      isDragging = true;
    }, { passive: true });

    slider.addEventListener('touchend', (e) => {
      if (!isDragging) return;
      isDragging = false;
      const endX = e.changedTouches[0].clientX;
      const endY = e.changedTouches[0].clientY;
      const diffX = startX - endX;
      const diffY = Math.abs(startY - endY);
      if (Math.abs(diffX) < 40 || diffY > Math.abs(diffX)) return;
      const total = config.testimonials.items.length;
      const isRTL = document.documentElement.dir === 'rtl';
      if ((diffX > 0 && !isRTL) || (diffX < 0 && isRTL)) {
        testimonialIndex = (testimonialIndex + 1) % total;
      } else {
        testimonialIndex = (testimonialIndex - 1 + total) % total;
      }
      updateTestimonialSlider();
    }, { passive: true });

    // Mouse drag support
    let mouseStartX = 0;
    slider.addEventListener('mousedown', (e) => {
      mouseStartX = e.clientX;
      isDragging = true;
      slider.style.cursor = 'grabbing';
    });

    slider.addEventListener('mouseup', (e) => {
      if (!isDragging) return;
      isDragging = false;
      slider.style.cursor = '';
      const diffX = mouseStartX - e.clientX;
      if (Math.abs(diffX) < 40) return;
      const total = config.testimonials.items.length;
      const isRTL = document.documentElement.dir === 'rtl';
      if ((diffX > 0 && !isRTL) || (diffX < 0 && isRTL)) {
        testimonialIndex = (testimonialIndex + 1) % total;
      } else {
        testimonialIndex = (testimonialIndex - 1 + total) % total;
      }
      updateTestimonialSlider();
    });

    slider.addEventListener('mouseleave', () => {
      isDragging = false;
      slider.style.cursor = '';
    });
  }

  // ---- CONTACT FORM ----
  function setupContactForm() {
    const form = document.getElementById('contactForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const formData = {
        name: document.getElementById('formName').value,
        email: document.getElementById('formEmail').value,
        phone: document.getElementById('formPhone').value,
        project: document.getElementById('formProject').value,
        message: document.getElementById('formMessage').value
      };

      // TODO: Integrate with backend/email service (e.g. EmailJS, Formspree, etc.)
      // Currently shows success UI only - no data is actually sent
      const btn = form.querySelector('.btn-submit');
      const originalText = btn.querySelector('span').textContent;
      btn.querySelector('span').textContent = config.contact.form.success;
      btn.style.background = '#22c55e';

      setTimeout(() => {
        btn.querySelector('span').textContent = originalText;
        btn.style.background = '';
        form.reset();
      }, 3000);
    });
  }

  // ---- VIDEO MODAL CLOSE ----
  function setupModalClose() {
    const closeBtn = document.getElementById('modalClose');
    const modal = document.getElementById('videoModal');

    closeBtn.addEventListener('click', closeVideoModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeVideoModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeVideoModal();
    });
  }

  // ---- SMOOTH SCROLL (delegated) ----
  function setupSmoothScroll() {
    document.addEventListener('click', (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (href.length <= 1) return; // skip bare "#"
      try {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const offset = 80;
          const position = target.offsetTop - offset;
          window.scrollTo({ top: position, behavior: 'smooth' });
        }
      } catch (_) { /* invalid selector, let browser handle */ }
    });
  }

  // ---- LOADER ----
  function hideLoader() {
    const loader = document.getElementById('loader');
    setTimeout(() => {
      loader.classList.add('fade-out');
      // Trigger hero animations
      document.querySelectorAll('.hero .reveal-text').forEach(el => {
        el.classList.add('revealed');
      });
    }, 800);
  }

  // ---- INIT ----
  function init() {
    loadConfig(currentLang);
    applyTranslations();
    renderAll();

    // Initialize Lucide icons
    lucide.createIcons();

    // Setup interactions
    setupNavigation();
    setupLanguageToggle();
    setupCursor();
    setupScrollReveal();
    setupTestimonialNav();
    setupContactForm();
    setupModalClose();
    setupSmoothScroll();

    // Hide loader
    hideLoader();
  }

  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

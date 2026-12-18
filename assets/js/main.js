/* ==========================================================================
   Insurance Broker Website — front-end behaviour
   Presentation only: no data is sent anywhere.
   ========================================================================== */
(() => {
  'use strict';

  const cfg = window.SITE_CONFIG || {};
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const storage = {
    get(key) { try { return window.localStorage.getItem(key); } catch (e) { return null; } },
    set(key, value) { try { window.localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ } }
  };

  // Folder prefix of the site root, worked out from this script's own path
  const mainScript = $('script[src$="assets/js/main.js"]');
  const sitePrefix = mainScript ? mainScript.getAttribute('src').replace('assets/js/main.js', '') : '';

  /* ---------- Colour helpers (custom theme) ---------- */
  const hexToRgb = (hex) => {
    const m = String(hex || '').trim().replace('#', '').match(/^([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (!m) return null;
    let h = m[1];
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    const n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  const mix = (rgb, target, amount) => rgb.map((v, i) => Math.round(v + (target[i] - v) * amount));
  const toHex = (rgb) => '#' + rgb.map((v) => v.toString(16).padStart(2, '0')).join('');
  const luminance = (rgb) => {
    const c = rgb.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };

  function applyCustomColours() {
    if (root.getAttribute('data-theme') !== 'custom' || !cfg.colors) return;
    const white = [255, 255, 255];
    const black = [0, 0, 0];
    const p = hexToRgb(cfg.colors.primary);
    const a = hexToRgb(cfg.colors.accent);
    const d = hexToRgb(cfg.colors.deep);
    const set = (k, v) => root.style.setProperty(k, v);
    if (p) {
      set('--primary', toHex(p));
      set('--primary-2', toHex(mix(p, white, 0.12)));
      set('--primary-dark', toHex(mix(p, black, 0.2)));
      set('--primary-rgb', p.join(', '));
      set('--primary-soft', toHex(mix(p, white, 0.93)));
      set('--primary-tint', toHex(mix(p, white, 0.8)));
    }
    if (a) {
      set('--accent', toHex(a));
      set('--accent-dark', toHex(mix(a, black, 0.35)));
      set('--accent-rgb', a.join(', '));
      set('--accent-soft', toHex(mix(a, white, 0.9)));
      set('--on-accent', luminance(a) > 0.4 ? '#141f39' : '#ffffff');
    }
    if (d) {
      set('--deep', toHex(d));
      set('--deep-2', toHex(mix(d, white, 0.06)));
    }
  }

  /* ---------- Brand settings from config.js ---------- */
  function applyConfig() {
    const defaultBrand = ($('.brand-name') || {}).textContent || '';
    const values = {
      brandName: cfg.brandName, brandSuffix: cfg.brandSuffix, phone: cfg.phone, email: cfg.email, hours: cfg.hours,
      legalName: cfg.legalName, registration: cfg.registration, office: cfg.office,
      grievanceOfficer: cfg.grievanceOfficer, grievanceEmail: cfg.grievanceEmail, grievancePhone: cfg.grievancePhone,
      careersEmail: cfg.careersEmail
    };
    $$('[data-site]').forEach((el) => {
      const v = values[el.dataset.site];
      if (v) el.textContent = v;
    });
    $$('[data-site-href]').forEach((el) => {
      const key = el.dataset.siteHref;
      const v = key === 'whatsapp' ? cfg.whatsapp : values[key];
      if (!v) return;
      if (key === 'whatsapp') el.href = 'https://wa.me/' + String(v).replace(/\D/g, '');
      else if (/email/i.test(key)) el.href = 'mailto:' + v;
      else if (/phone/i.test(key)) el.href = 'tel:' + String(v).replace(/[^\d+]/g, '');
    });
    if (cfg.social) {
      $$('[data-site-social]').forEach((el) => {
        const v = cfg.social[el.dataset.siteSocial];
        if (v === '' || v === null) { el.closest('li').hidden = true; return; }
        if (v) {
          el.href = v;
          if (v !== '#') el.target = '_blank';
        }
      });
    }
    if (cfg.logo) {
      $$('.brand').forEach((brand) => {
        const mark = $('.brand-mark', brand);
        if (!mark) return;
        const img = document.createElement('img');
        img.src = /^(https?:)?\/\//.test(cfg.logo) ? cfg.logo : sitePrefix + cfg.logo;
        img.alt = '';
        img.className = 'brand-logo';
        mark.replaceWith(img);
        if (cfg.logoWithText === false) { const t = $('.brand-text', brand); if (t) t.hidden = true; }
      });
    }
    if (cfg.brandName && defaultBrand && cfg.brandName !== defaultBrand) {
      document.title = document.title.split(defaultBrand).join(cfg.brandName);
    }
    applyCustomColours();
  }

  /* ---------- Company facts (only when configured) ---------- */
  function renderStats() {
    const section = $('[data-stats]');
    const list = $('[data-stats-list]');
    const stats = Array.isArray(cfg.stats) ? cfg.stats.filter((s) => s && s.label && s.value !== undefined) : [];
    if (!section || !list || !stats.length) return;
    list.innerHTML = '';
    stats.forEach((s) => {
      const li = document.createElement('li');
      const icon = document.createElement('i');
      icon.className = 'bi ' + (s.icon || 'bi-check2-circle');
      icon.setAttribute('aria-hidden', 'true');
      const box = document.createElement('div');
      const strong = document.createElement('strong');
      const num = document.createElement('span');
      num.dataset.count = String(s.value);
      num.textContent = String(s.value);
      strong.append(num, document.createTextNode(s.suffix || ''));
      const label = document.createElement('span');
      label.textContent = s.label;
      box.append(strong, label);
      li.append(icon, box);
      list.append(li);
    });
    section.hidden = false;

    if (reduceMotion || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        $$('[data-count]', entry.target).forEach((el) => {
          const end = parseFloat(el.dataset.count);
          if (!isFinite(end)) return;
          const decimals = (String(el.dataset.count).split('.')[1] || '').length;
          const start = performance.now();
          const tick = (now) => {
            const t = Math.min(1, (now - start) / 1400);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = (end * eased).toFixed(decimals);
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      });
    }, { threshold: 0.4 });
    io.observe(list);
  }

  /* ---------- Back to Top with Animatic UI & Circular Progress ---------- */
  function initBackToTop() {
    const btn = $('#backToTop');
    if (!btn) return null;

    // Enhance markup dynamically if on a page that lacks the inner SVG structure
    if (!btn.querySelector('.back-to-top__progress')) {
      btn.innerHTML = `
        <span class="back-to-top__pulse" aria-hidden="true"></span>
        <span class="back-to-top__ripple" aria-hidden="true"></span>
        <svg class="back-to-top__progress" viewBox="0 0 52 52" aria-hidden="true">
          <circle class="back-to-top__track" cx="26" cy="26" r="23"></circle>
          <circle class="back-to-top__bar" cx="26" cy="26" r="23"></circle>
        </svg>
        <span class="back-to-top__icon">
          <i class="bi bi-arrow-up" aria-hidden="true"></i>
        </span>
        <span class="back-to-top__tooltip" role="tooltip">
          <span class="back-to-top__tooltip-text">Back to top</span>
          <span class="back-to-top__tooltip-percent" aria-hidden="true">0%</span>
        </span>
      `;
    }

    const bar = btn.querySelector('.back-to-top__bar');
    const percentEl = btn.querySelector('.back-to-top__tooltip-percent');
    const circumference = 2 * Math.PI * 23; // ~144.513

    if (bar) {
      bar.style.strokeDasharray = `${circumference}`;
      bar.style.strokeDashoffset = `${circumference}`;
    }

    let launchingTimer = null;

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      btn.classList.add('is-launching');
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      if (launchingTimer) clearTimeout(launchingTimer);
      launchingTimer = setTimeout(() => {
        btn.classList.remove('is-launching');
      }, 750);
    });

    return {
      update(y) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docH > 0 ? Math.min(Math.max(y / docH, 0), 1) : 0;

        btn.classList.toggle('is-visible', y > 400);

        if (bar) {
          const offset = circumference * (1 - progress);
          bar.style.strokeDashoffset = offset;
        }

        if (percentEl) {
          percentEl.textContent = `${Math.round(progress * 100)}%`;
        }

        if (y <= 10) {
          btn.classList.remove('is-launching');
        }
      }
    };
  }

  /* ---------- Header ---------- */
  function initHeader() {
    const header = $('#siteHeader');
    const btt = initBackToTop();
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle('is-scrolled', y > 60);
      if (btt) btt.update(y);
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();

    // Dropdown menus: keep aria-expanded in sync and allow Escape to close
    $$('.has-menu').forEach((item) => {
      const link = item.querySelector(':scope > a');
      const setOpen = (open) => { if (link) link.setAttribute('aria-expanded', open ? 'true' : 'false'); };
      setOpen(false);
      item.addEventListener('mouseenter', () => { item.classList.remove('is-suppressed'); setOpen(true); });
      item.addEventListener('mouseleave', () => { item.classList.remove('is-suppressed'); setOpen(false); });
      item.addEventListener('focusin', () => { if (!item.classList.contains('is-suppressed')) setOpen(true); });
      item.addEventListener('focusout', (e) => {
        if (!item.contains(e.relatedTarget)) { item.classList.remove('is-suppressed'); setOpen(false); }
      });
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          item.classList.add('is-suppressed');
          setOpen(false);
          if (link) link.focus();
        }
      });
    });

    // Close the mobile menu when an in-page link is used
    const mobileMenu = $('#mobileMenu');
    if (mobileMenu) {
      $$('a[href^="#"]', mobileMenu).forEach((a) => a.addEventListener('click', () => {
        if (window.bootstrap) window.bootstrap.Offcanvas.getOrCreateInstance(mobileMenu).hide();
      }));
    }
  }

  /* ---------- Theme switcher ---------- */
  function initThemeSwitcher() {
    const box = $('#themeSwitcher');
    if (!box || cfg.showThemeSwitcher === false) return;
    box.hidden = false;
    const toggle = $('.theme-switcher__toggle', box);
    const list = $('.theme-switcher__list', box);

    // Ensure Sapphire and Teal swatches exist across all pages
    if (list) {
      if (!list.querySelector('[data-theme-value="sapphire"]')) {
        const sapphireBtn = document.createElement('button');
        sapphireBtn.type = 'button';
        sapphireBtn.className = 'theme-swatch';
        sapphireBtn.dataset.themeValue = 'sapphire';
        sapphireBtn.setAttribute('aria-pressed', 'false');
        sapphireBtn.innerHTML = '<span class="theme-swatch__dot" style="--a:#0b4dbd;--b:#2563eb"></span>Sapphire';
        list.appendChild(sapphireBtn);
      }
      if (!list.querySelector('[data-theme-value="teal"]')) {
        const tealBtn = document.createElement('button');
        tealBtn.type = 'button';
        tealBtn.className = 'theme-swatch';
        tealBtn.dataset.themeValue = 'teal';
        tealBtn.setAttribute('aria-pressed', 'false');
        tealBtn.innerHTML = '<span class="theme-swatch__dot" style="--a:#076b77;--b:#0f93a1"></span>Teal';
        list.appendChild(tealBtn);
      }
    }

    const swatches = $$('[data-theme-value]', box);
    const mark = () => {
      const current = root.getAttribute('data-theme');
      swatches.forEach((s) => s.setAttribute('aria-pressed', s.dataset.themeValue === current ? 'true' : 'false'));
      const meta = $('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', getComputedStyle(root).getPropertyValue('--primary').trim() || '#007f61');
    };
    const setOpen = (open) => {
      box.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    toggle.addEventListener('click', () => setOpen(!box.classList.contains('is-open')));
    document.addEventListener('click', (e) => { if (!box.contains(e.target)) setOpen(false); });
    box.addEventListener('keydown', (e) => { if (e.key === 'Escape') { setOpen(false); toggle.focus(); } });
    swatches.forEach((s) => s.addEventListener('click', () => {
      root.removeAttribute('style');
      root.setAttribute('data-theme', s.dataset.themeValue);
      storage.set('site-theme', s.dataset.themeValue);
      mark();
    }));
    mark();
  }

  /* ---------- Cookie notice ---------- */
  function initCookies() {
    const banner = $('#cookieBanner');
    if (!banner || storage.get('cookie-consent')) return;
    window.setTimeout(() => {
      banner.hidden = false;
      document.body.classList.add('has-cookie');
    }, 1200);
    $$('[data-cookie]', banner).forEach((btn) => btn.addEventListener('click', () => {
      storage.set('cookie-consent', btn.dataset.cookie);
      banner.hidden = true;
      document.body.classList.remove('has-cookie');
    }));
  }

  /* ---------- Static forms (nothing is sent) ---------- */
  function initForms() {
    $$('form[data-static-form]').forEach((form) => {
      const feedback = $('.form-feedback', form);
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!form.checkValidity()) {
          form.classList.add('was-validated');
          const firstInvalid = form.querySelector(':invalid');
          if (firstInvalid) firstInvalid.focus();
          if (feedback && !$('.invalid-feedback', form)) {
            feedback.textContent = feedback.dataset.error || 'Please enter a valid email address.';
            feedback.classList.add('is-error');
          }
          return;
        }
        form.classList.remove('was-validated');
        if (feedback) {
          feedback.classList.remove('is-error');
          feedback.textContent = feedback.dataset.success || 'Thank you for contacting us. Our team will get back to you.';
        }
        form.reset();
      });
    });
  }

  /* ---------- Filters and search (resources, products, glossary, FAQ) ---------- */
  function initFilters() {
    $$('[data-filter-scope]').forEach((scope) => {
      const buttons = $$('[data-filter]', scope);
      const items = $$('[data-filter-item]', scope);
      const search = $('[data-search]', scope);
      const empty = $('[data-empty]', scope);
      const count = $('[data-result-count]', scope);
      const state = { cat: 'all', q: '' };

      const apply = () => {
        let shown = 0;
        items.forEach((item) => {
          const cats = (item.dataset.category || '').split('|');
          const catOk = state.cat === 'all' || cats.includes(state.cat);
          let textOk = true;
          const subs = $$('[data-search-item]', item);
          if (subs.length) {
            let any = false;
            subs.forEach((sub) => {
              const match = !state.q || sub.textContent.toLowerCase().includes(state.q);
              sub.hidden = !match;
              if (match) any = true;
            });
            textOk = any;
          } else if (state.q) {
            textOk = item.textContent.toLowerCase().includes(state.q);
          }
          const show = catOk && textOk;
          item.hidden = !show;
          if (show) shown += subs.length ? subs.filter((s) => !s.hidden).length : 1;
        });
        if (empty) empty.hidden = shown > 0;
        if (count) count.textContent = String(shown);
        if (window.AOS) window.AOS.refresh();
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      };

      buttons.forEach((btn) => btn.addEventListener('click', () => {
        state.cat = btn.dataset.filter;
        buttons.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        apply();
      }));
      if (search) {
        search.addEventListener('input', () => { state.q = search.value.trim().toLowerCase(); apply(); });
        const form = search.closest('form');
        if (form) form.addEventListener('submit', (e) => e.preventDefault());
      }

      // Pre-select a topic from the address, e.g. articles.html?topic=Health
      const topic = new URLSearchParams(window.location.search).get('topic');
      const preset = topic && buttons.find((b) => b.dataset.filter.toLowerCase() === topic.toLowerCase());
      if (preset) preset.click();
    });
  }

  /* ---------- Table of contents highlight ---------- */
  function initToc() {
    $$('[data-toc]').forEach((toc) => {
      const links = $$('a[href^="#"]', toc);
      const targets = links.map((a) => document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)))).filter(Boolean);
      if (!targets.length) return;
      let ticking = false;
      const update = () => {
        const offset = 160;
        let current = targets[0];
        targets.forEach((t) => { if (t.getBoundingClientRect().top - offset <= 0) current = t; });
        links.forEach((a) => {
          const on = a.getAttribute('href') === '#' + current.id;
          a.classList.toggle('is-active', on);
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
        ticking = false;
      };
      window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
      update();
    });
  }

  /* ---------- Scroll reveal (AOS) ---------- */
  function initAos() {
    if (window.AOS) {
      window.AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 60, disable: reduceMotion });
    } else {
      // Library unavailable: make sure nothing stays hidden
      $$('[data-aos]').forEach((el) => el.removeAttribute('data-aos'));
    }
  }

  /* ---------- GSAP motion ---------- */
  const hasGsap = () => !!window.gsap && !reduceMotion;

  function splitWords(el) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    const words = [];
    nodes.forEach((node) => {
      const parts = node.textContent.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.append(document.createTextNode(part)); return; }
        const span = document.createElement('span');
        span.className = 'split-word';
        span.textContent = part;
        frag.append(span);
        words.push(span);
      });
      node.replaceWith(frag);
    });
    return words;
  }

  function initScrollMotion() {
    if (!hasGsap()) return;
    const { gsap } = window;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
    const canScroll = !!window.ScrollTrigger;

    // Section titles reveal word by word
    $$('[data-split]').forEach((title) => {
      const words = splitWords(title);
      if (!words.length) return;
      gsap.from(words, {
        opacity: 0,
        x: -18,
        duration: 0.8,
        stagger: 0.035,
        ease: 'power2.out',
        scrollTrigger: canScroll ? { trigger: title, start: 'top 90%', once: true } : undefined
      });
    });

    // Gentle image movement inside framed photos
    if (canScroll && window.matchMedia('(min-width: 768px)').matches) {
      $$('.media-frame__img img').forEach((img) => {
        gsap.fromTo(img, { yPercent: -5 }, {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
        });
      });
    }

    // Floating decorative elements
    $$('[data-float]').forEach((el, i) => {
      gsap.to(el, { y: i % 2 ? 12 : -12, duration: 2.8 + (i % 3) * 0.5, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1.4 + i * 0.15 });
    });
  }

  function playIntro() {
    if (!hasGsap()) return;
    const { gsap } = window;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    const heroItems = $$('[data-hero-item]');
    if (heroItems.length) tl.from(heroItems, { y: 36, opacity: 0, duration: 0.9, stagger: 0.12 }, 0.05);

    if ($('.hero-visual')) {
      tl.from('.hero-visual__block', { scaleY: 0, transformOrigin: 'top', duration: 0.9 }, 0.15)
        .fromTo('.hero-visual__img', { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power4.out' }, 0.25)
        .from('.hero-visual__img img', { scale: 1.18, duration: 1.6 }, 0.25)
        .from('.hero-visual__img-sm', { x: -40, opacity: 0, duration: 0.8 }, 0.7)
        .from('.hero-card, .hero-shield, .hero-chip', { scale: 0.7, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'back.out(1.6)' }, 0.85);
    }

    const pageHero = $('.page-hero');
    if (pageHero) {
      const items = $$('.crumbs, .pre-title, .page-hero__title, .page-hero__lead, .btn-row', pageHero);
      if (items.length) tl.from(items, { y: 28, opacity: 0, duration: 0.8, stagger: 0.1 }, 0.05);
      const media = $('.page-hero__media img', pageHero);
      if (media) {
        tl.fromTo(media, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power4.out' }, 0.2)
          .from('.page-hero__media-block', { scaleX: 0, transformOrigin: 'left', duration: 0.8 }, 0.1);
      }
    }
  }

  /* ---------- Preloader ---------- */
  function hidePreloader(done) {
    const pre = $('#preloader');
    if (!pre) { done(); return; }
    pre.classList.add('is-hidden');
    done();
    window.setTimeout(() => pre.remove(), 700);
  }

  /* ---------- Misc ---------- */
  function initYear() {
    const y = String(new Date().getFullYear());
    $$('[data-year]').forEach((el) => { el.textContent = y; });
  }

  /* ---------- Boot ---------- */
  applyConfig();
  initHeader();
  initThemeSwitcher();
  initCookies();
  initForms();
  initFilters();
  initToc();
  initYear();
  renderStats();
  initAos();
  initScrollMotion();

  window.setTimeout(() => hidePreloader(playIntro), 250);

  window.addEventListener('load', () => {
    if (window.AOS) window.AOS.refresh();
    if (window.ScrollTrigger && !reduceMotion) window.ScrollTrigger.refresh();
  });
})();

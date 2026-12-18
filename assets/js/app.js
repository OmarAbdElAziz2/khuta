/* خطة — interactions */
(function () {
  'use strict';

  var D = window.KHUTA;
  var API = window.KHUTA_API;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function readStore(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function writeStore(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }

  var state = {
    lang: readStore('khuta.lang') === 'en' ? 'en' : 'ar',
    filter: 'all',
    services: D.services,
    work: D.work,
    lastFocus: null
  };

  var originals = new Map();   // element -> original arabic innerHTML
  var phs = [];                // {el, attr, ar}
  var arias = [];              // {el, attr, ar}

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function T(key) { return (state.lang === 'en' && D.en[key]) || ''; }
  function pick(obj) { return obj[state.lang] || obj.ar; }

  /* ---------------- i18n ---------------- */
  function collectStatic() {
    $$('[data-i18n]').forEach(function (el) { originals.set(el, el.innerHTML); });
    $$('[data-i18n-ph]').forEach(function (el) {
      phs.push({ el: el, attr: 'placeholder', ar: el.getAttribute('placeholder') || '' });
    });
    $$('[data-i18n-aria]').forEach(function (el) {
      arias.push({ el: el, attr: 'aria-label', ar: el.getAttribute('aria-label') || '' });
    });
  }

  function applyStatic() {
    var en = state.lang === 'en';
    originals.forEach(function (ar, el) {
      var key = el.getAttribute('data-i18n');
      el.innerHTML = en ? (D.en[key] != null ? D.en[key] : ar) : ar;
    });
    phs.forEach(function (p) {
      var key = p.el.getAttribute('data-i18n-ph');
      p.el.setAttribute(p.attr, en && D.en[key] != null ? D.en[key] : p.ar);
    });
    arias.forEach(function (a) {
      var key = a.el.getAttribute('data-i18n-aria');
      a.el.setAttribute(a.attr, en && D.en[key] != null ? D.en[key] : a.ar);
    });
    document.documentElement.lang = state.lang;
    document.documentElement.dir = en ? 'ltr' : 'rtl';
    document.title = en ? 'Khuta — Brand & marketing agency' : 'خطة — وكالة علامات وتسويق';
    var desc = $('meta[name="description"]');
    if (desc) desc.setAttribute('content', en
      ? 'Khuta is a brand and marketing agency in Cairo: brand strategy, visual identity, content, performance media and digital products.'
      : 'خطة وكالة علامات وتسويق في القاهرة: استراتيجية العلامة، الهوية البصرية، المحتوى، الإعلانات، والمواقع. من الاستراتيجية إلى آخر بكسل.');
    $$('img[data-alt-ar]').forEach(function (img) {
      var alt = en ? img.getAttribute('data-alt-en') : img.getAttribute('data-alt-ar');
      if (alt) img.setAttribute('alt', alt);
    });
    var toggle = $('#langToggle');
    if (toggle) {
      toggle.setAttribute('aria-label', en ? 'التبديل إلى العربية' : 'Switch to English');
      toggle.setAttribute('title', en ? 'العربية' : 'English');
      $('.lang-off', toggle).textContent = en ? 'ع' : 'EN';
    }
  }

  function setLang(lang) {
    state.lang = lang === 'en' ? 'en' : 'ar';
    writeStore('khuta.lang', state.lang);
    applyStatic();
    renderAll();
  }

  /* ---------------- cover art ---------------- */
  function coverImg(w) {
    var base = 'assets/img/photos/' + w.img;
    var alt = state.lang === 'en' ? (w.altEn || '') : (w.altAr || '');
    var sizes = '(max-width:640px) 92vw, (max-width:1080px) 46vw, 40vw';
    return '<picture>' +
      '<source type="image/avif" srcset="' + base + '-480.avif 480w, ' + base + '-960.avif 960w" sizes="' + sizes + '">' +
      '<source type="image/webp" srcset="' + base + '-480.webp 480w, ' + base + '-960.webp 960w" sizes="' + sizes + '">' +
      '<img src="' + base + '-480.jpg" width="480" height="320" alt="' + esc(alt) + '" loading="lazy" decoding="async"' +
        ' onerror="this.onerror=null;this.src=\'assets/img/photos/studio-480.jpg\'">' +
      '</picture>';
  }

  /* ---------------- renderers ---------------- */
  function normService(s, i) {
    return {
      icon: s.icon || 'i-shapes',
      ar: { title: s.titleAr || (s.ar && s.ar.title) || s.title || '', desc: s.descAr || (s.ar && s.ar.desc) || s.desc || '', tags: s.tags || [] },
      en: { title: s.titleEn || (s.en && s.en.title) || s.title || '', desc: s.descEn || (s.en && s.en.desc) || s.desc || '', tags: s.tagsEn || s.tags || [] }
    };
  }

  function renderServices() {
    var host = $('#servicesGrid');
    if (!host) return;
    host.innerHTML = state.services.map(function (raw, i) {
      var s = raw.ar && raw.en ? raw : normService(raw, i);
      var c = pick(s);
      return '<article class="svc" data-reveal style="--d:' + (i * 0.05) + 's">' +
        '<div class="svc-top"><svg class="svc-ic" aria-hidden="true"><use href="#' + esc(s.icon) + '"/></svg>' +
        '<span class="svc-no">0' + (i + 1) + '</span></div>' +
        '<h3>' + esc(c.title) + '</h3><p>' + esc(c.desc) + '</p>' +
        '<ul class="svc-tags">' + c.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
        '</article>';
    }).join('');
    observeReveals();
  }

  function renderChips() {
    var host = $('#workFilters');
    if (!host) return;
    host.innerHTML = D.categories.map(function (c) {
      var active = state.filter === c.id;
      return '<button class="chip" type="button" role="tab" aria-selected="' + active + '" data-filter="' + c.id + '">' +
        esc(state.lang === 'en' ? c.en : c.ar) + '</button>';
    }).join('');
  }

  function renderWork() {
    var host = $('#workGrid');
    if (!host) return;
    var list = state.work.filter(function (w) { return state.filter === 'all' || w.category === state.filter; });
    host.innerHTML = list.map(function (w, i) {
      var c = pick(w);
      var lead = state.filter === 'all' && i === 0 ? ' lead' : '';
      var cat = D.categories.filter(function (x) { return x.id === w.category; })[0];
      var catLabel = cat ? (state.lang === 'en' ? cat.en : cat.ar) : '';
      return '<button class="case' + lead + '" type="button" data-slug="' + esc(w.slug) + '" data-reveal style="--d:' + (i * 0.06) + 's" aria-label="' + esc(c.title) + '">' +
        '<span class="case-cover">' + coverImg(w) + '<span class="case-badge">' + esc(catLabel) + '</span></span>' +
        '<span class="case-body"><span class="case-text"><h3>' + esc(c.title) + '</h3>' +
        (lead ? '<span class="case-sum">' + esc(c.sum || '') + '</span>' : '') +
        '<span class="case-meta">' + esc(w.client) + ' <i></i> ' + esc(catLabel) + ' <i></i> ' + esc(w.year) + '</span></span>' +
        '<span class="case-go" aria-hidden="true"><svg><use href="#i-arrow"/></svg></span></span>' +
        '</button>';
    }).join('');
    observeReveals();
  }

  function renderSteps() {
    var host = $('#steps');
    if (!host) return;
    host.innerHTML = D.process.map(function (s, i) {
      var c = pick(s);
      return '<li class="step" data-reveal style="--d:' + (i * 0.07) + 's">' +
        '<span class="step-no">' + s.no + '</span><h3>' + esc(c.t) + '</h3><p>' + esc(c.d) + '</p></li>';
    }).join('');
    observeReveals();
  }

  function fmt(n) {
    return (Math.round(n * 10) / 10).toLocaleString(state.lang === 'en' ? 'en-US' : 'en-US');
  }

  function renderStats() {
    var host = $('#stats');
    if (!host) return;
    host.innerHTML = D.stats.map(function (s) {
      return '<div class="stat"><b data-count="' + s.v + '" data-suffix="' + (s.suffix || '') + '">0<span>' + (s.suffix || '') + '</span></b>' +
        '<small>' + esc(state.lang === 'en' ? s.en : s.ar) + '</small></div>';
    }).join('');
    animateCounters();
  }

  function renderWhy() {
    var host = $('#why');
    if (!host) return;
    host.innerHTML = D.why.map(function (w, i) {
      var c = pick(w);
      return '<li data-reveal style="--d:' + (i * 0.05) + 's"><svg class="ic" aria-hidden="true"><use href="#i-check"/></svg>' +
        '<span><b>' + esc(c.t) + '</b><span>' + esc(c.d) + '</span></span></li>';
    }).join('');
    observeReveals();
  }

  function renderQuotes() {
    var host = $('#quoteGrid');
    if (!host) return;
    host.innerHTML = D.quotes.map(function (q, i) {
      var c = pick(q);
      return '<figure class="quote" data-reveal style="--d:' + (i * 0.07) + 's">' +
        '<svg class="ic" aria-hidden="true"><use href="#i-quote"/></svg>' +
        '<blockquote><p>' + esc(c.q) + '</p></blockquote>' +
        '<footer><span class="q-av">' + esc(c.n.charAt(0)) + '</span><span><span class="q-name">' + esc(c.n) + '</span>' +
        '<span class="q-role">' + esc(c.r) + '</span></span></footer></figure>';
    }).join('');
    observeReveals();
  }

  function renderMarquee() {
    var host = $('#marqueeTrack');
    if (!host) return;
    var items = D.clients.map(function (c) { return '<span class="marquee-item">' + esc(c) + '</span>'; }).join('');
    host.innerHTML = items + items;
  }

  function renderSelects() {
    var serviceSel = $('#serviceSelect');
    var budgetSel = $('#budgetSelect');
    if (serviceSel) {
      var current = serviceSel.value;
      var opts = state.services.map(function (raw, i) {
        var s = raw.ar && raw.en ? raw : normService(raw, i);
        var title = pick(s).title;
        return '<option value="' + esc(raw.slug || raw.id || title) + '">' + esc(title) + '</option>';
      });
      opts.push('<option value="multiple">' + (state.lang === 'en' ? 'More than one service' : 'أكثر من خدمة') + '</option>');
      opts.push('<option value="unsure">' + (state.lang === 'en' ? 'Not sure yet' : 'مش متأكد بعد') + '</option>');
      serviceSel.innerHTML = '<option value="" disabled ' + (current ? '' : 'selected') + '>' +
        (state.lang === 'en' ? 'Choose a service' : 'اختر الخدمة') + '</option>' + opts.join('');
      if (current) serviceSel.value = current;
    }
    if (budgetSel) {
      var bcurrent = budgetSel.value;
      budgetSel.innerHTML = '<option value="" disabled ' + (bcurrent ? '' : 'selected') + '>' +
        (state.lang === 'en' ? 'Choose a range' : 'اختر النطاق') + '</option>' +
        D.budgets.map(function (b) {
          return '<option value="' + b.value + '">' + esc(state.lang === 'en' ? b.en : b.ar) + '</option>';
        }).join('');
      if (bcurrent) budgetSel.value = bcurrent;
    }
  }

  function renderAll() {
    renderServices();
    renderChips();
    renderWork();
    renderSteps();
    renderStats();
    renderWhy();
    renderQuotes();
    renderMarquee();
    renderSelects();
  }

  /* ---------------- reveal ---------------- */
  var revealObserver = null;
  function observeReveals() {
    if (reduced) {
      $$('[data-reveal]').forEach(function (el) { el.classList.add('in'); });
      return;
    }
    if (!('IntersectionObserver' in window)) {
      $$('[data-reveal]').forEach(function (el) { el.classList.add('in'); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); revealObserver.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    }
    $$('[data-reveal]:not(.in)').forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------------- counters ---------------- */
  function animateCounters() {
    var nodes = $$('[data-count]');
    if (!nodes.length) return;
    var run = function (el) {
      var target = parseFloat(el.getAttribute('data-count')) || 0;
      var suffix = el.getAttribute('data-suffix') || '';
      var decimals = target % 1 !== 0 ? 1 : 0;
      if (reduced) { el.innerHTML = target.toFixed(decimals) + '<span>' + suffix + '</span>'; return; }
      var start = performance.now();
      var dur = 1400;
      function frame(now) {
        var p = Math.min((now - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        var val = target * eased;
        el.innerHTML = (decimals ? val.toFixed(1) : Math.round(val).toLocaleString('en-US')) + '<span>' + suffix + '</span>';
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    };
    if (!('IntersectionObserver' in window)) { nodes.forEach(run); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* ---------------- header / scroll ---------------- */
  function initScroll() {
    var head = $('#head');
    var bar = $('#headProgress');
    var stepsWrap = $('.steps-wrap');
    var fill = $('#stepsFill');
    var ticking = false;

    function update() {
      ticking = false;
      var y = window.scrollY || window.pageYOffset;
      if (head) head.classList.toggle('is-stuck', y > 24);
      if (bar) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (max > 0 ? Math.min(y / max, 1) * 100 : 0) + '%';
      }
      if (stepsWrap && fill && window.innerWidth > 1080) {
        var r = stepsWrap.getBoundingClientRect();
        var vh = window.innerHeight;
        var total = r.height + vh * 0.35;
        var passed = (vh * 0.75) - r.top;
        var p = Math.max(0, Math.min(passed / total, 1));
        fill.style.width = (p * 100) + '%';
      }
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  function initActiveNav() {
    var links = $$('.nav a:not(.menu-cta)');
    var sections = links.map(function (a) { return $(a.getAttribute('href')); }).filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { io.observe(s); });
  }

  /* ---------------- hero: a rendered loop, and the live scene only on touch ----------------
     The hero object moves on its own and only answers a touch, so it ships as a
     pre-rendered six second loop (mp4/webm, first frame is the poster). three.js
     is fetched only when someone actually touches the object, and the video keeps
     playing underneath until the live scene has drawn and crossfaded over it, so
     there is no flash of poster at the moment of the handover. */
  function initHero3d() {
    var stage = $('#heroStage');
    if (!stage) return;
    var video = $('#heroVideo');
    if (reduced) return;                                   // poster only, no motion at all

    var conn = navigator.connection || {};
    var mem = navigator.deviceMemory || 4;
    var lowPower = mem <= 1 || conn.saveData === true ||
      conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g';
    window.__hero3dTight = mem <= 2;                       // small device: render at 1x

    function whenIdle(fn) {
      if ('requestIdleCallback' in window) requestIdleCallback(fn, { timeout: 1600 });
      else setTimeout(fn, 700);
    }

    var started = false;
    function play() {
      if (!video || started) return;
      started = true;
      /* the loop was rendered at the stage's own size, on the page's own pixels,
         so its edge is the page's edge and there is nothing to align */
      var small = window.matchMedia('(max-width: 860px)').matches;
      var base = 'assets/video/hero-loop-' + (small ? '330' : '560');
      if (small) video.setAttribute('poster', 'assets/img/cube/poster-330.jpg');
      [['video/webm', base + '.webm'], ['video/mp4', base + '.mp4']].forEach(function (s) {
        var el = document.createElement('source');
        el.type = s[0]; el.src = s[1];
        video.appendChild(el);
      });
      video.load();
      video.play().catch(function () { /* the poster is frame one, nothing lost */ });
    }

    /* the loop is fetched after the page has painted and gone idle, never before */
    if (document.readyState === 'complete') whenIdle(play);
    else window.addEventListener('load', function () { whenIdle(play); }, { once: true });

    /* pause the loop when the hero is off screen */
    if ('IntersectionObserver' in window && video) {
      new IntersectionObserver(function (entries) {
        var vis = entries[0].isIntersecting;
        if (!vis) { try { video.pause(); } catch (e) {} }
        else if (started) { video.play().catch(function () {}); }
      }, { rootMargin: '200px' }).observe(stage);
    }

    if (lowPower) return;                                  // weak or metered: the loop is the hero

    var mod = null;
    var upgrading = false;

    function upgrade() {
      if (upgrading || mod) return;
      upgrading = true;
      import('./hero3d.js').then(function (m) {
        mod = m;
        m.start(video ? video.currentTime : 0);            // same frame the loop is showing
        stage.classList.add('is-live');
        setTimeout(function () {                            // crossfade done: the video can stop
          if (video) { try { video.pause(); } catch (e) {} }
        }, 700);
      }).catch(function () { upgrading = false; });        // the loop stays the hero
    }

    stage.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      upgrade();
    }, { passive: true });
    stage.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); upgrade(); }
    });
    if (!stage.hasAttribute('tabindex')) stage.setAttribute('tabindex', '0');

    /* off screen: stop the live scene so it costs nothing */
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        var vis = entries[0].isIntersecting;
        if (mod) { if (vis) mod.start(); else mod.stop(); }
      }, { rootMargin: '300px' }).observe(stage);
    }
  }

  /* ---------------- service spotlight ---------------- */
  function initSpotlight() {
    document.addEventListener('pointermove', function (e) {
      var card = e.target.closest && e.target.closest('.svc');
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  /* ---------------- work modal ---------------- */
  function initModal() {
    var modal = $('#workModal');
    if (!modal) return;
    var closeBtn = $('#modalClose');
    var current = null;

    function open(slug, trigger) {
      var item = state.work.filter(function (w) { return w.slug === slug; })[0];
      if (!item) return;
      current = item;
      state.lastFocus = trigger || null;
      var c = pick(item);
      var cat = D.categories.filter(function (x) { return x.id === item.category; })[0];
      var catLabel = cat ? (state.lang === 'en' ? cat.en : cat.ar) : '';
      var mbase = 'assets/img/photos/' + item.img;
      var malt = state.lang === 'en' ? (item.altEn || '') : (item.altAr || '');
      $('#modalCover').innerHTML = '<picture>' +
        '<source type="image/avif" srcset="' + mbase + '-480.avif 480w, ' + mbase + '-960.avif 960w" sizes="(max-width:820px) 100vw, 720px">' +
        '<source type="image/webp" srcset="' + mbase + '-480.webp 480w, ' + mbase + '-960.webp 960w" sizes="(max-width:820px) 100vw, 720px">' +
        '<img src="' + mbase + '-960.jpg" width="960" height="640" alt="' + esc(malt) + '" decoding="async">' +
        '</picture>';
      $('#modalMeta').textContent = item.client + ' · ' + catLabel + ' · ' + item.year;
      $('#modalTitle').textContent = c.title;
      $('#modalSum').textContent = c.sum;
      $('#modalBrief').textContent = c.brief;
      $('#modalApproach').textContent = c.approach;
      $('#modalResults').innerHTML = c.results.map(function (r) {
        return '<div><b>' + esc(r.v) + '</b><span>' + esc(r.l) + '</span></div>';
      }).join('');
      $('#modalTags').innerHTML = c.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
      if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
      document.body.style.overflow = 'hidden';
    }

    function close() {
      if (typeof modal.close === 'function' && modal.open) modal.close(); else modal.removeAttribute('open');
      document.body.style.overflow = '';
      if (state.lastFocus && state.lastFocus.focus) state.lastFocus.focus();
      current = null;
    }

    document.addEventListener('click', function (e) {
      var card = e.target.closest && e.target.closest('.case');
      if (card) { open(card.getAttribute('data-slug'), card); }
    });
    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
    modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
    var cta = $('#modalCta');
    if (cta) cta.addEventListener('click', function () { close(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.open) close();
    });
    window.__khutaReopenModal = function () { if (current) open(current.slug); };
  }

  /* ---------------- menu ---------------- */
  function initMenu() {
    var btn = $('#menuBtn');
    var nav = $('#nav');
    if (!btn || !nav) return;
    function toggle(open) {
      document.body.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }
    btn.addEventListener('click', function () {
      toggle(!document.body.classList.contains('menu-open'));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) toggle(false);
    });
  }

  /* ---------------- form ---------------- */
  function initForm() {
    var form = $('#contactForm');
    if (!form) return;
    var submitBtn = $('#submitBtn');
    var doneBox = $('#formDone');
    var queuedBox = $('#formQueued');

    function errFor(name) {
      var map = {
        name: 'form.err.name', email: 'form.err.email', phone: 'form.err.phone',
        service: 'form.err.service', budget: 'form.err.budget', message: 'form.err.message'
      };
      var key = map[name];
      if (!key) return '';
      return state.lang === 'en' ? D.en[key] : ({
        'form.err.name': 'اكتب اسمك من فضلك.',
        'form.err.email': 'اكتب بريدًا إلكترونيًا صحيحًا.',
        'form.err.phone': 'اكتب رقم هاتف صحيح.',
        'form.err.service': 'اختر الخدمة المطلوبة.',
        'form.err.budget': 'اختر النطاق التقديري.',
        'form.err.message': 'اكتب تفاصيل أكثر عن المشروع.'
      })[key];
    }

    function fieldWrap(el) { return el.closest('.field'); }

    function setError(el, msg) {
      var wrap = fieldWrap(el);
      if (!wrap) return;
      wrap.classList.toggle('invalid', Boolean(msg));
      var em = wrap.querySelector('[data-err]');
      if (em) {
        em.textContent = msg || '';
        if (msg) {
          if (!em.id) em.id = 'err-' + (el.name || 'field');
          el.setAttribute('aria-invalid', 'true');
          el.setAttribute('aria-describedby', em.id);
        } else {
          el.removeAttribute('aria-invalid');
          el.removeAttribute('aria-describedby');
        }
      }
    }

    function validate() {
      var first = null;
      var checks = [
        { el: form.name, ok: function (v) { return v.trim().length >= 2; } },
        { el: form.email, ok: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); } },
        { el: form.phone, ok: function (v) { return !v.trim() || /^[+]?[\d\s()\-.]{7,22}$/.test(v.trim()); } },
        { el: form.service, ok: function (v) { return Boolean(v); } },
        { el: form.budget, ok: function (v) { return Boolean(v); } },
        { el: form.message, ok: function (v) { return v.trim().length >= 10; } }
      ];
      checks.forEach(function (c) {
        var val = c.el.value || '';
        var bad = !c.ok(val);
        setError(c.el, bad ? errFor(c.el.name) : '');
        if (bad && !first) first = c.el;
      });
      var consent = form.consent;
      var consentErr = $('.consent-err');
      if (!consent.checked) {
        if (consentErr) consentErr.textContent = state.lang === 'en' ? D.en['form.err.consent'] : 'لازم توافق قبل الإرسال.';
        if (!first) first = consent;
      } else if (consentErr) consentErr.textContent = '';
      return first;
    }

    function payload() {
      return {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        company: form.company.value.trim(),
        service: form.service.value,
        budget: form.budget.value,
        message: form.message.value.trim(),
        consent: Boolean(form.consent.checked),
        locale: state.lang,
        website: form.website.value,
        source: 'khuta-site',
        page: location.href
      };
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = validate();
      if (bad) { bad.focus(); return; }
      if (form.website.value) { showDone('KH-' + Math.random().toString(36).slice(2, 7).toUpperCase()); return; }

      form.classList.add('sending');
      var label = $('.btn-label', submitBtn);
      var prev = label ? label.textContent : '';
      if (label) label.textContent = state.lang === 'en' ? 'Sending…' : 'بيتم الإرسال…';

      API.submitContact(payload()).then(function (res) {
        form.classList.remove('sending');
        if (label) label.textContent = prev;
        if (res.queued) {
          form.classList.add('is-queued');
          if (queuedBox) queuedBox.hidden = false;
        } else {
          var ref = (res.data && res.data.message && res.data.message.ref) || (res.data && res.data.ref) || '';
          showDone(ref || ('KH-' + Math.random().toString(36).slice(2, 7).toUpperCase()));
        }
      }).catch(function (err) {
        form.classList.remove('sending');
        if (label) label.textContent = prev;
        var msg = (err && err.status && err.status < 500 && err.body && err.body.message) || (state.lang === 'en' ? D.en['form.err.generic'] : 'حصلت مشكلة. جرّب تاني.');
        toast(msg);
      });
    });

    function showDone(ref) {
      form.classList.add('is-done');
      if (doneBox) doneBox.hidden = false;
      var refEl = $('#formRef');
      if (refEl) refEl.textContent = ref;
      if (doneBox) doneBox.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    }

    form.addEventListener('input', function (e) {
      var t = e.target;
      if (t && t.closest && t.closest('.field')) {
        var wrap = t.closest('.field');
        if (wrap.classList.contains('invalid')) { wrap.classList.remove('invalid'); var em = wrap.querySelector('[data-err]'); if (em) em.textContent = ''; }
      }
    });
  }

  /* ---------------- toast ---------------- */
  var toastTimer = null;
  function toast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 4200);
  }

  /* ---------------- boot ---------------- */
  function init() {
    collectStatic();
    applyStatic();
    renderAll();
    observeReveals();
    initScroll();
    initActiveNav();
    initHero3d();
    initSpotlight();
    initModal();
    initMenu();
    initForm();

    var y = $('#year');
    if (y) y.textContent = String(new Date().getFullYear());

    var toggle = $('#langToggle');
    if (toggle) toggle.addEventListener('click', function () {
      setLang(state.lang === 'en' ? 'ar' : 'en');
    });

    document.addEventListener('click', function (e) {
      var chip = e.target.closest && e.target.closest('.chip');
      if (!chip) return;
      state.filter = chip.getAttribute('data-filter');
      renderChips();
      renderWork();
    });

    /* progressive upgrade from the shared API */
    if (API && API.configured) {
      Promise.all([API.getServices(), API.getWork()]).then(function (res) {
        var changed = false;
        if (res[0]) { state.services = res[0]; changed = true; }
        // the API carries the studio's records, but the copy on the page is the
        // honest version (directions, not client claims), so the local work data wins
        if (changed) { renderAll(); observeReveals(); }
      }).catch(function () {});

      API.flushQueue().then(function (n) {
        if (n > 0) toast(state.lang === 'en' ? 'A saved request was sent.' : 'تم إرسال طلب كان محفوظًا على جهازك.');
      }).catch(function () {});
    }

    window.addEventListener('online', function () {
      if (!API || !API.configured) return;
      API.flushQueue().then(function (n) {
        if (n > 0) toast(state.lang === 'en' ? 'A saved request was sent.' : 'تم إرسال طلب كان محفوظًا على جهازك.');
      }).catch(function () {});
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

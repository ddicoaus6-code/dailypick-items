/* ==========================================================================
   DailyPick · 자취·생활꿀템 큐레이션 — app.js
   data.json 을 읽어 히어로 통계 · 카테고리 필터 · 에디터 픽 · 카드 그리드를 렌더링합니다.
   ========================================================================== */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var DATA = null;
  var state = { cat: 'all', sort: 'pick', query: '' };

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── helpers ─────────────────────────────────────────── */
  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function won(n) { return Number(n).toLocaleString('ko-KR') + '원'; }
  function formatReviews(n) {
    n = Number(n) || 0;
    if (n >= 10000) {
      var man = Math.round(n / 1000) / 10;
      if (man >= 10) man = Math.round(n / 10000);
      return (Number.isInteger(man) ? String(man) : man.toFixed(1)) + '만';
    }
    return n.toLocaleString('ko-KR') + (n >= 100 ? '+' : '');
  }
  function dateDot(s) { return String(s || '').replace(/-/g, '.'); }
  function catLabel(id) {
    if (!DATA) return id;
    var c = DATA.categories.filter(function (x) { return x.id === id; })[0];
    return c ? c.label : id;
  }

  /* ── data load ───────────────────────────────────────── */
  function loadData() {
    return fetch('data.json', { cache: 'no-store' }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    });
  }

  /* ── static binds from data ──────────────────────────── */
  function renderMeta() {
    var site = DATA.site || {};
    var items = DATA.items || [];

    if (site.updated) {
      var el = $('#footerUpdated');
      if (el) el.textContent = dateDot(site.updated);
    }
    var fc = $('#footerCount');
    if (fc) fc.textContent = items.length;
    var fs = $('#footerSources');
    if (fs && site.sources) fs.textContent = site.sources;
    var fd = $('#footerDisclaimer');
    if (fd && site.disclaimer) fd.textContent = site.disclaimer;

    /* hero index */
    var counts = { all: items.length };
    items.forEach(function (it) { counts[it.category] = (counts[it.category] || 0) + 1; });
    var maxDiscount = items.reduce(function (m, it) { return Math.max(m, it.discountRate || 0); }, 0);
    var lowest = items.reduce(function (m, it) { return Math.min(m, it.price || Infinity); }, items.length ? items[0].price : 0);
    var totalReviews = items.reduce(function (s, it) { return s + (it.reviews || 0); }, 0);
    var totalMan = Math.floor(totalReviews / 10000);
    var sItems = $('#statItems'); if (sItems) sItems.textContent = items.length;
    var sDisc = $('#statDiscount'); if (sDisc) sDisc.textContent = maxDiscount;
    var sLow = $('#statLowest'); if (sLow) sLow.textContent = Number(lowest).toLocaleString('ko-KR');
    var sRev = $('#statReviews'); if (sRev) sRev.textContent = totalMan + '만';
    /* keep static copy counts/dates in sync with data.json */
    $$('[data-total]').forEach(function (el) { el.textContent = items.length; });
    $$('[data-reviews]').forEach(function (el) { el.textContent = formatReviews(totalReviews); });
    var issueEl = $('#heroIssueDate');
    if (issueEl && site.updated) {
      var ud = String(site.updated).split('-');
      var wd = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'][new Date(Date.UTC(+ud[0], +ud[1] - 1, +ud[2])).getUTCDay()];
      issueEl.textContent = dateDot(site.updated) + ' ' + wd;
    }

    /* quick categories */
    var quick = $('#quickCats');
    if (quick) {
      quick.innerHTML = DATA.categories.map(function (c) {
        var n = c.id === 'all' ? items.length : (counts[c.id] || 0);
        return '<button type="button" class="qcat" data-cat="' + esc(c.id) + '" aria-pressed="false">' +
          esc(c.label) + '<span class="qcount">' + n + '</span></button>';
      }).join('');
    }
    /* tabs in catalog */
    var tabs = $('#catTabs');
    if (tabs) {
      tabs.innerHTML = DATA.categories.map(function (c) {
        var n = c.id === 'all' ? items.length : (counts[c.id] || 0);
        return '<button type="button" class="tab" role="tab" data-cat="' + esc(c.id) + '" aria-selected="false">' +
          esc(c.label) + '<span class="tab-count">' + n + '</span></button>';
      }).join('');
    }
    /* journal list: first channel is the feature card above; list the rest */
    var jl = $('#journalList');
    if (jl) {
      var rest = (site.channels || []).slice(1);
      jl.innerHTML = rest.map(function (ch) {
        var parts = String(ch.name).split(' · ');
        var name = parts.length > 1 ? parts[0] + ' · ' + parts[1] : ch.name;
        return '<li><a href="' + esc(ch.url) + '" target="_blank" rel="noopener">' +
          '<p class="jl-name">' + esc(name) + '</p>' +
          '<p class="jl-note">' + esc(ch.note || '') + '</p>' +
          '<span class="jl-url">' + esc(ch.url.replace(/^https?:\/\//, '')) + '</span>' +
          '<span class="jl-arrow" aria-hidden="true">→</span></a></li>';
      }).join('') +
        '<li class="journal-list-note"><strong>매일 4번, 새 꿀템 2개씩</strong><p>08:00 · 12:00 · 18:00 · 21:00 KST에 자취·생활꿀템을 새로 고릅니다. 이 사이트에는 그중 직접 확인한 상품을 모아 둡니다.</p></li>';
    }
  }

  /* ── featured picks ──────────────────────────────────── */
  function pickCard(it, idx) {
    var off = it.discountRate ? '<span class="pick-off">' + it.discountRate + '% OFF</span>' : '';
    var was = it.originalPrice ? '<span class="price-was">' + won(it.originalPrice) + '</span>' : '';
    var pct = it.discountRate ? '<span class="price-off">' + it.discountRate + '%</span>' : '';
    var rating = it.rating
      ? '<span class="star" aria-hidden="true">★</span><span>' + Number(it.rating).toFixed(1) + '</span><span class="sep" aria-hidden="true">·</span>'
      : '';
    return '' +
      '<article class="pick-card" data-reveal style="transition-delay:' + (idx * 90) + 'ms">' +
        '<a class="pick-media" href="' + esc(it.link) + '" target="_blank" rel="sponsored nofollow noopener" aria-label="' + esc(it.fullName) + ' 쿠팡 최저가 보기">' +
          '<img src="' + esc(it.image) + '" alt="' + esc(it.imageAlt) + '" width="900" height="900" loading="' + (idx === 0 ? 'eager' : 'lazy') + '" />' +
          '<span class="pick-rank" aria-hidden="true">' + String(idx + 1).padStart(2, '0') + '</span>' +
          off +
        '</a>' +
        '<div class="pick-info">' +
          '<p class="pick-meta"><span class="pick-cat">' + esc(it.categoryLabel) + '</span><span class="sep">/</span><span>' + esc(it.brand) + '</span><span class="sep">/</span><span>' + dateDot(it.date) + '</span></p>' +
          '<h3 class="pick-title">' + esc(it.name) + '</h3>' +
          '<p class="pick-option">' + esc(it.option) + '</p>' +
          '<p class="pick-point">' + esc(it.point) + '</p>' +
          '<p class="pick-caution"><strong>아쉬운 점</strong> — ' + esc(it.caution) + '</p>' +
          '<div class="pick-price-row"><span class="price-now">' + won(it.price) + '</span>' + was + pct + '</div>' +
          '<p class="pick-rating">' + rating + '<span>후기 ' + formatReviews(it.reviews) + '</span></p>' +
          '<div class="pick-actions">' +
            '<a class="btn-buy" href="' + esc(it.link) + '" target="_blank" rel="sponsored nofollow noopener">쿠팡 최저가 보러가기 <span class="arr" aria-hidden="true">↗</span></a>' +
            '<a class="btn-review" href="' + esc(it.blog) + '" target="_blank" rel="noopener">솔직 후기 보기 <span class="arr" aria-hidden="true">→</span></a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function renderFeatured() {
    var grid = $('#pickGrid');
    if (!grid) return;
    var picks = (DATA.items || []).filter(function (it) { return it.featured; })
      .sort(function (a, b) { return (a.pickRank || 99) - (b.pickRank || 99); }).slice(0, 3);
    grid.innerHTML = picks.map(pickCard).join('');
    observeReveal(grid);
  }

  /* ── catalog ─────────────────────────────────────────── */
  function matchesQuery(it, q) {
    if (!q) return true;
    var hay = [it.brand, it.name, it.option, it.fullName, it.point, it.caution,
      it.categoryLabel, (it.tags || []).join(' ')].join(' ').toLowerCase();
    return q.toLowerCase().split(/\s+/).filter(Boolean).every(function (tok) { return hay.indexOf(tok) !== -1; });
  }

  function sortedItems(list) {
    var arr = list.slice();
    var byNo = function (a, b) { return (a.no || 0) - (b.no || 0); };
    switch (state.sort) {
      case 'recent':
        arr.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)) || byNo(a, b); }); break;
      case 'price-asc':
        arr.sort(function (a, b) { return a.price - b.price || byNo(a, b); }); break;
      case 'price-desc':
        arr.sort(function (a, b) { return b.price - a.price || byNo(a, b); }); break;
      case 'discount':
        arr.sort(function (a, b) { return (b.discountRate || -1) - (a.discountRate || -1) || byNo(a, b); }); break;
      case 'reviews':
        arr.sort(function (a, b) { return (b.reviews || 0) - (a.reviews || 0) || byNo(a, b); }); break;
      case 'rating':
        arr.sort(function (a, b) { return (b.rating || 0) - (a.rating || 0) || (b.reviews || 0) - (a.reviews || 0); }); break;
      default:
        arr.sort(byNo);
    }
    return arr;
  }

  function cardHtml(it, idx) {
    var off = it.discountRate ? '<span class="card-off">' + it.discountRate + '% OFF</span>' : '';
    var was = it.originalPrice ? '<span class="price-was">' + won(it.originalPrice) + '</span>' : '';
    var pct = it.discountRate ? '<span class="price-off">' + it.discountRate + '%</span>' : '';
    var note = it.priceNote ? '<span class="card-price-note">' + esc(it.priceNote) + '</span>' : '';
    var rating = it.rating
      ? '<span class="star" aria-hidden="true">★</span><span>' + Number(it.rating).toFixed(1) + '</span><span class="dots" aria-hidden="true">·</span>'
      : '';
    return '' +
      '<article class="card" style="--i:' + Math.min(idx, 8) + '">' +
        '<div class="card-media">' +
          '<img src="' + esc(it.image) + '" alt="' + esc(it.imageAlt) + '" width="900" height="900" loading="lazy" />' +
          '<span class="card-cat">' + esc(it.categoryLabel) + '</span>' +
          off +
          '<span class="card-no" aria-hidden="true">NO.' + String(it.no).padStart(2, '0') + '</span>' +
        '</div>' +
        '<div class="card-body">' +
          '<p class="card-brand">' + esc(it.brand) + '</p>' +
          '<h3 class="card-title">' + esc(it.name) + '</h3>' +
          '<p class="card-option">' + esc(it.option) + '</p>' +
          '<p class="card-point">' + esc(it.point) + '</p>' +
          '<p class="card-caution"><strong>아쉬운 점</strong> — ' + esc(it.caution) + '</p>' +
          '<div class="card-foot">' +
            '<div class="card-rating">' + rating + '<span>후기 ' + formatReviews(it.reviews) + '</span></div>' +
            '<div class="card-price"><span class="price-now">' + won(it.price) + '</span>' + was + pct + note + '</div>' +
            '<div class="card-actions">' +
              '<a class="btn-buy" href="' + esc(it.link) + '" target="_blank" rel="sponsored nofollow noopener">쿠팡 최저가 보러가기 <span class="arr" aria-hidden="true">↗</span></a>' +
              '<a class="btn-review" href="' + esc(it.blog) + '" target="_blank" rel="noopener">솔직 후기 보기 <span class="arr" aria-hidden="true">→</span></a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function syncFilterUI() {
    $$('#quickCats .qcat').forEach(function (b) {
      var on = b.getAttribute('data-cat') === state.cat;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    $$('#catTabs .tab').forEach(function (b) {
      var on = b.getAttribute('data-cat') === state.cat;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.setAttribute('tabindex', on ? '0' : '-1');
    });
    var sc = $('#searchClear'); if (sc) sc.hidden = !state.query;
    var rf = $('#resetFilter'); if (rf) rf.hidden = (state.cat === 'all' && !state.query);
  }

  function renderCatalog() {
    if (!DATA) return;
    var items = DATA.items || [];
    var list = items.filter(function (it) {
      var catOk = state.cat === 'all' || it.category === state.cat;
      return catOk && matchesQuery(it, state.query);
    });
    list = sortedItems(list);

    var grid = $('#cardGrid');
    var empty = $('#emptyState');
    var countEl = $('#resultCount');
    grid.innerHTML = list.map(cardHtml).join('');

    var label = state.cat === 'all' ? '전체' : catLabel(state.cat);
    if (state.query) {
      countEl.innerHTML = '<strong>' + list.length + '</strong>개 결과 <span aria-hidden="true">·</span> “' + esc(state.query) + '” 검색';
    } else {
      countEl.innerHTML = '<strong>' + esc(label) + '</strong> <span aria-hidden="true">·</span> 총 <strong>' + list.length + '</strong>개의 자취꿀템';
    }
    if (empty) empty.hidden = list.length !== 0;
    if (grid) grid.hidden = list.length === 0;
    syncFilterUI();
  }

  function setCategory(cat, opts) {
    state.cat = cat || 'all';
    if (state.query && state.cat !== 'all') { /* keep query across category */ }
    renderCatalog();
    if (opts && opts.scroll) scrollToCatalog();
  }
  function scrollToCatalog() {
    var el = $('#catalog');
    if (el) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  function resetAll() {
    state.cat = 'all'; state.query = ''; state.sort = 'pick';
    var si = $('#searchInput'); if (si) si.value = '';
    var ss = $('#sortSelect'); if (ss) ss.value = 'pick';
    renderCatalog();
  }

  /* ── reveal on scroll ────────────────────────────────── */
  var revealObserver = null;
  function observeReveal(root) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      $$('[data-reveal]', root || document).forEach(function (el) { el.classList.add('in'); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add('in'); revealObserver.unobserve(entry.target); }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });
    }
    $$('[data-reveal]', root || document).forEach(function (el) { if (!el.classList.contains('in')) revealObserver.observe(el); });
  }

  /* ── UI events ───────────────────────────────────────── */
  function bindEvents() {
    /* category clicks: quick chip / tab / nav / footer */
    document.addEventListener('click', function (e) {
      var q = e.target.closest ? e.target.closest('#quickCats .qcat') : null;
      if (q) { setCategory(q.getAttribute('data-cat'), { scroll: true }); return; }
      var tab = e.target.closest ? e.target.closest('#catTabs .tab') : null;
      if (tab) { setCategory(tab.getAttribute('data-cat')); return; }
      var nav = e.target.closest ? e.target.closest('[data-nav-cat]') : null;
      if (nav) {
        e.preventDefault();
        setCategory(nav.getAttribute('data-nav-cat'));
        closeMobileMenu();
        scrollToCatalog();
      }
    });

    /* tabs keyboard arrows */
    var tabs = $('#catTabs');
    if (tabs) {
      tabs.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        var btns = $$('.tab', tabs);
        var idx = btns.indexOf(document.activeElement);
        if (idx === -1) return;
        e.preventDefault();
        var next = btns[(idx + (e.key === 'ArrowRight' ? 1 : btns.length - 1)) % btns.length];
        next.focus(); setCategory(next.getAttribute('data-cat'));
      });
    }

    var sortSel = $('#sortSelect');
    if (sortSel) sortSel.addEventListener('change', function () { state.sort = sortSel.value; renderCatalog(); });

    var resetBtn = $('#resetFilter');
    if (resetBtn) resetBtn.addEventListener('click', resetAll);
    var emptyReset = $('#emptyReset');
    if (emptyReset) emptyReset.addEventListener('click', function () { resetAll(); });

    /* search */
    var searchToggle = $('#searchToggle'), searchPanel = $('#searchPanel'), searchInput = $('#searchInput'),
        searchClose = $('#searchClose'), searchClear = $('#searchClear');
    function openSearch() {
      if (!searchPanel) return;
      searchPanel.hidden = false;
      if (searchToggle) searchToggle.setAttribute('aria-expanded', 'true');
      if (searchInput) searchInput.focus();
    }
    function closeSearch() {
      if (!searchPanel) return;
      searchPanel.hidden = true;
      if (searchToggle) searchToggle.setAttribute('aria-expanded', 'false');
    }
    if (searchToggle) searchToggle.addEventListener('click', function () {
      if (searchPanel.hidden) openSearch(); else closeSearch();
    });
    if (searchClose) searchClose.addEventListener('click', function () { closeSearch(); if (searchToggle) searchToggle.focus(); });
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.query = searchInput.value.trim();
        if (state.query && state.cat !== 'all') state.cat = 'all';
        renderCatalog();
      });
      searchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); closeSearch(); scrollToCatalog(); }
        if (e.key === 'Escape') { closeSearch(); }
      });
    }
    if (searchClear) searchClear.addEventListener('click', function () {
      if (searchInput) { searchInput.value = ''; searchInput.focus(); }
      state.query = ''; renderCatalog();
    });

    /* mobile menu */
    var menuToggle = $('#menuToggle'), mobileMenu = $('#mobileMenu');
    if (menuToggle) menuToggle.addEventListener('click', function () {
      var open = mobileMenu.hidden;
      mobileMenu.hidden = !open;
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    });

    /* header scrolled state + to top */
    var header = $('#siteHeader'), toTop = $('#toTop');
    function onScroll() {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      if (header) header.classList.toggle('scrolled', y > 8);
      if (toTop) toTop.hidden = y < 700;
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (toTop) toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeSearch(); closeMobileMenu(); }
    });
  }

  function closeMobileMenu() {
    var menuToggle = $('#menuToggle'), mobileMenu = $('#mobileMenu');
    if (!menuToggle || !mobileMenu || mobileMenu.hidden) return;
    mobileMenu.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', '메뉴 열기');
  }

  /* ── boot ────────────────────────────────────────────── */
  function boot() {
    bindEvents();
    loadData().then(function (data) {
      DATA = data;
      renderMeta();
      renderFeatured();
      renderCatalog();
      observeReveal(document);
    }).catch(function (err) {
      var countEl = $('#resultCount');
      if (countEl) countEl.textContent = '상품 데이터를 불러오지 못했어요. 잠시 후 새로고침해 주세요.';
      if (window.console) console.error('[DailyPick] data load failed:', err);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

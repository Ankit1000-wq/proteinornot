/* ProteinOrNot.in client script. No dependencies. No forms collect data.
   Product lists (homepage, category and ranking pages): search, sort and filter the
   server-rendered table; state lives in the URL. Filters open in a bottom sheet (<dialog>).
   Product pages: hide the sticky buy bar while the buy buttons are visible. */
(function () {
  'use strict';

  /* ---------- product page: hide the sticky buy bar while the buy buttons in the summary are on screen */
  var buyBar = document.getElementById('buy-bar');
  var buyBox = document.querySelector('.sum-price .buy');
  if (buyBar && buyBox && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      buyBar.classList.toggle('is-off', entries[entries.length - 1].isIntersecting);
    }).observe(buyBox);
  }

  var dataEl = document.getElementById('data');
  var table = document.getElementById('rank-table');
  var form = document.getElementById('search');
  if (!dataEl || !table || !form) return;

  var products = JSON.parse(dataEl.textContent);
  var tbody = table.tBodies[0];
  var rows = {};
  Array.prototype.forEach.call(tbody.rows, function (r) { rows[r.getAttribute('data-id')] = r; });

  var SORTS = {
    inr: { key: 'inr_per_10g_protein', dir: 1, label: 'Cheapest per 10 g protein' },
    p100: { key: 'protein_per_100kcal', dir: -1, label: 'Most protein per 100 kcal' },
    price: { key: 'price_inr', dir: 1, label: 'Lowest pack price' },
    pserv: { key: 'protein_serving', dir: -1, label: 'Most protein per serving' }
  };
  var DEFAULT_SORT = SORTS[form.getAttribute('data-default-sort')] ? form.getAttribute('data-default-sort') : 'inr';
  var LIMIT = Number(table.getAttribute('data-limit')) || 0;
  var expanded = false;
  var sortState = DEFAULT_SORT;

  var $ = function (id) { return document.getElementById(id); };
  var el = {
    q: $('f-q'),
    veg: $('f-veg'),
    open: $('f-open'),
    sheet: $('f-sheet'),
    done: $('f-done'),
    max: $('f-max'),
    maxOut: $('f-max-out'),
    store: $('f-store'),
    active: $('f-active'),
    count: $('result-count'),
    caption: $('rank-caption'),
    empty: $('empty'),
    emptyReset: $('empty-reset'),
    showAll: $('show-all')
  };
  var captionBase = el.caption.textContent.split(', sorted by')[0];
  var priceCeil = Number(el.max.max);
  // Budgets under this hide every product, so treat anything lower as "no budget set".
  var priceFloor = Math.max(Number(el.max.min) || 0, 1);
  var all = function (sel) { return Array.prototype.slice.call(form.querySelectorAll(sel)); };
  var cats = all('input[name="cat"]');
  var diets = all('input[name="diet"]');
  var sorts = all('input[name="sort"]');
  var isNum = function (n) { return typeof n === 'number' && isFinite(n); };
  // Products missing protein, kcal or price are listed after all ranked products.
  var ranked = function (p) { return isNum(p.protein_per_100kcal) && isNum(p.inr_per_10g_protein) && isNum(p.price_inr); };
  var fmtInr = function (n) { return '₹' + Number(n).toLocaleString('en-IN'); };

  /* ---------- state <-> URL <-> form */

  function blank() { return { q: '', cat: [], diet: '', max: null, store: '', sort: DEFAULT_SORT }; }

  function readUrl() {
    var u = new URLSearchParams(location.search);
    var max = Number(u.get('max'));
    var sort = u.get('sort');
    return {
      q: u.get('q') || '',
      cat: (u.get('cat') || '').split(',').filter(Boolean),
      // Ignore a diet that has no filter on the page (old links, or lists with a single diet), so it can't hide everything.
      diet: diets.some(function (d) { return d.value === u.get('diet'); }) ? u.get('diet') : '',
      max: isNum(max) && max >= priceFloor && max < priceCeil ? max : null,
      store: u.get('store') || '',
      sort: SORTS[sort] ? sort : DEFAULT_SORT
    };
  }

  function writeForm(s) {
    el.q.value = s.q;
    sortState = s.sort;
    sorts.forEach(function (r) { r.checked = r.value === s.sort; });
    cats.forEach(function (c) { c.checked = s.cat.indexOf(c.value) > -1; });
    var hasDiet = diets.some(function (d) { return d.value === s.diet; });
    diets.forEach(function (d) { d.checked = hasDiet ? d.value === s.diet : d.value === ''; });
    if (el.veg) el.veg.checked = s.diet === 'veg';
    el.max.value = s.max == null ? priceCeil : s.max;
    var hasStore = !!el.store && Array.prototype.some.call(el.store.options, function (o) { return o.value === s.store; });
    if (el.store) el.store.value = hasStore ? s.store : '';
  }

  function readForm() {
    var max = Number(el.max.value);
    var diet = diets.filter(function (d) { return d.checked; })[0];
    return {
      q: el.q.value.trim(),
      cat: cats.filter(function (c) { return c.checked; }).map(function (c) { return c.value; }),
      diet: diet ? diet.value : '',
      max: max >= priceCeil || max < priceFloor ? null : max,
      store: el.store ? el.store.value : '',
      sort: sortState
    };
  }

  function writeUrl(s) {
    var u = new URLSearchParams();
    if (s.q) u.set('q', s.q);
    if (s.cat.length) u.set('cat', s.cat.join(','));
    if (s.diet) u.set('diet', s.diet);
    if (s.max != null) u.set('max', String(s.max));
    if (s.store) u.set('store', s.store);
    if (s.sort !== DEFAULT_SORT) u.set('sort', s.sort);
    var qs = u.toString();
    history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
  }

  /* ---------- filter + sort */

  function matches(p, s) {
    if (s.cat.length && s.cat.indexOf(p.category) < 0) return false;
    if (s.diet && p.veg !== s.diet) return false;
    if (s.max != null && !(isNum(p.price_inr) && p.price_inr <= s.max)) return false;
    if (s.store && p.stores.indexOf(s.store) < 0) return false;
    if (s.q) {
      var hay = (p.brand + ' ' + p.name).toLowerCase();
      var words = s.q.toLowerCase().split(/\s+/);
      for (var i = 0; i < words.length; i++) if (hay.indexOf(words[i]) < 0) return false;
    }
    return true;
  }

  function compare(sortId) {
    var s = SORTS[sortId];
    return function (a, b) {
      if (ranked(a) !== ranked(b)) return ranked(a) ? -1 : 1;
      var av = a[s.key], bv = b[s.key], an = isNum(av), bn = isNum(bv);
      if (an !== bn) return an ? -1 : 1;
      if (an && av !== bv) return (av - bv) * s.dir;
      var ap = isNum(a.protein_per_100kcal) ? a.protein_per_100kcal : -1;
      var bp = isNum(b.protein_per_100kcal) ? b.protein_per_100kcal : -1;
      if (ap !== bp) return bp - ap;
      return (a.brand + ' ' + a.name).localeCompare(b.brand + ' ' + b.name);
    };
  }

  function apply(s) {
    var shown = products.filter(function (p) { return matches(p, s); }).sort(compare(s.sort));
    var collapse = LIMIT > 0 && !expanded;
    var shownIds = {};
    var frag = document.createDocumentFragment();
    shown.forEach(function (p, i) {
      var r = rows[p.id];
      if (!r) return;
      shownIds[p.id] = true;
      r.hidden = false;
      r.classList.toggle('is-first', i === 0);
      r.classList.toggle('is-extra', collapse && i >= LIMIT);
      r.querySelector('.rank').textContent = i + 1;
      frag.appendChild(r);
    });
    products.forEach(function (p) {
      var r = rows[p.id];
      if (r && !shownIds[p.id]) { r.hidden = true; r.classList.remove('is-first', 'is-extra'); frag.appendChild(r); }
    });
    tbody.appendChild(frag);

    var total = products.length;
    el.count.textContent = (shown.length === total ? total + ' products' : shown.length + ' of ' + total + ' products') + ' · ' + SORTS[s.sort].label;
    el.empty.hidden = shown.length > 0;
    table.hidden = shown.length === 0;
    table.setAttribute('data-sort', s.sort);
    el.caption.textContent = captionBase + ', sorted by ' + SORTS[s.sort].label.toLowerCase();
    el.maxOut.textContent = s.max == null ? 'Any' : 'up to ' + fmtInr(s.max);
    if (el.showAll) {
      el.showAll.parentNode.hidden = !collapse || shown.length <= LIMIT;
      el.showAll.textContent = 'Show all ' + shown.length;
    }
    if (el.done) el.done.textContent = shown.length ? 'Show ' + shown.length + ' product' + (shown.length === 1 ? '' : 's') : 'No matches';

    table.querySelectorAll('th[aria-sort]').forEach(function (th) {
      var b = th.querySelector('[data-sort]');
      th.setAttribute('aria-sort', b && b.getAttribute('data-sort') === s.sort ? (SORTS[s.sort].dir === 1 ? 'ascending' : 'descending') : 'none');
    });

    var n = s.cat.length + (s.diet ? 1 : 0) + (s.max != null ? 1 : 0) + (s.store ? 1 : 0);
    el.active.textContent = n ? String(n) : '';
    el.open.setAttribute('aria-label', n ? 'Filters, ' + n + ' active' : 'Filters');
  }

  function update() {
    var s = readForm();
    apply(s);
    writeUrl(s);
  }

  /* ---------- bottom sheet */

  function openSheet() {
    if (typeof el.sheet.showModal === 'function') el.sheet.showModal();
    else el.sheet.setAttribute('open', '');
  }
  function closeSheet() {
    if (typeof el.sheet.close === 'function') el.sheet.close();
    else el.sheet.removeAttribute('open');
    el.open.focus();
  }
  el.open.addEventListener('click', openSheet);
  all('[data-close]').forEach(function (b) { b.addEventListener('click', closeSheet); });
  // Tap on the backdrop closes the sheet.
  el.sheet.addEventListener('click', function (e) { if (e.target === el.sheet) closeSheet(); });

  /* ---------- wire up */

  var t;
  form.addEventListener('input', function (e) {
    if (e.target === el.q) { clearTimeout(t); t = setTimeout(update, 120); } else if (e.target === el.max) update();
  });
  form.addEventListener('change', function (e) {
    var tg = e.target;
    if (tg.name === 'sort') sortState = tg.value;
    if (tg === el.veg) diets.forEach(function (d) { d.checked = d.value === (el.veg.checked ? 'veg' : ''); });
    if (tg.name === 'diet' && el.veg) el.veg.checked = tg.value === 'veg';
    update();
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); update(); el.q.blur(); });
  form.addEventListener('reset', function () { setTimeout(function () { writeForm(blank()); update(); }, 0); });
  el.emptyReset.addEventListener('click', function () { writeForm(blank()); update(); el.q.focus(); });

  table.querySelectorAll('.sort-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      sortState = b.getAttribute('data-sort');
      sorts.forEach(function (r) { r.checked = r.value === sortState; });
      update();
    });
  });

  if (el.showAll) {
    el.showAll.addEventListener('click', function () {
      expanded = true;
      apply(readForm());
      // Move focus to the first newly shown product.
      var next = tbody.rows[LIMIT];
      var link = next && next.querySelector('a');
      // Keep focus for keyboard/screen-reader users, but don't scroll the newly shown rows under the sticky bar.
      if (link) link.focus({ preventScroll: true });
    });
  }

  // Header "Search" links to /#search.
  function focusSearch() { if (location.hash === '#search') el.q.focus(); }
  window.addEventListener('hashchange', focusSearch);

  var initial = readUrl();
  writeForm(initial);
  apply(initial);
  // After the browser has scrolled to the #search anchor.
  window.addEventListener('load', focusSearch);
})();

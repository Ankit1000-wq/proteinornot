// ProteinOrNot.in — HTML templates.
// Pure functions: data in, HTML string out. No I/O, no globals mutated.
// Copy rule: neutral facts and maths only. No judgement words about brands or products.

// Base URL is a build setting: SITE_URL=https://ankit1000-wq.github.io/proteinornot node build.mjs
// Default (no env var) is the final domain root.
export const SITE = (process.env.SITE_URL || 'https://proteinornot.in').replace(/\/+$/, '');
// Path prefix for root-relative links, e.g. '/proteinornot' on a GitHub project page, '' on a custom domain.
export const BASE_PATH = new URL(SITE + '/').pathname.replace(/\/+$/, '');
// Corrections go through a public GitHub issue (prefilled "Correction request" template).
export const REPO_URL = 'https://github.com/Ankit1000-wq/proteinornot';
export function correctionUrl(p = null) {
  const title = p ? `Correction request: ${p.brand} ${p.name}` : 'Correction request: ';
  const q = new URLSearchParams({ template: 'correction.md', title });
  if (p) q.set('body', `Product page: ${SITE}/p/${p.id}/\n\nWhich value is different (protein, energy, pack size, price, diet/Jain)?\n\nWhat the pack or listing shows:\n\nSource link or photo of the label:\n`);
  return `${REPO_URL}/issues/new?${q.toString()}`;
}
export const CORRECTIONS_URL = correctionUrl();
const corrLink = (p = null, text = 'Report a correction') =>
  `<a href="${esc(correctionUrl(p))}" target="_blank" rel="noopener">${text}<span class="sr-only"> (opens a GitHub issue in a new tab)</span></a>`;
export const AFFILIATE_LINE = 'Some Amazon.in links on this site are affiliate links. As an Amazon Associate I earn from qualifying purchases. Rankings are pure maths and are never paid for.';

const FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Inter:wght@400..700&display=swap';

export const CATEGORIES = {
  'bar': 'Protein bars',
  'chips-snacks': 'Chips & snacks',
  'makhana': 'Makhana',
  'cookies': 'Cookies',
  'paneer': 'Paneer',
  'curd-yogurt': 'Curd & Greek yogurt',
  'bread': 'Breads',
  'drink-shake': 'Drinks & shakes',
  'whey': 'Whey & protein powders',
  'peanut-butter': 'Peanut butter',
  'breakfast': 'Oats & muesli',
  'other': 'Other',
};

// Static category pages live at /category/<category-id>/. Copy is neutral and label-based.
export const CATEGORY_PAGES = {
  'bar': { nav: 'Protein bars', title: 'Best Protein Bars in India by Protein per Rupee', h1: 'Best protein bars in India by protein per rupee', noun: 'protein bars' },
  'chips-snacks': { nav: 'Chips & snacks', title: 'High-Protein Chips & Snacks in India, Compared', h1: 'High-protein chips and snacks in India, compared', noun: 'high-protein chips and snacks' },
  'makhana': { nav: 'Makhana', title: 'High-Protein Makhana in India: Protein per Rupee', h1: 'High-protein makhana in India: protein per rupee', noun: 'makhana products' },
  'cookies': { nav: 'Cookies', title: 'High-Protein Cookies in India: Protein per Rupee', h1: 'High-protein cookies in India: protein per rupee', noun: 'high-protein cookies' },
  'paneer': { nav: 'Paneer', title: 'High-Protein Paneer in India: Protein per Rupee', h1: 'High-protein paneer in India: protein per rupee', noun: 'high-protein paneer products' },
  'curd-yogurt': { nav: 'Curd & Greek yogurt', title: 'High-Protein Curd & Greek Yogurt in India', h1: 'High-protein curd and Greek yogurt in India', noun: 'curd and Greek yogurt products' },
  'bread': { nav: 'Breads', title: 'High-Protein Bread in India: Protein per Rupee', h1: 'High-protein bread in India: protein per rupee', noun: 'high-protein breads' },
  'drink-shake': { nav: 'Drinks & shakes', title: 'High-Protein Drinks & Shakes in India, Compared', h1: 'High-protein drinks and shakes in India, compared', noun: 'protein drinks and shakes' },
  'whey': { nav: 'Whey & protein powders', title: 'Whey Protein per Rupee in India: Powders Compared', h1: 'Whey protein per rupee in India: powders compared', noun: 'whey and protein powders' },
  'peanut-butter': { nav: 'Peanut butter', title: 'High-Protein Peanut Butter in India, Compared', h1: 'High-protein peanut butter in India, compared', noun: 'peanut butters' },
  'breakfast': { nav: 'Oats & muesli', title: 'High-Protein Oats & Muesli in India, Compared', h1: 'High-protein oats and muesli in India, compared', noun: 'high-protein oats and muesli' },
};
export const categoryPath = (c) => '/category/' + c + '/';
// Short labels for the homepage category chips.
const CHIP_LABELS = {
  'bar': 'Bars', 'chips-snacks': 'Chips & snacks', 'makhana': 'Makhana', 'cookies': 'Cookies', 'paneer': 'Paneer',
  'curd-yogurt': 'Curd & yogurt', 'bread': 'Bread', 'drink-shake': 'Drinks & shakes', 'whey': 'Whey',
  'peanut-butter': 'Peanut butter', 'breakfast': 'Oats & muesli',
};

// label: plain-English sort name. seg: short label for the segmented sort control (pserv is reachable from the desktop table header).
export const SORTS = {
  inr: { key: 'inr_per_10g_protein', dir: 1, label: 'Cheapest per 10 g protein', seg: 'Cheapest protein' },
  p100: { key: 'protein_per_100kcal', dir: -1, label: 'Most protein per 100 kcal', seg: 'Most protein/kcal' },
  price: { key: 'price_inr', dir: 1, label: 'Lowest pack price', seg: 'Price' },
  pserv: { key: 'protein_serving', dir: -1, label: 'Most protein per serving' },
};

export const SEO_PAGES = [
  { slug: 'cheapest-protein-per-rupee', short: 'Cheapest protein per ₹' },
  { slug: 'best-high-protein-snacks-india', short: 'High-protein snacks' },
  { slug: 'best-protein-bars-under-100', short: 'Protein bars under ₹100' },
  { slug: 'high-protein-veg-foods', short: 'Veg protein' },
];

/* ---------------------------------------------------------------- helpers */

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ESC[c]);
const isNum = (n) => typeof n === 'number' && Number.isFinite(n);
const safeUrl = (u) => (typeof u === 'string' && /^https?:\/\/\S+$/i.test(u.trim()) ? u.trim() : '');
const catName = (c) => CATEGORIES[c] || CATEGORIES.other;
const DASH = '<span class="na" title="Not available">–</span>';

/** 9.5 -> "9.5", 20 -> "20", 7.25 -> "7.3" */
export function g(n, d = 1) {
  if (!isNum(n)) return null;
  const s = n.toFixed(d);
  return s.includes('.') ? s.replace(/\.?0+$/, '') : s;
}
/** Rupees in Indian grouping. d = decimals. */
export function inr(n, d = 0) {
  if (!isNum(n)) return null;
  return '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d });
}
const inrAuto = (n) => (isNum(n) ? inr(n, Number.isInteger(n) ? 0 : 2) : null);

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function fmtDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
  if (!m) return iso ? esc(iso) : 'date not recorded';
  return `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]} ${m[1]}`;
}

const json = (o) =>
  JSON.stringify(o).replace(/</g, "\\u003c").replace(/[\u2028\u2029]/g, (c) => "\\u" + c.charCodeAt(0).toString(16));

/** A value wrapped in a link to its source. Missing source -> plain value with a marker. */
function src(url, inner, what) {
  const u = safeUrl(url);
  if (!u) return `${inner}<sup class="nosrc" title="Source link pending">?</sup>`;
  return `<a class="src" href="${esc(u)}" target="_blank" rel="nofollow noopener">${inner}<span class="sr-only"> (source: ${esc(what)}, opens in a new tab)</span></a>`;
}

export const hasMetrics = (p) =>
  isNum(p.protein_per_100kcal) && isNum(p.inr_per_10g_protein) && isNum(p.price_inr);

/** Sort helper: nulls always last, tie-break on protein per 100 kcal then name. */
export function sortBy(list, sortId = 'inr') {
  const s = SORTS[sortId] || SORTS.inr;
  return [...list].sort((a, b) => {
    // Products missing protein, kcal or price are listed after all ranked products.
    const ar = hasMetrics(a), br = hasMetrics(b);
    if (ar !== br) return ar ? -1 : 1;
    const av = a[s.key], bv = b[s.key];
    const an = isNum(av), bn = isNum(bv);
    if (an !== bn) return an ? -1 : 1;
    if (an && av !== bv) return (av - bv) * s.dir;
    const ap = isNum(a.protein_per_100kcal) ? a.protein_per_100kcal : -1;
    const bp = isNum(b.protein_per_100kcal) ? b.protein_per_100kcal : -1;
    if (ap !== bp) return bp - ap;
    return `${a.brand} ${a.name}`.localeCompare(`${b.brand} ${b.name}`);
  });
}

/** Rank of p within its category by a sort. Returns {rank, of} or null. */
export function categoryRank(p, all, sortId) {
  const key = SORTS[sortId].key;
  if (!hasMetrics(p)) return null;
  const peers = sortBy(all.filter((x) => x.category === p.category && hasMetrics(x)), sortId);
  const i = peers.findIndex((x) => x.id === p.id);
  return i < 0 ? null : { rank: i + 1, of: peers.length };
}

/* ------------------------------------------------------------ brand bits */

const MARK_SVG = `<svg class="logo-mark" viewBox="0 0 44 26" aria-hidden="true" focusable="false"><rect x="1.5" y="1.5" width="41" height="23" rx="11.5" fill="#FFC53D" stroke="#17150F" stroke-width="3"/><circle cx="30" cy="13" r="6.5" fill="#17150F"/></svg>`;

export function wordmark(tag = 'span') {
  return `<${tag} class="wordmark">${MARK_SVG}<span class="wm-text"><span class="wm-a">Protein</span><span class="wm-or">or</span><span class="wm-b">Not</span><span class="wm-tld">.in</span></span></${tag}>`;
}

const SEARCH_SVG = `<svg class="ico" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false"><circle cx="8.5" cy="8.5" r="5.75" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M13 13l4.5 4.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;
const FILTER_SVG = `<svg class="ico" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false"><path d="M3 5h14M6 10h8M8.5 15h3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;

const FAVICON =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><rect x="2" y="10" width="40" height="24" rx="12" fill="#FFC53D" stroke="#17150F" stroke-width="4"/><circle cx="30" cy="22" r="7" fill="#17150F"/></svg>`
  );

/** FSSAI-style diet mark: green square+circle (veg), brown square+triangle (non-veg); egg gets an amber ring. */
export function dietBadge(veg, { compact = false } = {}) {
  const map = {
    'veg': ['veg', 'Veg', '<circle cx="8" cy="8" r="3.6" fill="currentColor"/>'],
    'non-veg': ['nonveg', 'Non-veg', '<path d="M8 3.6 12.2 11.4H3.8Z" fill="currentColor"/>'],
    'egg': ['egg', 'Contains egg', '<ellipse cx="8" cy="8.3" rx="3" ry="3.8" fill="currentColor"/>'],
  };
  const [cls, label, shape] = map[veg] || ['unknown', 'Diet not stated', ''];
  const svg = `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false"><rect x="1" y="1" width="14" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/>${shape}</svg>`;
  return `<span class="diet diet-${cls}"${compact ? ` title="${label}"` : ''}>${svg}<span class="${compact ? 'sr-only' : 'diet-label'}">${label}</span></span>`;
}

function jainBadge(jain) {
  return jain === true ? '<span class="tag tag-jain" title="Based on the ingredient list">Jain-friendly (ingredient list)</span>' : '';
}
export const JAIN_NOTE = 'Jain-friendly is our reading of the printed ingredient list only (no onion, garlic, root vegetables, gelatin, egg or honey listed). It is not a certification and does not cover processing or shared equipment. Blank means we could not judge it from the list.';

/* ----------------------------------------------------------------- layout */

export function layout({
  title,
  description = '',
  canonicalPath = '/',
  ogImagePath = '/og/site.png',
  body = '',
  jsonLd = null,
  generated = '',
  noindex = false,
  scripts = ['/app.js'],
}) {
  const canonical = SITE + canonicalPath;
  const ogImage = SITE + ogImagePath;
  const ld = (Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [])
    .map((o) => `<script type="application/ld+json">${json(o)}</script>`)
    .join('\n');
  // Category-first nav. The ranking pages built for search traffic live in the footer.
  const nav = [
    `<li><a class="nav-search" href="/#search">${SEARCH_SVG}<span class="nav-txt">Search</span></a></li>`,
    ...[
      ['/category/', 'Categories'],
      ['/method/', 'How it works'],
    ].map(([href, label]) => `<li><a href="${href}"${href === canonicalPath ? ' aria-current="page"' : ''}>${label}</a></li>`),
  ].join('');

  return `<!doctype html>
<html lang="en-IN" class="no-js">
<head>
<meta charset="utf-8">
<meta name="google-site-verification" content="U6otdGkaI08Sz4mKc3bltmiZTc9V-JzhE1jwiIGayrM" />
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(canonical)}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta property="og:type" content="website">
<meta property="og:site_name" content="ProteinOrNot.in">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${esc(ogImage)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(ogImage)}">
<meta name="theme-color" content="#FBF6EA">
<link rel="icon" href="${FAVICON}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS_HREF}">
<link rel="stylesheet" href="/styles.css">
<script>document.documentElement.className='js'</script>
${ld}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="logo" href="/" aria-label="ProteinOrNot.in, home">${wordmark()}</a>
    <nav class="site-nav" aria-label="Main"><ul>${nav}</ul></nav>
  </div>
</header>
<main id="main">
${body}
</main>
${footer(generated)}
${scripts.map((s) => `<script src="${s}" defer></script>`).join('\n')}
</body>
</html>
`;
}

function footer(generated) {
  return `<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="footer-brand">
      ${wordmark()}
      <p>Protein maths for packaged food in India. Numbers come from pack labels and store listings on the dates shown. Check the pack before you buy.</p>
      ${generated ? `<p class="footer-updated">Data updated ${fmtDate(generated)}</p>` : ''}
    </div>
    <nav aria-label="Rankings" class="footer-col">
      <h2>Rankings</h2>
      <ul>
        <li><a href="/">All products</a></li>
        ${SEO_PAGES.map((s) => `<li><a href="/${s.slug}/">${s.short}</a></li>`).join('')}
      </ul>
    </nav>
    <nav aria-label="Categories" class="footer-col footer-cats">
      <h2>Categories</h2>
      <ul>
        ${Object.entries(CATEGORY_PAGES).map(([c, d]) => `<li><a href="${categoryPath(c)}">${esc(d.nav)}</a></li>`).join('')}
        <li><a href="/category/">All categories</a></li>
      </ul>
    </nav>
    <nav aria-label="About" class="footer-col">
      <h2>About</h2>
      <ul>
        <li><a href="/method/">How the numbers work</a></li>
        <li><a href="/disclaimer/">Disclaimer</a></li>
        <li><a href="/disclosure/">Affiliate &amp; sponsorship disclosure</a></li>
        <li>${corrLink()}</li>
      </ul>
    </nav>
  </div>
  <div class="wrap footer-legal">
    <p>${esc(AFFILIATE_LINE)} <a href="/disclosure/">Disclosure</a>.</p>
    <p>Not affiliated with any brand listed. Trademarks belong to their owners. Values are as printed by brands, not lab tested. Not medical or nutrition advice.</p>
  </div>
</footer>`;
}

/* --------------------------------------------------------------- pieces */

function seoLinks(currentSlug = '') {
  return `<section class="more-rankings wrap" aria-labelledby="more-title">
  <h2 id="more-title" class="section-title">More rankings</h2>
  <ul class="pill-links">
    ${SEO_PAGES.filter((s) => s.slug !== currentSlug)
      .map((s) => `<li><a href="/${s.slug}/">${s.short} <span aria-hidden="true">→</span></a></li>`)
      .join('')}
    ${currentSlug ? '<li><a href="/">All products <span aria-hidden="true">→</span></a></li>' : ''}
  </ul>
</section>`;
}

function productLabel(p, { link = true } = {}) {
  const inner = `<span class="p-brand">${esc(p.brand)}</span> <span class="p-name">${esc(p.name)}</span>`;
  return link ? `<a class="p-link" href="/p/${esc(p.id)}/">${inner}</a>` : inner;
}

/** Bar for the desktop table. Longer = better for both metrics: p100 scales value ÷ max, ₹ scales min ÷ value. */
function metricBar(value, ref, cls, { invert = false } = {}) {
  if (!isNum(value) || !isNum(ref) || ref <= 0 || value <= 0) return '';
  const w = Math.max(3, Math.min(100, (invert ? ref / value : value / ref) * 100));
  return `<span class="bar ${cls}" aria-hidden="true"><span style="width:${w.toFixed(1)}%"></span></span>`;
}

function maxOf(list, key) {
  return list.reduce((m, p) => (isNum(p[key]) && p[key] > m ? p[key] : m), 0);
}
function minOf(list, key) {
  return list.reduce((m, p) => (isNum(p[key]) && p[key] > 0 && (m === 0 || p[key] < m) ? p[key] : m), 0);
}

/** Small card used for "similar products" and fallbacks. */
function miniCard(p) {
  return `<li class="mini-card">
  <a href="/p/${esc(p.id)}/">
    <span class="mini-top">${dietBadge(p.veg, { compact: true })}<span class="mini-cat">${esc(catName(p.category))}</span></span>
    <span class="mini-title"><span class="p-brand">${esc(p.brand)}</span> <span class="p-name">${esc(p.name)}</span></span>
    <span class="mini-nums">
      <span><b>${inr(p.inr_per_10g_protein, 2) ?? '–'}</b> per 10 g protein</span>
      <span><b>${g(p.protein_per_100kcal) ?? '–'}${isNum(p.protein_per_100kcal) ? ' g' : ''}</b> protein / 100 kcal</span>
    </span>
  </a>
</li>`;
}

const presentCats = (products) => Object.keys(CATEGORY_PAGES).filter((c) => products.some((p) => p.category === c));
const countIn = (products, c) => products.filter((p) => p.category === c).length;

/** Pill links to every category page. */
export function categoryLinks(products = [], currentCat = '') {
  const cats = products.length ? presentCats(products) : Object.keys(CATEGORY_PAGES);
  return `<section class="cat-links wrap" aria-labelledby="cats-title">
  <h2 id="cats-title" class="section-title">Browse by category</h2>
  <ul class="pill-links">
    ${cats
      .map((c) => {
        const n = countIn(products, c);
        return `<li><a href="${categoryPath(c)}"${c === currentCat ? ' aria-current="page"' : ''}>${esc(CATEGORY_PAGES[c].nav)}${n ? ` <small>(${n})</small>` : ''}</a></li>`;
      })
      .join('')}
    <li><a href="/category/">All categories <span aria-hidden="true">→</span></a></li>
  </ul>
</section>`;
}

/** Sideways-scrolling row of category chips (homepage hero). Most products first. */
function heroChips(products) {
  const cats = presentCats(products).sort((a, b) => countIn(products, b) - countIn(products, a));
  return `<nav class="hero-chips" aria-label="Categories">
  <ul>
    ${cats.map((c) => `<li><a href="${categoryPath(c)}">${esc(CHIP_LABELS[c] || CATEGORY_PAGES[c].nav)} <small>${countIn(products, c)}</small></a></li>`).join('')}
    <li><a href="/category/">All categories <span aria-hidden="true">→</span></a></li>
  </ul>
</nav>`;
}

/* ------------------------------------------------------- product list */

/** One product row. Mobile: compact card, active sort metric big on the right. Desktop: table row. */
function rankRow(p, i, refs, limit) {
  const p100 = g(p.protein_per_100kcal);
  const per10 = inr(p.inr_per_10g_protein, 2);
  const pserv = g(p.protein_serving);
  const price = inrAuto(p.price_inr);
  const cls = [i === 0 && 'is-first', limit && i >= limit && 'is-extra'].filter(Boolean).join(' ');
  return `<tr data-id="${esc(p.id)}"${cls ? ` class="${cls}"` : ''} role="row">
  <td class="c-rank" role="cell"><span class="rank">${i + 1}</span></td>
  <th scope="row" class="c-prod" role="rowheader">
    ${productLabel(p)}
    <span class="p-meta">${dietBadge(p.veg, { compact: true })}${p.jain === true ? '<span class="tag tag-jain tag-sm" title="Jain-friendly, based on ingredient list">Jain*</span>' : ''}<span class="p-pack">${esc(p.pack_size)}</span>${price ? `<span class="p-price-m">${price}</span>` : ''}</span>
  </th>
  <td class="c-cat" role="cell">${esc(catName(p.category))}</td>
  <td class="c-inr c-num" role="cell">${per10 ? `<span class="num">${per10}</span><span class="unit"><span class="u-l"> per 10 g protein</span><span class="u-s"> / 10 g protein</span></span>` : DASH}${metricBar(p.inr_per_10g_protein, refs.inrMin, 'bar-inr', { invert: true })}</td>
  <td class="c-p100 c-num" role="cell">${p100 ? `<span class="num">${p100}<small> g</small></span><span class="unit"><span class="u-l"> protein per 100 kcal</span><span class="u-s"> / 100 kcal</span></span>` : DASH}${metricBar(p.protein_per_100kcal, refs.p100Max, 'bar-p100')}</td>
  <td class="c-pserv c-num" role="cell">${pserv ? `${pserv} g${isNum(p.serving_g) ? `<small class="sub"> in ${g(p.serving_g)} g</small>` : ''}` : DASH}</td>
  <td class="c-price c-num" role="cell">${price ?? DASH}<small class="sub">${esc(p.price_store)}</small></td>
</tr>`;
}

const sortHead = (id, cls, main, sub, current) =>
  `<th scope="col" class="${cls} c-num" role="columnheader" aria-sort="${id === current ? (SORTS[id].dir === 1 ? 'ascending' : 'descending') : 'none'}"><button type="button" class="sort-btn" data-sort="${id}">${main}<small>${sub}</small></button></th>`;

/** "?" disclosure that explains the two metrics. Works without JS. */
function metricHelp() {
  return `<details class="help">
  <summary><span aria-hidden="true">?</span><span class="sr-only">What do these numbers mean?</span></summary>
  <div class="help-pop">
    <p><b>₹ per 10 g protein</b>: pack price ÷ protein in the pack × 10. Lower = fewer rupees for the same protein.</p>
    <p><b>Protein per 100 kcal</b>: protein ÷ energy × 100, from the label. Higher = more protein for the same calories.</p>
    <p><a href="/method/">How we calculate</a></p>
  </div>
</details>`;
}

/**
 * The one product list used on the homepage, category pages and ranking pages:
 * sticky control bar (search, segmented sort, Veg only, Filters sheet) + ranked rows + "Show all".
 * list must already be sorted by `sort`. limit = rows shown before "Show all" (0 = all).
 */
export function productList(list, { sort = 'inr', limit = 0, caption = '' } = {}) {
  if (!list.length) return '<p class="empty">No products in this list yet. Check back after the next data update.</p>';
  if (limit && list.length <= limit + 2) limit = 0;
  const refs = { p100Max: maxOf(list, 'protein_per_100kcal'), inrMin: minOf(list, 'inr_per_10g_protein') };
  const cats = Object.keys(CATEGORIES).filter((c) => list.some((p) => p.category === c));
  const diets = new Set(list.map((p) => p.veg));
  const storesOf = (p) => [...new Set([p.price_store, ...(p.stores || []).map((s) => s.name)].filter(Boolean))];
  // Only offer stores that actually narrow the list: a store every product is sold at (e.g. "Brand site") filters nothing.
  const stores = [...new Set(list.flatMap(storesOf))].filter((s) => list.some((p) => !storesOf(p).includes(s))).sort();
  const maxPrice = Math.max(50, Math.ceil(maxOf(list, 'price_inr') / 50) * 50);
  // Lowest slider stop: the smallest multiple of the ₹10 step that still includes the cheapest pack,
  // so dragging fully left never empties the list.
  const prices = list.map((p) => p.price_inr).filter(isNum);
  const minPrice = prices.length ? Math.min(Math.ceil(Math.min(...prices) / 10) * 10, maxPrice - 10) : 0;
  const embedded = list.map((p) => ({
    id: p.id,
    brand: p.brand,
    name: p.name,
    category: p.category,
    veg: p.veg,
    jain: p.jain,
    price_inr: p.price_inr ?? null,
    protein_per_100kcal: p.protein_per_100kcal ?? null,
    inr_per_10g_protein: p.inr_per_10g_protein ?? null,
    protein_serving: p.protein_serving ?? null,
    stores: storesOf(p),
  }));
  const segs = Object.entries(SORTS).filter(([, s]) => s.seg);

  return `<div class="plist">
  <form id="search" class="filters js-only" role="search" aria-label="Search, sort and filter products" action="#" data-default-sort="${sort}">
    <div class="f-top">
      <label class="sr-only" for="f-q">Search products</label>
      <input id="f-q" name="q" type="search" placeholder="Search paneer, whey, Yoga Bar…" autocomplete="off" enterkeyhint="search">
      ${diets.size > 1 && diets.has('veg') ? `<label class="toggle"><input type="checkbox" id="f-veg"><span><span aria-hidden="true">${dietBadge('veg', { compact: true })}</span>Veg only</span></label>` : ''}
      <button type="button" class="f-open" id="f-open" aria-haspopup="dialog" aria-controls="f-sheet">${FILTER_SVG}<span class="f-open-txt">Filters</span><span class="f-active" id="f-active"></span></button>
    </div>
    <fieldset class="seg">
      <legend class="sr-only">Sort by</legend>
      ${segs.map(([k, s]) => `<label><input type="radio" name="sort" value="${k}"${k === sort ? ' checked' : ''}><span>${esc(s.seg)}</span></label>`).join('')}
    </fieldset>
    <dialog class="sheet" id="f-sheet" aria-labelledby="f-sheet-title">
      <div class="sheet-inner">
        <div class="sheet-head">
          <h2 id="f-sheet-title">Filters</h2>
          <button type="button" class="sheet-x" data-close><span aria-hidden="true">×</span><span class="sr-only">Close filters</span></button>
        </div>
        <div class="sheet-body">
          ${cats.length > 1 ? `<fieldset class="f-field">
            <legend>Category</legend>
            <div class="chips">
              ${cats.map((c) => `<label class="chip"><input type="checkbox" name="cat" value="${c}"><span>${esc(catName(c))} <small>${countIn(list, c)}</small></span></label>`).join('')}
            </div>
          </fieldset>` : ''}
          ${diets.size > 1 ? `<fieldset class="f-field">
            <legend>Diet</legend>
            <div class="chips">
              ${[['', 'All'], ...[['veg', 'Veg'], ['egg', 'Egg'], ['non-veg', 'Non-veg']].filter(([v]) => diets.has(v))]
                .map(([v, l]) => `<label class="chip"><input type="radio" name="diet" value="${v}"${v === '' ? ' checked' : ''}><span>${l}</span></label>`)
                .join('')}
            </div>
          </fieldset>` : ''}
          <div class="f-field f-budget">
            <label for="f-max">Max pack price <output id="f-max-out" for="f-max">Any</output></label>
            <input id="f-max" name="max" type="range" min="${minPrice}" max="${maxPrice}" step="10" value="${maxPrice}">
          </div>
          ${stores.length ? `<div class="f-field">
            <label for="f-store">Store</label>
            <select id="f-store" name="store">
              <option value="">All stores</option>
              ${stores.map((s) => `<option value="${esc(s)}">${esc(s)}</option>`).join('')}
            </select>
          </div>` : ''}
        </div>
        <div class="sheet-foot">
          <button type="reset" class="btn btn-ghost btn-sm">Reset all</button>
          <button type="button" class="btn btn-ink" id="f-done" data-close>Show results</button>
        </div>
      </div>
    </dialog>
  </form>

  <div class="list-meta">
    <p class="result-count" id="result-count" aria-live="polite">${list.length} products · ${esc(SORTS[sort].label)}</p>
    ${metricHelp()}
  </div>

  <div class="table-wrap">
    <table id="rank-table" class="rank-table" role="table" data-sort="${sort}"${limit ? ` data-limit="${limit}"` : ''}>
      <caption class="sr-only" id="rank-caption">${esc(caption || 'Products')}, sorted by ${esc(SORTS[sort].label.toLowerCase())}</caption>
      <thead role="rowgroup">
        <tr role="row">
          <th scope="col" class="c-rank" role="columnheader"><span aria-hidden="true">#</span><span class="sr-only">Position</span></th>
          <th scope="col" class="c-prod" role="columnheader">Product</th>
          <th scope="col" class="c-cat" role="columnheader">Category</th>
          ${sortHead('inr', 'c-inr', '₹', 'per 10 g protein', sort)}
          ${sortHead('p100', 'c-p100', 'Protein', 'per 100 kcal', sort)}
          ${sortHead('pserv', 'c-pserv', 'Protein', 'per serving', sort)}
          ${sortHead('price', 'c-price', 'Price', 'pack, store', sort)}
        </tr>
      </thead>
      <tbody role="rowgroup">
        ${list.map((p, i) => rankRow(p, i, refs, limit)).join('')}
      </tbody>
    </table>
  </div>
  ${limit ? `<p class="show-all js-only"><button type="button" class="btn btn-ink" id="show-all">Show all ${list.length}</button></p>` : ''}
  <div class="empty" id="empty" hidden>
    <p><b>No products match these filters.</b> Try a higher budget or fewer filters.</p>
    <button type="button" class="btn btn-ghost btn-sm" id="empty-reset">Reset filters</button>
  </div>
  <script type="application/json" id="data">${json(embedded)}</script>
</div>`;
}

/* ------------------------------------------------------------ Q&A */

/** Visible Q&A block. items: [{q, a}] where a is safe HTML. */
export function qaSection(items, { id = 'qa', title = 'Common questions' } = {}) {
  const list = (items || []).filter((x) => x && x.q && x.a);
  if (!list.length) return '';
  return `<section class="qa" aria-labelledby="${id}-title">
  <h2 id="${id}-title" class="section-title">${esc(title)}</h2>
  ${list.map((x) => `<div class="qa-item"><h3 class="qa-q">${esc(x.q)}</h3><p>${x.a}</p></div>`).join('\n  ')}
</section>`;
}

const plink = (p) => `<a href="/p/${esc(p.id)}/">${esc(p.brand)} ${esc(p.name)}</a>`;

/* ---------------------------------------------------------------- home */

export function homePage(products, meta = {}) {
  const sorted = sortBy(products, 'inr');
  return `
<section class="hero">
  <div class="wrap">
    <h1 class="hero-title">Which packaged foods give the most protein for your ₹?</h1>
    <p class="hero-sub">${products.length} products · label values · prices from named stores${meta.generated ? `, updated ${fmtDate(meta.generated)}` : ''}</p>
    ${heroChips(products)}
  </div>
</section>

<section id="rankings" class="rankings wrap" aria-labelledby="rank-title">
  <h2 id="rank-title" class="sr-only">All products, ranked</h2>
  ${productList(sorted, { sort: 'inr', limit: 10, caption: 'All products' })}
  <p class="table-note">– means the value is not yet verified. Jain* = Jain-friendly based on the printed ingredient list only, not a certification. Values are as printed by brands, not lab tested. Tap a product for label values, sources and dates.</p>
</section>

<section class="about wrap" aria-labelledby="about-title">
  <h2 id="about-title" class="section-title">Protein per rupee in India</h2>
  <p class="hero-answer">ProteinOrNot.in compares ${products.length} packaged foods sold in India by <strong>protein per rupee</strong>: how many rupees 10 g of protein costs, using the protein printed on each label and the price seen on a named store.</p>
  <p class="hero-lede">Every product gets two numbers: <strong>grams of protein per 100 kcal</strong> and <strong>rupees per 10 g of protein</strong>. Prices as seen on the date listed on each product page${meta.generated ? `; data updated ${fmtDate(meta.generated)}` : ''}.</p>
  <p><a class="btn btn-ghost btn-sm" href="/method/">How we calculate</a> <a class="btn btn-ghost btn-sm" href="/category/">Browse categories</a></p>
</section>

${seoLinks()}
`;
}

/* ------------------------------------------------------------- product */

/** Product name for the H1 with pack info dropped, since the pack size is shown once as a tag. */
const titleName = (name) =>
  String(name)
    .replace(/\s*\((?:pack of [^)]*|\d+ packs?,[^)]*|[^)]*\d+\s*x\s*\d+[^)]*)\)\s*$/i, '')
    .replace(/\s+\d+(?:\.\d+)?\s?(?:g|kg|ml)\s*$/i, '')
    .trim() || String(name);

export function productPage(p, all) {
  const cat = catName(p.category);
  const rInr = categoryRank(p, all, 'inr');
  const rP100 = categoryRank(p, all, 'p100');
  const nutUrl = safeUrl(p.nutrition_url);
  const priceUrl = safeUrl(p.price_url);
  const per100Basis = isNum(p.protein_100g) && isNum(p.kcal_100g);
  const flags = (p.flags || []).filter(Boolean);
  const noteCount = flags.length + (p.notes ? 1 : 0);

  const protein = per100Basis ? p.protein_100g : p.protein_serving;
  const kcal = per100Basis ? p.kcal_100g : p.kcal_serving;
  const basisLabel = per100Basis ? 'per 100 g' : `per serving${isNum(p.serving_g) ? ` (${g(p.serving_g)} g)` : ''}`;

  // Rank pills only mean something in a category with a few products.
  const rankBits = [];
  if (rInr && rInr.of >= 4) rankBits.push(`<li><b>#${rInr.rank}</b> of ${rInr.of} ${esc(cat.toLowerCase())} by ₹ per 10 g protein</li>`);
  if (rP100 && rP100.of >= 4) rankBits.push(`<li><b>#${rP100.rank}</b> of ${rP100.of} ${esc(cat.toLowerCase())} by protein per 100 kcal</li>`);

  const nutRow = (label, unit, k100, kServ) => {
    const v100 = isNum(p[k100]) ? `${g(p[k100])} ${unit}` : null;
    const vS = isNum(p[kServ]) ? `${g(p[kServ])} ${unit}` : null;
    const cell = (v) => (v ? src(nutUrl, v, 'nutrition label') : DASH);
    return `<tr><th scope="row">${label}</th><td>${cell(v100)}</td><td>${cell(vS)}</td></tr>`;
  };

  // Amazon.in first when listed, as the filled button; other stores follow as outlined buttons.
  const stores = [...(p.stores || [])].filter((s) => safeUrl(s.affiliate_url) || safeUrl(s.url)).sort((a, b) => (b.name === 'Amazon.in') - (a.name === 'Amazon.in'));
  const storeText = (n) => (n === 'Brand site' ? 'the brand site' : n);
  const otherStore = stores.find((s) => s.name !== p.price_store);
  const stockFlags = flags.filter((f) => /out of stock|sold out/i.test(f));
  const buyNotes = [
    ...stockFlags,
    otherStore && isNum(p.price_inr) ? `The price above was seen on ${storeText(p.price_store)}. The price on ${storeText(otherStore.name)} may differ.` : '',
  ].filter(Boolean);
  const buy = stores
    .map((s, i) => {
      const href = safeUrl(s.affiliate_url) || safeUrl(s.url);
      return `<a class="btn${i === 0 ? ' btn-buy' : ''}" href="${esc(href)}" target="_blank" rel="nofollow sponsored noopener">View on ${esc(s.name)} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>`;
    })
    .join('');
  // Phones only (see .buy-bar): price, where and when it was seen, and the main store button.
  // Hidden while the buy buttons in the summary are on screen; without JS it stays visible.
  const main = stores[0];
  const barStock = main && main.name === 'Brand site' && stockFlags.length > 0;
  const barNotes = [
    main && main.name !== p.price_store ? 'Price may differ' : '',
    barStock ? 'Out of stock when checked' : '',
    main && safeUrl(main.affiliate_url) ? 'Affiliate link' : '',
  ].filter(Boolean);
  const buyBar = main && isNum(p.price_inr) ? `
<aside class="buy-bar" id="buy-bar" aria-label="Price and store link">
  <div class="bb-info">
    <p class="bb-price"><b>${inrAuto(p.price_inr)}</b> on ${esc(storeText(p.price_store))}</p>
    <p class="bb-meta">Seen ${fmtDate(p.price_date)}</p>
  </div>
  <div class="bb-act">
    <a class="btn btn-buy" href="${esc(safeUrl(main.affiliate_url) || safeUrl(main.url))}" target="_blank" rel="nofollow sponsored noopener">View on ${esc(main.name)}<span class="sr-only"> (opens in a new tab)</span></a>
    ${barNotes.length ? `<p class="bb-meta">${barNotes.join(' · ')}</p>` : ''}
  </div>
</aside>
` : '';
  const storeNames = [...new Set([p.price_store, ...(p.stores || []).map((s) => s.name)].filter(Boolean))];

  const sameCat = sortBy(all.filter((x) => x.id !== p.id && x.category === p.category), 'inr');
  const others = sortBy(all.filter((x) => x.id !== p.id && x.category !== p.category && hasMetrics(x)), 'inr');
  const similar = [...sameCat, ...others].slice(0, 4);

  const jainText = p.jain === true ? 'Yes, based on ingredient list' : p.jain === false ? 'No, based on ingredient list' : 'Not judged';
  const ingUrl = safeUrl(p.ingredients_url);

  return `
<nav class="crumbs wrap" aria-label="Breadcrumb"><ol><li><a href="/">Rankings</a></li><li>${CATEGORY_PAGES[p.category] ? `<a href="${categoryPath(p.category)}">${esc(cat)}</a>` : esc(cat)}</li><li aria-current="page">${esc(p.name)}</li></ol></nav>

<article class="product wrap">
  <header class="product-head">
    <h1 class="product-title"><span class="p-brand">${esc(p.brand)}</span> ${esc(titleName(p.name))}</h1>
    <p class="product-badges">${dietBadge(p.veg)}${jainBadge(p.jain)}<span class="tag">${esc(p.pack_size)}</span></p>
  </header>

  <section class="summary" aria-label="Key numbers and price">
    <div class="sum-metrics">
      <div class="sum-m">
        <p class="sum-label">₹ per 10 g protein <small>Lower = costs less</small></p>
        <p class="sum-num">${isNum(p.inr_per_10g_protein) ? src(priceUrl, inr(p.inr_per_10g_protein, 2), 'price listing') : DASH}</p>
        <p class="sum-calc">${isNum(p.inr_per_10g_protein) && isNum(p._total_protein_g) ? `${inrAuto(p.price_inr)} ÷ ${g(p._total_protein_g)} g protein in pack × 10` : 'Needs price and protein per pack'}</p>
      </div>
      <div class="sum-m">
        <p class="sum-label">Protein per 100 kcal <small>Higher = more protein</small></p>
        <p class="sum-num">${isNum(p.protein_per_100kcal) ? src(nutUrl, `${g(p.protein_per_100kcal)}<small> g</small>`, 'nutrition label') : DASH}</p>
        <p class="sum-calc">${isNum(p.protein_per_100kcal) ? `${g(protein)} g protein ÷ ${g(kcal)} kcal × 100, ${basisLabel}` : 'Needs both protein and energy values'}</p>
      </div>
    </div>
    <div class="sum-price">
      <p class="price-big">${isNum(p.price_inr) ? src(priceUrl, inrAuto(p.price_inr), 'price listing') : DASH}<small> pack price</small></p>
      <p class="price-meta">On <b>${esc(p.price_store)}</b>, ${fmtDate(p.price_date)}${isNum(p.mrp_inr) && p.mrp_inr !== p.price_inr ? ` · MRP ${src(priceUrl, inrAuto(p.mrp_inr), 'price listing')}` : ''}${isNum(p.units) && p.units > 1 && isNum(p.price_per_unit_inr) ? ` · ${inr(p.price_per_unit_inr, 2)} per unit` : ''}</p>
      ${buy ? `<div class="buy">${buy}</div>` : ''}
      ${buyNotes.length ? `<p class="buy-note">${buyNotes.map(esc).join(' ')}</p>` : ''}
      <p class="price-fine">${esc(AFFILIATE_LINE)} <a href="/disclosure/">Disclosure</a>.</p>
      <p class="price-fine">Prices change often and vary by city and pincode. The ranking uses this price.</p>
    </div>
  </section>

  ${rankBits.length ? `<ul class="rank-pills" aria-label="Rank in category">${rankBits.join('')}</ul>` : ''}

  <div class="product-grid">
    <section class="panel" aria-labelledby="nut-title">
      <h2 id="nut-title" class="panel-title">Nutrition (protein and energy)</h2>
      <table class="nut-table">
        <caption>From the nutrition label, checked ${fmtDate(p.nutrition_date)}. ${nutUrl ? `<a href="${esc(nutUrl)}" target="_blank" rel="nofollow noopener">Source ↗</a>` : 'Source link pending.'}</caption>
        <thead><tr><th scope="col"><span class="sr-only">Nutrient</span></th><th scope="col">Per 100 g</th><th scope="col">Per serving${isNum(p.serving_g) ? ` <small>(${g(p.serving_g)} g)</small>` : ''}</th></tr></thead>
        <tbody>
          ${nutRow('Protein', 'g', 'protein_100g', 'protein_serving')}
          ${nutRow('Energy', 'kcal', 'kcal_100g', 'kcal_serving')}
          <tr class="nut-line"><th scope="row">Protein per serving</th><td colspan="2">${isNum(p.protein_serving) ? `${src(nutUrl, `${g(p.protein_serving)} g`, 'nutrition label')}<small> ${isNum(p.serving_g) ? `in a ${g(p.serving_g)} g serving as stated on pack` : 'serving size not stated'}${isNum(p.kcal_serving) ? `, ${g(p.kcal_serving)} kcal` : ''}</small>` : DASH}</td></tr>
        </tbody>
      </table>
    </section>

    <section class="panel" aria-labelledby="facts-title">
      <h2 id="facts-title" class="panel-title">Pack, diet and stores</h2>
      <dl class="facts">
        <div><dt>Diet</dt><dd>${dietBadge(p.veg)}</dd></div>
        <div><dt>Jain <small>(based on ingredient list)</small></dt><dd>${jainText}${p.jain_reason ? ` <small>· ${esc(p.jain_reason)}</small>` : ''}</dd></div>
        <div><dt>Pack weight</dt><dd>${isNum(p.pack_g) ? `${g(p.pack_g)} g total` : DASH}</dd></div>
        <div><dt>Protein in pack</dt><dd>${isNum(p._total_protein_g) ? `${g(p._total_protein_g)} g` : DASH}</dd></div>
        <div class="facts-wide"><dt>Stores listed</dt><dd>${storeNames.length ? esc(storeNames.join(', ')) : DASH}</dd></div>
      </dl>
      <details class="disclose">
        <summary>What does Jain-friendly mean?</summary>
        <p>${esc(JAIN_NOTE)}${ingUrl ? ` <a href="${esc(ingUrl)}" target="_blank" rel="nofollow noopener">Ingredient source ↗</a>` : ''}</p>
      </details>
    </section>
  </div>

  ${noteCount ? `<details class="disclose flag-note">
    <summary>Notes on this data (${noteCount})</summary>
    <p>How some values on this page were sourced or calculated:</p>
    ${flags.length ? `<ul>${flags.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}
    ${p.notes ? `<p>${esc(p.notes)}</p>` : ''}
  </details>` : ''}

  <p class="product-foot">Spotted a different number on the pack? ${corrLink(p)} and we will re-check it. Values are as printed by the brand, not lab tested. See <a href="/method/">how we calculate</a>.</p>
</article>

${similar.length ? `<section class="similar wrap" aria-labelledby="sim-title">
  <h2 id="sim-title" class="section-title">Similar products</h2>
  <ul class="mini-grid">${similar.map(miniCard).join('')}</ul>
</section>` : ''}
${buyBar}
`;
}

/* ----------------------------------------------------------------- seo */

const METHOD_QA = [
  {
    q: 'How is ₹ per 10 g protein calculated?',
    a: 'Pack price ÷ total protein in the pack × 10. Total protein in the pack = protein per 100 g × pack weight ÷ 100. A lower number means fewer rupees for the same amount of protein.',
  },
  {
    q: 'How is protein per 100 kcal calculated?',
    a: 'Protein (g) ÷ energy (kcal) × 100, using the values printed on the nutrition label. A higher number means more protein for the same calories.',
  },
];

const priceNote = (generated) =>
  'Prices are the prices seen on a named store on the date shown' + (generated ? ' (data updated ' + fmtDate(generated) + ')' : '') + '. They change often and vary by city, pincode and offer, so check the current price before you buy.';

function rankingQa(slug, list, generated) {
  const byInr = sortBy(list, 'inr');
  const byP100 = sortBy(list, 'p100');
  const top = byInr[0];
  const dense = byP100[0];
  const qa = [];
  if (slug === 'cheapest-protein-per-rupee') {
    qa.push({ q: 'What does protein per rupee mean?', a: 'It shows how much protein you get for the money. Here it is shown as ₹ per 10 g protein: the rupees you pay for 10 g of protein at the price seen. See the <a href="/method/">method page</a> for the formula.' });
    if (top) qa.push({ q: 'Which product on this list has the lowest ₹ per 10 g protein?', a: `${plink(top)}, at ${inr(top.inr_per_10g_protein, 2)} per 10 g protein (${inrAuto(top.price_inr)} for ${esc(top.pack_size)} on ${esc(top.price_store)}, ${fmtDate(top.price_date)}).` });
  } else if (slug === 'best-protein-bars-under-100') {
    qa.push({ q: 'Which protein bars are included here?', a: 'Protein bars that cost ₹100 or less per bar at the price seen. Multi-packs are compared per bar. ' + list.length + ' bar' + (list.length === 1 ? '' : 's') + ' meet this today.' });
    if (dense) qa.push({ q: 'Which protein bar under ₹100 has the most protein per 100 kcal?', a: `${plink(dense)}, at ${g(dense.protein_per_100kcal)} g protein per 100 kcal and ${inr(dense.inr_per_10g_protein, 2)} per 10 g protein.` });
    if (top) qa.push({ q: 'Which protein bar under ₹100 has the lowest ₹ per 10 g protein?', a: `${plink(top)}, at ${inr(top.inr_per_10g_protein, 2)} per 10 g protein.` });
  } else if (slug === 'high-protein-veg-foods') {
    qa.push({ q: 'Which products are included here?', a: 'Packaged foods marked vegetarian (green dot) on the pack, with a protein value, an energy value and a price. Egg products are not included.' });
    if (dense) qa.push({ q: 'Which vegetarian product has the most protein per 100 kcal?', a: `${plink(dense)}, at ${g(dense.protein_per_100kcal)} g protein per 100 kcal.` });
    if (top) qa.push({ q: 'Which vegetarian product has the lowest ₹ per 10 g protein?', a: `${plink(top)}, at ${inr(top.inr_per_10g_protein, 2)} per 10 g protein.` });
  } else {
    qa.push({ q: 'Which products count as high-protein snacks here?', a: 'Products in the protein bars, chips &amp; snacks, makhana and cookies categories that have a protein value, an energy value and a price.' });
    if (dense) qa.push({ q: 'Which snack on this list has the most protein per 100 kcal?', a: `${plink(dense)}, at ${g(dense.protein_per_100kcal)} g protein per 100 kcal.` });
    if (top) qa.push({ q: 'Which snack on this list has the lowest ₹ per 10 g protein?', a: `${plink(top)}, at ${inr(top.inr_per_10g_protein, 2)} per 10 g protein.` });
  }
  if (slug === 'cheapest-protein-per-rupee') qa.push(...METHOD_QA);
  else qa.push(METHOD_QA[1]);
  qa.push({ q: 'How current are these prices?', a: priceNote(generated) });
  return qa.slice(0, 5);
}

export function seoPage({ slug, title, h1, intro, lede = intro, products, explainer, metric = 'p100', generated = '' }) {
  const primary = metric === 'inr' ? 'inr' : 'p100';
  const list = sortBy(products.filter(hasMetrics), primary);

  return `
<nav class="crumbs wrap" aria-label="Breadcrumb"><ol><li><a href="/">Rankings</a></li><li aria-current="page">${esc(h1)}</li></ol></nav>
<article class="seo wrap">
  <header class="seo-head">
    <h1 class="page-title">${esc(h1)}</h1>
    <p class="lede">${esc(lede)}</p>
    <p class="page-meta">${list.length} product${list.length === 1 ? '' : 's'} · label values${generated ? ` · updated ${fmtDate(generated)}` : ''}</p>
  </header>
  ${productList(list, { sort: primary, limit: 10, caption: h1 })}
  <aside class="explainer" aria-labelledby="exp-title">
    <h2 id="exp-title">How this list is made</h2>
    ${(Array.isArray(explainer) ? explainer : [explainer]).filter(Boolean).map((t) => `<p>${esc(t)}</p>`).join('')}
    <p>Full formulas and rounding rules are on the <a href="/method/">method page</a>. Spot an error? ${corrLink()}.</p>
  </aside>
  ${qaSection(rankingQa(slug, list, generated), { id: 'rank-qa' })}
</article>
${categoryLinks(products)}
${seoLinks(slug)}
`;
}

/* ------------------------------------------------------ category pages */

export function categoryPage(cat, products, { generated = '' } = {}) {
  const d = CATEGORY_PAGES[cat];
  const inCat = products.filter((p) => p.category === cat);
  const list = sortBy(inCat, 'inr');
  const ranked = list.filter(hasMetrics);
  const top = ranked[0];
  const dense = sortBy(ranked, 'p100')[0];
  const n = inCat.length;
  const name = catName(cat);

  const answer = `This page compares ${n} ${esc(d.noun)} sold in India, sorted by protein per rupee (₹ per 10 g protein), using the protein printed on each label and the price seen.${
    top ? ` The lowest ₹ per 10 g protein here is ${plink(top)} at ${inr(top.inr_per_10g_protein, 2)}.` : ''
  }${dense && (!top || dense.id !== top.id) ? ` The most protein per 100 kcal is ${plink(dense)} at ${g(dense.protein_per_100kcal)} g.` : ''}`;

  const qa = [];
  if (top) qa.push({ q: `Which of these ${d.noun} has the lowest ₹ per 10 g protein?`, a: `${plink(top)}, at ${inr(top.inr_per_10g_protein, 2)} per 10 g protein (${inrAuto(top.price_inr)} for ${esc(top.pack_size)} on ${esc(top.price_store)}, ${fmtDate(top.price_date)}).` });
  if (dense) qa.push({ q: `Which of these ${d.noun} has the most protein per 100 kcal?`, a: `${plink(dense)}, at ${g(dense.protein_per_100kcal)} g protein per 100 kcal.` });
  qa.push(...METHOD_QA);
  qa.push({ q: 'How current are these prices?', a: priceNote(generated) });

  return `
<nav class="crumbs wrap" aria-label="Breadcrumb"><ol><li><a href="/">Rankings</a></li><li><a href="/category/">Categories</a></li><li aria-current="page">${esc(name)}</li></ol></nav>
<article class="seo wrap">
  <header class="seo-head">
    <h1 class="page-title">${esc(d.h1)}</h1>
    <p class="page-meta">${n} product${n === 1 ? '' : 's'} · label values · prices from named stores${generated ? ` · updated ${fmtDate(generated)}` : ''}</p>
  </header>
  ${productList(list, { sort: 'inr', limit: 10, caption: `${name} sold in India` })}
  <section class="summary-answer" aria-labelledby="sum-title">
    <h2 id="sum-title" class="section-title">Summary</h2>
    <p class="lede">${answer}</p>
  </section>
  ${qaSection(qa, { id: 'cat-qa' })}
</article>
${categoryLinks(products, cat)}
${seoLinks()}
`;
}

/** /category/: every category with its product count. */
export function categoryIndexPage(products, { generated = '' } = {}) {
  const cats = presentCats(products);
  return `
<nav class="crumbs wrap" aria-label="Breadcrumb"><ol><li><a href="/">Rankings</a></li><li aria-current="page">Categories</li></ol></nav>
<article class="seo wrap">
  <header class="seo-head">
    <h1 class="page-title">Categories</h1>
    <p class="lede">${products.length} packaged foods in ${cats.length} categories. Each category page is sorted by ₹ per 10 g protein and can be re-sorted by protein per 100 kcal or price.</p>
    ${generated ? `<p class="page-meta">Label values · prices from named stores · updated ${fmtDate(generated)}</p>` : ''}
  </header>
  <ul class="cat-grid">
    ${cats
      .map((c) => {
        const inCat = products.filter((p) => p.category === c);
        const low = sortBy(inCat.filter(hasMetrics), 'inr')[0];
        return `<li><a href="${categoryPath(c)}">
      <span class="cat-name">${esc(CATEGORY_PAGES[c].nav)}</span>
      <span class="cat-count">${inCat.length} product${inCat.length === 1 ? '' : 's'}</span>
      ${low ? `<span class="cat-low">Lowest ${inr(low.inr_per_10g_protein, 2)} per 10 g protein</span>` : ''}
    </a></li>`;
      })
      .join('\n    ')}
  </ul>
</article>
${seoLinks()}
`;
}

/* --------------------------------------------------------- static pages */


export function disclaimerPage() {
  return `
<article class="prose wrap">
  <p class="kicker">The fine print</p>
  <h1 class="page-title">Disclaimer</h1>
  <p class="lede">ProteinOrNot.in publishes arithmetic on publicly available information. It is a reference tool, not advice.</p>
  <h2>Where the numbers come from</h2>
  <p>Nutrition values are taken from product labels, brand websites or store listings. Prices are the prices we saw on a named store on a named date. Each product page links to these sources and shows the date they were checked.</p>
  <h2>What the numbers mean</h2>
  <p>Rankings are calculated from two ratios: grams of protein per 100 kcal, and rupees per 10 g of protein. They describe value for protein only. They do not describe taste, ingredients, quality, safety or suitability for any person, and they are not a rating of any brand.</p>
  <h2>Things change</h2>
  <p>Prices change often and vary by city, pincode, offer and pack size. Brands update recipes and labels. Always read the pack you are buying. If you find a difference, please ${corrLink(null, 'report a correction')} (it opens a public GitHub issue) and we will re-check and update the page.</p>
  <h2>Label values, not lab tests</h2>
  <p>All nutrition values are as printed by the brand on the pack, its website or a store listing. We have not lab tested any product. Where we convert per-serving values to per-100 g, or work out a pack total, the product page says so.</p>
  <h2>Jain and veg information</h2>
  <p>The veg mark is as shown on the pack or listing. ${esc(JAIN_NOTE)}</p>
  <h2>Not medical or nutrition advice</h2>
  <p>Nothing on this site is medical, dietary or nutrition advice. Talk to a qualified professional about your own needs, allergies or conditions.</p>
  <h2>Brands and trademarks</h2>
  <p>ProteinOrNot.in is independent and is not affiliated with, endorsed by or sponsored by any brand or store listed. Brand names and trademarks belong to their owners and are used only to identify products.</p>
  <h2>Links and affiliate disclosure</h2>
  <p>${esc(AFFILIATE_LINE)} Store links are marked so search engines treat them as sponsored. Rankings are sorted only by the numbers shown. Full details are on the <a href="/disclosure/">affiliate and sponsorship disclosure</a> page.</p>
  <h2>Accuracy</h2>
  <p>We check our numbers carefully, but errors are possible. The site is provided as is, without warranties of any kind.</p>
</article>`;
}

export function aboutMethodPage() {
  return `
<article class="prose wrap">
  <p class="kicker">Method</p>
  <h1 class="page-title">How we calculate</h1>
  <p class="lede">Two ratios, worked out the same way for every product, from the label and the price we saw. No scores, no weighting, no opinions.</p>

  <section class="formula">
    <h2>1. Protein per 100 kcal</h2>
    <p class="eq"><span>protein (g)</span> ÷ <span>energy (kcal)</span> × 100</p>
    <p>How much protein you get for every 100 calories. Higher means more protein for the same calories. We use the per 100 g values from the label. If the label only gives per-serving values, we use those; the ratio is the same either way.</p>
    <p class="example">Example: 20 g protein and 240 kcal per bar → 20 ÷ 240 × 100 = <b>8.3 g per 100 kcal</b>.</p>
  </section>

  <section class="formula">
    <h2>2. ₹ per 10 g protein</h2>
    <p class="eq"><span>pack price (₹)</span> ÷ <span>protein in whole pack (g)</span> × 10</p>
    <p>What you pay for every 10 g of protein at the price seen. Lower means fewer rupees per gram. Protein in the pack is protein per 100 g × pack weight ÷ 100. If the pack weight is not known, we use protein per serving × number of units.</p>
    <p class="example">Example: ₹540 for 6 bars of 60 g, 33.3 g protein per 100 g → 33.3 × 360 ÷ 100 = 119.88 g protein → 540 ÷ 119.88 × 10 = <b>₹45.05 per 10 g protein</b> (rounded only at the end).</p>
  </section>

  <section class="formula">
    <h2>3. Price per unit</h2>
    <p class="eq"><span>pack price (₹)</span> ÷ <span>units in pack</span></p>
    <p>Used for lists like protein bars under ₹100, so multi-packs are compared per bar.</p>
  </section>

  <h2>Rounding</h2>
  <p>Grams are rounded to 1 decimal place and rupees to 2 decimal places, after the calculation. Ties are broken by protein per 100 kcal, then alphabetically.</p>
  <h2>What gets ranked</h2>
  <p>Only products with a protein value, an energy value and a price are ranked. Products with a missing value still get a page, marked with a dash and a data note, until the value is verified.</p>
  <h2>Prices</h2>
  <p>Each price is the whole-pack price on one named store on one date, including any discount shown at the time. Delivery charges are not included. Prices go out of date quickly; the date is always shown next to the price.</p>
  <h2>Sources</h2>
  <p>Every number on a product page links to its source: the nutrition label or listing, and the price listing. If a source disagrees with the pack in your hand, the pack wins. Please ${corrLink(null, 'report a correction')}.</p>
  <h2>Label values, not lab tests</h2>
  <p>Every value is as printed by the brand (pack label, brand website or store listing). Nothing is lab tested by us. When a label gives only per-serving values, per-100 g values are worked out from them and the product page notes it.</p>
  <h2>Jain-friendly field</h2>
  <p>${esc(JAIN_NOTE)}</p>
  <h2>Not medical advice</h2>
  <p>These ratios compare value for protein only. They are not medical, dietary or nutrition advice. See the <a href="/disclaimer/">disclaimer</a>.</p>
</article>`;
}

export function disclosurePage() {
  return `
<article class="prose wrap">
  <p class="kicker">Money, plainly</p>
  <h1 class="page-title">Affiliate &amp; sponsorship disclosure</h1>
  <p class="lede">Short version: some Amazon.in links are affiliate links. As an Amazon Associate I earn from qualifying purchases. Rankings are pure maths and are never paid for.</p>
  <h2>Affiliate links</h2>
  <p>Some “View on Amazon.in” links on ProteinOrNot.in are Amazon affiliate links. If you buy through one, Amazon may pay us a small commission. You do not pay anything extra. Links to brand websites and other stores are plain links.</p>
  <p>As an Amazon Associate I earn from qualifying purchases.</p>
  <p>Store links are marked <code>rel="nofollow sponsored noopener"</code> for search engines.</p>
  <h2>Rankings are never paid</h2>
  <p>Every ranking is sorted only by two numbers worked out from the label and the price seen: protein per 100 kcal and ₹ per 10 g protein. No brand or store can pay to be included, to move up, or to be removed. A commission, if any, never changes a product's position. See <a href="/method/">how we calculate</a>.</p>
  <h2>Sponsorship</h2>
  <p>We have no sponsors, and we have not received free products or payment from any brand or store listed. If that ever changes, any sponsored content will be clearly labelled “Sponsored” or “Ad” next to it, in line with ASCI guidelines for advertising disclosure in India, and it will never affect the numbers.</p>
  <h2>Independence</h2>
  <p>ProteinOrNot.in is independent and not affiliated with any brand or store listed. Brand names are used only to identify products.</p>
  <h2>Questions</h2>
  <p>Think a link or label is not disclosed properly? ${corrLink(null, 'Open an issue on GitHub')}.</p>
</article>`;
}

export function notFoundPage() {
  return `
<section class="notfound wrap">
  <p class="kicker">404</p>
  <h1 class="page-title">This page has 0 g protein.</h1>
  <p class="lede">It may have moved, or the link has a typo.</p>
  <p><a class="btn btn-ink" href="/">Back to the rankings</a></p>
</section>`;
}

/* ------------------------------------------------------------ OG cards */

const OG_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1200px;height:630px;overflow:hidden}
body{background:#FBF6EA;color:#17150F;font-family:"Inter",system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;position:relative}
.disp{font-family:"Bricolage Grotesque","Inter",system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
.card{position:absolute;inset:0;padding:56px 64px 0;display:flex;flex-direction:column}
.dots{position:absolute;inset:0;background-image:radial-gradient(#E4DCC8 1.6px,transparent 1.6px);background-size:22px 22px;opacity:.9}
.top{position:relative;display:flex;justify-content:space-between;align-items:center}
.wm{display:flex;align-items:center;gap:14px;font-weight:800;font-size:34px;letter-spacing:-.02em}
.wm svg{width:58px;height:34px}
.wm .or{font-style:italic;font-weight:600;color:#B8341A;margin:0 4px;font-size:.8em}
.wm .tld{color:#6B6455;font-weight:600;font-size:.7em}
.pill{background:#17150F;color:#FBF6EA;border-radius:999px;padding:10px 22px;font-size:22px;font-weight:600}
.main{position:relative;display:flex;gap:48px;margin-top:40px;flex:1}
.left{flex:1;min-width:0}
.brand{font-size:28px;font-weight:600;color:#4D483C;margin-bottom:10px}
.name{font-size:60px;line-height:1.02;font-weight:800;letter-spacing:-.025em;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.meta{margin-top:22px;font-size:24px;color:#4D483C;display:flex;gap:14px;align-items:center;flex-wrap:wrap}
.meta .chip{border:2px solid #17150F;border-radius:8px;padding:4px 12px;font-weight:600;color:#17150F;background:#fff}
.veg{color:#0B7A3E}.nonveg{color:#8A3B12}.egg{color:#9A5B00}
.right{width:400px;display:flex;flex-direction:column;gap:18px}
.stat{background:#fff;border:3px solid #17150F;border-radius:20px;padding:20px 26px;box-shadow:8px 8px 0 #17150F}
.stat.y{background:#FFC53D}
.stat .n{font-size:84px;line-height:1;font-weight:800;letter-spacing:-.03em}
.stat .n small{font-size:40px}
.stat .l{font-size:22px;font-weight:600;margin-top:6px}
.foot{position:relative;margin:0 -64px;background:#17150F;color:#FBF6EA;padding:18px 64px;font-size:22px;display:flex;justify-content:space-between}
.foot b{color:#FFC53D}
`;

function ogDoc(title, inner) {
  return `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><title>${esc(title)}</title>
<link rel="stylesheet" href="${FONTS_HREF}">
<style>${OG_CSS}</style></head><body><div class="dots"></div>${inner}</body></html>`;
}

const OG_WM = `<div class="wm disp"><svg viewBox="0 0 44 26"><rect x="1.5" y="1.5" width="41" height="23" rx="11.5" fill="#FFC53D" stroke="#17150F" stroke-width="3"/><circle cx="30" cy="13" r="6.5" fill="#17150F"/></svg><span>Protein<span class="or">or</span>Not<span class="tld">.in</span></span></div>`;

export function ogCard(p, all = []) {
  const r = all.length ? categoryRank(p, all, 'inr') : null;
  const diet = { veg: ['veg', 'Veg'], 'non-veg': ['nonveg', 'Non-veg'], egg: ['egg', 'Contains egg'] }[p.veg] || ['', ''];
  return ogDoc(
    `${p.brand} ${p.name}`,
    `<div class="card">
  <div class="top">${OG_WM}<span class="pill">${r ? `#${r.rank} of ${r.of} ${esc(catName(p.category).toLowerCase())} by ₹/10 g protein` : esc(catName(p.category))}</span></div>
  <div class="main">
    <div class="left">
      <p class="brand">${esc(p.brand)}</p>
      <p class="name disp">${esc(p.name)}</p>
      <p class="meta"><span class="chip">${esc(p.pack_size)}</span>${diet[1] ? `<span class="chip ${diet[0]}">● ${diet[1]}</span>` : ''}<span class="chip">${esc(catName(p.category))}</span></p>
    </div>
    <div class="right">
      <div class="stat y"><p class="n disp">${g(p.protein_per_100kcal) ?? '–'}<small> g</small></p><p class="l">protein per 100 kcal</p></div>
      <div class="stat"><p class="n disp">${inr(p.inr_per_10g_protein, 2) ?? '–'}</p><p class="l">per 10 g protein</p></div>
    </div>
  </div>
  <div class="foot"><span>Price ${inrAuto(p.price_inr) ?? '–'} on ${esc(p.price_store)}, seen ${fmtDate(p.price_date)}</span><b>proteinornot.in</b></div>
</div>`
  );
}

export function ogCardSite(products = []) {
  const top = sortBy(products.filter(hasMetrics), 'inr').slice(0, 3);
  return ogDoc(
    'ProteinOrNot.in',
    `<div class="card">
  <div class="top">${OG_WM}<span class="pill">${products.length ? `${products.length} products tracked` : 'Packaged food, India'}</span></div>
  <div class="main">
    <div class="left">
      <p class="name disp" style="font-size:96px;line-height:.95">High protein?<br><span style="color:#B8341A;font-style:italic">Or not.</span></p>
      <p class="meta" style="font-size:28px;margin-top:28px">Protein per 100 kcal and ₹ per 10 g protein, for packaged food in India.</p>
    </div>
    <div class="right" style="justify-content:center">
      ${top
        .map(
          (p, i) => `<div class="stat${i === 0 ? ' y' : ''}" style="padding:14px 22px"><p class="l" style="margin:0 0 4px;font-size:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${i + 1}. ${esc(p.brand)} ${esc(p.name)}</p><p class="n disp" style="font-size:48px">${inr(p.inr_per_10g_protein, 2)}<small style="font-size:22px"> / 10 g protein</small></p></div>`
        )
        .join('')}
    </div>
  </div>
  <div class="foot"><span>Sorted by numbers. Every number sourced.</span><b>proteinornot.in</b></div>
</div>`
  );
}

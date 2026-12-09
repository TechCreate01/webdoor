import { NAV, FOOTER_COLUMNS, LEGAL_LINKS, SITE, CURRENCIES, TLDS, TESTIMONIALS } from './data.mjs';

/* ------------------------------------------------------------------ icons */
const ICONS = {
  bolt: '<path d="M13 2 4.5 13.5H11l-1 8.5L19.5 10H13l0-8Z"/>',
  shield: '<path d="M12 3 5 6v6c0 4.4 3 7.7 7 9 4-1.3 7-4.6 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
  panel: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 9v11"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',
  backup: '<path d="M4 7c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Z"/><path d="M4 7v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  support: '<path d="M4 13a8 8 0 0 1 16 0"/><rect x="2.5" y="13" width="4" height="7" rx="2"/><rect x="17.5" y="13" width="4" height="7" rx="2"/><path d="M19.5 20a3.5 3.5 0 0 1-3.5 2h-2"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9 2 2-2 2 2 2-3 3-2-2-2 2"/>',
  scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M20 8V5a1 1 0 0 0-1-1h-3M4 16v3a1 1 0 0 0 1 1h3M20 16v3a1 1 0 0 1-1 1h-3"/><path d="M4 12h16"/>',
  pulse: '<path d="M3 12h4l2.5-7 4 14L16 12h5"/>',
  firewall: '<path d="M3 5h18v14H3z"/><path d="M3 10h18M3 15h18M8 5v5M16 5v5M12 10v5M8 15v4M16 15v4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/>',
  audit: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h7"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18"/>',
  cart: '<path d="M3 4h2l2.4 11.2A2 2 0 0 0 9.4 17h8.2a2 2 0 0 0 2-1.6L21 8H6"/><circle cx="10" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m4 19 6-6 4 4 3-3 4 5"/>',
  building: '<path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 10h4a1 1 0 0 1 1 1v10M3 21h18"/><path d="M8 8h3M8 12h3M8 16h3"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/>',
  home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  code: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M13 4l-2 16"/>',
  wp: '<circle cx="12" cy="12" r="9"/><path d="m6 9 3 8 2.5-6M13 17l3-8 1.5 4"/>',
  cloud: '<path d="M7 18a4 4 0 0 1-.6-8A5.5 5.5 0 0 1 17 9.5 4.5 4.5 0 0 1 17.5 18H7Z"/>',
  gauge: '<path d="M4 18a9 9 0 1 1 16 0"/><path d="m12 14 4-5"/><circle cx="12" cy="16" r="1.6"/>',
  database: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/>',
  sparkles: '<path d="m12 3 1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3Z"/><path d="M18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9L18 15Z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  cursor: '<path d="m5 3 6.5 17 2.2-6.3L20 11.5 5 3Z"/>',
  mobile: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  arrow: '<path d="M5 12h13M13 6l6 6-6 6"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  download: '<path d="M12 3v12M7 11l5 5 5-5M4 20h16"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  box: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
  ticket: '<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-3a2 2 0 0 0 0-4V8Z"/><path d="M9 9h6M9 13h6"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-5M12 16V8M16 16v-7"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>',
  logout: '<path d="M10 4H5v16h5"/><path d="M14 8l4 4-4 4M8 12h10"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/>',
};

export function icon(name, cls = '') {
  const path = ICONS[name] || ICONS.check;
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${path}</svg>`;
}

/* ------------------------------------------------------------------ layout */
const money = (n) => n.toFixed(2);

export function layout({
  slug,
  title,
  description,
  body,
  bodyClass = '',
  extraScripts = [],
  jsonLd = null,
  canonical,
  ogImage = 'assets/img/hero-infrastructure.jpg',
  noindex = false,
}) {
  const pageTitle = title.includes('Webdoor') ? title : `${title} | Webdoor`;
  const url = `${SITE.url}/${canonical || (slug === 'index.html' ? '' : slug)}`;
  const scripts = ['assets/js/site.js', ...extraScripts]
    .map((s) => `    <script type="module" src="${s}"></script>`)
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${pageTitle}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${url}">
${noindex ? '  <meta name="robots" content="noindex, nofollow">\n' : ''}  <meta name="theme-color" content="#101B36">
  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Webdoor">
  <meta property="og:title" content="${pageTitle}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${SITE.url}/${ogImage}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${pageTitle}">
  <meta name="twitter:description" content="${description}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/app.css">
  <script src="assets/js/config.js"></script>
${jsonLd ? `  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ''}
${scripts}
</head>
<body class="${bodyClass}">
  <a class="skip-link" href="#main">Skip to content</a>
  ${topbar()}
  ${header(slug)}
  <main id="main">
${body}
  </main>
  ${footer()}
  <div class="toast-stack" data-toast-stack aria-live="polite"></div>
</body>
</html>
`;
}

function topbar() {
  return `  <div class="topbar">
    <div class="container topbar-inner">
      <p><span class="pill pill-soft">Demo platform</span> Payments and hosting provisioning are not connected yet \u2014 orders are stored locally and no card is charged.</p>
      <a href="about.html#demo">Platform status ${icon('arrow', 'icon-sm')}</a>
    </div>
  </div>`;
}

function header(slug) {
  const items = NAV.map((item) => {
    const active = item.href === slug || (item.children || []).some((c) => c.href === slug);
    if (!item.children) {
      return `        <a class="nav-link${active ? ' is-active' : ''}" href="${item.href}">${item.label}</a>`;
    }
    const children = item.children
      .map(
        (c) =>
          `            <a class="nav-menu-link" href="${c.href}"><span>${c.label}</span><small>${c.desc}</small></a>`
      )
      .join('\n');
    return `        <div class="nav-item has-menu">
          <button class="nav-link nav-toggle${active ? ' is-active' : ''}" type="button" aria-expanded="false" aria-haspopup="true">${item.label} ${icon('chevron', 'icon-sm caret')}</button>
          <div class="nav-menu" role="group" aria-label="${item.label}">
${children}
          </div>
        </div>`;
  }).join('\n');

  return `  <header class="site-header" data-header>
    <div class="container header-inner">
      <a class="brand" href="index.html" aria-label="Webdoor home">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none"><path d="M6 27V8.6c0-1 .6-1.9 1.5-2.3l8-3.4c1.3-.6 2.8.4 2.8 1.8V27" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M18.3 11.5 24 13.9c.7.3 1.2 1 1.2 1.8V27" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="13.6" cy="17.4" r="1.5" fill="currentColor"/><path d="M4 27h24" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
        </span>
        <span class="brand-word">WEBDOOR</span>
      </a>

      <nav class="site-nav" id="site-nav" aria-label="Main navigation">
${items}
        <div class="nav-actions-mobile">
          <a class="btn btn-ghost" href="login.html" data-header-login>Login</a>
          <a class="btn btn-primary" href="register.html">Get Started</a>
        </div>
      </nav>

      <div class="header-actions">
        <label class="sr-only" for="currency-select">Currency</label>
        <select class="currency-select" id="currency-select" data-currency>
${Object.values(CURRENCIES).map((c) => `          <option value="${c.code}">${c.code}</option>`).join('\n')}
        </select>
        <a class="icon-btn cart-link" href="cart.html" aria-label="Shopping cart">
          ${icon('cart')}<span class="cart-count" data-cart-count hidden>0</span>
        </a>
        <a class="nav-link header-login" href="login.html" data-header-login>Login</a>
        <a class="btn btn-primary btn-sm" href="register.html">Get Started</a>
        <button class="icon-btn menu-toggle" type="button" data-menu-toggle aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">
          ${icon('menu')}
        </button>
      </div>
    </div>
  </header>`;
}

function footer() {
  const cols = FOOTER_COLUMNS.map(
    (col) => `        <div class="footer-col">
          <h3>${col.title}</h3>
          <ul>
${col.links.map((l) => `            <li><a href="${l.href}">${l.label}</a></li>`).join('\n')}
          </ul>
        </div>`
  ).join('\n');

  return `  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        <a class="brand brand-footer" href="index.html" aria-label="Webdoor home">
          <span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M6 27V8.6c0-1 .6-1.9 1.5-2.3l8-3.4c1.3-.6 2.8.4 2.8 1.8V27" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M18.3 11.5 24 13.9c.7.3 1.2 1 1.2 1.8V27" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M4 27h24" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></span>
          <span class="brand-word">WEBDOOR</span>
        </a>
        <p>Domains, hosting and the tools to launch, manage and scale your website \u2014 from your first page to your thousandth visitor.</p>
        <p class="footer-tagline">${SITE.tagline}</p>
        <form class="newsletter" data-newsletter novalidate>
          <label for="newsletter-email">Product updates, no spam</label>
          <div class="newsletter-row">
            <input id="newsletter-email" type="email" name="email" placeholder="you@company.com" autocomplete="email" required>
            <button class="btn btn-primary btn-sm" type="submit">Subscribe</button>
          </div>
          <p class="form-note" data-newsletter-note></p>
        </form>
      </div>
${cols}
    </div>

    <div class="container footer-bottom">
      <div class="footer-legal">
        <p>\u00a9 <span data-year>2026</span> ${SITE.legalName}. All rights reserved.</p>
        <ul>
${LEGAL_LINKS.map((l) => `          <li><a href="${l.href}">${l.label}</a></li>`).join('\n')}
          <li><a href="sitemap.xml">Sitemap</a></li>
        </ul>
      </div>
      <div class="footer-meta">
        <p class="footer-demo"><strong>Demo site.</strong> Accounts, orders and invoices live in your browser. Payments, domain provisioning and hosting provisioning are not connected.</p>
        <ul class="social-links">
          <li><a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a></li>
          <li><a href="https://x.com/" target="_blank" rel="noopener noreferrer" aria-label="X">X</a></li>
          <li><a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">ig</a></li>
          <li><a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube">yt</a></li>
        </ul>
      </div>
    </div>
  </footer>`;
}

/* ------------------------------------------------------------------ blocks */
export function section({ id = '', kicker = '', title = '', lede = '', body = '', tone = '', extraClass = '', container = true }) {
  return `    <section class="section ${tone ? `tone-${tone}` : ''} ${extraClass}"${id ? ` id="${id}"` : ''}>
      <div class="${container ? 'container' : ''}">
${kicker ? `        <p class="kicker">${kicker}</p>\n` : ''}${title ? `        <h2 class="section-title">${title}</h2>\n` : ''}${lede ? `        <p class="section-lede">${lede}</p>\n` : ''}${body}
      </div>
    </section>`;
}

export function pageHero({ kicker, title, lede, primary, secondary, crumbs = [], aside = '' }) {
  const crumbHtml = crumbs.length
    ? `        <nav class="breadcrumb" aria-label="Breadcrumb"><ol>${crumbs
        .map((c, i) =>
          i === crumbs.length - 1
            ? `<li aria-current="page">${c.label}</li>`
            : c.href
              ? `<li><a href="${c.href}">${c.label}</a></li>`
              : `<li><span>${c.label}</span></li>`
        )
        .join('')}</ol></nav>\n`
    : '';
  return `    <section class="page-hero">
      <div class="container page-hero-inner${aside ? ' has-aside' : ''}">
        <div class="page-hero-copy">
${crumbHtml}${kicker ? `          <p class="kicker">${kicker}</p>\n` : ''}          <h1>${title}</h1>
          <p class="page-lede">${lede}</p>
          ${
            primary || secondary
              ? `<div class="btn-row">${primary ? `<a class="btn btn-primary" href="${primary.href}">${primary.label}</a>` : ''}${secondary ? `<a class="btn btn-outline" href="${secondary.href}">${secondary.label}</a>` : ''}</div>`
              : ''
          }
        </div>
${aside ? `        <div class="page-hero-aside">${aside}</div>\n` : ''}      </div>
    </section>`;
}

export function homeHero() {
  return `    <section class="hero">
      <div class="hero-glow" aria-hidden="true"></div>
      <div class="container hero-inner">
        <div class="hero-copy">
          <p class="kicker">Hosting \u00b7 Domains \u00b7 Development</p>
          <h1>Everything you need to build your online presence.</h1>
          <p class="hero-lede">From your first domain to powerful cloud hosting, WEBDOOR gives you the tools and technology to launch, manage and scale your digital business.</p>
          <div class="btn-row">
            <a class="btn btn-primary btn-lg" href="register.html">Get Started</a>
            <a class="btn btn-outline btn-lg" href="hosting.html">Explore Hosting</a>
          </div>
          <ul class="hero-points">
            <li>${icon('check')} Real domain availability checks</li>
            <li>${icon('check')} USD, INR, GBP and EUR pricing</li>
            <li>${icon('check')} Free SSL where supported</li>
          </ul>
        </div>
        <div class="hero-visual">
          <div class="hero-art">
            <img src="assets/img/hero-infrastructure.jpg" alt="Illustration of networked cloud hosting infrastructure" width="1392" height="752" fetchpriority="high">
          </div>
          <div class="float-card float-card-usage">
            <p class="float-label">Resource usage</p>
            <div class="meter-row"><span>CPU</span><div class="meter"><i style="width:34%"></i></div><b>34%</b></div>
            <div class="meter-row"><span>RAM</span><div class="meter"><i style="width:52%"></i></div><b>52%</b></div>
            <div class="meter-row"><span>Disk</span><div class="meter"><i style="width:21%"></i></div><b>21%</b></div>
          </div>
          <div class="float-card float-card-site">
            <span class="dot"></span>
            <div>
              <p class="float-label">yourbusiness.com</p>
              <p class="float-meta">SSL active \u00b7 published</p>
            </div>
            ${icon('check', 'float-check')}
          </div>
        </div>
      </div>
      ${domainSearch({ compact: true })}
    </section>`;
}

/* ------------------------------------------------------------- domain search */
export function domainSearch({ compact = false, id = 'domain-search' } = {}) {
  const chips = TLDS.map(
    (t) =>
      `<button class="tld-chip${t.popular ? ' is-popular' : ''}" type="button" data-tld="${t.tld}">${t.tld} <span>$${money(t.registration)}</span></button>`
  ).join('');
  return `    <div class="domain-bar${compact ? ' domain-bar-hero' : ''}" id="${id}">
      <div class="container domain-bar-inner">
        <form class="domain-form" data-domain-search novalidate>
          <label class="sr-only" for="domain-input-${id}">Domain name</label>
          <div class="domain-input-wrap">
            ${icon('search', 'domain-icon')}
            <input id="domain-input-${id}" name="domain" type="text" inputmode="url" autocomplete="off" spellcheck="false" placeholder="Enter your desired domain name" aria-describedby="domain-help">
            <button class="btn btn-primary" type="submit">Search Domain</button>
          </div>
          <p class="form-note" id="domain-help">We check live registration data. Available names show our price and renewal before you add them to the cart.</p>
        </form>
        <div class="tld-row" aria-label="Popular extensions">${chips}</div>
      </div>
      <div class="domain-results" data-domain-results hidden>
        <div class="container" data-domain-results-body></div>
      </div>
      <noscript><p class="container form-note">Domain search needs JavaScript. You can also ask us to check a name on the <a href="contact.html">contact page</a>.</p></noscript>
    </div>`;
}

/* ------------------------------------------------------------------ cards */
export function featureCards(items, { cols = 3, tone = '' } = {}) {
  return `      <div class="card-grid cols-${cols}${tone ? ` tone-${tone}` : ''}">
${items
  .map(
    (i) => `        <article class="feature-card">
          <span class="feature-icon">${icon(i.icon)}</span>
          <h3>${i.title}</h3>
          <p>${i.text}</p>
${i.href ? `          <a class="text-link" href="${i.href}">${i.linkLabel || 'Learn more'} ${icon('arrow', 'icon-sm')}</a>\n` : ''}        </article>`
  )
  .join('\n')}
      </div>`;
}

function priceMarkup(plan, cycle) {
  const amount = cycle === 'annual' ? plan.annual : plan.monthly;
  const renewal = cycle === 'annual' ? plan.annualRenewal : plan.renewal;
  const period = cycle === 'annual' ? '/yr' : '/mo';
  return `<div class="plan-price">
          <span class="amount" data-plan-amount>$${money(amount)}</span><span class="period">${period}</span>
          <p class="renewal">Renews at <span data-plan-renewal>$${money(renewal)}</span>${period}</p>
        </div>`;
}

export function planCards(plans, { cycle = 'monthly', id = 'plans', fixedCycle = false } = {}) {
  return `      <div class="plan-grid" id="${id}">
${plans
  .map(
    (plan) => `        <article class="plan-card${plan.recommended ? ' is-featured' : ''}" data-plan-id="${plan.id}" data-category="${plan.category}" data-plan-cycle="${cycle}"${fixedCycle ? ' data-fixed-cycle' : ''}>
          ${plan.recommended ? '<span class="plan-badge">Recommended</span>' : ''}
          <div class="plan-head">
            <span class="plan-tier">${plan.tier}</span>
            <h3 data-plan-name>${plan.name}</h3>
            <p data-plan-summary>${plan.summary}</p>
          </div>
          ${priceMarkup(plan, cycle)}
          <ul class="spec-list" data-plan-specs>
${Object.values(plan.specs).map((v) => `            <li>${v}</li>`).join('\n')}
          </ul>
          <ul class="check-list" data-plan-features>
${plan.features.map((f) => `            <li>${icon('check', 'icon-sm')} ${f}</li>`).join('\n')}
          </ul>
          <div class="plan-actions">
            <button class="btn btn-primary" type="button" data-add-plan="${plan.id}">Buy Now</button>
            <a class="compare-link" href="pricing.html#compare">Compare plans</a>
          </div>
        </article>`
  )
  .join('\n')}
      </div>`;
}

export function compareTable(plans) {
  const rows = [
    ['Websites', 'websites'],
    ['Storage', 'storage'],
    ['SSL', 'ssl'],
    ['Email', 'email'],
    ['Backups', 'backups'],
    ['Resources', 'resources'],
  ];
  const head = plans.map((p) => `<th scope="col">${p.name}${p.recommended ? '<span class="plan-badge">Recommended</span>' : ''}</th>`).join('');
  const body = rows
    .map(
      ([label, key]) =>
        `<tr><th scope="row">${label}</th>${plans.map((p) => `<td>${p.specs[key] || '\u2014'}</td>`).join('')}</tr>`
    )
    .join('');
  const price = `<tr><th scope="row">Starting price</th>${plans
    .map((p) => `<td><strong>$${money(p.monthly)}</strong>/mo<br><small>Renews at $${money(p.renewal)}/mo</small></td>`)
    .join('')}</tr>`;
  return `      <div class="table-wrap">
        <table class="compare-table">
          <thead><tr><th scope="col">Feature</th>${head}</tr></thead>
          <tbody>${body}${price}</tbody>
        </table>
      </div>`;
}

export function ctaBand({ title, text, primary, secondary }) {
  return `    <section class="cta-band">
      <div class="container cta-inner">
        <div>
          <h2>${title}</h2>
          <p>${text}</p>
        </div>
        <div class="btn-row">
          <a class="btn btn-light" href="${primary.href}">${primary.label}</a>
          ${secondary ? `<a class="btn btn-outline-light" href="${secondary.href}">${secondary.label}</a>` : ''}
        </div>
      </div>
    </section>`;
}

export function faqBlock(items, { title = 'Frequently asked questions', kicker = 'FAQ', id = 'faq', lede = '' } = {}) {
  return `    <section class="section" id="${id}">
      <div class="container faq-layout">
        <div class="faq-intro">
          <p class="kicker">${kicker}</p>
          <h2 class="section-title">${title}</h2>
          ${lede ? `<p class="section-lede">${lede}</p>` : ''}
          <a class="text-link" href="contact.html">Still have a question? ${icon('arrow', 'icon-sm')}</a>
        </div>
        <div class="faq-list">
${items.map((f) => `          <details class="faq-item">
            <summary>${f.q}</summary>
            <div class="faq-answer"><p>${f.a}</p></div>
          </details>`).join('\n')}
        </div>
      </div>
    </section>`;
}

export function testimonialSlider(items = TESTIMONIALS) {
  return `    <section class="section tone-dark" id="testimonials">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="kicker">Testimonials</p>
            <h2 class="section-title">What customers say</h2>
          </div>
          <p class="sample-note">Sample content shown for layout. These are not real customer reviews or ratings.</p>
        </div>
        <div class="testi-wrap">
          <button class="icon-btn testi-btn" type="button" data-testi-prev aria-label="Previous testimonial">${icon('arrow', 'icon-flip')}</button>
          <div class="testi-track" data-testi-track tabindex="0" aria-label="Testimonials">
${items
  .map(
    (t) => `            <figure class="testi-card">
              <blockquote>\u201c${t.quote}\u201d</blockquote>
              <figcaption><strong>${t.name}</strong><span>${t.detail}</span></figcaption>
            </figure>`
  )
  .join('\n')}
          </div>
          <button class="icon-btn testi-btn" type="button" data-testi-next aria-label="Next testimonial">${icon('arrow')}</button>
        </div>
      </div>
    </section>`;
}

export function splitFeature({ kicker, title, text, list = [], cta, media, mediaAlt, reverse = false, badge = '' }) {
  return `    <section class="section split-section${reverse ? ' is-reversed' : ''}">
      <div class="container split">
        <div class="split-copy">
          <p class="kicker">${kicker}</p>
          <h2 class="section-title">${title}</h2>
          <p class="section-lede">${text}</p>
          ${
            list.length
              ? `<ul class="split-list">${list.map((l) => `<li>${icon('check', 'icon-sm')} ${l}</li>`).join('')}</ul>`
              : ''
          }
          ${cta ? `<a class="btn btn-primary" href="${cta.href}">${cta.label}</a>` : ''}
        </div>
        <div class="split-media">
          <img src="${media}" alt="${mediaAlt}" loading="lazy" width="1184" height="880">
          ${badge ? `<span class="media-badge">${badge}</span>` : ''}
        </div>
      </div>
    </section>`;
}

export function pricingToggle(cycle = 'monthly') {
  return `      <div class="cycle-toggle" data-cycle-toggle role="group" aria-label="Billing period">
        <button type="button" class="${cycle === 'monthly' ? 'is-active' : ''}" data-cycle="monthly">Monthly</button>
        <button type="button" class="${cycle === 'annual' ? 'is-active' : ''}" data-cycle="annual">Annual <span class="save-tag">save 20%</span></button>
      </div>`;
}

export function processSteps(steps) {
  return `      <ol class="process">
${steps
  .map(
    (s) => `        <li>
          <span class="process-num">${s.step}</span>
          <h3>${s.title}</h3>
          <p>${s.text}</p>
        </li>`
  )
  .join('\n')}
      </ol>`;
}

export function statusList(items) {
  return `      <ul class="status-list">
${items
  .map(
    (i) => `        <li>
          <span class="status-dot ${i.connected ? 'is-on' : ''}"></span>
          <div><strong>${i.name}</strong><span>${i.note}</span></div>
          <span class="status-tag ${i.connected ? 'is-on' : ''}">${i.connected ? 'Connected' : 'Not connected'}</span>
        </li>`
  )
  .join('\n')}
      </ul>`;
}

export function infoNote(text, tone = 'info') {
  return `      <div class="note note-${tone}">${icon(tone === 'warn' ? 'audit' : 'check')}<p>${text}</p></div>`;
}

export function statRow(stats) {
  return `      <ul class="stat-row">
${stats.map((s) => `        <li><strong>${s.value}</strong><span>${s.label}</span></li>`).join('\n')}
      </ul>`;
}

export function logoStrip() {
  return `      <div class="logo-strip">
        <p>Built for the stack you already use</p>
        <ul>
          <li>WordPress</li><li>WooCommerce</li><li>Node.js</li><li>PHP</li><li>MySQL</li><li>PostgreSQL</li><li>Next.js</li><li>Shopify</li>
        </ul>
      </div>`;
}

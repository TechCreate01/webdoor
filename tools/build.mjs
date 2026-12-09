import { writeFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { layout } from './lib/components.mjs';
import { SITE } from './lib/data.mjs';
import home from './lib/pages/home.mjs';
import hosting from './lib/pages/hosting.mjs';
import domains from './lib/pages/domains.mjs';
import solutions from './lib/pages/solutions.mjs';
import company from './lib/pages/company.mjs';
import commerce from './lib/pages/commerce.mjs';
import legal from './lib/pages/legal.mjs';

const ROOT = process.cwd();
const pages = [home, ...hosting, ...domains, ...solutions, ...company, ...commerce, ...legal];
const NOINDEX = new Set(['404.html', 'account.html', 'admin.html', 'cart.html', 'checkout.html', 'order-confirmation.html', 'login.html', 'register.html']);

const slugs = new Set();
for (const page of pages) {
  if (slugs.has(page.slug)) throw new Error(`Duplicate page slug: ${page.slug}`);
  slugs.add(page.slug);
}

let missing = 0;
const generated = new Map();

for (const page of pages) {
  const html = layout({
    ...page,
    noindex: NOINDEX.has(page.slug),
  });
  generated.set(page.slug, html);
  await writeFile(path.join(ROOT, page.slug), html, 'utf8');
}

/* ------------------------------------------------------------------- sitemap */
const priority = (slug) =>
  slug === 'index.html' ? '1.0' : ['hosting.html', 'domains.html', 'pricing.html'].includes(slug) ? '0.9' : NOINDEX.has(slug) ? '0.3' : '0.7';

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .filter((p) => !NOINDEX.has(p.slug))
  .map(
    (p) =>
      `  <url>\n    <loc>${SITE.url}/${p.slug === 'index.html' ? '' : p.slug}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${p.slug === 'index.html' || p.slug === 'blog.html' ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${priority(p.slug)}</priority>\n  </url>`
  )
  .join('\n')}
</urlset>
`;
await writeFile(path.join(ROOT, 'sitemap.xml'), sitemap, 'utf8');

await writeFile(
  path.join(ROOT, 'robots.txt'),
  `# Webdoor\nUser-agent: *\nAllow: /\nDisallow: /admin.html\nDisallow: /account.html\nDisallow: /checkout.html\nDisallow: /order-confirmation.html\n\nSitemap: ${SITE.url}/sitemap.xml\n`,
  'utf8'
);

await writeFile(
  path.join(ROOT, 'assets/img/favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#101B36"/><g fill="none" stroke="#38BDF8" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M7 26V9.4c0-.9.5-1.7 1.3-2l7-3c1.1-.5 2.4.3 2.4 1.5V26"/><path d="M17.7 12.4 22.6 14.5c.6.3 1 .9 1 1.6V26"/><path d="M5 26h22"/></g><circle cx="13.4" cy="17" r="1.2" fill="#38BDF8"/></svg>\n`,
  'utf8'
);

/* -------------------------------------------------------------- link checker */
const allHrefs = new Set();
const assetTargets = new Set();
for (const html of generated.values()) {
  for (const m of html.matchAll(/href="([^"#?]+)(?:[^"]*)?"/g)) {
    const href = m[1];
    if (href === 'undefined') {
      console.error('UNDEFINED LINK TARGET in generated HTML');
      missing++;
      continue;
    }
    if (/^(https?:|mailto:|tel:|\/\/)/.test(href)) continue;
    allHrefs.add(href);
  }
  for (const m of html.matchAll(/(?:src|content)="(assets\/[^"?]+)"/g)) {
    assetTargets.add(m[1]);
  }
}
for (const href of allHrefs) {
  if (href === 'sitemap.xml' || href === 'robots.txt') continue;
  const target = path.join(ROOT, href);
  if (!existsSync(target)) {
    console.error(`MISSING LINK TARGET: ${href}`);
    missing++;
  }
}
for (const asset of assetTargets) {
  if (!existsSync(path.join(ROOT, asset))) {
    console.error(`MISSING ASSET: ${asset}`);
    missing++;
  }
}

/* --------------------------------------------------------- unreferenced pages */
const referenced = new Set([...allHrefs].filter((h) => h.endsWith('.html')));
const unreferenced = [...slugs].filter((s) => s !== 'index.html' && !referenced.has(s));
if (unreferenced.length) console.warn(`Pages not linked from any page: ${unreferenced.join(', ')}`);

console.log(`Built ${pages.length} pages, sitemap.xml, robots.txt, favicon.svg.`);
console.log(`Checked ${allHrefs.size} internal link targets and ${assetTargets.size} assets; ${missing} missing.`);

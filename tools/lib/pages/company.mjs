import {
  pageHero,
  section,
  featureCards,
  planCards,
  ctaBand,
  faqBlock,
  compareTable,
  infoNote,
  pricingToggle,
  statusList,
  icon,
  statRow,
} from '../components.mjs';
import { HOSTING_PLANS, EMAIL_PLANS, SSL_PLANS, FAQ_GROUPS, BLOG_POSTS, KB_ARTICLES, ALL_FAQS, SITE } from '../data.mjs';

/* -------------------------------------------------------------------- pricing */
const pricingPage = {
  slug: 'pricing.html',
  title: 'Pricing \u2014 Hosting, Email & SSL Plans',
  description:
    'Webdoor pricing for web hosting, business email and SSL certificates. Monthly and annual billing, renewal prices shown up front and plans in USD, INR, GBP or EUR.',
  body: `
${pageHero({
  kicker: 'Pricing',
  title: 'Prices you can check twice.',
  lede: 'First-term and renewal pricing are shown together, tax is calculated at checkout, and every plan can be upgraded or cancelled from your dashboard.',
  primary: { label: 'Compare all plans', href: '#compare' },
  secondary: { label: 'Talk to sales', href: 'contact.html?topic=sales' },
  crumbs: [{ label: 'Home', href: 'index.html' }, { label: 'Pricing' }],
})}

    <section class="section section-tight">
      <div class="container">
        <ul class="anchor-chips">
          <li><a href="#hosting">Hosting</a></li>
          <li><a href="#email">Business email</a></li>
          <li><a href="#ssl">SSL certificates</a></li>
          <li><a href="#compare">Compare</a></li>
        </ul>
${infoNote('All prices are demonstration values and exclude tax. Switch currency in the header; conversion is indicative and the checkout currency is confirmed before payment.')}
      </div>
    </section>

${section({
  id: 'hosting',
  kicker: 'Hosting',
  title: 'Hosting plans',
  lede: 'Monthly or annual billing. Annual billing is charged once per year at the discounted rate.',
  body: `${pricingToggle('monthly')}
${planCards(HOSTING_PLANS)}`,
})}

${section({
  id: 'email',
  kicker: 'Email',
  title: 'Business email plans',
  lede: 'Mailboxes on your own domain, billed monthly or annually. Storage is per mailbox.',
  body: planCards(EMAIL_PLANS),
})}

${section({
  id: 'ssl',
  kicker: 'SSL',
  title: 'SSL certificates',
  lede: 'Annual certificates. Free certificates remain available where hosting supports them.',
  body: planCards(SSL_PLANS, { cycle: 'annual', fixedCycle: true }),
})}

${section({
  id: 'compare',
  kicker: 'Compare',
  title: 'Hosting comparison',
  body: `${compareTable(HOSTING_PLANS)}
      <div class="inline-actions">
        <a class="btn btn-outline" href="hosting.html#plans">Hosting details</a>
        <a class="btn btn-ghost" href="contact.html?topic=sales">Ask about custom limits</a>
      </div>`,
})}

${section({
  kicker: 'Billing',
  title: 'How billing works.',
  body: featureCards([
    { icon: 'audit', title: 'Tax at checkout', text: 'Applicable tax is calculated from your billing location and shown as a separate line before you pay.' },
    { icon: 'clock', title: 'Renewal reminders', text: 'You receive a reminder before renewal with the exact amount, and auto-renew can be disabled per product.' },
    { icon: 'chart', title: 'Plan changes', text: 'Upgrades are prorated immediately; downgrades apply at the next renewal to avoid removing resources mid-term.' },
    { icon: 'download', title: 'Invoices', text: 'Every paid order generates an invoice you can download or print from My Account.' },
  ], { cols: 4 }),
})}

${faqBlock(FAQ_GROUPS[1].items, { title: 'Billing questions' })}

${ctaBand({
  title: 'Pick a plan and launch.',
  text: 'Create an account, choose hosting and add a domain in the same cart.',
  primary: { label: 'Get Started', href: 'register.html' },
  secondary: { label: 'Contact Sales', href: 'contact.html?topic=sales' },
})}
`,
};

/* ---------------------------------------------------------------------- about */
const aboutPage = {
  slug: 'about.html',
  title: 'About Webdoor \u2014 Hosting & Website Platform',
  description:
    'Webdoor is a web hosting, domain and website development platform built around clear pricing, one management panel and integration readiness.',
  body: `
${pageHero({
  kicker: 'About Webdoor',
  title: 'A door is the simplest interface there is.',
  lede: 'Webdoor exists to make the technical side of a website predictable: a name, a plan, a panel, an invoice. Everything else should be your business.',
  primary: { label: 'Contact us', href: 'contact.html' },
  secondary: { label: 'See pricing', href: 'pricing.html' },
  crumbs: [{ label: 'Home', href: 'index.html' }, { label: 'About Us' }],
})}

${section({
  kicker: 'Why we built this',
  title: 'Hosting is infrastructure, but buying it is often guesswork.',
  body: `      <div class="prose">
        <p>Most hosting decisions are made on a pricing table with an asterisk. The first term is discounted, the renewal is not, the storage number is shared, and the mailbox count is buried in a footnote. Then comes the migration, the DNS change and the SSL certificate that nobody remembered to renew.</p>
        <p>Webdoor is designed around the opposite: show renewal pricing on the same card as the intro price, check domain availability against live registry data instead of guessing, keep DNS, mailboxes, certificates and invoices in one account, and publish which provider integrations are actually connected.</p>
        <p>This site is a working demonstration of that platform. Accounts, carts, orders, invoices and support tickets are functional and stored in your browser. Payments and hosting provisioning are deliberately not connected, and the site says so rather than pretending otherwise.</p>
      </div>
${statRow([
  { value: '4', label: 'hosting tiers from starter to agency' },
  { value: '4', label: 'billing currencies supported' },
  { value: '8', label: 'domain extensions in search' },
  { value: '29', label: 'pages in this platform' },
])}`,
})}

${section({
  kicker: 'Principles',
  title: 'How we work.',
  body: featureCards([
    { icon: 'audit', title: 'No invented facts', text: 'No fictional certifications, awards, uptime percentages or data-centre locations. If a number is a plan allocation, it is labelled as one.' },
    { icon: 'chart', title: 'Price clarity', text: 'Registration and renewal prices appear together, along with the billing period and what is excluded.' },
    { icon: 'layers', title: 'One account', text: 'Domains, hosting, email, certificates and support belong to the same login and the same invoice.' },
    { icon: 'key', title: 'Your data stays yours', text: 'Domains and hosting are registered to you. Project files transfer to you at handover.' },
    { icon: 'support', title: 'Documented support', text: 'Every support answer that matters gets written into the knowledge base so the next person can find it.' },
    { icon: 'scan', title: 'Honest status', text: 'Integrations are listed as connected only when they are configured and operating.' },
  ]),
})}

${section({
  kicker: 'Platform status',
  title: 'What is actually connected.',
  lede: 'This is the honest version of a status page. The storefront works; external providers are not configured on this deployment.',
  body: statusList([
    { name: 'Domain availability (public RDAP)', note: 'Live registry lookups for supported extensions', connected: true },
    { name: 'Accounts, cart, orders, invoices', note: 'Stored in your browser for this demo', connected: true },
    { name: 'Payment gateway (Stripe / Razorpay)', note: 'No merchant keys configured; checkout runs in demo mode', connected: false },
    { name: 'Domain registrar provisioning', note: 'No registrar API credentials configured', connected: false },
    { name: 'Hosting provisioning API', note: 'Plans and specs are demo data; no servers are created', connected: false },
    { name: 'Transactional email delivery', note: 'Order and ticket emails are not sent', connected: false },
  ]),
})}

    <section class="section tone-light" id="demo">
      <div class="container split split-tight">
        <div class="split-copy">
          <p class="kicker">Demo disclosure</p>
          <h2 class="section-title">How to read this demonstration.</h2>
          <p class="section-lede">Everything on this site is real code, and the flows genuinely work \u2014 but the commercial backend is intentionally switched off.</p>
          <ul class="split-list">
            <li>${icon('check', 'icon-sm')} Accounts and orders persist in this browser only</li>
            <li>${icon('check', 'icon-sm')} No payment is taken and no card details are collected</li>
            <li>${icon('check', 'icon-sm')} No domain is registered and no hosting is provisioned</li>
            <li>${icon('check', 'icon-sm')} Testimonials are labelled samples, not real reviews</li>
            <li>${icon('check', 'icon-sm')} Plans, prices and specs are configurable demo data</li>
          </ul>
        </div>
        <div class="panel card">
          <h3>Contact</h3>
          <ul class="contact-mini">
            <li><span>General</span><a href="mailto:${SITE.email}">${SITE.email}</a></li>
            <li><span>Sales</span><a href="mailto:${SITE.salesEmail}">${SITE.salesEmail}</a></li>
            <li><span>Support</span><a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a></li>
          </ul>
          <p class="form-note">Email addresses are placeholders for the demonstration and are not monitored mailboxes.</p>
          <a class="btn btn-outline btn-block" href="contact.html">Open contact form</a>
        </div>
      </div>
    </section>

${ctaBand({
  title: 'Start with a name.',
  text: 'Search a domain, compare hosting and see the final price before you decide.',
  primary: { label: 'Search domains', href: 'domains.html' },
  secondary: { label: 'Contact us', href: 'contact.html' },
})}
`,
};

/* -------------------------------------------------------------------- contact */
const contactPage = {
  slug: 'contact.html',
  title: 'Contact Webdoor \u2014 Sales & Support',
  description:
    'Contact Webdoor about hosting, domains, migrations, website development or billing. Send a message, open a ticket from your account, or read the knowledge base.',
  body: `
${pageHero({
  kicker: 'Contact',
  title: 'Talk to a human.',
  lede: 'Sales questions, migration checks, billing issues or a project brief \u2014 pick the topic and we will route it to the right queue.',
  crumbs: [{ label: 'Home', href: 'index.html' }, { label: 'Contact Us' }],
})}

    <section class="section">
      <div class="container contact-layout">
        <form class="panel card contact-form" data-contact-form novalidate>
          <h2>Send a message</h2>
          <p class="form-note">Fields marked with an asterisk are required. In this demo your message is saved to the local admin inbox instead of being emailed.</p>
          <div class="field-row">
            <div class="field">
              <label for="contact-name">Full name *</label>
              <input id="contact-name" name="name" type="text" autocomplete="name" required>
            </div>
            <div class="field">
              <label for="contact-email">Email *</label>
              <input id="contact-email" name="email" type="email" autocomplete="email" required>
            </div>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="contact-company">Company</label>
              <input id="contact-company" name="company" type="text" autocomplete="organization">
            </div>
            <div class="field">
              <label for="contact-topic">Topic *</label>
              <select id="contact-topic" name="topic" required>
                <option value="sales">Sales &amp; pricing</option>
                <option value="support">Technical support</option>
                <option value="migration">Migration</option>
                <option value="development">Website development</option>
                <option value="ecommerce">Ecommerce</option>
                <option value="cloud">Cloud hosting</option>
                <option value="transfer">Domain transfer</option>
                <option value="ssl">SSL certificates</option>
                <option value="builder">Website builder</option>
                <option value="email">Business email</option>
                <option value="billing">Billing &amp; invoices</option>
                <option value="abuse">Abuse report</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label for="contact-message">Message *</label>
            <textarea id="contact-message" name="message" rows="6" required placeholder="Tell us what you need: current host, domain, traffic, timeline..."></textarea>
          </div>
          <div class="field field-check">
            <input id="contact-consent" name="consent" type="checkbox" required>
            <label for="contact-consent">I agree to be contacted about this enquiry and accept the <a href="privacy.html">privacy policy</a>. *</label>
          </div>
          <div class="hp-field" aria-hidden="true">
            <label for="contact-company-url">Leave this field empty</label>
            <input id="contact-company-url" name="_gotcha" type="text" tabindex="-1" autocomplete="off">
          </div>
          <button class="btn btn-primary btn-block" type="submit">Send message</button>
          <p class="form-status" data-form-status role="status" aria-live="polite"></p>
        </form>

        <aside class="contact-side">
          <div class="card contact-card">
            <span class="feature-icon">${icon('mail')}</span>
            <h3>Email us</h3>
            <ul class="contact-mini">
              <li><span>Sales</span><a href="mailto:${SITE.salesEmail}">${SITE.salesEmail}</a></li>
              <li><span>Support</span><a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a></li>
              <li><span>General</span><a href="mailto:${SITE.email}">${SITE.email}</a></li>
            </ul>
            <p class="form-note">Placeholder addresses for this demonstration.</p>
          </div>
          <div class="card contact-card">
            <span class="feature-icon">${icon('ticket')}</span>
            <h3>Support tickets</h3>
            <p>Signed-in customers can open a ticket and track replies in the account dashboard. Include your domain so we can find the account faster.</p>
            <a class="btn btn-outline btn-block" href="login.html">Sign in to open a ticket</a>
          </div>
          <div class="card contact-card">
            <span class="feature-icon">${icon('support')}</span>
            <h3>WhatsApp</h3>
            <p>WhatsApp support can be connected from the admin settings. No business number is configured on this deployment.</p>
            <a class="text-link" href="about.html#demo">See integration status ${icon('arrow', 'icon-sm')}</a>
          </div>
        </aside>
      </div>
    </section>

${faqBlock(ALL_FAQS.slice(0, 6), { title: 'Before you write', lede: 'A few answers that solve most first questions.' })}

${ctaBand({
  title: 'Need a plan recommendation?',
  text: 'Send your traffic, storage and mailbox needs and we will suggest a tier.',
  primary: { label: 'Compare plans', href: 'pricing.html' },
  secondary: { label: 'Knowledge base', href: 'knowledge-base.html' },
})}
`,
};

/* ----------------------------------------------------------------------- blog */
const blogPage = {
  slug: 'blog.html',
  title: 'Blog \u2014 Hosting, Domains & Performance Guides',
  description:
    'Practical guides from Webdoor on choosing hosting, managing domain renewals and improving website performance.',
  body: `
${pageHero({
  kicker: 'Resources',
  title: 'Notes on hosting, domains and shipping websites.',
  lede: 'Short, practical guides. No trend pieces, no listicles that could have been a paragraph.',
  crumbs: [{ label: 'Home', href: 'index.html' }, { label: 'Blog' }],
})}

    <section class="section">
      <div class="container">
        <div class="blog-grid">
${BLOG_POSTS.map(
  (p) => `          <article class="blog-card">
            <div class="blog-meta"><span class="pill pill-soft">${p.category}</span><time datetime="${p.date}">${new Date(p.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</time><span>${p.readTime}</span></div>
            <h2><a href="${p.slug}">${p.title}</a></h2>
            <p>${p.excerpt}</p>
            <a class="text-link" href="${p.slug}">Read the article ${icon('arrow', 'icon-sm')}</a>
          </article>`
).join('\n')}
        </div>
        <div class="note note-info">${icon('audit')}<p>Articles are demonstration content written for this site.</p></div>
      </div>
    </section>

${ctaBand({
  title: 'Prefer documentation?',
  text: 'The knowledge base covers setup steps, DNS, email and billing.',
  primary: { label: 'Open knowledge base', href: 'knowledge-base.html' },
  secondary: { label: 'Ask support', href: 'contact.html' },
})}
`,
};

/* --------------------------------------------------------------- knowledge base */
const categories = [...new Set(KB_ARTICLES.map((a) => a.category))];
const kbPage = {
  slug: 'knowledge-base.html',
  title: 'Knowledge Base \u2014 Hosting, DNS & Email Guides',
  description:
    'Webdoor knowledge base: DNS, SSL, backups, email setup, domain transfers, billing and troubleshooting guides.',
  body: `
${pageHero({
  kicker: 'Resources',
  title: 'Knowledge base.',
  lede: 'Setup steps and fixes for the things people actually ask about. Filter by category or search the titles.',
  crumbs: [{ label: 'Home', href: 'index.html' }, { label: 'Knowledge Base' }],
  aside: `<div class="card kb-search-card">
    <label for="kb-search">Search articles</label>
    <input id="kb-search" type="search" placeholder="e.g. DNS, backup, IMAP" data-kb-search>
    <p class="form-note" data-kb-count>${KB_ARTICLES.length} articles</p>
  </div>`,
})}

    <section class="section">
      <div class="container">
        <ul class="anchor-chips" data-kb-filters>
          <li><button class="chip is-active" type="button" data-kb-filter="all">All</button></li>
${categories.map((c) => `          <li><button class="chip" type="button" data-kb-filter="${c}">${c}</button></li>`).join('\n')}
        </ul>
        <div class="kb-grid" data-kb-grid>
${KB_ARTICLES.map(
  (a) => `          <article class="kb-card" data-kb-category="${a.category}" data-kb-text="${a.title.toLowerCase()}">
            <span class="pill pill-soft">${a.category}</span>
            <h3>${a.title}</h3>
            <p>${a.text}</p>
            <a class="text-link" href="contact.html?topic=support">Ask support ${icon('arrow', 'icon-sm')}</a>
          </article>`
).join('\n')}
        </div>
        <p class="empty-state" data-kb-empty hidden>No articles match that search.</p>
        <div class="note note-info">${icon('audit')}<p>These entries are demonstration documentation. Cloud, DNS and email specifics depend on the provider configured for your workspace.</p></div>
      </div>
    </section>

${ctaBand({
  title: 'Not covered here?',
  text: 'Open a ticket from your account and include the domain and any error messages.',
  primary: { label: 'Contact support', href: 'contact.html?topic=support' },
  secondary: { label: 'Read the FAQ', href: 'faq.html' },
})}
`,
};

/* ------------------------------------------------------------------------ faq */
const faqPage = {
  slug: 'faq.html',
  title: 'FAQ \u2014 Hosting, Domains, Billing & Email',
  description:
    'Answers to common questions about web hosting, domain names, plan selection, migration, SSL, renewals, email, support and cancellations.',
  body: `
${pageHero({
  kicker: 'Help',
  title: 'Frequently asked questions.',
  lede: 'Hosting, domains, billing, email and the builder. If the answer is not here, the knowledge base has the step-by-step version.',
  primary: { label: 'Contact support', href: 'contact.html?topic=support' },
  secondary: { label: 'Knowledge base', href: 'knowledge-base.html' },
  crumbs: [{ label: 'Home', href: 'index.html' }, { label: 'FAQ' }],
})}

    <section class="section">
      <div class="container faq-page">
        <ul class="anchor-chips">
${FAQ_GROUPS.map((g) => `          <li><a href="#${g.id}">${g.title}</a></li>`).join('\n')}
        </ul>
${FAQ_GROUPS.map(
  (g) => `        <div class="faq-group" id="${g.id}">
          <h2>${g.title}</h2>
          <div class="faq-list">
${g.items.map((f) => `            <details class="faq-item"><summary>${f.q}</summary><div class="faq-answer"><p>${f.a}</p></div></details>`).join('\n')}
          </div>
        </div>`
).join('\n')}
      </div>
    </section>

${ctaBand({
  title: 'Still stuck?',
  text: 'Open a ticket or send a message and we will route it to the right person.',
  primary: { label: 'Contact us', href: 'contact.html' },
  secondary: { label: 'Open account', href: 'login.html' },
})}
`,
};

/* ------------------------------------------------------------- blog articles */
const blogArticlePages = BLOG_POSTS.map((post) => {
  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug);
  return {
    slug: post.slug,
    title: post.title,
    description: post.excerpt,
    body: `
${pageHero({
  kicker: post.category,
  title: post.title,
  lede: post.excerpt,
  crumbs: [{ label: 'Home', href: 'index.html' }, { label: 'Blog', href: 'blog.html' }, { label: post.category }],
})}

    <section class="section">
      <div class="container article-layout">
        <article class="prose article-body">
          <p class="article-meta"><time datetime="${post.date}">${new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</time> \u00b7 ${post.readTime} \u00b7 Webdoor editorial</p>
${post.body.map((p) => `          <p>${p}</p>`).join('\n')}
          <div class="note note-info">${icon('audit')}<p>Demonstration article. Product details referenced here are plan-configurable and may not reflect a live deployment.</p></div>
        </article>
        <aside class="article-aside">
          <div class="card">
            <h3>Keep reading</h3>
            <ul class="link-list">
${others.map((o) => `              <li><a href="${o.slug}">${o.title}</a></li>`).join('\n')}
            </ul>
          </div>
          <div class="card">
            <h3>Need hosting?</h3>
            <p class="form-note">Compare the four plans and their renewal prices.</p>
            <a class="btn btn-outline btn-block" href="pricing.html">See pricing</a>
          </div>
        </aside>
      </div>
    </section>

${ctaBand({
  title: 'Put it into practice.',
  text: 'Start with a domain and a plan that matches today, then scale later.',
  primary: { label: 'Search domains', href: 'domains.html' },
  secondary: { label: 'Compare hosting', href: 'hosting.html' },
})}
`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      author: { '@type': 'Organization', name: 'Webdoor' },
    },
  };
});

export default [pricingPage, aboutPage, contactPage, blogPage, kbPage, faqPage, ...blogArticlePages];

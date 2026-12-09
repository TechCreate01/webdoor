import {
  pageHero,
  section,
  featureCards,
  planCards,
  ctaBand,
  faqBlock,
  splitFeature,
  processSteps,
  infoNote,
  icon,
} from '../components.mjs';
import { BUILDER_FEATURES, SERVICES, EMAIL_PLANS, FAQ_GROUPS, HOSTING_PLANS } from '../data.mjs';

const templates = [
  { name: 'Studio', tag: 'Portfolio', hue: 'a' },
  { name: 'Ledger', tag: 'Professional services', hue: 'b' },
  { name: 'Market', tag: 'Ecommerce', hue: 'c' },
  { name: 'Table', tag: 'Restaurant', hue: 'd' },
  { name: 'North', tag: 'Landing page', hue: 'e' },
  { name: 'Hearth', tag: 'Real estate', hue: 'f' },
];

function templateGrid() {
  return `      <div class="template-grid">
${templates
  .map(
    (t) => `        <article class="template-card">
          <div class="template-preview preview-${t.hue}" aria-hidden="true">
            <span class="tp-bar"></span><span class="tp-title"></span><span class="tp-line"></span><span class="tp-line short"></span><span class="tp-block"></span>
          </div>
          <div class="template-meta"><strong>${t.name}</strong><span>${t.tag}</span></div>
        </article>`
  )
  .join('\n')}
      </div>
      <p class="form-note">Template names are illustrative. Previews are layout abstractions, not screenshots of a live product.</p>`;
}

const builderPage = {
  slug: 'website-builder.html',
  title: 'Website Builder \u2014 AI Drafts, Templates & Drag and Drop',
  description:
    'Create a business website, portfolio or online store with the Webdoor website builder. AI first drafts, ready-made templates, drag-and-drop editing and custom domains.',
  body: `
${pageHero({
  kicker: 'Website builder',
  title: 'Build your website without the technical complexity.',
  lede: 'Start with a template or an AI-generated first draft, edit visually, and publish to your own domain. No code, no separate hosting setup.',
  primary: { label: 'Start Building', href: 'register.html' },
  secondary: { label: 'See templates', href: '#templates' },
  crumbs: [{ label: 'Home', href: 'index.html' }, { label: 'Solutions' }, { label: 'Website Builder' }],
})}

${section({
  kicker: 'Builder features',
  title: 'Everything to get a credible site live.',
  body: featureCards(BUILDER_FEATURES),
})}

${section({
  id: 'templates',
  kicker: 'Templates',
  title: 'Start from something that already works.',
  lede: 'Templates set the layout, type scale and section order. You replace the content and colours; the responsive behaviour stays intact.',
  body: templateGrid(),
})}

${section({
  kicker: 'Editing',
  title: 'Edit visually. Nothing to break.',
  body: `      <div class="split split-tight">
        <div class="split-copy">
          <p class="section-lede">Sections snap into place, spacing stays consistent, and every edit is previewable on phone, tablet and desktop before you publish. Undo history covers the current session, and published versions can be rolled back.</p>
          <ul class="split-list">
            <li>${icon('check', 'icon-sm')} Drag-and-drop sections and blocks</li>
            <li>${icon('check', 'icon-sm')} Global styles for headings, buttons and colours</li>
            <li>${icon('check', 'icon-sm')} Image uploads with automatic resizing</li>
            <li>${icon('check', 'icon-sm')} Contact and newsletter forms with spam protection</li>
            <li>${icon('check', 'icon-sm')} SEO fields per page with social previews</li>
          </ul>
        </div>
        <div class="panel card builder-panel">
          <div class="bp-row"><span class="bp-label">Section</span><span class="bp-value">Hero with image</span></div>
          <div class="bp-row"><span class="bp-label">Heading</span><span class="bp-value">Manrope \u00b7 48px</span></div>
          <div class="bp-row"><span class="bp-label">Buttons</span><span class="bp-value">Rounded \u00b7 Electric blue</span></div>
          <div class="bp-row"><span class="bp-label">Layout</span><span class="bp-value">Two columns \u00b7 mobile stacked</span></div>
          <div class="bp-row"><span class="bp-label">Domain</span><span class="bp-value">Not connected</span></div>
          <p class="form-note">Illustrative panel. The builder is not provisioned in this demo.</p>
        </div>
      </div>`,
})}

${section({
  kicker: 'Included',
  title: 'What publishing includes.',
  body: featureCards([
    { icon: 'globe', title: 'Custom domain', text: 'Connect a domain you own or register one in the same checkout. SSL is issued automatically where supported.' },
    { icon: 'gauge', title: 'Hosting included', text: 'Builder sites run on Webdoor hosting. No separate plan is required to publish.' },
    { icon: 'cart', title: 'Store basics', text: 'Products, variants, taxes and shipping with a payment provider connection.' },
    { icon: 'chart', title: 'Traffic overview', text: 'Page views and form submissions, without an external analytics script.' },
  ], { cols: 4 }),
})}

${faqBlock(FAQ_GROUPS[2].items, { title: 'Builder questions' })}

${ctaBand({
  title: 'Your next big idea deserves a website.',
  text: 'Create an account, pick a template and publish your first page.',
  primary: { label: 'Start Building', href: 'register.html' },
  secondary: { label: 'Talk to sales', href: 'contact.html?topic=builder' },
})}
`,
};

const developmentPage = {
  slug: 'website-development.html',
  title: 'Website Development Services \u2014 Business, Ecommerce & Apps',
  description:
    'Webdoor builds business websites, ecommerce stores, portfolios, corporate sites, landing pages and custom web applications. Request a scoped quote.',
  body: `
${pageHero({
  kicker: 'Website development',
  title: 'Websites built deliberately, not assembled by accident.',
  lede: 'Design, build and launch handled by one team: content structure, responsive design, performance, analytics and the handover documentation you need to run it.',
  primary: { label: 'Request a Website', href: 'contact.html?topic=development' },
  secondary: { label: 'See what we build', href: '#services' },
  crumbs: [{ label: 'Home', href: 'index.html' }, { label: 'Solutions' }, { label: 'Website Development' }],
})}

${section({
  id: 'services',
  kicker: 'Services',
  title: 'What we build.',
  body: featureCards(SERVICES, { cols: 4 }),
})}

${section({
  kicker: 'Process',
  title: 'How a project runs.',
  body: processSteps([
    { step: '01', title: 'Scope', text: 'A short call and a written brief: pages, integrations, content ownership, timeline and budget range.' },
    { step: '02', title: 'Design', text: 'Wireframes for structure, then visual design for key pages. Two revision rounds are included before build.' },
    { step: '03', title: 'Build', text: 'Responsive implementation, content entry, integrations and staging review on a private URL.' },
    { step: '04', title: 'Launch & handover', text: 'DNS cutover, analytics, redirects, training notes and a support window after go-live.' },
  ]),
})}

${section({
  kicker: 'Scope',
  title: 'What a project includes as standard.',
  body: featureCards([
    { icon: 'mobile', title: 'Responsive implementation', text: 'Layouts designed and tested for mobile, tablet and desktop breakpoints.' },
    { icon: 'search', title: 'Technical SEO', text: 'Semantic markup, metadata, sitemap, structured data where relevant and clean URLs.' },
    { icon: 'gauge', title: 'Performance budget', text: 'Image optimisation, deferred scripts and a measured page-weight target agreed at kickoff.' },
    { icon: 'shield', title: 'Security basics', text: 'TLS, form spam protection, least-privilege accounts and hardened admin access.' },
    { icon: 'chart', title: 'Analytics & tracking', text: 'Privacy-respecting analytics and conversion events for forms and checkout where applicable.' },
    { icon: 'audit', title: 'Handover', text: 'Documentation for content editing, deployments, integrations and credentials ownership.' },
  ]),
})}

${splitFeature({
  kicker: 'Hosting',
  title: 'Built to run on the same platform.',
  text: 'Development projects are deployed to Webdoor hosting unless you specify otherwise, so DNS, SSL, mailboxes and renewals stay in one account after launch.',
  list: ['Staging environment during build', 'SSL configured before launch', 'Backups enabled on day one', 'Optional care plan for updates'],
  cta: { label: 'See hosting plans', href: 'hosting.html' },
  media: 'assets/img/website-builder.jpg',
  mediaAlt: 'Website layout panels illustration',
  reverse: true,
})}

${infoNote('Project pricing is quoted per brief. No prices are published for development work because scope varies with pages, integrations and content.')}

${faqBlock(
  [
    { q: 'How long does a website take?', a: 'A focused landing page or small business site typically takes two to four weeks. Larger corporate sites and stores depend on page count, integrations and how quickly content and feedback are available.' },
    { q: 'Who writes the content?', a: 'Either. We can work from your existing copy, structure it for the web, or include copywriting in the scope. Content timelines are agreed in the brief because they drive launch dates.' },
    { q: 'Do I own the website?', a: 'Yes. On final payment you own the design files, code and content. Domains and hosting accounts are registered in your name or transferred to you at handover.' },
    { q: 'Do you maintain sites after launch?', a: 'Optional care plans cover updates, backups monitoring and small content changes. They are month to month and separate from the build fee.' },
  ],
  { title: 'Development questions' }
)}

${ctaBand({
  title: 'Have a brief, or just an idea?',
  text: 'Send the outline and we will reply with questions, a scope and a timeline.',
  primary: { label: 'Request a Website', href: 'contact.html?topic=development' },
  secondary: { label: 'See our work process', href: 'about.html' },
})}
`,
};

const ecommercePage = {
  slug: 'ecommerce.html',
  title: 'Ecommerce Solutions \u2014 Hosting, Stores & Payments',
  description:
    'Launch an online store with Webdoor: ecommerce hosting, product catalogues, tax and shipping setup and payment gateway integration readiness for Stripe and Razorpay.',
  body: `
${pageHero({
  kicker: 'Ecommerce solutions',
  title: 'Sell online without stitching five vendors together.',
  lede: 'Store hosting, domain, SSL and payment configuration from one account. Build with the website builder, WooCommerce or a custom application.',
  primary: { label: 'Start a store', href: 'register.html' },
  secondary: { label: 'Talk to sales', href: 'contact.html?topic=ecommerce' },
  crumbs: [{ label: 'Home', href: 'index.html' }, { label: 'Solutions' }, { label: 'Ecommerce Solutions' }],
})}

${section({
  kicker: 'Store capabilities',
  title: 'What a Webdoor store includes.',
  body: featureCards([
    { icon: 'cart', title: 'Product catalogue', text: 'Products, variants, categories, stock states and sale pricing.' },
    { icon: 'lock', title: 'Secure checkout', text: 'Payment details are handled by the gateway; raw card data never reaches our servers.' },
    { icon: 'globe', title: 'Tax and shipping', text: 'Per-region tax rules and shipping bands, with collection or delivery options.' },
    { icon: 'mail', title: 'Order email', text: 'Transactional order confirmations and receipts using a business mailbox or email provider.' },
    { icon: 'chart', title: 'Sales reporting', text: 'Orders, revenue and product performance, exportable as CSV.' },
    { icon: 'layers', title: 'Scaling', text: 'Move to a cloud allocation before a campaign rather than after it struggles.' },
  ]),
})}

${section({
  kicker: 'Payments',
  title: 'Gateway readiness.',
  lede: 'Webdoor is built for Stripe and Razorpay. Both require your own merchant account and API keys; the platform does not process payments on your behalf.',
  body: featureCards([
    { icon: 'lock', title: 'Stripe', text: 'Cards and wallets for supported countries. Connected with your publishable and secret keys on the server.' },
    { icon: 'lock', title: 'Razorpay', text: 'Cards, UPI and netbanking for eligible Indian merchants, subject to Razorpay approval.' },
    { icon: 'audit', title: 'No card storage', text: 'Checkout redirects or tokenises through the provider, keeping the platform out of card-data scope.' },
  ]),
})}

${section({
  kicker: 'Plans',
  title: 'Hosting for a store.',
  lede: 'Start on Business for a small catalogue. Choose Cloud when checkout traffic, product images or plugins need dedicated CPU and RAM.',
  body: planCards(HOSTING_PLANS.filter((p) => ['business', 'cloud'].includes(p.id))),
})}

${faqBlock(
  [
    { q: 'Can I use WooCommerce?', a: 'Yes. WooCommerce can be installed on any WordPress site hosted with us. It is a free plugin, and payment gateways are configured separately through their own accounts.' },
    { q: 'Which payment provider should I choose?', a: 'Stripe works for businesses in supported countries with card and wallet payments. Razorpay suits Indian merchants who need UPI and netbanking. Eligibility is decided by the provider, not by us.' },
    { q: 'Do you handle taxes?', a: 'The platform can apply tax rules you configure per region. Tax registration, rates and filing remain your responsibility; we do not provide tax advice.' },
    { q: 'Can I move an existing store?', a: 'Yes. Product, customer and order data can usually be exported and imported. Assisted migration is included on Business, Cloud and Agency plans; complex stores may need a scoped migration project.' },
  ],
  { title: 'Ecommerce questions' }
)}

${ctaBand({
  title: 'Launch before your next campaign.',
  text: 'Tell us your catalogue size and payment provider so we can size the store.',
  primary: { label: 'Contact sales', href: 'contact.html?topic=ecommerce' },
  secondary: { label: 'Hosting plans', href: 'hosting.html' },
})}
`,
};

const emailPage = {
  slug: 'business-email.html',
  title: 'Business Email \u2014 Professional Email on Your Domain',
  description:
    'Professional business email on your own domain with mailboxes, aliases, webmail, IMAP/SMTP, spam filtering and storage options. Plans from $1.49/month.',
  body: `
${pageHero({
  kicker: 'Business email',
  title: 'Professional email builds professional trust.',
  lede: 'Send from your own domain instead of a free mailbox. Mailboxes, aliases and storage sized for teams, managed beside your hosting.',
  primary: { label: 'Get Business Email', href: '#plans' },
  secondary: { label: 'See mailbox options', href: 'pricing.html#email' },
  crumbs: [{ label: 'Home', href: 'index.html' }, { label: 'Solutions' }, { label: 'Business Email' }],
})}

${section({
  id: 'plans',
  kicker: 'Plans',
  title: 'Email plans.',
  lede: 'Prices per month, excluding tax. Mailbox counts and storage are per plan; additional mailboxes can be added where the plan allows.',
  body: planCards(EMAIL_PLANS),
})}

${section({
  kicker: 'Included',
  title: 'What professional email needs.',
  body: featureCards([
    { icon: 'mail', title: 'Custom domain addresses', text: 'you@yourbusiness.com for every team member, with a display name and signature.' },
    { icon: 'user', title: 'Team communication', text: 'Shared aliases, distribution lists and shared calendars for working groups.' },
    { icon: 'settings', title: 'Mailbox management', text: 'Create, suspend and reassign mailboxes from the account dashboard.' },
    { icon: 'box', title: 'Storage options', text: 'Storage per mailbox depends on the plan, with usage visible to account owners.' },
    { icon: 'mobile', title: 'Any device', text: 'Webmail in the browser plus IMAP and SMTP for desktop and mobile clients.' },
    { icon: 'shield', title: 'Spam and malware filtering', text: 'Inbound filtering with quarantine reports and sender allow/block lists.' },
  ]),
})}

${splitFeature({
  kicker: 'Deliverability',
  title: 'The three DNS records that decide delivery.',
  text: 'SPF, DKIM and DMARC tell receiving servers who may send as your domain and what to do with failures. We publish the records for you on hosted DNS and check them from the dashboard.',
  list: ['SPF authorises your sending servers', 'DKIM signs outgoing mail cryptographically', 'DMARC sets policy and reporting', 'MX records route inbound mail'],
  cta: { label: 'Read the email setup guide', href: 'knowledge-base.html' },
  media: 'assets/img/hero-infrastructure.jpg',
  mediaAlt: 'Infrastructure illustration with network nodes',
})}

${faqBlock(FAQ_GROUPS[2].items.slice(0, 2).concat([
  { q: 'Do I need hosting to use business email?', a: 'No. You need control of the domain\u2019s DNS records, which you may have through any registrar. Hosting is only required if you also want a website served by us.' },
  { q: 'Can I migrate existing mail?', a: 'Yes. Existing mail can be copied over IMAP during setup. Mailbox passwords for the source account are needed temporarily and are not stored after migration.' },
]), { title: 'Email questions' })}

${ctaBand({
  title: 'Move your team onto your domain.',
  text: 'Set up mailboxes, aliases and DNS records in one sitting.',
  primary: { label: 'Choose a plan', href: '#plans' },
  secondary: { label: 'Contact support', href: 'contact.html?topic=email' },
})}
`,
};

export default [builderPage, developmentPage, ecommercePage, emailPage];

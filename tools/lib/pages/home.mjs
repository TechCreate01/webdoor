import {
  homeHero,
  section,
  featureCards,
  planCards,
  ctaBand,
  faqBlock,
  testimonialSlider,
  splitFeature,
  processSteps,
  logoStrip,
  infoNote,
  icon,
  domainSearch,
  pricingToggle,
} from '../components.mjs';
import { HOSTING_PLANS, TLDS, WHY_FEATURES, SECURITY_ITEMS, SERVICES, BUILDER_FEATURES, CLOUD_CAPABILITIES, PROCESS_STEPS, FAQ_GROUPS, SITE } from '../data.mjs';

const tldTable = `      <div class="table-wrap">
        <table class="compare-table tld-table">
          <thead><tr><th scope="col">Extension</th><th scope="col">Registration</th><th scope="col">Renewal</th><th scope="col">Transfer</th></tr></thead>
          <tbody>
${TLDS.map(
  (t) =>
    `            <tr><th scope="row">${t.tld}</th><td data-tld-price="${t.tld}" data-price-kind="registration">$${t.registration.toFixed(2)}/yr</td><td data-tld-price="${t.tld}" data-price-kind="renewal">$${t.renewal.toFixed(2)}/yr</td><td data-tld-price="${t.tld}" data-price-kind="transfer">$${t.transfer.toFixed(2)}</td></tr>`
).join('\n')}
          </tbody>
        </table>
      </div>
      <p class="form-note">Demonstration pricing per year, excluding tax. Renewal prices are always shown before checkout.</p>`;

const body = `
${homeHero()}

    <section class="section">
      <div class="container">
${logoStrip()}
      </div>
    </section>

${section({
  id: 'domains',
  kicker: 'Domains',
  title: 'Find your perfect domain name.',
  lede: 'Search a name and we check public registration data for the extension you choose. No invented availability, no surprise renewal prices.',
  body: `${tldTable}
      <div class="inline-actions">
        <a class="btn btn-outline" href="domains.html">Domain registration ${icon('arrow', 'icon-sm')}</a>
        <a class="btn btn-ghost" href="domain-transfer.html">Transfer a domain</a>
      </div>`,
})}

${section({
  id: 'hosting',
  kicker: 'Hosting plans',
  title: 'Power your website with reliable hosting.',
  lede: 'Four plans, one panel. Start where you are today and resize from your dashboard when traffic grows.',
  body: `${pricingToggle('monthly')}
${planCards(HOSTING_PLANS)}
${infoNote('Plan specifications and prices are demonstration values, configurable from the admin dashboard. Free SSL is provided where the infrastructure supports it.')}`,
})}

${section({
  id: 'why',
  kicker: 'Why Webdoor',
  title: 'Infrastructure that stays out of your way.',
  lede: 'Every plan is built around the same operational basics: fast storage, account isolation, scheduled backups and a panel that keeps renewals in view.',
  body: featureCards(WHY_FEATURES),
})}

${splitFeature({
  kicker: 'Website builder',
  title: 'Build your website without the technical complexity.',
  text: 'Start from a template or describe your business and let the AI assistant draft a first version. Edit with drag and drop, preview mobile layouts, then connect your own domain.',
  list: ['AI first draft and ready-made templates', 'Drag-and-drop sections', 'Responsive by default', 'Ecommerce and custom domains'],
  cta: { label: 'Start Building', href: 'website-builder.html' },
  media: 'assets/img/website-builder.jpg',
  mediaAlt: 'Website template panels arranged in 3D',
  badge: 'No code required',
})}

${section({
  id: 'development',
  kicker: 'Website development',
  title: 'Need it built properly? Our team can help.',
  lede: 'For projects that go beyond a template: custom design, integrations, stores and web applications.',
  body: `${featureCards(SERVICES, { cols: 4 })}
      <div class="inline-actions"><a class="btn btn-primary" href="website-development.html">Request a Website</a><a class="btn btn-ghost" href="contact.html?topic=development">Talk to our team</a></div>`,
})}

${splitFeature({
  kicker: 'Cloud hosting',
  title: 'Ready to scale? Move to cloud hosting.',
  text: 'Dedicated CPU and RAM allocations, application runtimes and database add-ons. Move a site from shared hosting without changing how you work.',
  list: CLOUD_CAPABILITIES.slice(0, 4).map((c) => `${c.title} \u2014 ${c.text}`),
  cta: { label: 'Explore Cloud Solutions', href: 'cloud-hosting.html' },
  media: 'assets/img/cloud-hosting.jpg',
  mediaAlt: 'Layered cloud infrastructure illustration',
  reverse: true,
  badge: 'Scale on demand',
})}

${section({
  id: 'email',
  kicker: 'Business email',
  title: 'Professional email builds professional trust.',
  text: '',
  body: `      <div class="split split-tight">
        <div class="split-copy">
          <p class="section-lede">Email on your own domain, managed from the same account as your hosting. Add mailboxes for your team, create aliases for sales and support, and migrate existing mail over IMAP.</p>
          <ul class="split-list">
            <li>${icon('check', 'icon-sm')} Custom domain email addresses</li>
            <li>${icon('check', 'icon-sm')} Mailboxes with per-user storage options</li>
            <li>${icon('check', 'icon-sm')} Shared aliases and distribution lists</li>
            <li>${icon('check', 'icon-sm')} Webmail, IMAP and SMTP access</li>
          </ul>
          <div class="btn-row"><a class="btn btn-primary" href="business-email.html">Get Business Email</a><a class="btn btn-ghost" href="pricing.html#email">See email pricing</a></div>
        </div>
        <div class="email-mock">
          <div class="email-mock-bar"><span></span><span></span><span></span></div>
          <div class="email-mock-body">
            <div class="email-row is-active"><span class="avatar">SA</span><div><strong>Sales \u00b7 Webdoor</strong><p>Your domain is confirmed</p></div><small>09:12</small></div>
            <div class="email-row"><span class="avatar">IN</span><div><strong>Invoice</strong><p>Receipt for your hosting plan</p></div><small>08:40</small></div>
            <div class="email-row"><span class="avatar">SU</span><div><strong>Support</strong><p>DNS propagation finished</p></div><small>Yesterday</small></div>
          </div>
          <p class="email-mock-foot">Illustrative interface \u2014 not a live mailbox.</p>
        </div>
      </div>`,
})}

${section({
  id: 'security',
  kicker: 'Performance & security',
  title: 'The boring safeguards, done properly.',
  lede: 'These are capabilities available per plan and provider. Nothing here is an uptime or speed guarantee.',
  body: featureCards(SECURITY_ITEMS, { cols: 4 }),
})}

${section({
  id: 'how',
  kicker: 'How it works',
  title: 'From name search to launch.',
  body: processSteps(PROCESS_STEPS),
})}

${testimonialSlider()}

${faqBlock(FAQ_GROUPS[0].items.slice(0, 7), {
  title: 'Questions before you start?',
  kicker: 'FAQ',
  lede: 'The full list covers domains, billing, email and the website builder.',
})}

${ctaBand({
  title: 'Your next big idea deserves a website.',
  text: 'Get started with WEBDOOR and bring your business online.',
  primary: { label: 'Get Started', href: 'register.html' },
  secondary: { label: 'Contact Sales', href: 'contact.html?topic=sales' },
})}
`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'Webdoor',
      url: SITE.url,
      logo: `${SITE.url}/assets/img/favicon.svg`,
      description: 'Web hosting, domain registration, website development and cloud hosting.',
      email: SITE.email,
    },
    {
      '@type': 'WebSite',
      name: 'Webdoor',
      url: SITE.url,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE.url}/domains.html?domain={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ_GROUPS[0].items.slice(0, 7).map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

export default {
  slug: 'index.html',
  title: 'Webdoor \u2014 Web Hosting, Domains & Website Solutions',
  description:
    'Webdoor provides domain registration, NVMe web hosting, cloud hosting, business email and website development. Search a domain, compare plans and launch your website.',
  body,
  jsonLd,
  canonical: '',
};

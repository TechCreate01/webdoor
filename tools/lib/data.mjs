import { HOSTING_PLANS, EMAIL_PLANS, SSL_PLANS, TLDS, SITE, CURRENCIES, TAX_RATE } from '../../assets/js/catalog.js';

export { HOSTING_PLANS, EMAIL_PLANS, SSL_PLANS, TLDS, SITE, CURRENCIES, TAX_RATE };

export const NAV = [
  {
    label: 'Hosting',
    href: 'hosting.html',
    children: [
      { label: 'Web Hosting', href: 'hosting.html', desc: 'Shared NVMe plans for any website' },
      { label: 'WordPress Hosting', href: 'wordpress-hosting.html', desc: 'Optimised for WordPress sites' },
      { label: 'Business Hosting', href: 'business-hosting.html', desc: 'Sites, email and backups together' },
      { label: 'Cloud Hosting', href: 'cloud-hosting.html', desc: 'Dedicated resources, scalable' },
      { label: 'Agency Hosting', href: 'agency-hosting.html', desc: 'Many client sites, one panel' },
    ],
  },
  {
    label: 'Domains',
    href: 'domains.html',
    children: [
      { label: 'Domain Registration', href: 'domains.html', desc: 'Search and register a new name' },
      { label: 'Domain Transfer', href: 'domain-transfer.html', desc: 'Move a domain without downtime' },
      { label: 'SSL Certificates', href: 'ssl.html', desc: 'HTTPS for your domains' },
    ],
  },
  {
    label: 'Solutions',
    href: 'website-builder.html',
    children: [
      { label: 'Website Builder', href: 'website-builder.html', desc: 'Launch without code' },
      { label: 'Website Development', href: 'website-development.html', desc: 'Custom builds by our team' },
      { label: 'Ecommerce Solutions', href: 'ecommerce.html', desc: 'Sell products online' },
      { label: 'Business Email', href: 'business-email.html', desc: 'Email on your own domain' },
    ],
  },
  { label: 'Cloud Hosting', href: 'cloud-hosting.html' },
  { label: 'Pricing', href: 'pricing.html' },
  {
    label: 'Resources',
    href: 'blog.html',
    children: [
      { label: 'Blog', href: 'blog.html', desc: 'Guides and product notes' },
      { label: 'Knowledge Base', href: 'knowledge-base.html', desc: 'Setup and troubleshooting' },
      { label: 'FAQ', href: 'faq.html', desc: 'Answers to common questions' },
      { label: 'Contact Us', href: 'contact.html', desc: 'Sales and support' },
    ],
  },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Hosting',
    links: [
      { label: 'Web Hosting', href: 'hosting.html' },
      { label: 'WordPress Hosting', href: 'wordpress-hosting.html' },
      { label: 'Business Hosting', href: 'business-hosting.html' },
      { label: 'Cloud Hosting', href: 'cloud-hosting.html' },
      { label: 'Agency Hosting', href: 'agency-hosting.html' },
    ],
  },
  {
    title: 'Domains & Cloud',
    links: [
      { label: 'Domain Registration', href: 'domains.html' },
      { label: 'Domain Transfer', href: 'domain-transfer.html' },
      { label: 'SSL Certificates', href: 'ssl.html' },
      { label: 'Cloud Solutions', href: 'cloud-hosting.html#cloud-solutions' },
      { label: 'Business Email', href: 'business-email.html' },
    ],
  },
  {
    title: 'Website Solutions',
    links: [
      { label: 'Website Builder', href: 'website-builder.html' },
      { label: 'Website Development', href: 'website-development.html' },
      { label: 'Ecommerce Solutions', href: 'ecommerce.html' },
      { label: 'Pricing', href: 'pricing.html' },
      { label: 'Request a Quote', href: 'contact.html?topic=development' },
    ],
  },
  {
    title: 'Support & Company',
    links: [
      { label: 'Contact Us', href: 'contact.html' },
      { label: 'Knowledge Base', href: 'knowledge-base.html' },
      { label: 'FAQ', href: 'faq.html' },
      { label: 'Blog', href: 'blog.html' },
      { label: 'About Us', href: 'about.html' },
      { label: 'My Account', href: 'account.html' },
    ],
  },
];

export const LEGAL_LINKS = [
  { label: 'Terms & Conditions', href: 'terms.html' },
  { label: 'Privacy Policy', href: 'privacy.html' },
  { label: 'Refund Policy', href: 'refund-policy.html' },
  { label: 'Acceptable Use Policy', href: 'acceptable-use.html' },
];

export const WHY_FEATURES = [
  {
    icon: 'bolt',
    title: 'Fast Website Performance',
    text: 'NVMe storage, current PHP/Ruby/Node runtimes and optional CDN integration keep pages responsive as your traffic grows.',
  },
  {
    icon: 'shield',
    title: 'Secure Hosting Infrastructure',
    text: 'Account isolation, TLS configuration, access controls and hardened server images on every plan.',
  },
  {
    icon: 'panel',
    title: 'Easy Website Management',
    text: 'One panel for websites, DNS records, SSL, mailboxes, backups and renewals — no separate logins to hunt down.',
  },
  {
    icon: 'layers',
    title: 'Scalable Hosting Solutions',
    text: 'Start on shared hosting and move to cloud resources when your usage grows. Plan upgrades apply to the next billing cycle.',
  },
  {
    icon: 'backup',
    title: 'Reliable Backup Systems',
    text: 'Scheduled backups with configurable retention. Restore a website or database from the dashboard.',
  },
  {
    icon: 'support',
    title: 'Customer Support',
    text: 'Ticket and email support with a documented escalation path. Response targets are published in your account panel.',
  },
];

export const SECURITY_ITEMS = [
  { icon: 'lock', title: 'SSL certificates', text: 'Free Let\u2019s Encrypt certificates where supported, plus optional paid certificates from public CAs.' },
  { icon: 'key', title: 'Secure account access', text: 'Strong password hashing, optional two-factor authentication and session controls for account holders.' },
  { icon: 'backup', title: 'Backup options', text: 'Scheduled website and database backups with retention that depends on your plan.' },
  { icon: 'scan', title: 'Malware protection', text: 'Server-level scanning on supported plans, with quarantine reports and manual cleanup guidance.' },
  { icon: 'pulse', title: 'Server monitoring', text: 'Availability and resource monitoring with alerts to our operations queue.' },
  { icon: 'firewall', title: 'Firewall capabilities', text: 'Network and application firewall rules on supported infrastructure tiers.' },
  { icon: 'globe', title: 'CDN integration', text: 'Connect a CDN provider of your choice for static assets and edge caching.' },
  { icon: 'audit', title: 'Access logging', text: 'Account activity and admin actions are logged so you can review who changed what.' },
];

export const TESTIMONIALS = [
  {
    quote: 'The migration checklist made moving three client sites painless, and the panel keeps every renewal in one place.',
    name: 'Sample testimonial \u2014 Agency owner',
    detail: 'Placeholder copy for layout',
  },
  {
    quote: 'I launched my first store in an afternoon. The domain search told me upfront what was available and what renewal would cost.',
    name: 'Sample testimonial \u2014 First-time founder',
    detail: 'Placeholder copy for layout',
  },
  {
    quote: 'Invoices and receipts are downloadable per order, which is exactly what our finance team asked for.',
    name: 'Sample testimonial \u2014 Operations lead',
    detail: 'Placeholder copy for layout',
  },
];

export const SERVICES = [
  { icon: 'briefcase', title: 'Business Websites', text: 'A clear, credible site with the pages buyers look for: services, proof, pricing, contact.' },
  { icon: 'cart', title: 'Ecommerce Websites', text: 'Product catalogues, checkout, tax and shipping configuration, and payment gateway setup.' },
  { icon: 'image', title: 'Portfolio Websites', text: 'Image-led layouts for studios, photographers, designers and consultants.' },
  { icon: 'building', title: 'Corporate Websites', text: 'Multi-section sites for teams: investor pages, careers, policies, press resources.' },
  { icon: 'target', title: 'Landing Pages', text: 'A single conversion-focused page for a campaign, launch or product.' },
  { icon: 'home', title: 'Real Estate Websites', text: 'Listings with filters, map views, enquiry forms and agent profiles.' },
  { icon: 'code', title: 'Custom Web Applications', text: 'Dashboards, portals, booking systems and internal tools built around your process.' },
  { icon: 'wp', title: 'WordPress Development', text: 'Theme and plugin work, performance tuning and content structure on WordPress.' },
];

export const FAQ_GROUPS = [
  {
    id: 'hosting',
    title: 'Hosting',
    items: [
      {
        q: 'What is web hosting?',
        a: 'Web hosting is the server space and infrastructure that keeps your website files online and reachable. When someone opens your domain, their browser requests your files from the hosting server, which responds with your website.',
      },
      {
        q: 'What is a domain name?',
        a: 'A domain name is the address people type to reach you, such as yourbusiness.com. Domains are registered with a registrar for a fixed term (usually one year) and renewed before they expire. Hosting and domains are separate services: hosting serves the site, the domain points to it.',
      },
      {
        q: 'Which hosting plan should I choose?',
        a: 'Choose Starter for one simple site, Business for several websites and mailboxes, Cloud for traffic that needs dedicated CPU and RAM, and Agency if you manage client websites. You can start small and upgrade later, so pick for today\u2019s needs.',
      },
      {
        q: 'Can I migrate my existing website?',
        a: 'Yes. Business, Cloud and Agency plans include assisted migration of files, databases and mailboxes from your current host. Send your current host details through a support ticket and our team will confirm the migration steps before anything changes.',
      },
      {
        q: 'Do hosting plans include SSL?',
        a: 'Free SSL certificates are included where supported and installed automatically for hosted domains. Paid certificates \u2014 domain, wildcard and multi-domain \u2014 are available if you need a specific certificate authority or longer validity.',
      },
      {
        q: 'Can I upgrade my hosting plan?',
        a: 'Yes. Plan changes are available from your account dashboard. Upgrades take effect immediately and are prorated; downgrades take effect at the next renewal to avoid removing resources mid-cycle.',
      },
      {
        q: 'Can I host multiple websites?',
        a: 'Starter allows one website. Business allows 25, Cloud allows 40 and Agency allows 100. Each website can be attached to its own domain or subdomain from the hosting panel.',
      },
      {
        q: 'How does domain renewal work?',
        a: 'Domains are registered for a set term. We send renewal reminders before the expiry date and show the renewal price in your account. If a domain is not renewed, it enters a grace period; after that it may be released and become available to others.',
      },
      {
        q: 'Is customer support available?',
        a: 'Yes. Support is available through tickets from your account and by email. Sales questions can use the contact form. Response targets are listed in the knowledge base, and priority queues apply on Cloud and Agency plans.',
      },
      {
        q: 'Can I cancel my subscription?',
        a: 'Yes. You can cancel auto-renew from My Account at any time. The service stays active until the end of the paid term. Refund eligibility is described in our refund policy.',
      },
    ],
  },
  {
    id: 'domains',
    title: 'Domains & billing',
    items: [
      {
        q: 'How do I check if a domain is available?',
        a: 'Use the domain search at the top of the domains page. It queries public registration data (RDAP) for the extension you choose and reports whether the name is registered. If a lookup fails, the page says so instead of guessing.',
      },
      {
        q: 'Why is a domain renewal more expensive than the first year?',
        a: 'Registration promotions apply to the first term only. Renewals are charged at the standard renewal price for that extension, which is always shown before you add the domain to the cart.',
      },
      {
        q: 'Which payment methods are supported?',
        a: 'The platform is built for Stripe and Razorpay, which together cover major cards, UPI and bank methods depending on your country and merchant eligibility. Card details are handled by the payment provider and never stored on our servers.',
      },
      {
        q: 'Can I transfer a domain to Webdoor?',
        a: 'Yes, if the domain is at least 60 days old and unlocked at your current registrar. You will need the authorisation code. Transfers typically complete within 5\u20137 days; existing registration time is preserved where the registry allows it.',
      },
      {
        q: 'Are prices shown with taxes?',
        a: 'Plan prices are shown excluding tax. Applicable tax is calculated at checkout based on your billing location and shown before you confirm the order.',
      },
    ],
  },
  {
    id: 'email',
    title: 'Email & builder',
    items: [
      {
        q: 'Can I use email on my own domain?',
        a: 'Yes. Business Email gives you mailboxes on your own domain, with webmail plus IMAP/SMTP access, spam filtering and aliases. You do not need hosting with us to use email, only control of the domain\u2019s DNS records.',
      },
      {
        q: 'What can I build with the website builder?',
        a: 'Business sites, portfolios, landing pages and small stores. Start from a template or generate a first draft with the AI assistant, then edit sections with drag and drop. You can connect a custom domain once published.',
      },
      {
        q: 'Do I need technical knowledge?',
        a: 'Not for the builder or for managed hosting. For development services, our team handles the technical work; you review content and design iterations through a shared project plan.',
      },
      {
        q: 'Is there a website builder free plan?',
        a: 'You can create a site and preview it before paying. Publishing to a Webdoor subdomain starts on the entry builder plan, and connecting a custom domain requires any hosting or builder plan. Current prices are on the pricing page.',
      },
    ],
  },
];

export const ALL_FAQS = FAQ_GROUPS.flatMap((g) => g.items);

export const BLOG_POSTS = [
  {
    slug: 'blog-choosing-hosting.html',
    title: 'How to choose a hosting plan without overpaying',
    category: 'Hosting',
    date: '2026-11-18',
    readTime: '7 min read',
    excerpt: 'A practical way to size CPU, storage and mailboxes for a new site, plus the signals that you have outgrown shared hosting.',
    body: [
      'Most first websites are over-sold on resources and under-served on basics. Before comparing plan tables, write down three numbers: expected monthly visitors, total media size, and the number of mailboxes you actually need.',
      'Storage is the easiest resource to estimate. Images dominate most sites, so compress them and store originals off the server. A brochure site with 20 pages typically fits comfortably in the smallest tier; a shop with thousands of product photos does not.',
      'CPU and RAM matter when your site does work per request \u2014 logged-in dashboards, carts with live stock, search and filters. If your pages are mostly static and cached, a shared plan with good NVMe storage is usually enough.',
      'Mailboxes are a frequent surprise. Many businesses need 5\u201310 addresses (sales, support, accounts, individual staff), which usually means the business plan rather than adding mailboxes individually.',
      'Finally, check what changes on renewal. Introductory pricing is common across the industry, so compare the renewal price, not just the first-term price. Our plan cards always show both.',
    ],
  },
  {
    slug: 'blog-domain-renewals.html',
    title: 'Domain renewals: grace periods, redemption and avoiding downtime',
    category: 'Domains',
    date: '2026-11-02',
    readTime: '5 min read',
    excerpt: 'What actually happens when a domain expires, why the recovery window is expensive, and how to set renewals up so you never find out.',
    body: [
      'A domain is a lease, not a purchase. When the term ends, the registry does not delete your name immediately. Most extensions move through an expired state, then a grace period where the owner can still renew, and finally a redemption period with a much higher recovery fee.',
      'During the grace period your website and email usually stop resolving even though the name is still recoverable. That is why an expired domain feels like downtime long before it is lost.',
      'The reliable fix is boring: enable auto-renew, keep a card that does not expire quietly, and use an address you actually read for renewal notices. Add a calendar reminder 30 days before expiry as a second net.',
      'If you are consolidating registrars, transfer before the expiry date rather than after. Transfers add a year in most cases and are far cheaper than redemption.',
    ],
  },
  {
    slug: 'blog-wordpress-speed.html',
    title: 'A realistic WordPress speed checklist',
    category: 'Performance',
    date: '2026-10-21',
    readTime: '8 min read',
    excerpt: 'Ordered by effort-to-impact: caching, image sizing, plugin hygiene, database cleanup and when to move to dedicated resources.',
    body: [
      'Start by measuring. Pick three real pages \u2014 home, a category and a long article \u2014 and record load time and total transferred bytes on a throttled connection. Guessing which plugin is slow wastes hours.',
      'Page caching gives the largest single improvement for logged-out visitors. Object caching helps once you have dynamic queries on every request. Both are available from the hosting panel on supported plans.',
      'Images are the second biggest win. Serve correctly sized files, use modern formats where the browser supports them, and set explicit width and height to stop layout shift.',
      'Then look at plugins. Deactivate anything that adds assets to every page but is used on one. Audit for duplicate functionality \u2014 two SEO plugins or two form builders rarely end well.',
      'Only after those steps should you consider moving to cloud resources. Faster hardware will not fix a page that loads 40 scripts, but it does help a lean site handle more concurrent visitors.',
    ],
  },
];

export const KB_ARTICLES = [
  { category: 'Getting started', title: 'Point a domain to your Webdoor hosting', text: 'Update nameservers or A records, then verify propagation from the DNS panel.' },
  { category: 'Getting started', title: 'Install an SSL certificate', text: 'Enable free SSL on a hosted domain, or upload a paid certificate and chain.' },
  { category: 'Hosting', title: 'Create a website and attach a domain', text: 'Add a site in the panel, choose a runtime, and map the domain before uploading files.' },
  { category: 'Hosting', title: 'Restore a backup', text: 'Pick a restore point, confirm the target site, and monitor the restore task.' },
  { category: 'Hosting', title: 'Move from shared to cloud hosting', text: 'Resize the plan, then confirm IP and DNS changes before switching traffic.' },
  { category: 'Email', title: 'Set up a mailbox on your phone', text: 'Use IMAP with SSL, your full email address and the generated app password.' },
  { category: 'Email', title: 'Fix SPF, DKIM and DMARC', text: 'Publish the records we provide and check them with a DNS lookup tool.' },
  { category: 'Domains', title: 'Transfer a domain to Webdoor', text: 'Unlock the domain, request the auth code, and start the transfer from the cart.' },
  { category: 'Domains', title: 'Update nameservers', text: 'Change nameservers at the registrar, then wait for the TTL to expire.' },
  { category: 'Builder', title: 'Publish your first builder site', text: 'Choose a template, edit sections, connect a domain and publish.' },
  { category: 'Billing', title: 'Download an invoice or receipt', text: 'Open My Account, choose Invoices, then download or print any paid invoice.' },
  { category: 'Billing', title: 'Cancel auto-renew', text: 'Turn off auto-renew per product; the service remains active until term end.' },
  { category: 'Security', title: 'Enable two-factor authentication', text: 'Add an authenticator app from Account Settings and store recovery codes safely.' },
  { category: 'Security', title: 'Report abuse', text: 'Send the domain, evidence and timestamps to our abuse contact for review.' },
  { category: 'Troubleshooting', title: 'Website shows a DNS error', text: 'Check nameservers, A/AAAA records and whether the domain has expired.' },
  { category: 'Troubleshooting', title: 'Email not arriving', text: 'Verify MX records, mailbox quota, and whether the sender is on a blocklist.' },
];

export const PROCESS_STEPS = [
  { step: '01', title: 'Choose a domain', text: 'Search a name, confirm availability from public registry data, and add it to the cart with the right term.' },
  { step: '02', title: 'Pick hosting', text: 'Select a plan that matches today\u2019s traffic and mailbox needs. Upgrade later from your dashboard.' },
  { step: '03', title: 'Connect and publish', text: 'Point DNS, install SSL, then upload files or publish a builder site.' },
  { step: '04', title: 'Manage and scale', text: 'Track renewals, invoices and resource usage from one account, and resize when you need to.' },
];

export const TRUST_STATS = [
  { value: '8', label: 'domain extensions supported in search' },
  { value: '4', label: 'hosting tiers, from starter to agency' },
  { value: '4', label: 'billing currencies: USD, INR, GBP, EUR' },
  { value: '24/7', label: 'ticket and email support queue' },
];

export const CLOUD_CAPABILITIES = [
  { icon: 'layers', title: 'Scalable infrastructure', text: 'Resize CPU, RAM and storage from the dashboard as traffic changes.' },
  { icon: 'gauge', title: 'Resource flexibility', text: 'Choose dedicated allocations instead of sharing a pool with other accounts.' },
  { icon: 'code', title: 'Application hosting', text: 'Deploy Node.js, PHP, Python and Ruby applications behind a managed reverse proxy.' },
  { icon: 'cloud', title: 'Cloud deployment', text: 'Connect a cloud provider account or use our managed compute environment.' },
  { icon: 'database', title: 'Database hosting', text: 'MySQL, PostgreSQL and Redis add-ons with automated snapshots.' },
  { icon: 'terminal', title: 'Developer environments', text: 'SSH, Git deploys, staging environments and per-site environment variables.' },
];

export const BUILDER_FEATURES = [
  { icon: 'sparkles', title: 'AI website builder', text: 'Describe your business and generate a first draft of pages and copy to edit.' },
  { icon: 'grid', title: 'Ready-made templates', text: 'Business, portfolio, restaurant, service and store templates included.' },
  { icon: 'cursor', title: 'Drag-and-drop editing', text: 'Move sections, restyle headings and swap images without touching code.' },
  { icon: 'mobile', title: 'Responsive by default', text: 'Every template is designed for mobile, tablet and desktop layouts.' },
  { icon: 'cart', title: 'Ecommerce ready', text: 'Add products, variants, taxes and shipping, then connect a payment provider.' },
  { icon: 'globe', title: 'Custom domain connection', text: 'Publish to a Webdoor subdomain, then connect your own domain when ready.' },
];

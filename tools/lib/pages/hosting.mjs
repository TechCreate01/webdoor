import {
  pageHero,
  section,
  featureCards,
  planCards,
  ctaBand,
  faqBlock,
  compareTable,
  splitFeature,
  processSteps,
  infoNote,
  pricingToggle,
  statRow,
  icon,
  domainSearch,
} from '../components.mjs';
import { HOSTING_PLANS, FAQ_GROUPS, PROCESS_STEPS, TRUST_STATS, SECURITY_ITEMS } from '../data.mjs';

const hostingFaq = FAQ_GROUPS[0].items.slice(0, 8);

const includedFeatures = [
  { icon: 'panel', title: 'One management panel', text: 'Websites, DNS, SSL, email and backups in a single interface, with resource usage per site.' },
  { icon: 'bolt', title: 'NVMe storage', text: 'Solid-state storage on every plan, sized by tier, with separate database storage.' },
  { icon: 'lock', title: 'TLS certificates', text: 'Free certificates where supported, plus paid domain and wildcard options.' },
  { icon: 'code', title: 'Runtime choice', text: 'PHP, Node.js, Python and Ruby application hosting with managed reverse proxying.' },
  { icon: 'backup', title: 'Scheduled backups', text: 'Website and database backups with retention that depends on your plan tier.' },
  { icon: 'support', title: 'Support that answers', text: 'Ticket and email support, with priority queues on Cloud and Agency plans.' },
];

const hostingPage = {
  slug: 'hosting.html',
  title: 'Web Hosting \u2014 NVMe Plans for Every Website',
  description:
    'Compare Webdoor web hosting plans: Starter, Business, Cloud and Agency. NVMe storage, free SSL where supported, business email and automated backups.',
  body: `
${pageHero({
  kicker: 'Web hosting',
  title: 'Web hosting built for real websites.',
  lede: 'Shared NVMe plans for a first site, dedicated cloud allocations for traffic spikes, and agency tooling when you host for clients. One panel for all of it.',
  primary: { label: 'Choose a plan', href: '#plans' },
  secondary: { label: 'Compare plans', href: 'pricing.html#compare' },
  crumbs: [{ label: 'Home', href: 'index.html' }, { label: 'Web Hosting' }],
})}

    <section class="section">
      <div class="container">
${statRow(TRUST_STATS)}
      </div>
    </section>

${section({
  id: 'plans',
  kicker: 'Plans',
  title: 'Four plans, no locked-in surprises.',
  lede: 'Prices below are per month and exclude tax. The renewal price is shown on every card, so there is nothing to discover at renewal.',
  body: `${pricingToggle('monthly')}
${planCards(HOSTING_PLANS)}`,
})}

${section({
  kicker: 'Included',
  title: 'What every plan shares.',
  body: featureCards(includedFeatures),
})}

${section({
  id: 'compare',
  kicker: 'Compare',
  title: 'Plan comparison.',
  lede: 'Specifications are per-plan allocations. Need something larger? Contact sales for a custom allocation.',
  body: `${compareTable(HOSTING_PLANS)}
${infoNote('Plan specifications are demonstration values and are configurable from the admin dashboard.')}`,
})}

${splitFeature({
  kicker: 'Migration',
  title: 'Bring your existing website across.',
  text: 'Business, Cloud and Agency plans include assisted migration. Send us your current host details and we will confirm the steps, set up the destination site and move files, databases and mailboxes during an agreed window.',
  list: ['Files, databases and mailboxes', 'DNS cutover plan with a rollback point', 'Staging copy to review before going live', 'SSL reissued on the destination'],
  cta: { label: 'Open a migration ticket', href: 'contact.html?topic=migration' },
  media: 'assets/img/hero-infrastructure.jpg',
  mediaAlt: 'Illustration of hosting infrastructure',
  reverse: true,
})}

${section({
  kicker: 'Launch',
  title: 'Live in four steps.',
  body: processSteps(PROCESS_STEPS),
})}

${faqBlock(hostingFaq, { title: 'Hosting questions', lede: 'Coverage for billing, upgrades, mailboxes and migration.' })}

${domainSearch({ compact: true, id: 'hosting-domain' })}

${ctaBand({
  title: 'Not sure which plan fits?',
  text: 'Tell us your traffic, storage and mailbox needs and we will recommend one.',
  primary: { label: 'Talk to sales', href: 'contact.html?topic=sales' },
  secondary: { label: 'See all pricing', href: 'pricing.html' },
})}
`,
};

/* ---------------------------------------------------------------- wordpress */
const wpPage = {
  slug: 'wordpress-hosting.html',
  title: 'WordPress Hosting \u2014 Staging, SSL & NVMe',
  description:
    'WordPress hosting with one-click install, staging environments, NVMe storage, free SSL where supported and PHP versions you control. Compare plans.',
  body: `
${pageHero({
  kicker: 'WordPress hosting',
  title: 'WordPress, without the maintenance guesswork.',
  lede: 'Install in one click, test changes on a staging copy, and keep PHP and core updates under your control. The pieces WordPress actually needs, sized by plan.',
  primary: { label: 'Choose a WordPress plan', href: '#plans' },
  secondary: { label: 'Read the speed checklist', href: 'blog-wordpress-speed.html' },
  crumbs: [{ label: 'Home', href: 'index.html' }, { label: 'Hosting' }, { label: 'WordPress Hosting' }],
})}

${section({
  kicker: 'WordPress tooling',
  title: 'Built for how WordPress sites are actually run.',
  body: featureCards([
    { icon: 'wp', title: 'One-click install', text: 'Install WordPress on a domain or subdirectory, with a generated admin account and database.' },
    { icon: 'grid', title: 'Staging environments', text: 'Clone a live site to staging, test plugins or theme changes, then push back when verified.' },
    { icon: 'code', title: 'PHP version control', text: 'Switch between supported PHP versions per site and roll back if a plugin breaks.' },
    { icon: 'clock', title: 'Scheduled updates', text: 'Choose automatic or manual core updates, with update logs per site.' },
    { icon: 'database', title: 'Database tools', text: 'Adminer access, separate database backups and safe search-and-replace for migrations.' },
    { icon: 'gauge', title: 'Caching controls', text: 'Page caching from the panel, plus object cache add-ons on supported plans.' },
  ]),
})}

${section({
  id: 'plans',
  kicker: 'Plans',
  title: 'Pick a WordPress-ready allocation.',
  lede: 'Starter for a single blog or brochure site; Business and Cloud once plugins, shops and traffic add up.',
  body: planCards(HOSTING_PLANS.filter((p) => ['starter', 'business', 'cloud'].includes(p.id))),
})}

${splitFeature({
  kicker: 'Performance',
  title: 'Speed comes from a lean site, not a badge.',
  text: 'Caching, correctly sized images and plugin hygiene matter more than any single server feature. Our hosting gives you the controls; the knowledge base walks through the rest.',
  list: ['NVMe storage and current PHP runtimes', 'Page cache with per-site purge', 'Object cache add-on where supported', 'Optional CDN connection for static assets'],
  cta: { label: 'Read the speed checklist', href: 'blog-wordpress-speed.html' },
  media: 'assets/img/hero-infrastructure.jpg',
  mediaAlt: 'Hosting infrastructure illustration',
})}

${faqBlock(
  [
    {
      q: 'Is WordPress pre-installed?',
      a: 'WordPress can be installed in one click from the hosting panel for any site on your account. You choose the domain, admin username and database name during install.',
    },
    {
      q: 'Can I use my own theme and plugins?',
      a: 'Yes. You can install any theme or plugin that is compatible with your PHP version and resource limits. We do not restrict plugin installation, but some resource-heavy plugins may require a larger plan.',
    },
    {
      q: 'Do you update WordPress automatically?',
      a: 'You decide. Core updates can be automatic or manual per site, and update results are logged. We do not modify your content or plugins without permission.',
    },
    {
      q: 'Does hosting include WooCommerce?',
      a: 'WooCommerce is a free plugin you can install on any plan. For stores with meaningful traffic or many products, Cloud hosting is the safer starting point.',
    },
  ],
  { title: 'WordPress hosting questions' }
)}

${ctaBand({
  title: 'Move your WordPress site over.',
  text: 'Assisted migration is included on Business, Cloud and Agency plans.',
  primary: { label: 'Start a migration', href: 'contact.html?topic=migration' },
  secondary: { label: 'Compare all hosting', href: 'hosting.html#compare' },
})}
`,
};

/* ----------------------------------------------------------------- business */
const businessPage = {
  slug: 'business-hosting.html',
  title: 'Business Hosting \u2014 Multiple Sites & Business Email',
  description:
    'Business web hosting with 25 websites, 200 GB NVMe storage, business email, daily backups and free SSL where supported. Plans and renewal pricing listed.',
  body: `
${pageHero({
  kicker: 'Business hosting',
  title: 'One account for your websites, email and renewals.',
  lede: 'Multiple websites, included mailboxes and daily backups, managed from the same dashboard your team already uses for invoices and support.',
  primary: { label: 'Choose Business Hosting', href: '#plans' },
  secondary: { label: 'Compare with Cloud', href: 'cloud-hosting.html' },
  crumbs: [{ label: 'Home', href: 'index.html' }, { label: 'Hosting' }, { label: 'Business Hosting' }],
})}

${section({
  id: 'plans',
  kicker: 'Plans',
  title: 'Hosting sized for a working business.',
  body: planCards(HOSTING_PLANS.filter((p) => p.id === 'business'), { id: 'business-plan' }),
})}

${section({
  kicker: 'What is included',
  title: 'Everything recurring, in one renewal.',
  body: featureCards([
    { icon: 'globe', title: 'Up to 25 websites', text: 'Attach separate domains or subdomains to each site, with per-site SSL and PHP version.' },
    { icon: 'mail', title: '5 business mailboxes', text: '10 GB per mailbox on your domain, with aliases for sales, support and accounts.' },
    { icon: 'backup', title: 'Daily backups', text: 'Website and database restore points kept for 14 days, restorable from the panel.' },
    { icon: 'layers', title: 'Enhanced performance tier', text: 'More CPU and RAM than Starter, with caching controls and CDN readiness.' },
    { icon: 'shield', title: 'Security basics', text: 'TLS, account isolation, firewall rules where supported and malware scanning on supported plans.' },
    { icon: 'support', title: 'Ticket, email and callback', text: 'Business hours callbacks for account and migration questions, plus ticket support.' },
  ]),
})}

${section({
  kicker: 'Compare',
  title: 'Business or Cloud?',
  lede: 'Business is the right starting point for most small teams. Choose Cloud when you need dedicated CPU and RAM or application hosting.',
  body: `${compareTable(HOSTING_PLANS.filter((p) => ['business', 'cloud', 'agency'].includes(p.id)))}
${infoNote('Business email is included as mailbox allocation. Deliverability depends on correctly configured SPF, DKIM and DMARC records, which we provide guidance for.')}`,
})}

${section({
  kicker: 'Billing',
  title: 'Predictable invoices.',
  lede: 'One invoice per billing period covering hosting, mailboxes and domains on your account. Download receipts any time from My Account.',
  body: featureCards([
    { icon: 'audit', title: 'Itemised invoices', text: 'Every product, term and tax line is listed on the invoice PDF.' },
    { icon: 'cart', title: 'Multi-currency', text: 'Prices in USD, INR, GBP or EUR with the conversion shown before checkout.' },
    { icon: 'clock', title: 'Renewal reminders', text: 'Email reminders before each renewal, with the exact amount due.' },
  ]),
})}

${ctaBand({
  title: 'Talk to us about your setup.',
  text: 'We will map your current sites, mailboxes and renewals to the right plan.',
  primary: { label: 'Contact sales', href: 'contact.html?topic=sales' },
  secondary: { label: 'Open knowledge base', href: 'knowledge-base.html' },
})}
`,
};

/* -------------------------------------------------------------------- cloud */
const cloudPage = {
  slug: 'cloud-hosting.html',
  title: 'Cloud Hosting \u2014 Dedicated Resources & Scaling',
  description:
    'Cloud hosting with dedicated vCPU and RAM, scalable infrastructure, application hosting, database add-ons and developer environments. Compare cloud plans.',
  body: `
${pageHero({
  kicker: 'Cloud hosting',
  title: 'Ready to scale? Move to cloud hosting.',
  lede: 'Dedicated CPU and RAM allocations, scalable storage and application runtimes, with the same panel and support you already use.',
  primary: { label: 'Explore cloud plans', href: '#plans' },
  secondary: { label: 'Plan a migration', href: 'contact.html?topic=migration' },
  crumbs: [{ label: 'Home', href: 'index.html' }, { label: 'Cloud Hosting' }],
})}

${section({
  kicker: 'Capabilities',
  title: 'Infrastructure you can grow into.',
  body: featureCards([
    { icon: 'layers', title: 'Scalable infrastructure', text: 'Resize CPU, RAM and storage from the dashboard as traffic changes.' },
    { icon: 'gauge', title: 'Resource flexibility', text: 'Dedicated allocations rather than a shared pool, monitored per site.' },
    { icon: 'code', title: 'Application hosting', text: 'Deploy Node.js, PHP, Python and Ruby apps behind a managed reverse proxy.' },
    { icon: 'cloud', title: 'Cloud deployment', text: 'Connect a supported cloud provider account or use our managed compute environment.' },
    { icon: 'database', title: 'Database hosting', text: 'MySQL, PostgreSQL and Redis add-ons with automated snapshots.' },
    { icon: 'terminal', title: 'Developer environments', text: 'SSH, Git deploys, staging environments and per-site environment variables.' },
  ]),
})}

${splitFeature({
  kicker: 'Architecture',
  title: 'Dedicated resources, managed for you.',
  text: 'Your site runs in an isolated container with its own CPU and RAM allocation, a reverse proxy, TLS termination and a private database service. Scaling a plan restarts the container at the new allocation.',
  list: ['Isolated container per cloud site', 'Managed reverse proxy and TLS', 'Private database network', 'Snapshot-based backup and recovery'],
  cta: { label: 'Read cloud documentation', href: 'knowledge-base.html#cloud' },
  media: 'assets/img/cloud-hosting.jpg',
  mediaAlt: 'Layered cloud infrastructure illustration',
  reverse: true,
})}

${section({
  id: 'plans',
  kicker: 'Plans',
  title: 'Cloud allocations.',
  lede: 'Cloud plans include dedicated RAM and vCPU, NVMe storage and daily backups. Need more? Resize at any time.',
  body: planCards(HOSTING_PLANS.filter((p) => ['cloud', 'agency'].includes(p.id))),
})}

${section({
  id: 'cloud-solutions',
  kicker: 'Cloud solutions',
  title: 'Where cloud hosting fits.',
  body: featureCards(
    [
      { icon: 'cart', title: 'High-traffic stores', text: 'Seasonal traffic, large catalogues and checkout paths that cannot wait on shared CPU.' },
      { icon: 'terminal', title: 'Applications & APIs', text: 'Node.js services, internal tools and APIs with per-environment configuration.' },
      { icon: 'database', title: 'Data-backed sites', text: 'Larger databases, scheduled jobs and reporting queries on dedicated database instances.' },
      { icon: 'building', title: 'Multi-site organisations', text: 'Several brands or regions on separate isolated containers with one billing account.' },
    ],
    { cols: 4 }
  ),
})}

${section({
  kicker: 'Developer details',
  title: 'Built for people who deploy.',
  body: featureCards([
    { icon: 'terminal', title: 'SSH and Git', text: 'SSH access, deploy keys and Git-based releases with rollback to the previous build.' },
    { icon: 'settings', title: 'Environment variables', text: 'Per-site secrets and configuration, separated between staging and production.' },
    { icon: 'clock', title: 'Scheduled jobs', text: 'Cron jobs with execution logs and failure alerts.' },
    { icon: 'database', title: 'Managed databases', text: 'Automated snapshots, connection limits and one-click restore for supported engines.' },
  ]),
})}

${faqBlock(
  [
    {
      q: 'Can I move from shared hosting to cloud hosting?',
      a: 'Yes. Cloud plans are available as a plan change from your account, or as a separate site if you want to run both during a transition. Migration of files, databases and DNS is documented and supported.',
    },
    {
      q: 'How does scaling work?',
      a: 'Resizing changes the CPU and RAM allocation for the site and restarts its container. Storage increases can be applied without a restart, depending on the tier.',
    },
    {
      q: 'Which cloud providers can I connect?',
      a: 'The platform is designed for provider integrations. Until a provider account is connected for your workspace, cloud plans run on Webdoor managed compute. The integrations page lists which providers are configured.',
    },
    {
      q: 'Is there a long-term contract?',
      a: 'No. Cloud plans are monthly or annual and can be cancelled from My Account. Cancellation takes effect at the end of the paid term.',
    },
  ],
  { title: 'Cloud hosting questions' }
)}

${ctaBand({
  title: 'Size your cloud allocation.',
  text: 'Send us your traffic, runtime and database requirements and we will size it.',
  primary: { label: 'Contact sales', href: 'contact.html?topic=cloud' },
  secondary: { label: 'See all plans', href: 'pricing.html' },
})}
`,
};

/* ------------------------------------------------------------------- agency */
const agencyPage = {
  slug: 'agency-hosting.html',
  title: 'Agency Hosting \u2014 Manage Client Websites',
  description:
    'Agency hosting for studios and developers: up to 100 client websites, staging environments, client management tools and higher resource limits.',
  body: `
${pageHero({
  kicker: 'Agency hosting',
  title: 'Host client websites without a spreadsheet of logins.',
  lede: 'Higher limits, staging environments and centralised management for studios, freelancers and development teams.',
  primary: { label: 'Choose Agency Hosting', href: '#plans' },
  secondary: { label: 'Talk to sales', href: 'contact.html?topic=sales' },
  crumbs: [{ label: 'Home', href: 'index.html' }, { label: 'Hosting' }, { label: 'Agency Hosting' }],
})}

${section({
  id: 'plans',
  kicker: 'Plan',
  title: 'Agency Hosting.',
  body: planCards(HOSTING_PLANS.filter((p) => p.id === 'agency'), { id: 'agency-plan' }),
})}

${section({
  kicker: 'Agency tooling',
  title: 'Built for managing many sites at once.',
  body: featureCards([
    { icon: 'grid', title: 'Centralised site list', text: 'See every client site with its plan, domain, SSL state and next renewal in one table.' },
    { icon: 'layers', title: 'Staging environments', text: 'Clone client sites for testing, then promote changes to production when approved.' },
    { icon: 'user', title: 'Client management tools', text: 'Group sites by client with separate contacts, notes and invoice references.' },
    { icon: 'backup', title: 'Longer backup retention', text: '30-day retention on daily website and database backups.' },
    { icon: 'shield', title: 'Access separation', text: 'Invite collaborators with scoped permissions instead of sharing one login.' },
    { icon: 'support', title: 'Priority queue', text: 'Agency tickets enter the priority queue and include migration assistance.' },
  ]),
})}

${splitFeature({
  kicker: 'Staging',
  title: 'Test on a copy, not on your client\u2019s live site.',
  text: 'Create a staging clone with its own URL and database copy. Run plugin or theme updates there and promote the result when you are satisfied.',
  list: ['One-click staging clone per site', 'Separate database and uploads', 'Promote or discard changes', 'Backup before every promotion'],
  cta: { label: 'Read staging docs', href: 'knowledge-base.html' },
  media: 'assets/img/website-builder.jpg',
  mediaAlt: 'Stacked website panels illustration',
  reverse: true,
})}

${faqBlock(
  [
    {
      q: 'Can I bill clients directly?',
      a: 'Yes. You keep your own client relationships; we bill the agency account for hosting. Invoice references and per-site grouping help with rebilling.',
    },
    {
      q: 'Can team members access client sites?',
      a: 'Invite collaborators and scope their access per site. Agency owners retain billing and account-level settings.',
    },
    {
      q: 'What happens if a client leaves?',
      a: 'Sites can be exported or moved to the client\u2019s own Webdoor account. We provide a transfer checklist covering files, databases, DNS and SSL.',
    },
  ],
  { title: 'Agency questions' }
)}

${ctaBand({
  title: 'Consolidate your client hosting.',
  text: 'Bring your sites under one agency account with staging and priority support.',
  primary: { label: 'Get started', href: 'register.html' },
  secondary: { label: 'Contact sales', href: 'contact.html?topic=sales' },
})}
`,
};

export default [hostingPage, wpPage, businessPage, cloudPage, agencyPage];

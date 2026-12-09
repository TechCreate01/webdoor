import {
  pageHero,
  section,
  featureCards,
  ctaBand,
  faqBlock,
  compareTable,
  infoNote,
  domainSearch,
  icon,
  processSteps,
} from '../components.mjs';
import { TLDS, SSL_PLANS, FAQ_GROUPS } from '../data.mjs';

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
      <p class="form-note">Demonstration prices per year, excluding tax. Registry fees can change; the price at checkout is the price charged.</p>`;

const domainsPage = {
  slug: 'domains.html',
  title: 'Domain Registration \u2014 Search & Buy Domain Names',
  description:
    'Search domain availability from public registration data and register .com, .in, .net, .org, .co, .store, .online and .tech names with clear renewal pricing.',
  body: `
${pageHero({
  kicker: 'Domains',
  title: 'Register the name people will type.',
  lede: 'Search availability from live registry data, then choose a term and see the renewal price before you buy. Domain purchases include DNS management from your account.',
  primary: { label: 'Search a domain', href: '#domain-search' },
  secondary: { label: 'Transfer an existing domain', href: 'domain-transfer.html' },
  crumbs: [{ label: 'Home', href: 'index.html' }, { label: 'Domain Registration' }],
})}

${domainSearch({ id: 'domain-page' })}

${section({
  id: 'pricing',
  kicker: 'Pricing',
  title: 'Supported extensions and prices.',
  lede: 'Prices are per year. Registration promotions apply to the first term; renewals are charged at the standard renewal price shown here.',
  body: tldTable,
})}

${section({
  kicker: 'How it works',
  title: 'What happens when you register.',
  body: processSteps([
    { step: '01', title: 'Search and verify', text: 'We query public RDAP data to confirm the name is not registered, then show the registration and renewal price.' },
    { step: '02', title: 'Choose a term', text: 'Register for one to three years. Add hosting or email in the same cart if you need them.' },
    { step: '03', title: 'Complete checkout', text: 'Billing details are collected and a payment provider handles the charge. Card details never touch our servers.' },
    { step: '04', title: 'Manage DNS', text: 'Once the registry confirms the registration, the domain appears in My Account with DNS and renewal controls.' },
  ]),
})}

${section({
  kicker: 'Recent updates',
  title: 'What you get with a domain.',
  body: featureCards([
    { icon: 'settings', title: 'DNS management', text: 'Edit A, AAAA, CNAME, MX and TXT records from your account, with propagation checks.' },
    { icon: 'lock', title: 'Free SSL where supported', text: 'Issue a certificate for a hosted domain from the hosting panel in a few clicks.' },
    { icon: 'clock', title: 'Renewal reminders', text: 'Reminders are sent before expiry, and the renewal price is shown in your dashboard.' },
    { icon: 'shield', title: 'Transfer lock', text: 'Registrar lock is enabled by default so a domain cannot be moved without your authorisation.' },
    { icon: 'globe', title: 'Nameserver control', text: 'Use Webdoor nameservers or point the domain at your own DNS provider.' },
    { icon: 'mail', title: 'Email readiness', text: 'Add business mailboxes on the same domain and publish SPF, DKIM and DMARC records.' },
  ]),
})}

${faqBlock(FAQ_GROUPS[1].items, { title: 'Domain questions', lede: 'Availability, renewals, transfers and tax.' })}

${section({
  kicker: 'Transfers',
  title: 'Already own a domain elsewhere?',
  body: `      <div class="split split-tight">
        <div class="split-copy">
          <p class="section-lede">Move a domain to Webdoor with the authorisation code from your current registrar. Transfers usually complete within 5\u20137 days, and existing registration time is preserved where the registry allows it.</p>
          <ul class="split-list">
            <li>${icon('check', 'icon-sm')} Domain must be 60 days old and unlocked</li>
            <li>${icon('check', 'icon-sm')} Keep your DNS records during the move</li>
            <li>${icon('check', 'icon-sm')} Transfer price includes one added year where supported</li>
          </ul>
          <a class="btn btn-outline" href="domain-transfer.html">Start a transfer</a>
        </div>
        <div class="panel card">
          <h3>Before you transfer</h3>
          <ol class="ordered-list">
            <li>Confirm the domain is unlocked at your current registrar.</li>
            <li>Request the authorisation code (EPP code).</li>
            <li>Check the admin email on the domain is reachable.</li>
            <li>Do not change registrars again for 60 days after completion.</li>
          </ol>
        </div>
      </div>`,
})}

${ctaBand({
  title: 'Need hosting to go with the name?',
  text: 'Add a hosting plan, SSL and business email to the same account.',
  primary: { label: 'Compare hosting', href: 'hosting.html' },
  secondary: { label: 'SSL certificates', href: 'ssl.html' },
})}
`,
};

/* ------------------------------------------------------------------ transfer */
const transferPage = {
  slug: 'domain-transfer.html',
  title: 'Domain Transfer \u2014 Move a Domain to Webdoor',
  description:
    'Transfer your domain to Webdoor without downtime. Check eligibility, get your authorisation code, and see per-extension transfer pricing.',
  body: `
${pageHero({
  kicker: 'Domain transfer',
  title: 'Bring your domain with you.',
  lede: 'Transfers move the registration record, not your website. If DNS is unchanged, your site and email keep working throughout.',
  primary: { label: 'Check transfer pricing', href: '#transfer-pricing' },
  secondary: { label: 'Talk to support', href: 'contact.html?topic=transfer' },
  crumbs: [{ label: 'Home', href: 'index.html' }, { label: 'Domains' }, { label: 'Domain Transfer' }],
})}

${section({
  kicker: 'Eligibility',
  title: 'Check these before you start.',
  body: featureCards([
    { icon: 'clock', title: 'At least 60 days old', text: 'ICANN rules prevent transfers within 60 days of registration or a previous transfer.' },
    { icon: 'lock', title: 'Registrar lock off', text: 'Remove the client transfer lock in your current registrar panel.' },
    { icon: 'key', title: 'Authorisation code', text: 'Request the EPP/auth code and have it ready at checkout.' },
    { icon: 'mail', title: 'Reachable admin email', text: 'You will need to approve the transfer request sent to the domain contact.' },
    { icon: 'audit', title: 'No payment disputes', text: 'The domain must not be suspended or in a redemption state.' },
    { icon: 'globe', title: 'DNS plan decided', text: 'Keep existing nameservers, or switch to Webdoor DNS after the transfer completes.' },
  ]),
})}

${section({
  id: 'transfer-pricing',
  kicker: 'Pricing',
  title: 'Transfer prices by extension.',
  lede: 'A transfer extends the registration by one year where the registry supports it. Renewal pricing applies from the following term.',
  body: tldTable,
})}

${section({
  kicker: 'Process',
  title: 'Four steps, 5\u20137 days.',
  body: processSteps([
    { step: '01', title: 'Start the transfer', text: 'Add the domain and auth code from your account. We validate the format before submitting.' },
    { step: '02', title: 'Approve the request', text: 'Respond to the transfer confirmation email, or allow it to complete automatically if your registrar does not require approval.' },
    { step: '03', title: 'Propagation', text: 'The registry updates the registrar record. DNS continues to resolve if nameservers are unchanged.' },
    { step: '04', title: 'Confirm and renew', text: 'Verify the domain appears in My Account with the new expiry date, then enable auto-renew.' },
  ]),
})}

${infoNote(
  'Transfer submission requires a configured registrar integration. Until then you can start a transfer request through support and we will confirm eligibility before anything changes.',
  'warn'
)}

${faqBlock(
  [
    { q: 'Will my website go down?', a: 'Not if DNS stays the same. The transfer changes which registrar holds the registration record; nameservers and DNS records continue to resolve during the process.' },
    { q: 'Can I transfer a domain in the first 60 days?', a: 'No. Registry rules block transfers within 60 days of registration or a previous transfer. You can still host the domain with us by pointing its DNS records.' },
    { q: 'What if the transfer fails?', a: 'Most failures are caused by a locked domain, an expired auth code or an unreachable admin contact. We will tell you which check failed so it can be corrected and resubmitted.' },
    { q: 'Do I pay twice?', a: 'The transfer fee covers the transfer and typically one additional year. Your previous registrar does not normally refund the remaining term.' },
  ],
  { title: 'Transfer questions' }
)}

${ctaBand({
  title: 'Transferring several domains?',
  text: 'Send us a list and we will prepare a transfer plan with DNS checks.',
  primary: { label: 'Contact support', href: 'contact.html?topic=transfer' },
  secondary: { label: 'Domain pricing', href: 'domains.html#pricing' },
})}
`,
};

/* ----------------------------------------------------------------------- ssl */
const sslPage = {
  slug: 'ssl.html',
  title: 'SSL Certificates \u2014 HTTPS for Your Domain',
  description:
    'Domain, wildcard and multi-domain SSL certificates with browser-trusted encryption. Compare certificate types and installation guidance.',
  body: `
${pageHero({
  kicker: 'SSL certificates',
  title: 'Serve your site over HTTPS.',
  lede: 'Free certificates where supported, plus paid certificates from public authorities when you need wildcard coverage or a longer validity term.',
  primary: { label: 'Choose a certificate', href: '#plans' },
  secondary: { label: 'Read installation docs', href: 'knowledge-base.html' },
  crumbs: [{ label: 'Home', href: 'index.html' }, { label: 'Domains' }, { label: 'SSL Certificates' }],
})}

${section({
  id: 'plans',
  kicker: 'Certificates',
  title: 'Certificate options.',
  lede: 'All certificates encrypt traffic between the browser and your server. Validation type and domain coverage are what differ.',
  body: `${ctaNote()}
${sslCards()}`,
})}

${section({
  kicker: 'How it works',
  title: 'Issuance and installation.',
  body: featureCards([
    { icon: 'search', title: 'Validate control', text: 'Prove control of the domain by DNS record or email challenge, depending on the certificate.' },
    { icon: 'lock', title: 'Issue and install', text: 'On hosted domains we install the certificate automatically; elsewhere you download the files and chain.' },
    { icon: 'globe', title: 'Redirect to HTTPS', text: 'Enable an HTTP-to-HTTPS redirect once the certificate is active and tested.' },
    { icon: 'clock', title: 'Renewal tracking', text: 'Expiry dates appear in your dashboard with reminders before the certificate expires.' },
  ]),
})}

${faqBlock(
  [
    { q: 'Do I need a paid certificate if hosting includes free SSL?', a: 'Usually not. Free certificates are sufficient for most websites. Paid certificates are useful for wildcard coverage, multi-domain setups, or organisation validation requirements.' },
    { q: 'What does wildcard cover?', a: 'A wildcard certificate for *.example.com covers any single-level subdomain such as shop.example.com and mail.example.com. It does not cover example.com itself unless that name is added to the certificate.' },
    { q: 'Who issues the certificate?', a: 'Certificates are issued by public certificate authorities trusted by browsers. The issuing authority depends on the product selected and is confirmed before purchase.' },
    { q: 'What happens at expiry?', a: 'Browsers show a warning once a certificate expires. We send reminders before the expiry date and can reissue the certificate if auto-renewal is enabled.' },
  ],
  { title: 'SSL questions' }
)}

${ctaBand({
  title: 'Need help choosing a certificate?',
  text: 'Tell us your domains and subdomains and we will recommend coverage.',
  primary: { label: 'Contact support', href: 'contact.html?topic=ssl' },
  secondary: { label: 'Compare hosting plans', href: 'hosting.html' },
})}
`,
};

function ctaNote() {
  return `<p class="form-note">Prices shown per year, excluding tax. Certificates are issued by third-party certificate authorities; warranty terms are set by the issuing authority.</p>`;
}

function sslCards() {
  return `      <div class="plan-grid">
${SSL_PLANS.map(
  (p) => `        <article class="plan-card${p.recommended ? ' is-featured' : ''}" data-plan-id="${p.id}" data-plan-cycle="annual" data-fixed-cycle>
          ${p.recommended ? '<span class="plan-badge">Most popular</span>' : ''}
          <div class="plan-head">
            <span class="plan-tier">${p.tier}</span>
            <h3>${p.name}</h3>
            <p>${p.summary}</p>
          </div>
          <div class="plan-price"><span class="amount" data-plan-amount>$${p.annual.toFixed(2)}</span><span class="period">/yr</span><p class="renewal">Renews at <span data-plan-renewal>$${p.annualRenewal.toFixed(2)}</span>/yr</p></div>
          <ul class="spec-list">
${Object.values(p.specs).map((v) => `            <li>${v}</li>`).join('\n')}
          </ul>
          <ul class="check-list">
${p.features.map((f) => `            <li>${icon('check', 'icon-sm')} ${f}</li>`).join('\n')}
          </ul>
          <div class="plan-actions">
            <button class="btn btn-primary" type="button" data-add-plan="${p.id}">Add to cart</button>
            <a class="compare-link" href="contact.html?topic=ssl">Ask about coverage</a>
          </div>
        </article>`
).join('\n')}
      </div>`;
}

export default [domainsPage, transferPage, sslPage];

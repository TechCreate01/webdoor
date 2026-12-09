import { pageHero, icon } from '../components.mjs';

function legalPage({ slug, title, description, kicker, intro, sections, note = '' }) {
  return {
    slug,
    title,
    description,
    body: `
${pageHero({
  kicker,
  title,
  lede: intro,
  crumbs: [{ label: 'Home', href: 'index.html' }, { label: title }],
})}

    <section class="section">
      <div class="container legal-layout">
        <aside class="legal-toc">
          <p class="form-note">On this page</p>
          <ol>
${sections.map((s, i) => `            <li><a href="#s${i + 1}">${s.h}</a></li>`).join('\n')}
          </ol>
          <div class="note note-warn">${icon('audit')}<p>Demonstration template. This is not legal advice and should be reviewed by a qualified lawyer before launch.</p></div>
        </aside>
        <article class="prose legal-body">
          <p class="article-meta">Last updated: 8 December 2026</p>
${sections
  .map(
    (s, i) => `          <h2 id="s${i + 1}">${i + 1}. ${s.h}</h2>
${s.p.map((p) => `          <p>${p}</p>`).join('\n')}
${(s.li || []).length ? `          <ul>\n${s.li.map((l) => `            <li>${l}</li>`).join('\n')}\n          </ul>` : ''}`
  )
  .join('\n')}
${note ? `          <p class="form-note">${note}</p>` : ''}
        </article>
      </div>
    </section>
`,
  };
}

const terms = legalPage({
  slug: 'terms.html',
  title: 'Terms and Conditions \u2014 Webdoor',
  description: 'The terms that govern use of the Webdoor website, customer accounts and hosting, domain and email services.',
  kicker: 'Legal',
  intro: 'These terms describe how the Webdoor platform and services are provided, what we expect from account holders, and how disputes are handled.',
  sections: [
    {
      h: 'About these terms',
      p: [
        'These terms form an agreement between you and Webdoor Technologies ("Webdoor", "we", "us") for use of this website and the services ordered through it. By creating an account or placing an order you accept these terms.',
        'This deployment is a demonstration. Accounts, orders and invoices are stored in your browser, no payment is processed and no hosting or domain registration is provisioned.',
      ],
    },
    {
      h: 'Accounts',
      p: [
        'You must provide accurate contact details, keep your credentials confidential and tell us promptly if you suspect unauthorised access. You are responsible for activity under your account.',
      ],
      li: [
        'One person or organisation per account unless a workspace invitation is used.',
        'You must be legally able to enter into a contract in your jurisdiction.',
        'We may suspend an account for non-payment, abuse or a security risk.',
      ],
    },
    {
      h: 'Orders, pricing and payment',
      p: [
        'Prices are displayed per billing period and exclude tax unless stated otherwise. The total, including applicable tax and any discount, is shown before you confirm an order.',
        'Registration prices apply to the first term. Renewals are charged at the renewal price displayed at the time of purchase and in your account.',
      ],
      li: [
        'Payment is taken by a third-party payment provider; we do not store raw card details.',
        'Orders are activated after payment confirmation and provider provisioning succeed.',
        'Failed or reversed payments may result in suspension of the affected service.',
      ],
    },
    {
      h: 'Domains',
      p: [
        'Domain registration is subject to the rules of the relevant registry and ICANN policy. We act as registrar or reseller for those registrations.',
        'You are responsible for renewing domains before expiry. Domains may enter a grace or redemption period and can be released to third parties after that period. Registrar fees for recovery are set by the registry.',
      ],
    },
    {
      h: 'Hosting and acceptable use',
      p: [
        'Hosting resources are allocated per plan and may be subject to fair-use limits. You may not use the services to host unlawful content, distribute malware, send unsolicited bulk email or attack other systems.',
        'The Acceptable Use Policy forms part of these terms.',
      ],
    },
    {
      h: 'Service levels',
      p: [
        'We do not publish an uptime guarantee on this demonstration platform. Any service level offered on a live deployment would be described in a separate service level agreement, and no verbal statement creates one.',
      ],
    },
    {
      h: 'Intellectual property',
      p: [
        'You retain ownership of the content you upload. We retain ownership of the platform, its design and its documentation. Development project deliverables transfer to you on final payment as described in the project agreement.',
      ],
    },
    {
      h: 'Liability',
      p: [
        'To the extent permitted by law, our liability for any claim relating to a service is limited to the amount paid for that service in the twelve months before the claim. We are not liable for indirect or consequential loss, including lost profits or lost data where backups were not enabled or retained.',
      ],
    },
    {
      h: 'Suspension and termination',
      p: [
        'You may cancel auto-renew at any time; the service remains active until the end of the paid term. We may terminate an account for material breach, illegal activity, or extended non-payment, after reasonable notice where practical.',
      ],
    },
    {
      h: 'Changes and governing law',
      p: [
        'We may update these terms; material changes will be announced on this page with a new effective date. Continued use after a change constitutes acceptance.',
        'These terms are governed by the laws of the jurisdiction in which Webdoor Technologies is established, without prejudice to mandatory consumer protections in your country of residence.',
      ],
    },
    {
      h: 'Contact',
      p: ['Questions about these terms can be sent through the contact page or to hello@webdoor.studio (a placeholder address in this demonstration).'],
    },
  ],
});

const privacy = legalPage({
  slug: 'privacy.html',
  title: 'Privacy Policy \u2014 Webdoor',
  description: 'How Webdoor collects, uses and protects personal data for accounts, orders, support and website analytics.',
  kicker: 'Legal',
  intro: 'This policy explains what data the platform handles, why, and what control you have over it.',
  sections: [
    {
      h: 'Scope',
      p: [
        'This policy covers the Webdoor website, customer accounts and support channels. It does not cover third-party services you connect, which have their own policies.',
      ],
    },
    {
      h: 'What we collect',
      p: ['We collect only what is needed to provide an account and fulfil an order.'],
      li: [
        'Account details: name, email, company, password hash, billing address.',
        'Order data: products, terms, amounts, tax, invoices and payment status.',
        'Support data: ticket text, attachments and correspondence.',
        'Technical data: browser type, pages visited and error logs, where analytics is enabled.',
      ],
    },
    {
      h: 'What this demonstration stores',
      p: [
        'In this deployment, account records, cart contents, orders, invoices, ticket threads and contact messages are written to your browser\u2019s localStorage. They never leave your device. Clearing site data deletes them permanently.',
        'Passwords are hashed with SHA-256 before storage. This is adequate for a demo, but a production system should use a slow password hash such as Argon2id or bcrypt on the server.',
      ],
    },
    {
      h: 'How we use data',
      p: [
        'To create and secure accounts, provide and renew services, calculate tax, issue invoices, respond to support requests, prevent abuse and meet legal obligations.',
        'We do not sell personal data. We do not use customer content for advertising.',
      ],
    },
    {
      h: 'Sharing',
      p: [
        'A live deployment would share data with processors necessary to operate the service: payment gateways (Stripe, Razorpay), registrars, infrastructure providers, transactional email providers and support tooling. Each is bound by a data processing agreement.',
      ],
    },
    {
      h: 'Retention',
      p: [
        'Invoices are kept for the period required by tax law. Support tickets are retained while the account is active and for a short period afterwards. Marketing subscriptions are kept until you unsubscribe.',
      ],
    },
    {
      h: 'Your rights',
      p: [
        'Depending on your jurisdiction you may request access, correction, export or deletion of your personal data, and object to certain processing. Contact us to exercise these rights; we may need to verify your identity.',
      ],
    },
    {
      h: 'Cookies and local storage',
      p: [
        'The platform uses localStorage for session state, cart contents and preferences such as currency. No advertising or cross-site tracking cookies are set by this demonstration.',
      ],
    },
    {
      h: 'Security',
      p: [
        'We apply access controls, TLS in transit and least-privilege practices on production systems. No method of storage or transmission is completely secure, and you should use a unique password.',
      ],
    },
    {
      h: 'Contact',
      p: ['Privacy questions can be sent through the contact page or to hello@webdoor.studio (placeholder address in this demonstration).'],
    },
  ],
});

const refund = legalPage({
  slug: 'refund-policy.html',
  title: 'Refund Policy \u2014 Webdoor',
  description: 'When Webdoor refunds hosting, domain, SSL and email purchases, and how to request a refund.',
  kicker: 'Legal',
  intro: 'Refund eligibility depends on the product, how much of the term has been used, and whether third-party fees have already been committed.',
  sections: [
    {
      h: 'Demonstration notice',
      p: ['No payment is taken on this deployment, so no refund can be owed. This policy describes how a live Webdoor store would handle refunds.'],
    },
    {
      h: 'Hosting plans',
      p: [
        'New hosting orders may be cancelled for a refund within 14 days of activation, provided the account has not breached the acceptable use policy. Renewal charges are refundable within 7 days of the charge if the renewal has not been used.',
        'Refunds are issued to the original payment method. Partially used terms may be refunded on a pro-rata basis at our discretion.',
      ],
    },
    {
      h: 'Domains',
      p: [
        'Domain registrations, transfers and renewals are generally non-refundable once submitted to the registry, because the registry fee is committed immediately. This includes misspelled names and names registered by mistake.',
      ],
    },
    {
      h: 'SSL certificates and email',
      p: [
        'SSL certificates are non-refundable after issuance. Business email plans follow the hosting refund window unless mailboxes have been actively used for more than 14 days.',
      ],
    },
    {
      h: 'Development services',
      p: [
        'Development projects are governed by the project agreement. Deposits cover discovery and design work and are non-refundable once that work has started. Milestone payments are refundable only for undelivered milestones.',
      ],
    },
    {
      h: 'How to request a refund',
      p: ['Open a billing ticket from My Account with the order number and the reason. We reply with an eligibility decision, normally within two business days.'],
    },
    {
      h: 'Chargebacks',
      p: [
        'Please contact us before raising a chargeback. A chargeback without prior contact may result in suspension of the affected services while the dispute is resolved.',
      ],
    },
  ],
});

const aup = legalPage({
  slug: 'acceptable-use.html',
  title: 'Acceptable Use Policy \u2014 Webdoor',
  description: 'What is prohibited on Webdoor hosting and email services, how abuse is handled and how to report it.',
  kicker: 'Legal',
  intro: 'This policy keeps shared infrastructure usable for everyone. It applies to hosted websites, applications, email, databases and any connected service.',
  sections: [
    {
      h: 'Prohibited content',
      p: ['You may not host, link to or distribute content that:'],
      li: [
        'is illegal in your jurisdiction or ours, including child sexual abuse material, fraud material and stolen data;',
        'infringes copyright, trademark or other rights you do not hold;',
        'promotes violence, terrorism or targeted harassment;',
        'contains malware, phishing pages or deceptive impersonation.',
      ],
    },
    {
      h: 'Prohibited activity',
      p: ['You may not use the services to:'],
      li: [
        'send unsolicited bulk email, or operate an open relay;',
        'conduct port scanning, denial-of-service attacks, or credential stuffing against any system;',
        'mine cryptocurrency on shared hosting;',
        'evade resource limits by deliberately circumventing plan quotas;',
        'resell services without a reseller or agency agreement.',
      ],
    },
    {
      h: 'Resource usage',
      p: [
        'Shared plans are subject to fair-use limits on CPU, memory, concurrent connections and inodes. Sustained usage that degrades other accounts will trigger a plan recommendation or, in severe cases, temporary throttling.',
      ],
    },
    {
      h: 'Email',
      p: [
        'Bulk commercial email requires prior approval and a functioning unsubscribe process. Sending from purchased lists is prohibited. SPF, DKIM and DMARC must be configured for outbound mail.',
      ],
    },
    {
      h: 'Security responsibilities',
      p: [
        'Keep applications, plugins and themes updated, use strong administrative credentials and remove abandoned software. Notify us promptly if you believe your account has been compromised.',
      ],
    },
    {
      h: 'Reporting abuse',
      p: [
        'Send reports to the abuse contact listed on the contact page, including the URL, timestamps and evidence. We review reports and may request additional information.',
      ],
    },
    {
      h: 'Enforcement',
      p: [
        'We may suspend or terminate a service for a violation, remove offending content, or require remediation within a stated period. Where the issue is not urgent we give notice first. Serious violations may result in immediate suspension.',
      ],
    },
  ],
});

export default [terms, privacy, refund, aup];

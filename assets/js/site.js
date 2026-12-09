/** Global site behaviour: navigation, currency, pricing, domain search, forms. */

import * as Store from './store.js';
import { toast, escapeHtml, debounce } from './ui.js';

const CFG = window.WEBDOOR_CONFIG || {};
const RDAP_BASE = (CFG.domainSearch && CFG.domainSearch.rdapBase) || 'https://rdap.org/domain/';

/* ------------------------------------------------------------------ header */
function initHeader() {
  const header = document.querySelector('[data-header]');
  const toggle = document.querySelector('[data-menu-toggle]');
  const nav = document.getElementById('site-nav');

  const closeMobile = () => {
    document.body.classList.remove('nav-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    document.querySelectorAll('.nav-item.is-open').forEach((i) => {
      i.classList.remove('is-open');
      const b = i.querySelector('.nav-toggle');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  };

  toggle?.addEventListener('click', () => {
    const open = !document.body.classList.contains('nav-open');
    document.body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.innerHTML = open
      ? '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>'
      : '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  });

  document.querySelectorAll('.nav-toggle').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const item = btn.closest('.nav-item');
      const isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.nav-item.is-open').forEach((i) => {
        i.classList.remove('is-open');
        const b = i.querySelector('.nav-toggle');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item')) {
      document.querySelectorAll('.nav-item.is-open').forEach((i) => {
        i.classList.remove('is-open');
        const b = i.querySelector('.nav-toggle');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
    }
    if (document.body.classList.contains('nav-open') && !e.target.closest('.site-header') && !e.target.closest('#site-nav')) {
      closeMobile();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobile();
  });

  nav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMobile));

  const onScroll = () => header?.classList.toggle('is-stuck', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---------------------------------------------------------------- currency */
function initCurrency() {
  const selects = document.querySelectorAll('[data-currency]');
  const label = document.querySelector('[data-currency-label]');
  const current = Store.settings().currency;

  selects.forEach((select) => {
    select.value = current;
    select.addEventListener('change', () => {
      Store.setCurrency(select.value);
      refreshCurrency();
      toast(`Prices now shown in ${select.value}. Conversion is indicative.`, 'info');
    });
  });

  function refreshCurrency() {
    const code = Store.settings().currency;
    document.querySelectorAll('[data-currency]').forEach((s) => (s.value = code));
    if (label) label.textContent = code;

    document.querySelectorAll('[data-tld-price]').forEach((el) => {
      const record = Store.tlds().find((t) => t.tld === el.dataset.tldPrice);
      if (!record) return;
      const kind = el.dataset.priceKind;
      const value = record[kind];
      el.textContent = kind === 'transfer' ? Store.money(value) : `${Store.money(value)}/yr`;
    });

    syncPrices();
    document.querySelectorAll('[data-domain-results-body] tr[data-domain-row]').forEach((row) => {
      const priceEl = row.querySelector('[data-domain-price]');
      if (!priceEl) return;
      const base = Number(priceEl.dataset.basePrice || 0);
      const term = Number(row.querySelector('[data-domain-term]')?.value || 1);
      priceEl.textContent = `${Store.money(base * term)} for ${term} year${term > 1 ? 's' : ''}`;
    });
  }

  document.addEventListener('webdoor:change', refreshCurrency);
  refreshCurrency();
  window.__refreshCurrency = refreshCurrency;
}

/* ----------------------------------------------------------------- pricing */
function currentCycleFromDom() {
  const active = document.querySelector('[data-cycle-toggle] button.is-active');
  return active?.dataset.cycle || 'monthly';
}

function syncPrices() {
  document.querySelectorAll('.plan-card[data-plan-id]').forEach((card) => {
    const product = Store.product(card.dataset.planId);
    if (!product) return;
    const fixed = card.hasAttribute('data-fixed-cycle');
    const cycle = fixed ? 'annual' : card.dataset.planCycle || 'monthly';
    const amount = cycle === 'annual' ? product.annual : product.monthly;
    if (!fixed && Number(product.monthly) === 0) return;
    const period = product.category === 'ssl' ? '/yr' : cycle === 'annual' ? '/yr' : '/mo';
    const renewal = cycle === 'annual' ? product.annualRenewal : product.renewal;

    const amountEl = card.querySelector('[data-plan-amount]');
    if (amountEl) amountEl.textContent = Store.money(amount);
    const periodEl = card.querySelector('.period');
    if (periodEl) periodEl.textContent = period;
    const renewalEl = card.querySelector('[data-plan-renewal]');
    if (renewalEl) renewalEl.textContent = Store.money(renewal);
    const nameEl = card.querySelector('[data-plan-name]');
    if (nameEl) nameEl.textContent = product.name;
    const summaryEl = card.querySelector('[data-plan-summary]');
    if (summaryEl) summaryEl.textContent = product.summary;
    const specsEl = card.querySelector('[data-plan-specs]');
    if (specsEl && product.specs) {
      specsEl.innerHTML = Object.values(product.specs).filter(Boolean).map((v) => `<li>${escapeHtml(v)}</li>`).join('');
    }
    const featuresEl = card.querySelector('[data-plan-features]');
    if (featuresEl && product.features) {
      featuresEl.innerHTML = product.features
        .filter(Boolean)
        .map(
          (f) =>
            `<li><svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 12 5 5L20 6"/></svg> ${escapeHtml(f)}</li>`
        )
        .join('');
    }
  });
}

function initPricing() {
  document.querySelectorAll('[data-cycle-toggle] button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cycle = btn.dataset.cycle;
      document.querySelectorAll('[data-cycle-toggle] button').forEach((b) => b.classList.toggle('is-active', b === btn));
      document.querySelectorAll('.plan-card[data-plan-id]:not([data-fixed-cycle])').forEach((card) => {
        card.dataset.planCycle = cycle;
      });
      syncPrices();
    });
  });

  if (document.querySelector('[data-cycle-toggle]')) {
    const cycle = currentCycleFromDom();
    document.querySelectorAll('.plan-card[data-plan-id]:not([data-fixed-cycle])').forEach((card) => {
      card.dataset.planCycle = cycle;
    });
  }
  syncPrices();
  document.addEventListener('webdoor:change', syncPrices);
}

/* -------------------------------------------------------------------- cart */
function updateBadges() {
  const count = Store.cartItems().length;
  document.querySelectorAll('[data-cart-count]').forEach((el) => {
    el.textContent = String(count);
    el.hidden = count === 0;
  });
}

function initCartButtons() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-plan]');
    if (btn) {
      const card = btn.closest('.plan-card');
      const id = btn.dataset.addPlan;
      const cycle = card?.dataset.planCycle || 'monthly';
      const result = Store.addPlan(id, cycle);
      toast(result.message, result.ok ? 'success' : 'error');
      updateBadges();
      return;
    }

    const domainBtn = e.target.closest('[data-domain-add]');
    if (domainBtn) {
      const row = domainBtn.closest('[data-domain-row]');
      const term = Number(row?.querySelector('[data-domain-term]')?.value || 1);
      const result = Store.addDomain({
        domain: domainBtn.dataset.domainAdd,
        tld: domainBtn.dataset.domainTld,
        term,
      });
      toast(result.message, result.ok ? 'success' : 'error');
      updateBadges();
    }
  });

  document.addEventListener('webdoor:change', updateBadges);
  updateBadges();
}

/* ------------------------------------------------------------ domain search */
function normalizeDomain(raw) {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/.*$/, '')
    .replace(/\s+/g, '');
}

const DOMAIN_RE = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)+$/;

async function rdapLookup(domain) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(`${RDAP_BASE}${encodeURIComponent(domain)}`, {
      signal: controller.signal,
      headers: { Accept: 'application/rdap+json' },
    });
    if (res.status === 404) return { status: 'available' };
    if (res.status === 429) return { status: 'error', reason: 'rate-limited' };
    if (!res.ok) return { status: 'error', reason: `HTTP ${res.status}` };
    let data = null;
    try {
      data = await res.json();
    } catch {
      data = null;
    }
    let registrar = '';
    const ent = data?.entities?.find((en) => (en.roles || []).includes('registrar'));
    const vcard = ent?.vcardArray?.[1];
    if (Array.isArray(vcard)) {
      const fn = vcard.find((f) => f[0] === 'fn');
      if (fn) registrar = String(fn[3] || '');
    }
    return { status: 'registered', registrar, statuses: data?.status || [] };
  } catch (err) {
    return { status: 'error', reason: err.name === 'AbortError' ? 'timeout' : 'network' };
  } finally {
    clearTimeout(timer);
  }
}

function priceForTld(tld) {
  return Store.tlds().find((t) => t.tld === tld) || null;
}

function termSelect(available, basePrice, domain) {
  if (!available) return '';
  return `<label class="sr-only" for="term-${domain}">Registration term</label>
    <select id="term-${domain}" class="term-select" data-domain-term>
      <option value="1">1 year</option>
      <option value="2">2 years</option>
      <option value="3">3 years</option>
    </select>`;
}

function resultRow(domain, result, wide = false) {
  const tldRecord = priceForTld(domain.slice(domain.lastIndexOf('.')));
  if (result.status === 'available') {
    const price = tldRecord ? tldRecord.registration : null;
    return `<div class="domain-result is-available" data-domain-row>
      <div class="domain-result-name">
        <strong>${escapeHtml(domain)}</strong>
        <span class="status-tag is-on">Available</span>
        <p>${tldRecord ? `Registration ${Store.money(price)}/yr \u00b7 renews at ${Store.money(tldRecord.renewal)}/yr` : 'Price on request for this extension'}</p>
      </div>
      <div class="domain-result-action">
        ${price !== null ? `<span class="domain-price" data-domain-price data-base-price="${price}">${Store.money(price)} for 1 year</span>${termSelect(true, price, domain)}<button class="btn btn-primary btn-sm" type="button" data-domain-add="${escapeHtml(domain)}" data-domain-tld="${tldRecord.tld}">Add to cart</button>` : `<a class="btn btn-outline btn-sm" href="contact.html?topic=sales&domain=${encodeURIComponent(domain)}">Ask us to check</a>`}
      </div>
    </div>`;
  }
  if (result.status === 'registered') {
    return `<div class="domain-result is-taken" data-domain-row>
      <div class="domain-result-name">
        <strong>${escapeHtml(domain)}</strong>
        <span class="status-tag">Registered</span>
        <p>${result.registrar ? `Registered through ${escapeHtml(result.registrar)}.` : 'A registration record exists for this name.'} ${wide ? '' : 'Try another name or extension.'}</p>
      </div>
      <div class="domain-result-action"><a class="text-link" href="contact.html?topic=domains">Ask about alternatives</a></div>
    </div>`;
  }
  return `<div class="domain-result is-error" data-domain-row>
      <div class="domain-result-name">
        <strong>${escapeHtml(domain)}</strong>
        <span class="status-tag is-warn">Check unavailable</span>
        <p>We could not confirm availability (${escapeHtml(result.reason || 'lookup failed')}). This is not a "no" \u2014 please retry, or ask support to check.</p>
      </div>
      <div class="domain-result-action"><a class="text-link" href="contact.html?topic=domains">Ask support</a></div>
    </div>`;
}

async function runSearch(form, rawQuery) {
  const results = document.querySelector('[data-domain-results]');
  const body = document.querySelector('[data-domain-results-body]');
  if (!results || !body) return;

  const query = normalizeDomain(rawQuery);
  results.hidden = false;

  if (!query) {
    body.innerHTML = `<p class="form-note">Enter a domain name such as <strong>yourbusiness.com</strong>.</p>`;
    return;
  }

  const hasDot = query.includes('.');
  const targets = hasDot ? [query] : Store.tlds().map((t) => `${query}${t.tld}`);

  if (hasDot && !DOMAIN_RE.test(query)) {
    body.innerHTML = `<p class="form-note form-error">“${escapeHtml(query)}” is not a valid domain. Use letters, numbers and hyphens, for example <strong>yourbusiness.com</strong>.</p>`;
    return;
  }
  if (!hasDot && !/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/.test(query)) {
    body.innerHTML = `<p class="form-note form-error">Use letters, numbers and hyphens only, without spaces.</p>`;
    return;
  }

  const submit = form.querySelector('button[type="submit"]');
  if (submit) submit.disabled = true;
  body.innerHTML = `<p class="form-note">Checking live registration data for ${targets.length} name${targets.length > 1 ? 's' : ''}\u2026</p>`;
  results.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  const lookups = await Promise.all(targets.map((d) => rdapLookup(d)));

  const availableCount = lookups.filter((r) => r.status === 'available').length;
  const header = `<div class="domain-result-head">
      <p><strong>${targets.length > 1 ? `${availableCount} of ${targets.length} extension${targets.length > 1 ? 's' : ''} available` : `Results for ${escapeHtml(targets[0])}`}</strong></p>
      <p class="form-note">Source: public RDAP registration records. Premium or reserved names can still be unavailable at registration.</p>
    </div>`;

  body.innerHTML =
    header +
    targets
      .map((d, i) => resultRow(d, lookups[i], targets.length > 1))
      .join('');

  if (submit) submit.disabled = false;
  window.__refreshCurrency?.();
}

function initDomainSearch() {
  document.querySelectorAll('[data-domain-search]').forEach((form) => {
    const input = form.querySelector('input[name="domain"]');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      runSearch(form, input?.value || '');
    });

    const prefill = new URLSearchParams(location.search).get('domain');
    if (prefill && input && form.closest('#domain-page')) {
      input.value = prefill;
      runSearch(form, prefill);
    }
  });

  document.querySelectorAll('[data-tld]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const form = chip.closest('.domain-bar')?.querySelector('[data-domain-search]');
      const input = form?.querySelector('input[name="domain"]');
      if (!form || !input) return;
      const base = normalizeDomain(input.value).replace(/\.[a-z]{2,}$/, '') || 'yourbusiness';
      input.value = `${base}${chip.dataset.tld}`;
      input.focus();
      runSearch(form, input.value);
    });
  });

  document.addEventListener('change', (e) => {
    if (e.target.matches('[data-domain-term]')) {
      const row = e.target.closest('[data-domain-row]');
      const priceEl = row?.querySelector('[data-domain-price]');
      if (!priceEl) return;
      const term = Number(e.target.value);
      const base = Number(priceEl.dataset.basePrice);
      priceEl.textContent = `${Store.money(base * term)} for ${term} year${term > 1 ? 's' : ''}`;
    }
  });
}

/* ------------------------------------------------------------ testimonials */
function initTestimonials() {
  const track = document.querySelector('[data-testi-track]');
  if (!track) return;
  const step = () => {
    const card = track.querySelector('.testi-card');
    return card ? card.getBoundingClientRect().width + 20 : 320;
  };
  document.querySelector('[data-testi-prev]')?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  document.querySelector('[data-testi-next]')?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
}

/* ------------------------------------------------------------------- forms */
function initNewsletter() {
  document.querySelectorAll('[data-newsletter]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.querySelector('input[name="email"]')?.value || '';
      const note = form.querySelector('[data-newsletter-note]');
      const result = Store.subscribe(email);
      if (note) {
        note.textContent = result.message;
        note.dataset.status = result.ok ? 'success' : 'error';
      }
      if (result.ok) form.reset();
      toast(result.message, result.ok ? 'success' : 'error');
    });
  });
}

function initContactForm() {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;
  const status = form.querySelector('[data-form-status]');

  const urlTopic = new URLSearchParams(location.search).get('topic');
  if (urlTopic) {
    const select = form.querySelector('select[name="topic"]');
    if (select && [...select.options].some((o) => o.value === urlTopic)) select.value = urlTopic;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const value = (k) => String(data.get(k) || '').trim();

    if (value('_gotcha')) {
      status.textContent = 'Message could not be sent.';
      status.dataset.status = 'error';
      return;
    }
    if (!value('name') || !value('email') || !value('message') || !data.get('consent')) {
      status.textContent = 'Please complete the required fields and accept the privacy notice.';
      status.dataset.status = 'error';
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(value('email'))) {
      status.textContent = 'Please enter a valid email address.';
      status.dataset.status = 'error';
      return;
    }

    const payload = {
      name: value('name'),
      email: value('email'),
      company: value('company'),
      topic: value('topic'),
      message: value('message'),
    };

    const endpoint = CFG.forms && CFG.forms.contactEndpoint;
    if (endpoint) {
      try {
        status.textContent = 'Sending\u2026';
        status.dataset.status = '';
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: (() => {
            const fd = new FormData();
            Object.entries(payload).forEach(([k, v]) => fd.append(k, v));
            fd.append('_subject', `Webdoor enquiry: ${payload.topic}`);
            return fd;
          })(),
        });
        if (!res.ok) throw new Error('Request failed');
        status.textContent = 'Message sent. We will reply to your email address.';
        status.dataset.status = 'success';
        form.reset();
        return;
      } catch {
        status.textContent = 'The messaging service could not be reached. Your message was not sent \u2014 please email us instead.';
        status.dataset.status = 'error';
        return;
      }
    }

    Store.addMessage(payload);
    status.textContent = 'Message saved to the demo admin inbox. No email is sent on this deployment.';
    status.dataset.status = 'success';
    form.reset();
    toast('Message saved to the demo inbox.', 'success');
  });
}

/* --------------------------------------------------------- knowledge base */
function initKnowledgeBase() {
  const grid = document.querySelector('[data-kb-grid]');
  if (!grid) return;
  const cards = [...grid.querySelectorAll('[data-kb-category]')];
  const search = document.querySelector('[data-kb-search]');
  const count = document.querySelector('[data-kb-count]');
  const empty = document.querySelector('[data-kb-empty]');
  const filters = [...document.querySelectorAll('[data-kb-filter]')];
  let category = 'all';

  const apply = () => {
    const q = (search?.value || '').trim().toLowerCase();
    let shown = 0;
    cards.forEach((card) => {
      const matchCat = category === 'all' || card.dataset.kbCategory === category;
      const matchText = !q || card.dataset.kbText.includes(q) || card.textContent.toLowerCase().includes(q);
      const visible = matchCat && matchText;
      card.hidden = !visible;
      if (visible) shown++;
    });
    if (count) count.textContent = `${shown} article${shown === 1 ? '' : 's'}`;
    if (empty) empty.hidden = shown !== 0;
  };

  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      category = btn.dataset.kbFilter;
      filters.forEach((b) => b.classList.toggle('is-active', b === btn));
      apply();
    });
  });
  search?.addEventListener('input', debounce(apply, 150));
  apply();
}

/* ------------------------------------------------------------- account link */
function initAccountLink() {
  const user = Store.currentUser();
  if (!user) return;
  document.querySelectorAll('[data-header-login]').forEach((el) => {
    el.textContent = 'My account';
    el.href = user.role === 'admin' ? 'admin.html' : 'account.html';
  });
}

/* ------------------------------------------------------------------ misc */
function initMisc() {
  document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = String(new Date().getFullYear())));

  const whatsapp = CFG.support && CFG.support.whatsapp;
  if (whatsapp) {
    document.querySelectorAll('[data-whatsapp]').forEach((el) => {
      el.href = `https://wa.me/${whatsapp}`;
      el.hidden = false;
    });
  }
}

initHeader();
initAccountLink();
initCurrency();
initPricing();
initCartButtons();
initDomainSearch();
initTestimonials();
initNewsletter();
initContactForm();
initKnowledgeBase();
initMisc();

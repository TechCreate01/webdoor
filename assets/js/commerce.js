/** Cart, checkout and order confirmation. Demo mode: no payment is processed. */

import * as Store from './store.js';
import { toast, escapeHtml, formatDate, setStatus } from './ui.js';

const cartRoot = document.querySelector('[data-cart-root]');

/* --------------------------------------------------------------------- cart */
function renderCart() {
  if (!cartRoot) return;
  const emptyEl = document.querySelector('[data-cart-empty]');
  const itemsEl = document.querySelector('[data-cart-items]');
  const { items, subtotal, discount, tax, total, promo } = Store.totals();
  const hasItems = items.length > 0;

  if (emptyEl) emptyEl.hidden = hasItems;
  if (itemsEl) itemsEl.hidden = !hasItems;

  if (itemsEl && hasItems) {
    itemsEl.innerHTML = items
      .map((item) => {
        const isPlan = item.kind === 'plan';
        const product = isPlan ? Store.product(item.planId) : null;
        if (isPlan && !product) return '';
        const renewal = isPlan
          ? item.cycle === 'annual'
            ? Store.money(product.annualRenewal)
            : Store.money(product.renewal)
          : Store.money(item.renewal);
        return `<article class="cart-item" data-cart-key="${escapeHtml(item.key)}">
          <div class="cart-item-main">
            <div class="cart-item-icon">${isPlan ? '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/></svg>' : '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/></svg>'}</div>
            <div>
              <h3>${escapeHtml(item.name)}</h3>
              <p class="cart-item-meta">${escapeHtml(item.meta)}</p>
              <p class="cart-item-renew">Renews at ${renewal}${isPlan ? (item.cycle === 'annual' ? '/yr' : '/mo') : '/yr'}</p>
            </div>
          </div>
          <div class="cart-item-controls">
            <label class="sr-only" for="term-${escapeHtml(item.key)}">Term</label>
            <select class="term-select" data-cart-term id="term-${escapeHtml(item.key)}">
              ${[1, 2, 3].map((n) => `<option value="${n}"${Number(item.term) === n ? ' selected' : ''}>${n} ${isPlan && item.cycle === 'monthly' ? 'month' : 'year'}${n > 1 ? 's' : ''}</option>`).join('')}
            </select>
            ${isPlan ? `<div class="segmented" role="group" aria-label="Billing period">
              <button type="button" class="${item.cycle === 'annual' ? '' : 'is-active'}" data-cart-cycle="monthly">Monthly</button>
              <button type="button" class="${item.cycle === 'annual' ? 'is-active' : ''}" data-cart-cycle="annual">Annual</button>
            </div>` : ''}
          </div>
          <div class="cart-item-price">
            <strong>${Store.money(item.amount)}</strong>
            <button class="icon-btn danger" type="button" data-cart-remove aria-label="Remove ${escapeHtml(item.name)}">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>
            </button>
          </div>
        </article>`;
      })
      .join('');
  }

  const set = (sel, value) => {
    const el = document.querySelector(sel);
    if (el) el.textContent = value;
  };
  set('[data-summary-subtotal]', Store.money(subtotal));
  set('[data-summary-discount]', discount > 0 ? `\u2212${Store.money(discount)}` : Store.money(0));
  set('[data-summary-tax]', Store.money(tax));
  set('[data-summary-total]', Store.money(total));
  const currencyLabel = document.querySelector('[data-currency-label]');
  if (currencyLabel) currencyLabel.textContent = Store.currency().code;

  const promoNote = document.querySelector('[data-promo-note]');
  if (promoNote) {
    promoNote.textContent = promo.code
      ? `${promo.label} applied. Remove it by submitting an empty code.`
      : 'Try WELCOME10 for 10% off (demo coupon).';
  }

  const checkoutLink = document.querySelector('[data-checkout-link]');
  if (checkoutLink) {
    checkoutLink.classList.toggle('is-disabled', !hasItems);
    checkoutLink.setAttribute('aria-disabled', String(!hasItems));
    checkoutLink.href = hasItems ? 'checkout.html' : '#';
  }
}

function initCart() {
  if (!cartRoot) return;
  renderCart();
  document.addEventListener('webdoor:change', renderCart);

  document.querySelector('[data-cart-items]')?.addEventListener('change', (e) => {
    const row = e.target.closest('[data-cart-key]');
    if (!row) return;
    const key = row.dataset.cartKey;
    if (e.target.matches('[data-cart-term]')) {
      Store.updateCartItem(key, { term: Number(e.target.value) });
    }
  });

  document.querySelector('[data-cart-items]')?.addEventListener('click', (e) => {
    const remove = e.target.closest('[data-cart-remove]');
    const cycleBtn = e.target.closest('[data-cart-cycle]');
    const row = e.target.closest('[data-cart-key]');
    if (!row) return;
    const key = row.dataset.cartKey;
    if (remove) {
      Store.removeCartItem(key);
      toast('Item removed from cart.', 'info');
    }
    if (cycleBtn) {
      const item = Store.cartItems().find((i) => i.key === key);
      if (!item) return;
      const cycle = cycleBtn.dataset.cartCycle;
      const newKey = `plan:${item.planId}:${cycle}`;
      if (Store.cartItems().some((i) => i.key === newKey && i.key !== key)) {
        toast('That billing period is already in your cart.', 'info');
        return;
      }
      Store.updateCartItem(key, { cycle, key: newKey, term: 1 });
      toast(`Billing changed to ${cycle}.`, 'info');
    }
  });

  document.querySelector('[data-promo-form]')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.querySelector('#promo-code');
    const result = Store.applyPromo(input?.value || '');
    toast(result.message, result.ok ? 'success' : 'error');
    if (result.ok && input) input.value = '';
  });

  document.querySelector('[data-checkout-link]')?.addEventListener('click', (e) => {
    if (Store.cartItems().length === 0) {
      e.preventDefault();
      toast('Your cart is empty.', 'error');
    }
  });
}

/* ----------------------------------------------------------------- checkout */
function initCheckout() {
  const form = document.querySelector('[data-checkout-form]');
  if (!form) return;

  const itemsEl = document.querySelector('[data-checkout-items]');
  const status = form.querySelector('[data-form-status]');
  const user = Store.currentUser();

  const prefill = () => {
    if (!user) return;
    const setVal = (sel, val) => {
      const el = form.querySelector(sel);
      if (el && !el.value) el.value = val || '';
    };
    setVal('[name="name"]', user.name);
    setVal('[name="email"]', user.email);
    setVal('[name="company"]', user.company);
  };
  prefill();

  const currencySelect = form.querySelector('[data-checkout-currency]');
  if (currencySelect) {
    currencySelect.value = Store.settings().currency;
    currencySelect.addEventListener('change', () => {
      Store.setCurrency(currencySelect.value);
      renderSummary();
    });
  }

  function renderSummary() {
    const { items, subtotal, discount, tax, total, promo } = Store.totals();
    if (itemsEl) {
      itemsEl.innerHTML = items
        .map(
          (i) => `<div class="checkout-item">
            <div><strong>${escapeHtml(i.name)}</strong><span>${escapeHtml(i.meta)}</span></div>
            <b>${Store.money(i.amount)}</b>
          </div>`
        )
        .join('');
    }
    const set = (sel, val) => {
      const el = document.querySelector(sel);
      if (el) el.textContent = val;
    };
    set('[data-summary-subtotal]', Store.money(subtotal));
    set('[data-summary-discount]', discount > 0 ? `\u2212${Store.money(discount)}` : Store.money(0));
    set('[data-summary-tax]', Store.money(tax));
    set('[data-summary-total]', Store.money(total));
    if (itemsEl && !items.length) {
      itemsEl.innerHTML = '<p class="form-note">Your cart is empty. <a href="hosting.html">Browse hosting</a> to add a plan.</p>';
    }
    if (promo.code) {
      const note = document.querySelector('[data-checkout-summary]');
      if (note) note.dataset.promo = promo.label;
    }
    return { items, subtotal, discount, tax, total };
  }

  renderSummary();
  document.addEventListener('webdoor:change', renderSummary);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const required = ['name', 'email', 'address', 'city', 'postal', 'country'];
    const missing = required.filter((k) => !String(data.get(k) || '').trim());
    if (missing.length) {
      setStatus(status, 'Complete the required billing fields.', 'error');
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(String(data.get('email')))) {
      setStatus(status, 'Enter a valid billing email address.', 'error');
      return;
    }
    if (!data.get('terms')) {
      setStatus(status, 'Accept the terms and policies to continue.', 'error');
      return;
    }
    const totals = Store.totals();
    if (!totals.items.length) {
      setStatus(status, 'Your cart is empty. Add a product before checking out.', 'error');
      return;
    }

    const button = form.querySelector('button[type="submit"]');
    if (button) button.disabled = true;
    setStatus(status, 'Creating your demo order…', '');

    const order = Store.createOrder({
      billing: {
        name: String(data.get('name')).trim(),
        email: String(data.get('email')).trim(),
        company: String(data.get('company') || '').trim(),
        address: String(data.get('address')).trim(),
        city: String(data.get('city')).trim(),
        postal: String(data.get('postal')).trim(),
        country: String(data.get('country')).trim(),
      },
      items: totals.items,
      subtotal: totals.subtotal,
      discount: totals.discount,
      tax: totals.tax,
      total: totals.total,
      currency: Store.settings().currency,
    });

    location.href = `order-confirmation.html?order=${encodeURIComponent(order.id)}`;
  });
}

/* ----------------------------------------------------------- confirmation */
function initConfirmation() {
  const root = document.querySelector('[data-confirmation-root]');
  if (!root) return;
  const emptyEl = root.querySelector('[data-confirmation-empty]');
  const bodyEl = root.querySelector('[data-confirmation-body]');
  const id = new URLSearchParams(location.search).get('order');
  const order = id ? Store.order(id) : null;

  if (!order) {
    if (emptyEl) emptyEl.hidden = false;
    if (bodyEl) bodyEl.hidden = true;
    return;
  }
  if (emptyEl) emptyEl.hidden = true;
  if (bodyEl) bodyEl.hidden = false;

  const rows = order.items
    .map(
      (i) => `<tr><td><strong>${escapeHtml(i.name)}</strong><br><span class="muted">${escapeHtml(i.meta || '')}</span></td><td class="num">${formatMoney(i.amount, order.currency)}</td></tr>`
    )
    .join('');

  bodyEl.innerHTML = `
    <div class="confirmation-head">
      <span class="confirm-icon">${checkSvg}</span>
      <div>
        <p class="kicker">Order confirmed</p>
        <h1>Thank you, ${escapeHtml(order.name.split(' ')[0] || 'there')}.</h1>
        <p class="section-lede">Order <strong>${escapeHtml(order.id)}</strong> was created on ${formatDate(order.createdAt)}. A copy is stored in this browser and appears in My Account.</p>
      </div>
    </div>

    <div class="note note-warn">${alertSvg}<p><strong>Demonstration order.</strong> No payment was taken, no card details were collected and no hosting, domain or email service has been provisioned. Connect payment and provisioning integrations to make this a live order.</p></div>

    <div class="panel card invoice" id="invoice">
      <div class="invoice-head">
        <div>
          <p class="invoice-brand">WEBDOOR</p>
          <p class="muted">${escapeHtml(order.name)}<br>${escapeHtml(order.email)}${order.company ? `<br>${escapeHtml(order.company)}` : ''}<br>${escapeHtml(order.address || '')}${order.city ? `, ${escapeHtml(order.city)}` : ''} ${escapeHtml(order.postal || '')}<br>${escapeHtml(order.country || '')}</p>
        </div>
        <div class="invoice-meta">
          <p><span>Invoice</span><strong>INV-${escapeHtml(order.id.replace('WD-', ''))}</strong></p>
          <p><span>Date</span><strong>${formatDate(order.createdAt)}</strong></p>
          <p><span>Status</span><strong>${order.payment === 'demo' ? 'Demo \u00b7 unpaid' : 'Paid'}</strong></p>
        </div>
      </div>
      <table class="invoice-table">
        <thead><tr><th scope="col">Item</th><th scope="col" class="num">Amount</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <dl class="invoice-totals">
        <div><dt>Subtotal</dt><dd>${formatMoney(order.subtotal, order.currency)}</dd></div>
        <div><dt>Discount</dt><dd>${order.discount > 0 ? `\u2212${formatMoney(order.discount, order.currency)}` : formatMoney(0, order.currency)}</dd></div>
        <div><dt>Tax (18%)</dt><dd>${formatMoney(order.tax, order.currency)}</dd></div>
        <div class="invoice-total"><dt>Total</dt><dd>${formatMoney(order.total, order.currency)}</dd></div>
      </dl>
      <p class="form-note">Currency: ${escapeHtml(order.currency)}. Tax shown is a demonstration estimate.</p>
    </div>

    <div class="confirmation-actions">
      <button class="btn btn-primary" type="button" data-print-invoice>Print / save invoice</button>
      <a class="btn btn-outline" href="account.html">Go to my account</a>
      <a class="btn btn-ghost" href="hosting.html">Continue shopping</a>
    </div>
    <p class="form-note">Invoice downloads and confirmation emails require a connected backend; printing produces a PDF from your browser.</p>
  `;

  bodyEl.querySelector('[data-print-invoice]')?.addEventListener('click', () => window.print());
}

function formatMoney(amount, code) {
  return Store.format(amount, code);
}

const checkSvg =
  '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m4 12 5 5L20 6"/></svg>';
const alertSvg =
  '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h7"/></svg>';

initCart();
initCheckout();
initConfirmation();

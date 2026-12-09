/** Customer account dashboard. Demo data lives in localStorage via store.js. */

import * as Store from './store.js';
import { escapeHtml, formatDate, toast, setStatus } from './ui.js';

const app = document.querySelector('[data-account-app]');
const guard = document.querySelector('[data-account-guard]');
const titleEl = document.querySelector('[data-account-title]');
const subtitleEl = document.querySelector('[data-account-subtitle]');
const logoutBtn = document.querySelector('[data-logout]');
const tabs = [...document.querySelectorAll('[data-account-tab]')];
const panels = {};

let activeTab = 'overview';

function panel(name) {
  return document.querySelector(`[data-account-panel="${name}"]`);
}

function empty(text) {
  return `<p class="dash-empty">${text}</p>`;
}

function stat(label, value) {
  return `<div class="dash-stat"><strong>${escapeHtml(String(value))}</strong><span>${escapeHtml(label)}</span></div>`;
}

function planOrders(orders, category) {
  return orders.filter(
    (o) => o.items.some((i) => i.kind === 'plan' && Store.product(i.planId)?.category === category)
  );
}

function orderRows(orders) {
  if (!orders.length) return '';
  return `<div class="table-wrap"><table class="dash-table">
    <thead><tr><th>Order</th><th>Date</th><th>Total</th><th>Status</th><th></th></tr></thead>
    <tbody>${orders
      .map(
        (o) => `<tr>
          <td><strong>${escapeHtml(o.id)}</strong></td>
          <td>${formatDate(o.createdAt)}</td>
          <td class="num">${Store.format(o.total, o.currency)}</td>
          <td><span class="status-tag ${o.status === 'paid' ? 'is-on' : ''}">${escapeHtml(o.status)}</span></td>
          <td class="num"><a class="btn btn-outline btn-sm" href="order-confirmation.html?order=${encodeURIComponent(o.id)}">View</a></td>
        </tr>`
      )
      .join('')}</tbody>
  </table></div>`;
}

function renderOverview(user) {
  const userOrders = Store.orders(user.id);
  const userDomains = Store.domains(user.id);
  const openTickets = Store.tickets(user.id).filter((t) => t.status !== 'closed');
  const spent = userOrders.filter((o) => o.status === 'paid').reduce((sum, o) => sum + o.total, 0);

  return `
    <div class="dash-stats">
      ${stat('Active orders', userOrders.length)}
      ${stat('Domains', userDomains.length)}
      ${stat('Open tickets', openTickets.length)}
      ${stat('Order total', Store.format(spent, Store.settings().currency))}
    </div>
    <div class="card">
      <div class="dash-panel-head"><h2>Recent orders</h2><a class="text-link" href="hosting.html">Add a service</a></div>
      ${userOrders.length ? orderRows(userOrders.slice(0, 5)) : empty('No orders yet. Your purchases will appear here.')}
    </div>
    <div class="card">
      <div class="dash-panel-head"><h2>Next renewals</h2></div>
      ${
        userDomains.length
          ? `<div class="table-wrap"><table class="dash-table"><thead><tr><th>Domain</th><th>Expires</th><th>Auto-renew</th></tr></thead><tbody>${userDomains
              .map(
                (d) => `<tr><td><strong>${escapeHtml(d.name)}</strong></td><td>${formatDate(d.expires)}</td><td><span class="status-tag ${d.autoRenew ? 'is-on' : ''}">${d.autoRenew ? 'On' : 'Off'}</span></td></tr>`
              )
              .join('')}</tbody></table></div>`
          : empty('No domains registered on this account yet.')
      }
    </div>`;
}

function renderHosting(user) {
  const orders = Store.orders(user.id);
  const plans = [];
  for (const o of orders) {
    for (const item of o.items) {
      if (item.kind !== 'plan') continue;
      const p = Store.product(item.planId);
      if (!p || !['hosting', 'ssl'].includes(p.category)) continue;
      plans.push({ order: o, item, product: p });
    }
  }
  return `<div class="card">
    <div class="dash-panel-head"><h2>Hosting &amp; certificates</h2><a class="btn btn-outline btn-sm" href="hosting.html">Browse plans</a></div>
    ${
      plans.length
        ? `<div class="table-wrap"><table class="dash-table"><thead><tr><th>Service</th><th>Billing</th><th>Order</th><th>Status</th></tr></thead><tbody>${plans
            .map(
              ({ order, item, product }) => `<tr>
                <td><strong>${escapeHtml(product.name)}</strong><br><span class="muted">${escapeHtml(item.meta || '')}</span></td>
                <td>${Store.format(item.amount, order.currency)}</td>
                <td>${escapeHtml(order.id)}</td>
                <td><span class="status-tag ${order.status === 'paid' ? 'is-on' : ''}">${escapeHtml(order.status)}</span></td>
              </tr>`
            )
            .join('')}</tbody></table></div>`
        : empty('No hosting plans on this account yet.')
    }
    <p class="form-note">Provisioning is not connected in this demo, so these entries describe the ordered plan rather than a running server.</p>
  </div>`;
}

function renderDomains(user) {
  const list = Store.domains(user.id);
  return `<div class="card">
    <div class="dash-panel-head"><h2>Domains</h2><a class="btn btn-outline btn-sm" href="domains.html">Register a domain</a></div>
    ${
      list.length
        ? `<div class="table-wrap"><table class="dash-table"><thead><tr><th>Domain</th><th>Registered</th><th>Expires</th><th>Auto-renew</th></tr></thead><tbody>${list
            .map(
              (d) => `<tr>
                <td><strong>${escapeHtml(d.name)}</strong></td>
                <td>${formatDate(d.registered)}</td>
                <td>${formatDate(d.expires)}</td>
                <td><button class="btn btn-outline btn-sm" type="button" data-domain-renew="${escapeHtml(d.id)}">${d.autoRenew ? 'Turn off' : 'Turn on'}</button></td>
              </tr>`
            )
            .join('')}</tbody></table></div>`
        : empty('No domains yet. Search for a name to get started.')
    }
    <p class="form-note">Registrar provisioning is not connected; domains listed here come from demo orders only.</p>
  </div>`;
}

function renderInvoices(user) {
  const orders = Store.orders(user.id).filter((o) => o.status === 'paid');
  return `<div class="card">
    <div class="dash-panel-head"><h2>Invoices</h2></div>
    ${
      orders.length
        ? `<div class="table-wrap"><table class="dash-table"><thead><tr><th>Invoice</th><th>Date</th><th>Total</th><th></th></tr></thead><tbody>${orders
            .map(
              (o) => `<tr>
                <td><strong>INV-${escapeHtml(o.id.replace('WD-', ''))}</strong></td>
                <td>${formatDate(o.createdAt)}</td>
                <td class="num">${Store.format(o.total, o.currency)}</td>
                <td class="num"><a class="btn btn-outline btn-sm" href="order-confirmation.html?order=${encodeURIComponent(o.id)}">Open</a></td>
              </tr>`
            )
            .join('')}</tbody></table></div>`
        : empty('No paid invoices yet.')
    }
  </div>`;
}

function renderSubscriptions(user) {
  const orders = Store.orders(user.id).filter((o) => o.status === 'paid');
  const subs = [];
  for (const o of orders) {
    for (const item of o.items) {
      if (item.kind !== 'plan') continue;
      const p = Store.product(item.planId);
      if (p) subs.push({ order: o, item, product: p });
    }
  }
  return `<div class="card">
    <div class="dash-panel-head"><h2>Subscriptions</h2></div>
    ${
      subs.length
        ? `<div class="table-wrap"><table class="dash-table"><thead><tr><th>Subscription</th><th>Started</th><th>Amount</th><th>Renewal</th></tr></thead><tbody>${subs
            .map(
              ({ order, item, product }) => `<tr>
                <td><strong>${escapeHtml(product.name)}</strong><br><span class="muted">${escapeHtml(item.meta || '')}</span></td>
                <td>${formatDate(order.createdAt)}</td>
                <td class="num">${Store.format(item.amount, order.currency)}</td>
                <td>${Store.format(item.cycle === 'annual' ? product.annualRenewal : product.renewal, order.currency)}</td>
              </tr>`
            )
            .join('')}</tbody></table></div>`
        : empty('No active subscriptions.')
    }
    <p class="form-note">Auto-renew and cancellation require a connected billing backend; this demo only records the purchase.</p>
  </div>`;
}

function renderEmail(user) {
  const orders = Store.orders(user.id);
  const emailPlans = [];
  for (const o of orders) {
    for (const item of o.items) {
      if (item.kind === 'plan' && Store.product(item.planId)?.category === 'email') {
        emailPlans.push({ order: o, item, product: Store.product(item.planId) });
      }
    }
  }
  return `<div class="card">
    <div class="dash-panel-head"><h2>Business email</h2><a class="btn btn-outline btn-sm" href="business-email.html">Add email</a></div>
    ${
      emailPlans.length
        ? `<div class="table-wrap"><table class="dash-table"><thead><tr><th>Plan</th><th>Mailboxes</th><th>Status</th></tr></thead><tbody>${emailPlans
            .map(
              ({ order, item, product }) => `<tr>
                <td><strong>${escapeHtml(product.name)}</strong><br><span class="muted">${escapeHtml(item.meta || '')}</span></td>
                <td>${escapeHtml(product.specs?.mailboxes || '—')}</td>
                <td><span class="status-tag ${order.status === 'paid' ? 'is-on' : ''}">${escapeHtml(order.status)}</span></td>
              </tr>`
            )
            .join('')}</tbody></table></div>`
        : empty('No email plans on this account yet.')
    }
    <p class="form-note">Mailbox provisioning, SPF/DKIM setup and webmail access require connected email infrastructure.</p>
  </div>`;
}

function renderTickets(user) {
  const list = Store.tickets(user.id);
  return `<div class="card">
    <div class="dash-panel-head"><h2>Support tickets</h2></div>
    <form data-new-ticket class="field-row" novalidate>
      <div class="field"><label for="ticket-subject">New ticket subject</label><input id="ticket-subject" name="subject" required placeholder="e.g. DNS not resolving"></div>
      <div class="field"><label for="ticket-priority">Priority</label><select id="ticket-priority" name="priority"><option value="normal">Normal</option><option value="high">High</option><option value="low">Low</option></select></div>
      <div class="field" style="grid-column:1/-1"><label for="ticket-message">Message</label><textarea id="ticket-message" name="message" rows="3" required placeholder="Include the domain and any error messages"></textarea></div>
      <div class="field" style="grid-column:1/-1"><button class="btn btn-primary btn-sm" type="submit">Open ticket</button></div>
    </form>
    <div class="ticket-thread">
      ${
        list.length
          ? list
              .map(
                (t) => `<div class="ticket-item">
                  <div class="dash-panel-head"><h3>${escapeHtml(t.subject)}</h3><span class="status-tag ${t.status === 'open' ? 'is-warn' : t.status === 'answered' ? 'is-on' : ''}">${escapeHtml(t.status)}</span></div>
                  <p class="form-note">${escapeHtml(t.id)} · ${escapeHtml(t.priority || 'normal')} priority · ${formatDate(t.createdAt)}</p>
                  <div class="ticket-thread">
                    ${(t.messages || [])
                      .map(
                        (m) => `<div class="ticket-msg ${m.author === 'admin' ? 'is-admin' : ''}">
                          <strong>${m.author === 'admin' ? 'Webdoor support' : 'You'}</strong>
                          <p>${escapeHtml(m.text)}</p>
                          <time>${formatDate(m.at, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</time>
                        </div>`
                      )
                      .join('')}
                  </div>
                  <form class="ticket-reply" data-ticket-reply="${escapeHtml(t.id)}">
                    <label class="sr-only" for="reply-${escapeHtml(t.id)}">Reply</label>
                    <input id="reply-${escapeHtml(t.id)}" name="reply" placeholder="Reply to this ticket" required>
                    <button class="btn btn-outline btn-sm" type="submit">Send</button>
                  </form>
                </div>`
              )
              .join('')
          : empty('No support tickets yet.')
      }
    </div>
  </div>`;
}

function renderSettings(user) {
  const currency = Store.settings().currency;
  return `<div class="card">
    <div class="dash-panel-head"><h2>Profile</h2></div>
    <form data-profile-form novalidate>
      <div class="field-row">
        <div class="field"><label for="profile-name">Full name</label><input id="profile-name" name="name" value="${escapeHtml(user.name)}" required></div>
        <div class="field"><label for="profile-email">Email</label><input id="profile-email" name="email" type="email" value="${escapeHtml(user.email)}" disabled></div>
      </div>
      <div class="field"><label for="profile-company">Company</label><input id="profile-company" name="company" value="${escapeHtml(user.company || '')}"></div>
      <button class="btn btn-primary btn-sm" type="submit">Save profile</button>
      <p class="form-status" data-profile-status role="status"></p>
    </form>
  </div>
  <div class="card">
    <div class="dash-panel-head"><h2>Password</h2></div>
    <form data-password-form novalidate>
      <div class="field-row">
        <div class="field"><label for="pw-current">Current password</label><input id="pw-current" name="current" type="password" autocomplete="current-password" required></div>
        <div class="field"><label for="pw-next">New password</label><input id="pw-next" name="next" type="password" autocomplete="new-password" minlength="8" required></div>
      </div>
      <button class="btn btn-outline btn-sm" type="submit">Change password</button>
      <p class="form-status" data-password-status role="status"></p>
    </form>
  </div>
  <div class="card">
    <div class="dash-panel-head"><h2>Preferences</h2></div>
    <div class="field" style="max-width:260px"><label for="account-currency">Display currency</label>
      <select id="account-currency" data-account-currency>${['USD', 'INR', 'GBP', 'EUR']
        .map((c) => `<option value="${c}"${c === currency ? ' selected' : ''}>${c}</option>`)
        .join('')}</select>
    </div>
    <p class="form-note">Currency conversion is indicative. The checkout currency is confirmed before payment.</p>
  </div>`;
}

const RENDERERS = {
  overview: renderOverview,
  hosting: renderHosting,
  domains: renderDomains,
  invoices: renderInvoices,
  subscriptions: renderSubscriptions,
  email: renderEmail,
  tickets: renderTickets,
  settings: renderSettings,
};

function renderPanel(name, user) {
  const el = panel(name);
  if (!el) return;
  el.innerHTML = RENDERERS[name](user);
  bindPanel(name, el, user);
}

function bindPanel(name, root, user) {
  if (name === 'domains') {
    root.querySelectorAll('[data-domain-renew]').forEach((btn) => {
      btn.addEventListener('click', () => {
        Store.toggleDomainRenew(btn.dataset.domainRenew);
        toast('Auto-renew updated.', 'info');
      });
    });
  }

  if (name === 'tickets') {
    root.querySelector('[data-new-ticket]')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(e.target);
      const subject = String(data.get('subject') || '').trim();
      const message = String(data.get('message') || '').trim();
      if (subject.length < 3 || message.length < 5) {
        toast('Add a subject and a message to open a ticket.', 'error');
        return;
      }
      Store.createTicket({ subject, message, priority: String(data.get('priority') || 'normal') });
      toast('Ticket opened.', 'success');
    });
    root.querySelectorAll('[data-ticket-reply]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input[name="reply"]');
        const text = String(input?.value || '').trim();
        if (!text) return;
        Store.replyTicket(form.dataset.ticketReply, text, 'customer');
        toast('Reply added to the ticket.', 'success');
      });
    });
  }

  if (name === 'settings') {
    root.querySelector('[data-profile-form]')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(e.target);
      Store.updateUser(user.id, {
        name: String(data.get('name') || '').trim(),
        company: String(data.get('company') || '').trim(),
      });
      setStatus(root.querySelector('[data-profile-status]'), 'Profile saved.', 'success');
      toast('Profile updated.', 'success');
    });

    root.querySelector('[data-password-form]')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = root.querySelector('[data-password-status]');
      const data = new FormData(e.target);
      const result = await Store.changePassword(
        user.id,
        String(data.get('current') || ''),
        String(data.get('next') || '')
      );
      setStatus(status, result.message, result.ok ? 'success' : 'error');
      if (result.ok) e.target.reset();
    });

    root.querySelector('[data-account-currency]')?.addEventListener('change', (e) => {
      Store.setCurrency(e.target.value);
      toast(`Prices now shown in ${e.target.value}.`, 'info');
    });
  }
}

function renderAll(user) {
  renderPanel(activeTab, user);
}

function initTabs() {
  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.accountTab;
      tabs.forEach((b) => b.classList.toggle('is-active', b === btn));
      Object.keys(RENDERERS).forEach((name) => {
        const el = panel(name);
        if (el) el.hidden = name !== activeTab;
      });
      renderAll(Store.currentUser());
    });
  });
}

function init() {
  const user = Store.currentUser();

  if (logoutBtn) {
    logoutBtn.hidden = !user;
    logoutBtn.addEventListener('click', () => {
      Store.logout();
      location.href = 'index.html';
    });
  }

  if (!app || !guard) return;

  if (!user) {
    guard.hidden = false;
    app.hidden = true;
    if (subtitleEl) subtitleEl.textContent = 'Sign in to manage your products, domains and tickets.';
    return;
  }

  guard.hidden = true;
  app.hidden = false;

  if (titleEl) titleEl.textContent = `Hello, ${user.name.split(' ')[0] || 'there'}.`;
  if (subtitleEl) subtitleEl.textContent = `${user.email} · ${user.role === 'admin' ? 'Administrator' : 'Customer'} account`;

  document.querySelectorAll('[data-user-initials]').forEach((el) => {
    el.textContent = user.name
      .split(' ')
      .map((p) => p[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  });
  document.querySelectorAll('[data-user-name]').forEach((el) => (el.textContent = user.name));
  document.querySelectorAll('[data-user-email]').forEach((el) => (el.textContent = user.email));

  initTabs();
  renderAll(user);
  document.addEventListener('webdoor:change', () => renderAll(Store.currentUser()));
}

init();

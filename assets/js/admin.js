/** Administrator dashboard. Products, customers, orders, domains, support, content, analytics. */

import * as Store from './store.js';
import { escapeHtml, formatDate, toast, setStatus } from './ui.js';

const app = document.querySelector('[data-admin-app]');
const guard = document.querySelector('[data-admin-guard]');
const loginForm = document.querySelector('[data-admin-login]');
const logoutBtn = document.querySelector('[data-admin-logout]');
const tabs = [...document.querySelectorAll('[data-admin-tab]')];
const subtitle = document.querySelector('[data-admin-subtitle]');

let activeTab = 'overview';

function panel(name) {
  return document.querySelector(`[data-admin-panel="${name}"]`);
}

const empty = (text) => `<p class="dash-empty">${text}</p>`;

function stat(label, value) {
  return `<div class="dash-stat"><strong>${escapeHtml(String(value))}</strong><span>${escapeHtml(label)}</span></div>`;
}

function money(usd) {
  return Store.money(Number(usd || 0));
}

function revenue() {
  return Store.orders()
    .filter((o) => o.status === 'paid')
    .reduce((sum, o) => sum + o.total, 0);
}

function renderOverview() {
  const stats = Store.storageStats();
  const orders = Store.orders().slice(0, 6);
  const open = Store.tickets().filter((t) => t.status !== 'closed');
  return `
    <div class="dash-stats">
      ${stat('Customers', stats.users)}
      ${stat('Orders', stats.orders)}
      ${stat('Domains', stats.domains)}
      ${stat('Recorded revenue', money(revenue()))}
    </div>
    <div class="card">
      <div class="dash-panel-head"><h2>Latest orders</h2><span class="status-tag">${open.length} open ticket${open.length === 1 ? '' : 's'}</span></div>
      ${
        orders.length
          ? `<div class="table-wrap"><table class="dash-table"><thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th></tr></thead><tbody>${orders
              .map(
                (o) => `<tr><td><strong>${escapeHtml(o.id)}</strong></td><td>${escapeHtml(o.email)}</td><td>${formatDate(o.createdAt)}</td><td class="num">${Store.format(o.total, o.currency)}</td><td><span class="status-tag ${o.status === 'paid' ? 'is-on' : ''}">${escapeHtml(o.status)}</span></td></tr>`
              )
              .join('')}</tbody></table></div>`
          : empty('No orders yet.')
      }
    </div>
    <div class="card">
      <div class="dash-panel-head"><h2>Open support</h2><span class="status-tag">${stats.tickets} active</span></div>
      ${
        open.length
          ? `<div class="table-wrap"><table class="dash-table"><thead><tr><th>Ticket</th><th>Subject</th><th>Priority</th><th>Status</th></tr></thead><tbody>${open
              .slice(0, 5)
              .map(
                (t) => `<tr><td>${escapeHtml(t.id)}</td><td>${escapeHtml(t.subject)}</td><td>${escapeHtml(t.priority || 'normal')}</td><td><span class="status-tag ${t.status === 'open' ? 'is-warn' : 'is-on'}">${escapeHtml(t.status)}</span></td></tr>`
              )
              .join('')}</tbody></table></div>`
          : empty('No open tickets.')
      }
    </div>`;
}

function renderProducts() {
  const products = Store.products();
  return `<div class="card">
    <div class="dash-panel-head"><h2>Products &amp; pricing</h2><span class="status-tag">${products.length} products</span></div>
    <p class="form-note">Figures are in USD. Changes apply to the storefront immediately and are stored in this browser.</p>
    <div class="table-wrap"><table class="dash-table">
      <thead><tr><th>Product</th><th>Category</th><th>Monthly</th><th>Annual</th><th>Active</th></tr></thead>
      <tbody>${products
        .map(
          (p) => `<tr>
            <td><strong>${escapeHtml(p.name)}</strong><br><span class="muted">${escapeHtml(p.id)}</span></td>
            <td>${escapeHtml(p.category)}</td>
            <td><input type="number" min="0" step="0.01" style="width:88px" data-product-field="${escapeHtml(p.id)}" data-field="monthly" value="${Number(p.monthly)}"></td>
            <td><input type="number" min="0" step="0.01" style="width:88px" data-product-field="${escapeHtml(p.id)}" data-field="annual" value="${Number(p.annual)}"></td>
            <td><button class="btn btn-outline btn-sm" type="button" data-product-active="${escapeHtml(p.id)}">${p.active === false ? 'Enable' : 'Disable'}</button></td>
          </tr>`
        )
        .join('')}</tbody>
    </table></div>
  </div>`;
}

function renderCustomers() {
  const list = Store.users();
  return `<div class="card">
    <div class="dash-panel-head"><h2>Customers</h2><span class="status-tag">${list.length} accounts</span></div>
    <div class="table-wrap"><table class="dash-table">
      <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Status</th></tr></thead>
      <tbody>${list
        .map(
          (u) => `<tr>
            <td><strong>${escapeHtml(u.name)}</strong>${u.company ? `<br><span class="muted">${escapeHtml(u.company)}</span>` : ''}</td>
            <td>${escapeHtml(u.email)}</td>
            <td>${escapeHtml(u.role)}</td>
            <td>${formatDate(u.createdAt)}</td>
            <td><button class="btn btn-outline btn-sm" type="button" data-user-status="${escapeHtml(u.id)}">${u.status === 'suspended' ? 'Suspended' : 'Active'}</button></td>
          </tr>`
        )
        .join('')}</tbody>
    </table></div>
  </div>`;
}

function renderOrders() {
  const list = Store.orders();
  return `<div class="card">
    <div class="dash-panel-head"><h2>Orders</h2><span class="status-tag">${list.length} total</span></div>
    ${
      list.length
        ? `<div class="table-wrap"><table class="dash-table">
          <thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th></tr></thead>
          <tbody>${list
            .map(
              (o) => `<tr>
                <td><strong>${escapeHtml(o.id)}</strong></td>
                <td>${escapeHtml(o.email)}</td>
                <td>${formatDate(o.createdAt)}</td>
                <td class="num">${Store.format(o.total, o.currency)}</td>
                <td><select data-order-status="${escapeHtml(o.id)}">
                  ${['paid', 'pending', 'refunded', 'cancelled']
                    .map((s) => `<option value="${s}"${o.status === s ? ' selected' : ''}>${s}</option>`)
                    .join('')}
                </select></td>
              </tr>`
            )
            .join('')}</tbody>
        </table></div>`
        : empty('No orders recorded.')
    }
  </div>`;
}

function renderDomains() {
  const list = Store.domains();
  return `<div class="card">
    <div class="dash-panel-head"><h2>Domains</h2><span class="status-tag">${list.length} registered</span></div>
    ${
      list.length
        ? `<div class="table-wrap"><table class="dash-table">
          <thead><tr><th>Domain</th><th>Customer</th><th>Registered</th><th>Expires</th><th>Auto-renew</th></tr></thead>
          <tbody>${list
            .map((d) => {
              const owner = Store.users().find((u) => u.id === d.userId);
              return `<tr>
                <td><strong>${escapeHtml(d.name)}</strong></td>
                <td>${escapeHtml(owner?.email || '—')}</td>
                <td>${formatDate(d.registered)}</td>
                <td>${formatDate(d.expires)}</td>
                <td><button class="btn btn-outline btn-sm" type="button" data-admin-domain-renew="${escapeHtml(d.id)}">${d.autoRenew ? 'On' : 'Off'}</button></td>
              </tr>`;
            })
            .join('')}</tbody>
        </table></div>`
        : empty('No domains recorded.')
    }
    <p class="form-note">Registrar provisioning is not connected. These records come from demo orders.</p>
  </div>`;
}

function renderTickets() {
  const list = Store.tickets();
  return `<div class="card">
    <div class="dash-panel-head"><h2>Support tickets</h2><span class="status-tag">${list.length} total</span></div>
    ${
      list.length
        ? list
            .map(
              (t) => `<div class="ticket-item">
                <div class="dash-panel-head">
                  <h3>${escapeHtml(t.id)} · ${escapeHtml(t.subject)}</h3>
                  <select data-ticket-status="${escapeHtml(t.id)}">
                    ${['open', 'answered', 'closed']
                      .map((s) => `<option value="${s}"${t.status === s ? ' selected' : ''}>${s}</option>`)
                      .join('')}
                  </select>
                </div>
                <p class="form-note">${escapeHtml(t.email || '—')} · ${escapeHtml(t.priority || 'normal')} priority · ${formatDate(t.createdAt)}</p>
                <div class="ticket-thread">
                  ${(t.messages || [])
                    .map(
                      (m) => `<div class="ticket-msg ${m.author === 'admin' ? 'is-admin' : ''}">
                        <strong>${m.author === 'admin' ? 'Support' : 'Customer'}</strong>
                        <p>${escapeHtml(m.text)}</p>
                        <time>${formatDate(m.at, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</time>
                      </div>`
                    )
                    .join('')}
                </div>
                <form class="ticket-reply" data-admin-reply="${escapeHtml(t.id)}">
                  <label class="sr-only" for="admin-reply-${escapeHtml(t.id)}">Reply</label>
                  <input id="admin-reply-${escapeHtml(t.id)}" name="reply" placeholder="Reply as support" required>
                  <button class="btn btn-outline btn-sm" type="submit">Send reply</button>
                </form>
              </div>`
            )
            .join('')
        : empty('No tickets.')
    }
  </div>`;
}

function renderContent() {
  const messages = Store.messages();
  return `<div class="card">
    <div class="dash-panel-head"><h2>Contact messages</h2><span class="status-tag">${messages.length} received</span></div>
    ${
      messages.length
        ? `<div class="ticket-thread">${messages
            .map(
              (m) => `<div class="ticket-item">
                <div class="dash-panel-head"><h3>${escapeHtml(m.topic || 'General')} · ${escapeHtml(m.name)}</h3><span class="status-tag ${m.status === 'new' ? 'is-warn' : 'is-on'}">${escapeHtml(m.status || 'new')}</span></div>
                <p class="form-note">${escapeHtml(m.email)}${m.company ? ` · ${escapeHtml(m.company)}` : ''} · ${formatDate(m.at)}</p>
                <p>${escapeHtml(m.message)}</p>
                ${m.status === 'new' ? `<button class="btn btn-outline btn-sm" type="button" data-message-read="${escapeHtml(m.id)}">Mark as read</button>` : ''}
              </div>`
            )
            .join('')}</div>`
        : empty('No contact messages yet.')
    }
  </div>`;
}

function renderAnalytics() {
  const orders = Store.orders().filter((o) => o.status === 'paid');
  const byCategory = {};
  for (const o of orders) {
    for (const item of o.items) {
      const category = item.kind === 'domain' ? 'domains' : Store.product(item.planId)?.category || 'other';
      byCategory[category] = (byCategory[category] || 0) + item.amount;
    }
  }
  const total = Object.values(byCategory).reduce((a, b) => a + b, 0) || 1;
  const rows = Object.entries(byCategory).sort((a, b) => b[1] - a[1]);
  return `<div class="card">
    <div class="dash-panel-head"><h2>Analytics</h2><span class="status-tag">Demo orders only</span></div>
    <div class="dash-stats">
      ${stat('Paid orders', orders.length)}
      ${stat('Recorded revenue', money(revenue()))}
      ${stat('Average order', money(orders.length ? revenue() / orders.length : 0))}
      ${stat('Tickets', Store.tickets().length)}
    </div>
    <h3>Revenue by category</h3>
    ${
      rows.length
        ? rows
            .map(
              ([category, amount]) => `<div class="meter-row" style="grid-template-columns:110px 1fr 80px">
                <span>${escapeHtml(category)}</span>
                <div class="meter"><i style="width:${Math.round((amount / total) * 100)}%"></i></div>
                <b>${money(amount)}</b>
              </div>`
            )
            .join('')
        : empty('No paid orders to analyse.')
    }
    <p class="form-note">Traffic analytics require an analytics integration; these figures come from local demo orders.</p>
  </div>`;
}

function renderSettings() {
  const settings = Store.settings();
  return `<div class="card">
    <div class="dash-panel-head"><h2>Store settings</h2></div>
    <div class="field-row">
      <div class="field"><label for="admin-currency">Default currency</label>
        <select id="admin-currency" data-admin-currency>${['USD', 'INR', 'GBP', 'EUR']
          .map((c) => `<option value="${c}"${settings.currency === c ? ' selected' : ''}>${c}</option>`)
          .join('')}</select>
      </div>
      <div class="field"><label for="admin-store-mode">Store mode</label>
        <input id="admin-store-mode" value="${escapeHtml(settings.storeMode || 'demo')}" disabled>
      </div>
    </div>
    <p class="form-note">Live payments, registrar and hosting provisioning are configured in <code>assets/js/config.js</code> and a server backend, not from this demo panel.</p>
    <h3>Demo data</h3>
    <p class="form-note">Reset removes accounts, orders, domains, tickets and messages created in this browser and restores the seeded demo records.</p>
    <button class="btn btn-outline btn-sm" type="button" data-reset-demo>Reset demo data</button>
  </div>`;
}

const RENDERERS = {
  overview: renderOverview,
  products: renderProducts,
  customers: renderCustomers,
  orders: renderOrders,
  domains: renderDomains,
  tickets: renderTickets,
  content: renderContent,
  analytics: renderAnalytics,
  settings: renderSettings,
};

function bind(name, root) {
  if (name === 'products') {
    root.querySelectorAll('[data-product-field]').forEach((input) => {
      input.addEventListener('change', () => {
        const value = Number(input.value);
        if (!Number.isFinite(value) || value < 0) return;
        Store.updateProduct(input.dataset.productField, { [input.dataset.field]: value });
        toast('Product pricing updated.', 'success');
      });
    });
    root.querySelectorAll('[data-product-active]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const product = Store.product(btn.dataset.productActive);
        if (!product) return;
        Store.updateProduct(product.id, { active: product.active === false });
        toast(product.active === false ? 'Product enabled.' : 'Product disabled.', 'info');
      });
    });
  }

  if (name === 'customers') {
    root.querySelectorAll('[data-user-status]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const user = Store.users().find((u) => u.id === btn.dataset.userStatus);
        if (!user) return;
        Store.updateUser(user.id, { status: user.status === 'suspended' ? 'active' : 'suspended' });
        toast(`Account ${user.status === 'suspended' ? 'suspended' : 'activated'}.`, 'info');
      });
    });
  }

  if (name === 'orders') {
    root.querySelectorAll('[data-order-status]').forEach((select) => {
      select.addEventListener('change', () => {
        Store.setOrderStatus(select.dataset.orderStatus, select.value);
        toast('Order status updated.', 'success');
      });
    });
  }

  if (name === 'domains') {
    root.querySelectorAll('[data-admin-domain-renew]').forEach((btn) => {
      btn.addEventListener('click', () => {
        Store.toggleDomainRenew(btn.dataset.adminDomainRenew);
        toast('Auto-renew updated.', 'info');
      });
    });
  }

  if (name === 'tickets') {
    root.querySelectorAll('[data-ticket-status]').forEach((select) => {
      select.addEventListener('change', () => {
        Store.setTicketStatus(select.dataset.ticketStatus, select.value);
        toast('Ticket status updated.', 'success');
      });
    });
    root.querySelectorAll('[data-admin-reply]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input[name="reply"]');
        const text = String(input?.value || '').trim();
        if (!text) return;
        Store.replyTicket(form.dataset.adminReply, text, 'admin');
        toast('Reply sent to the customer.', 'success');
      });
    });
  }

  if (name === 'content') {
    root.querySelectorAll('[data-message-read]').forEach((btn) => {
      btn.addEventListener('click', () => {
        Store.setMessageStatus(btn.dataset.messageRead, 'read');
        toast('Message marked as read.', 'info');
      });
    });
  }

  if (name === 'settings') {
    root.querySelector('[data-admin-currency]')?.addEventListener('change', (e) => {
      Store.setCurrency(e.target.value);
      toast(`Default currency set to ${e.target.value}.`, 'info');
    });
    root.querySelector('[data-reset-demo]')?.addEventListener('click', () => {
      if (!window.confirm('Reset all demo data in this browser?')) return;
      Store.resetDemoData();
      toast('Demo data reset.', 'success');
      location.reload();
    });
  }
}

function renderPanel(name) {
  const el = panel(name);
  if (!el) return;
  el.innerHTML = RENDERERS[name]();
  bind(name, el);
}

function showApp() {
  guard.hidden = true;
  app.hidden = false;
  if (subtitle) subtitle.textContent = 'Demo data is stored in this browser.';
  renderPanel(activeTab);
}

function showGuard(message = '') {
  app.hidden = true;
  guard.hidden = false;
  const status = guard.querySelector('[data-form-status]');
  if (message && status) setStatus(status, message, 'error');
}

function initTabs() {
  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.adminTab;
      tabs.forEach((b) => b.classList.toggle('is-active', b === btn));
      Object.keys(RENDERERS).forEach((name) => {
        const el = panel(name);
        if (el) el.hidden = name !== activeTab;
      });
      renderPanel(activeTab);
    });
  });
}

function init() {
  const user = Store.currentUser();

  logoutBtn?.addEventListener('click', () => {
    Store.logout();
    location.href = 'login.html';
  });

  loginForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = loginForm.querySelector('[data-form-status]');
    const data = new FormData(loginForm);
    const result = await Store.login(String(data.get('email') || ''), String(data.get('password') || ''));
    if (!result.ok) {
      setStatus(status, result.message, 'error');
      return;
    }
    if (result.user.role !== 'admin') {
      Store.logout();
      setStatus(status, 'That account does not have administrator access.', 'error');
      return;
    }
    setStatus(status, '', '');
    showApp();
  });

  if (user?.role === 'admin') {
    initTabs();
    showApp();
  } else {
    initTabs();
    showGuard(user ? 'You are signed in without administrator access.' : '');
  }

  document.addEventListener('webdoor:change', () => {
    if (Store.isAdmin()) renderPanel(activeTab);
  });
}

init();

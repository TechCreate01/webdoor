/**
 * Webdoor store — client-side data layer for the demonstration platform.
 * Everything persists in localStorage. No network requests, no payments,
 * no provisioning. Replace the relevant functions with API calls when a
 * backend and provider integrations exist.
 */

import { ALL_PRODUCTS, TLDS, CURRENCIES, TAX_RATE, HOSTING_PLANS, EMAIL_PLANS, SSL_PLANS } from './catalog.js';

const KEY = 'webdoor.v1';
const SESSION_KEY = 'webdoor.session.v1';

const DEMO_USER = {
  id: 'u_demo',
  name: 'Demo Customer',
  email: 'demo@webdoor.studio',
  company: 'Northwind Studio',
  role: 'customer',
  status: 'active',
  passwordHash: '5ef95212ee6b5a3ea04aa6325f937b40616846cb3f3d265d21b6586346ce4486',
  createdAt: '2026-09-14T09:20:00.000Z',
  demo: true,
};

const ADMIN_USER = {
  id: 'u_admin',
  name: 'Webdoor Admin',
  email: 'admin@webdoor.studio',
  company: 'Webdoor',
  role: 'admin',
  status: 'active',
  passwordHash: 'dce72c389de5ca74b884390d448d4667e6278d92dd79352569aac5b8ba9d7a0f',
  createdAt: '2026-01-05T08:00:00.000Z',
  demo: true,
};

const defaultState = () => ({
  users: [DEMO_USER, ADMIN_USER],
  products: JSON.parse(JSON.stringify(ALL_PRODUCTS)),
  tlds: JSON.parse(JSON.stringify(TLDS)),
  cart: { items: [], promo: null },
  orders: [
    {
      id: 'WD-240101',
      userId: 'u_demo',
      email: DEMO_USER.email,
      name: DEMO_USER.name,
      items: [
        { kind: 'plan', planId: 'business', name: 'Business Hosting', meta: 'Annual \u00b7 1 year', amount: 86.3 },
        { kind: 'domain', name: 'northwind-studio.com', meta: 'Registration \u00b7 1 year', amount: 12.99 },
      ],
      subtotal: 99.29,
      discount: 0,
      tax: 17.87,
      total: 117.16,
      currency: 'USD',
      status: 'paid',
      payment: 'demo',
      createdAt: '2026-11-04T11:32:00.000Z',
      demo: true,
    },
    {
      id: 'WD-240102',
      userId: 'u_demo',
      email: DEMO_USER.email,
      name: DEMO_USER.name,
      items: [{ kind: 'plan', planId: 'email-business', name: 'Email Business', meta: 'Monthly \u00b7 1 month', amount: 3.99 }],
      subtotal: 3.99,
      discount: 0,
      tax: 0.72,
      total: 4.71,
      currency: 'USD',
      status: 'pending',
      payment: 'demo',
      createdAt: '2026-12-01T15:05:00.000Z',
      demo: true,
    },
  ],
  tickets: [
    {
      id: 'TKT-1042',
      userId: 'u_demo',
      email: DEMO_USER.email,
      subject: 'Move mailbox to the business plan',
      priority: 'normal',
      status: 'open',
      createdAt: '2026-12-02T10:10:00.000Z',
      messages: [
        { author: 'customer', text: 'Can we move our sales@ mailbox to the Business email plan without downtime?', at: '2026-12-02T10:10:00.000Z' },
        { author: 'admin', text: 'Yes. We add the new mailbox, sync mail over IMAP, then switch the MX records once the copy is verified.', at: '2026-12-02T13:45:00.000Z' },
      ],
      demo: true,
    },
  ],
  messages: [],
  newsletter: [],
  settings: { currency: 'USD', storeMode: 'demo' },
  domains: [
    { id: 'd_demo', userId: 'u_demo', name: 'northwind-studio.com', tld: '.com', registered: '2026-11-04', expires: '2027-11-04', autoRenew: true, status: 'active', demo: true },
  ],
});

/* ------------------------------------------------------------------ storage */
function read() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      const seeded = defaultState();
      localStorage.setItem(KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw);
    // Forward-compatible defaults for older demo sessions.
    const base = defaultState();
    return { ...base, ...parsed, settings: { ...base.settings, ...(parsed.settings || {}) } };
  } catch {
    const seeded = defaultState();
    try {
      localStorage.setItem(KEY, JSON.stringify(seeded));
    } catch {
      /* storage unavailable */
    }
    return seeded;
  }
}

let state = read();

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* ignore quota errors in demo */
  }
  document.dispatchEvent(new CustomEvent('webdoor:change'));
}

function uid(prefix) {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

function orderId() {
  const n = state.orders.length + 1;
  return `WD-2401${String(n).padStart(2, '0')}`;
}

export const round = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;

/* ----------------------------------------------------------------- currency */
export function currency() {
  return CURRENCIES[state.settings.currency] || CURRENCIES.USD;
}

export function setCurrency(code) {
  if (!CURRENCIES[code]) return;
  state.settings.currency = code;
  save();
}

export function convert(usd, code = state.settings.currency) {
  const c = CURRENCIES[code] || CURRENCIES.USD;
  return round(Number(usd || 0) * c.rate);
}

export function money(usd, code = state.settings.currency) {
  const c = CURRENCIES[code] || CURRENCIES.USD;
  return `${c.symbol}${convert(usd, code).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function format(amount, code = state.settings.currency) {
  const c = CURRENCIES[code] || CURRENCIES.USD;
  return `${c.symbol}${Number(amount || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/* ----------------------------------------------------------------- products */
export function products() {
  return state.products;
}

export function plansByCategory(category) {
  return state.products.filter((p) => p.category === category);
}

export function product(id) {
  return state.products.find((p) => p.id === id) || null;
}

export function tlds() {
  return state.tlds;
}

export function updateProduct(id, patch) {
  const p = state.products.find((x) => x.id === id);
  if (!p) return null;
  Object.assign(p, patch, { id: p.id });
  save();
  return p;
}

export function addProduct(productData) {
  const id = productData.id || uid('plan');
  state.products.push({ ...productData, id, category: productData.category || 'hosting', active: true });
  save();
  return id;
}

export function deleteProduct(id) {
  state.products = state.products.filter((p) => p.id !== id);
  state.cart.items = state.cart.items.filter((i) => i.planId !== id);
  save();
}

/* --------------------------------------------------------------------- cart */
export function planAmount(p, cycle) {
  return cycle === 'annual' ? Number(p.annual) : Number(p.monthly);
}

export function planRenewal(p, cycle) {
  return cycle === 'annual' ? Number(p.annualRenewal) : Number(p.renewal);
}

export function addPlan(id, cycle = 'monthly') {
  const p = product(id);
  if (!p) return { ok: false, message: 'That product is no longer available.' };
  const key = `plan:${id}:${cycle}`;
  if (state.cart.items.some((i) => i.key === key)) {
    return { ok: true, message: `${p.name} is already in your cart.`, key };
  }
  state.cart.items.push({
    key,
    kind: 'plan',
    planId: id,
    name: p.name,
    cycle,
    term: cycle === 'annual' ? 1 : 1,
    category: p.category,
  });
  save();
  return { ok: true, message: `${p.name} added to cart.`, key };
}

export function addDomain({ domain, tld, term = 1 }) {
  const record = state.tlds.find((t) => t.tld === tld) || state.tlds[0];
  const key = `domain:${domain.toLowerCase()}`;
  if (state.cart.items.some((i) => i.key === key)) {
    return { ok: true, message: `${domain} is already in your cart.`, key };
  }
  state.cart.items.push({
    key,
    kind: 'domain',
    name: domain.toLowerCase(),
    tld: record.tld,
    term: Number(term) || 1,
    registration: record.registration,
    renewal: record.renewal,
  });
  save();
  return { ok: true, message: `${domain} added to cart.`, key };
}

export function updateCartItem(key, patch) {
  const item = state.cart.items.find((i) => i.key === key);
  if (!item) return;
  Object.assign(item, patch);
  save();
}

export function removeCartItem(key) {
  state.cart.items = state.cart.items.filter((i) => i.key !== key);
  save();
}

export function clearCart() {
  state.cart = { items: [], promo: null };
  save();
}

export function cartItems() {
  return state.cart.items;
}

export function promoInfo() {
  const code = state.cart.promo;
  if (!code) return { code: null, rate: 0, label: '' };
  if (code === 'WELCOME10') return { code, rate: 0.1, label: 'WELCOME10 \u2014 10% off' };
  return { code, rate: 0, label: '' };
}

export function applyPromo(code) {
  const clean = String(code || '').trim().toUpperCase();
  if (!clean) {
    state.cart.promo = null;
    save();
    return { ok: true, message: 'Promo code removed.' };
  }
  if (clean !== 'WELCOME10') {
    return { ok: false, message: 'That promo code is not valid. Try WELCOME10 (demo coupon).' };
  }
  state.cart.promo = clean;
  save();
  return { ok: true, message: 'WELCOME10 applied: 10% off.' };
}

function itemUsd(item) {
  if (item.kind === 'plan') {
    const p = product(item.planId);
    if (!p) return { amount: 0, meta: 'Product unavailable' };
    const cycle = item.cycle || 'monthly';
    return {
      amount: round(planAmount(p, cycle) * (item.term || 1)),
      meta: cycle === 'annual' ? `Annual \u00b7 ${item.term || 1} year` : `Monthly \u00b7 ${item.term || 1} month`,
      name: p.name,
    };
  }
  return {
    amount: round(Number(item.registration) * (item.term || 1)),
    meta: `Registration \u00b7 ${item.term || 1} year${(item.term || 1) > 1 ? 's' : ''}`,
    name: item.name,
  };
}

export function totals() {
  const items = state.cart.items.map((i) => {
    const calc = itemUsd(i);
    return { ...i, amount: calc.amount, meta: calc.meta, name: calc.name || i.name };
  });
  const subtotal = round(items.reduce((sum, i) => sum + i.amount, 0));
  const promo = promoInfo();
  const discount = round(subtotal * promo.rate);
  const tax = round((subtotal - discount) * TAX_RATE);
  const total = round(subtotal - discount + tax);
  return { items, subtotal, discount, tax, total, promo };
}

/* --------------------------------------------------------------------- auth */
export async function hashPassword(password) {
  if (globalThis.crypto?.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(password));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  return String(password); // Fallback only for non-secure contexts.
}

export function users() {
  return state.users;
}

export function currentUser() {
  let id = null;
  try {
    id = localStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
  if (!id) return null;
  return state.users.find((u) => u.id === id) || null;
}

export function isAdmin() {
  return currentUser()?.role === 'admin';
}

export async function login(email, password) {
  const clean = String(email || '').trim().toLowerCase();
  const pass = String(password || '');
  if (!clean || !pass) return { ok: false, message: 'Enter your email and password.' };
  const user = state.users.find((u) => u.email.toLowerCase() === clean);
  if (!user) return { ok: false, message: 'No account found for that email.' };
  if (user.status === 'suspended') return { ok: false, message: 'This account is suspended. Contact support.' };
  const hash = await hashPassword(pass);
  if (hash !== user.passwordHash) return { ok: false, message: 'That password is not correct.' };
  localStorage.setItem(SESSION_KEY, user.id);
  document.dispatchEvent(new CustomEvent('webdoor:change'));
  return { ok: true, message: `Signed in as ${user.name}.`, user };
}

export async function register({ name, email, password, company }) {
  const clean = String(email || '').trim().toLowerCase();
  if (state.users.some((u) => u.email.toLowerCase() === clean)) {
    return { ok: false, message: 'An account with that email already exists. Try signing in.' };
  }
  if (String(password || '').length < 8) {
    return { ok: false, message: 'Use a password of at least 8 characters.' };
  }
  const user = {
    id: uid('u'),
    name: String(name || '').trim(),
    email: clean,
    company: String(company || '').trim(),
    role: 'customer',
    status: 'active',
    passwordHash: await hashPassword(password),
    createdAt: new Date().toISOString(),
  };
  state.users.push(user);
  save();
  localStorage.setItem(SESSION_KEY, user.id);
  document.dispatchEvent(new CustomEvent('webdoor:change'));
  return { ok: true, message: 'Account created.', user };
}

export function logout() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    /* ignore */
  }
  document.dispatchEvent(new CustomEvent('webdoor:change'));
}

export function updateUser(id, patch) {
  const user = state.users.find((u) => u.id === id);
  if (!user) return null;
  Object.assign(user, patch);
  save();
  return user;
}

export async function changePassword(userId, currentPassword, nextPassword) {
  const user = state.users.find((u) => u.id === userId);
  if (!user) return { ok: false, message: 'Account not found.' };
  if ((await hashPassword(currentPassword)) !== user.passwordHash) {
    return { ok: false, message: 'Current password is not correct.' };
  }
  if (String(nextPassword || '').length < 8) {
    return { ok: false, message: 'New password must be at least 8 characters.' };
  }
  user.passwordHash = await hashPassword(nextPassword);
  save();
  return { ok: true, message: 'Password updated.' };
}

/* ------------------------------------------------------------------- orders */
export function orders(userId = null) {
  const list = [...state.orders].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  return userId ? list.filter((o) => o.userId === userId) : list;
}

export function order(id) {
  return state.orders.find((o) => o.id === id) || null;
}

export function createOrder({ billing, items, subtotal, discount, tax, total, currency: cur }) {
  const user = currentUser();
  const record = {
    id: orderId(),
    userId: user?.id || null,
    email: billing.email,
    name: billing.name,
    company: billing.company || '',
    address: billing.address,
    city: billing.city,
    postal: billing.postal,
    country: billing.country,
    items: items.map((i) => ({ kind: i.kind, planId: i.planId || null, name: i.name, meta: i.meta, amount: i.amount })),
    subtotal,
    discount,
    tax,
    total,
    currency: cur,
    status: 'paid',
    payment: 'demo',
    createdAt: new Date().toISOString(),
    demo: true,
  };
  state.orders.push(record);
  if (user) {
    for (const item of record.items) {
      if (item.kind === 'domain') {
        const tld = state.tlds.find((t) => item.name.endsWith(t.tld))?.tld || '.com';
        const expires = new Date();
        expires.setFullYear(expires.getFullYear() + 1);
        state.domains.push({
          id: uid('d'),
          userId: user.id,
          name: item.name,
          tld,
          registered: record.createdAt.slice(0, 10),
          expires: expires.toISOString().slice(0, 10),
          autoRenew: true,
          status: 'active',
          demo: true,
        });
      }
    }
  }
  state.cart = { items: [], promo: null };
  save();
  return record;
}

export function setOrderStatus(id, status) {
  const o = state.orders.find((x) => x.id === id);
  if (!o) return;
  o.status = status;
  save();
}

/* ------------------------------------------------------------------ domains */
export function domains(userId = null) {
  return userId ? state.domains.filter((d) => d.userId === userId) : state.domains;
}

export function toggleDomainRenew(id) {
  const d = state.domains.find((x) => x.id === id);
  if (!d) return;
  d.autoRenew = !d.autoRenew;
  save();
}

/* ------------------------------------------------------------------ tickets */
export function tickets(userId = null) {
  const list = [...state.tickets].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  return userId ? list.filter((t) => t.userId === userId) : list;
}

export function createTicket({ subject, message, priority = 'normal' }) {
  const user = currentUser();
  const ticket = {
    id: `TKT-${1000 + state.tickets.length + 42}`,
    userId: user?.id || null,
    email: user?.email || '',
    subject,
    priority,
    status: 'open',
    createdAt: new Date().toISOString(),
    messages: [{ author: 'customer', text: message, at: new Date().toISOString() }],
  };
  state.tickets.push(ticket);
  save();
  return ticket;
}

export function replyTicket(id, text, author = 'customer') {
  const t = state.tickets.find((x) => x.id === id);
  if (!t) return;
  t.messages.push({ author, text, at: new Date().toISOString() });
  if (author === 'admin') t.status = t.status === 'open' ? 'answered' : t.status;
  save();
}

export function setTicketStatus(id, status) {
  const t = state.tickets.find((x) => x.id === id);
  if (!t) return;
  t.status = status;
  save();
}

/* ----------------------------------------------------------------- messages */
export function messages() {
  return [...state.messages].sort((a, b) => (a.at < b.at ? 1 : -1));
}

export function addMessage(message) {
  state.messages.push({ id: uid('msg'), at: new Date().toISOString(), status: 'new', ...message });
  save();
}

export function setMessageStatus(id, status) {
  const m = state.messages.find((x) => x.id === id);
  if (!m) return;
  m.status = status;
  save();
}

export function subscribe(email) {
  const clean = String(email || '').trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(clean)) {
    return { ok: false, message: 'Enter a valid email address.' };
  }
  if (state.newsletter.includes(clean)) {
    return { ok: true, message: 'You are already subscribed.' };
  }
  state.newsletter.push(clean);
  save();
  return { ok: true, message: 'Subscribed. Demonstration only \u2014 no email will be sent.' };
}

/* ----------------------------------------------------------------- settings */
export function settings() {
  return state.settings;
}

export function updateSettings(patch) {
  state.settings = { ...state.settings, ...patch };
  save();
}

export function resetDemoData() {
  state = defaultState();
  save();
}

export function storageStats() {
  return {
    users: state.users.filter((u) => u.role === 'customer').length,
    orders: state.orders.length,
    domains: state.domains.length,
    tickets: state.tickets.filter((t) => t.status !== 'closed').length,
    messages: state.messages.length,
  };
}

/* Expose for debugging in the console of a demo deployment. */
if (typeof window !== 'undefined') {
  window.WebdoorStore = { products, totals, orders, resetDemoData };
}

export default {
  currency, setCurrency, convert, money, format,
  products, plansByCategory, product, tlds, updateProduct, addProduct, deleteProduct,
  addPlan, addDomain, updateCartItem, removeCartItem, clearCart, cartItems, totals, applyPromo, promoInfo,
  login, register, logout, currentUser, isAdmin, users, updateUser, changePassword,
  orders, order, createOrder, setOrderStatus,
  domains, toggleDomainRenew,
  tickets, createTicket, replyTicket, setTicketStatus,
  messages, addMessage, setMessageStatus,
  subscribe, settings, updateSettings, resetDemoData, storageStats,
  HOSTING_PLANS, EMAIL_PLANS, SSL_PLANS,
};

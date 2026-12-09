/** Login, registration and password reset (demo, client-side only). */

import * as Store from './store.js';
import { setStatus, toast } from './ui.js';

const loginForm = document.querySelector('[data-login-form]');
const registerForm = document.querySelector('[data-register-form]');

function redirectAfterAuth() {
  const next = new URLSearchParams(location.search).get('next');
  const safe = next && /^[a-z0-9-]+\.html$/i.test(next) ? next : null;
  const user = Store.currentUser();
  if (user?.role === 'admin') {
    location.href = 'admin.html';
    return;
  }
  if (safe) {
    location.href = safe;
    return;
  }
  location.href = 'account.html';
}

if (Store.currentUser()) {
  // Already signed in: send the user somewhere useful.
  setTimeout(() => {
    if (!location.search.includes('stay=1')) redirectAfterAuth();
  }, 10);
}

loginForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const status = loginForm.querySelector('[data-form-status]');
  const data = new FormData(loginForm);
  const email = String(data.get('email') || '');
  const password = String(data.get('password') || '');

  if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email)) {
    setStatus(status, 'Enter a valid email address.', 'error');
    return;
  }
  if (password.length < 8) {
    setStatus(status, 'Password must be at least 8 characters.', 'error');
    return;
  }

  const button = loginForm.querySelector('button[type="submit"]');
  if (button) button.disabled = true;
  const result = await Store.login(email, password);
  if (button) button.disabled = false;

  if (!result.ok) {
    setStatus(status, result.message, 'error');
    return;
  }
  setStatus(status, result.message, 'success');
  toast('Signed in.', 'success');
  redirectAfterAuth();
});

loginForm?.querySelector('[data-forgot-password]')?.addEventListener('click', () => {
  const status = loginForm.querySelector('[data-form-status]');
  const email = String(new FormData(loginForm).get('email') || '').trim();
  if (!email) {
    setStatus(status, 'Enter your email address first, then choose “Forgot password”.', 'error');
    return;
  }
  const exists = Store.users().some((u) => u.email.toLowerCase() === email.toLowerCase());
  setStatus(
    status,
    exists
      ? 'Password reset is not connected on this demo. Sign in with the demo credentials shown on this page, or create a new account.'
      : 'No account uses that email address.',
    exists ? 'info' : 'error'
  );
});

registerForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const status = registerForm.querySelector('[data-form-status]');
  const data = new FormData(registerForm);
  const name = String(data.get('name') || '').trim();
  const email = String(data.get('email') || '').trim();
  const company = String(data.get('company') || '').trim();
  const password = String(data.get('password') || '');
  const confirm = String(data.get('confirm') || '');

  if (name.length < 2) return setStatus(status, 'Enter your full name.', 'error');
  if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email)) return setStatus(status, 'Enter a valid email address.', 'error');
  if (password.length < 8) return setStatus(status, 'Password must be at least 8 characters.', 'error');
  if (password !== confirm) return setStatus(status, 'Passwords do not match.', 'error');
  if (!data.get('terms')) return setStatus(status, 'Accept the terms to continue.', 'error');

  const button = registerForm.querySelector('button[type="submit"]');
  if (button) button.disabled = true;
  const result = await Store.register({ name, email, company, password });
  if (button) button.disabled = false;

  if (!result.ok) {
    setStatus(status, result.message, 'error');
    return;
  }
  setStatus(status, 'Account created. Redirecting to your dashboard…', 'success');
  toast('Account created.', 'success');
  redirectAfterAuth();
});

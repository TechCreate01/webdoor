import { pageHero, layout, section, icon, infoNote } from '../components.mjs';

/* ---------------------------------------------------------------------- login */
const loginPage = {
  slug: 'login.html',
  title: 'Login \u2014 Webdoor Account',
  description: 'Sign in to your Webdoor account to manage hosting, domains, invoices and support tickets.',
  extraScripts: ['assets/js/auth.js'],
  body: `
    <section class="auth-section">
      <div class="container auth-layout">
        <div class="auth-copy">
          <p class="kicker">Account</p>
          <h1>Welcome back.</h1>
          <p class="section-lede">Manage hosting, renew domains, download invoices and track support tickets from one dashboard.</p>
          <ul class="split-list">
            <li>${icon('check', 'icon-sm')} Domains, hosting and email in one place</li>
            <li>${icon('check', 'icon-sm')} Invoices and receipts as downloadable documents</li>
            <li>${icon('check', 'icon-sm')} Support tickets with reply history</li>
          </ul>
          <div class="demo-note">
            <strong>Demo account</strong>
            <ul>
              <li>Email: <code>demo@webdoor.studio</code></li>
              <li>Password: <code>webdoor-demo</code></li>
              <li>Admin: <code>admin@webdoor.studio</code> / <code>webdoor-admin</code></li>
            </ul>
            <p>Accounts are stored in this browser only. Do not reuse a real password.</p>
          </div>
        </div>
        <form class="panel card auth-form" data-login-form novalidate>
          <h2>Sign in</h2>
          <div class="field">
            <label for="login-email">Email address</label>
            <input id="login-email" name="email" type="email" autocomplete="email" required value="demo@webdoor.studio">
          </div>
          <div class="field">
            <label for="login-password">Password</label>
            <input id="login-password" name="password" type="password" autocomplete="current-password" required value="webdoor-demo">
          </div>
          <div class="field-inline">
            <label class="check"><input type="checkbox" name="remember" checked> Keep me signed in on this device</label>
            <button class="link-btn" type="button" data-forgot-password>Forgot password?</button>
          </div>
          <button class="btn btn-primary btn-block" type="submit">Sign in</button>
          <p class="form-status" data-form-status role="status" aria-live="polite"></p>
          <p class="form-note">New to Webdoor? <a href="register.html">Create an account</a>.</p>
        </form>
      </div>
    </section>
`,
};

/* ------------------------------------------------------------------- register */
const registerPage = {
  slug: 'register.html',
  title: 'Create Your Webdoor Account',
  description: 'Create a Webdoor account to buy hosting, register domains and manage invoices, renewals and support tickets.',
  extraScripts: ['assets/js/auth.js'],
  body: `
    <section class="auth-section">
      <div class="container auth-layout">
        <div class="auth-copy">
          <p class="kicker">Get started</p>
          <h1>Create your account.</h1>
          <p class="section-lede">One account for domains, hosting, business email, invoices and support. No payment is taken in this demonstration.</p>
          <ul class="split-list">
            <li>${icon('check', 'icon-sm')} Start with a domain search</li>
            <li>${icon('check', 'icon-sm')} Choose monthly or annual billing</li>
            <li>${icon('check', 'icon-sm')} Upgrade or cancel from the dashboard</li>
          </ul>
          <div class="demo-note">
            <strong>Demonstration platform</strong>
            <p>Sign-up is real in this browser: your profile, cart and orders are stored locally. No email is sent, no payment is processed and no hosting is provisioned. Use a password you do not use elsewhere.</p>
          </div>
        </div>
        <form class="panel card auth-form" data-register-form novalidate>
          <h2>Your details</h2>
          <div class="field">
            <label for="reg-name">Full name</label>
            <input id="reg-name" name="name" type="text" autocomplete="name" required>
          </div>
          <div class="field">
            <label for="reg-email">Email address</label>
            <input id="reg-email" name="email" type="email" autocomplete="email" required>
          </div>
          <div class="field">
            <label for="reg-company">Company (optional)</label>
            <input id="reg-company" name="company" type="text" autocomplete="organization">
          </div>
          <div class="field">
            <label for="reg-password">Password</label>
            <input id="reg-password" name="password" type="password" autocomplete="new-password" minlength="8" required>
            <p class="field-hint">At least 8 characters. Stored as a SHA-256 hash in this browser.</p>
          </div>
          <div class="field">
            <label for="reg-confirm">Confirm password</label>
            <input id="reg-confirm" name="confirm" type="password" autocomplete="new-password" required>
          </div>
          <div class="field field-check">
            <input id="reg-terms" name="terms" type="checkbox" required>
            <label for="reg-terms">I agree to the <a href="terms.html">terms</a>, <a href="acceptable-use.html">acceptable use policy</a> and <a href="privacy.html">privacy policy</a>.</label>
          </div>
          <button class="btn btn-primary btn-block" type="submit">Create account</button>
          <p class="form-status" data-form-status role="status" aria-live="polite"></p>
          <p class="form-note">Already registered? <a href="login.html">Sign in</a>.</p>
        </form>
      </div>
    </section>
`,
};

/* -------------------------------------------------------------------- account */
const accountPage = {
  slug: 'account.html',
  title: 'My Account \u2014 Webdoor Dashboard',
  description: 'Manage your Webdoor hosting, domains, renewals, invoices, subscriptions, business email and support tickets.',
  extraScripts: ['assets/js/account.js'],
  body: `
    <section class="dashboard-section">
      <div class="container">
        <div class="dashboard-head">
          <div>
            <p class="kicker">My account</p>
            <h1 data-account-title>Account dashboard</h1>
            <p class="section-lede" data-account-subtitle>Sign in to manage your products and renewals.</p>
          </div>
          <div class="dashboard-head-actions">
            <a class="btn btn-ghost" href="cart.html">Cart <span data-cart-count hidden>0</span></a>
            <button class="btn btn-outline" type="button" data-logout hidden>${icon('logout', 'icon-sm')} Sign out</button>
          </div>
        </div>

        <div class="panel card guard-panel" data-account-guard hidden>
          <h2>Sign in required</h2>
          <p>This page shows your products, invoices and tickets. Sign in with the demo account or create your own.</p>
          <div class="btn-row">
            <a class="btn btn-primary" href="login.html">Sign in</a>
            <a class="btn btn-outline" href="register.html">Create account</a>
          </div>
        </div>

        <div class="dashboard" data-account-app hidden>
          <aside class="dash-sidebar">
            <div class="dash-user">
              <span class="avatar avatar-lg" data-user-initials>WD</span>
              <div><strong data-user-name>Customer</strong><span data-user-email>demo@webdoor.studio</span></div>
            </div>
            <nav class="dash-nav" aria-label="Account sections">
              <button type="button" class="is-active" data-account-tab="overview">${icon('panel')} Overview</button>
              <button type="button" data-account-tab="hosting">${icon('box')} Hosting</button>
              <button type="button" data-account-tab="domains">${icon('globe')} Domains</button>
              <button type="button" data-account-tab="invoices">${icon('audit')} Invoices</button>
              <button type="button" data-account-tab="subscriptions">${icon('clock')} Subscriptions</button>
              <button type="button" data-account-tab="email">${icon('mail')} Business email</button>
              <button type="button" data-account-tab="tickets">${icon('ticket')} Support tickets</button>
              <button type="button" data-account-tab="settings">${icon('settings')} Settings</button>
            </nav>
            <div class="dash-sidebar-foot">
              <a href="admin.html">${icon('key', 'icon-sm')} Admin dashboard</a>
              <a href="knowledge-base.html">${icon('support', 'icon-sm')} Knowledge base</a>
            </div>
          </aside>
          <div class="dash-main">
            <div class="dash-panel" data-account-panel="overview"></div>
            <div class="dash-panel" data-account-panel="hosting" hidden></div>
            <div class="dash-panel" data-account-panel="domains" hidden></div>
            <div class="dash-panel" data-account-panel="invoices" hidden></div>
            <div class="dash-panel" data-account-panel="subscriptions" hidden></div>
            <div class="dash-panel" data-account-panel="email" hidden></div>
            <div class="dash-panel" data-account-panel="tickets" hidden></div>
            <div class="dash-panel" data-account-panel="settings" hidden></div>
          </div>
        </div>
      </div>
    </section>
`,
};

/* ----------------------------------------------------------------------- cart */
const cartPage = {
  slug: 'cart.html',
  title: 'Shopping Cart \u2014 Webdoor',
  description: 'Review your Webdoor hosting, domain and email selections, change billing periods and proceed to checkout.',
  extraScripts: ['assets/js/commerce.js'],
  body: `
${pageHero({
  kicker: 'Your cart',
  title: 'Review your selection.',
  lede: 'Change a billing period or remove an item before checkout. Prices exclude tax, which is calculated at checkout.',
  crumbs: [{ label: 'Home', href: 'index.html' }, { label: 'Cart' }],
})}

    <section class="section">
      <div class="container cart-layout">
        <div class="cart-main" data-cart-root>
          <div class="panel card cart-empty" data-cart-empty hidden>
            <h2>Your cart is empty</h2>
            <p>Add a hosting plan, domain or business email to get started.</p>
            <div class="btn-row">
              <a class="btn btn-primary" href="hosting.html">Browse hosting</a>
              <a class="btn btn-outline" href="domains.html">Search domains</a>
            </div>
          </div>
          <div class="cart-items" data-cart-items></div>
        </div>
        <aside class="cart-side">
          <div class="panel card summary-card">
            <h2>Order summary</h2>
            <dl class="summary-list" data-cart-summary>
              <div><dt>Subtotal</dt><dd data-summary-subtotal>$0.00</dd></div>
              <div><dt>Discount</dt><dd data-summary-discount>$0.00</dd></div>
              <div><dt>Tax</dt><dd data-summary-tax>$0.00</dd></div>
              <div class="summary-total"><dt>Total due</dt><dd data-summary-total>$0.00</dd></div>
            </dl>
            <form class="promo-form" data-promo-form novalidate>
              <label class="sr-only" for="promo-code">Promo code</label>
              <input id="promo-code" name="promo" type="text" placeholder="Promo code">
              <button class="btn btn-outline btn-sm" type="submit">Apply</button>
            </form>
            <p class="form-note" data-promo-note>Try <code>WELCOME10</code> for 10% off (demo coupon).</p>
            <a class="btn btn-primary btn-block" href="checkout.html" data-checkout-link>Proceed to checkout</a>
            <p class="form-note">Prices in <span data-currency-label>USD</span>. Tax shown as an estimate at 18%.</p>
          </div>
          <div class="card small-card">
            <h3>Need help deciding?</h3>
            <p class="form-note">Compare renewal pricing and resource limits before you commit.</p>
            <a class="text-link" href="pricing.html#compare">Compare plans ${icon('arrow', 'icon-sm')}</a>
          </div>
        </aside>
      </div>
    </section>
`,
};

/* ------------------------------------------------------------------- checkout */
const checkoutPage = {
  slug: 'checkout.html',
  title: 'Checkout \u2014 Webdoor',
  description: 'Complete your Webdoor order with billing details and a secure checkout. Demo mode does not process payments.',
  extraScripts: ['assets/js/commerce.js'],
  body: `
${pageHero({
  kicker: 'Checkout',
  title: 'Complete your order.',
  lede: 'Billing details, order review and payment. This demonstration never collects card data and does not charge anything.',
  crumbs: [{ label: 'Home', href: 'index.html' }, { label: 'Cart', href: 'cart.html' }, { label: 'Checkout' }],
})}

    <section class="section">
      <div class="container checkout-layout">
        <form class="checkout-form" data-checkout-form novalidate>
          <div class="panel card">
            <h2>Billing details</h2>
            <div class="field-row">
              <div class="field"><label for="bill-name">Full name *</label><input id="bill-name" name="name" autocomplete="name" required></div>
              <div class="field"><label for="bill-email">Email *</label><input id="bill-email" name="email" type="email" autocomplete="email" required></div>
            </div>
            <div class="field-row">
              <div class="field"><label for="bill-company">Company</label><input id="bill-company" name="company" autocomplete="organization"></div>
              <div class="field"><label for="bill-phone">Phone</label><input id="bill-phone" name="phone" type="tel" autocomplete="tel"></div>
            </div>
            <div class="field"><label for="bill-address">Address *</label><input id="bill-address" name="address" autocomplete="street-address" required></div>
            <div class="field-row">
              <div class="field"><label for="bill-city">City *</label><input id="bill-city" name="city" autocomplete="address-level2" required></div>
              <div class="field"><label for="bill-postal">Postal code *</label><input id="bill-postal" name="postal" autocomplete="postal-code" required></div>
            </div>
            <div class="field-row">
              <div class="field"><label for="bill-country">Country *</label>
                <select id="bill-country" name="country" required>
                  <option value="IN">India</option>
                  <option value="US">United States</option>
                  <option value="GB">United Kingdom</option>
                  <option value="DE">Germany</option>
                  <option value="AE">United Arab Emirates</option>
                  <option value="SG">Singapore</option>
                  <option value="AU">Australia</option>
                  <option value="CA">Canada</option>
                </select>
              </div>
              <div class="field"><label for="bill-currency">Currency</label>
                <select id="bill-currency" name="currency" data-checkout-currency>
                  <option value="USD">USD \u2014 US Dollar</option>
                  <option value="INR">INR \u2014 Indian Rupee</option>
                  <option value="GBP">GBP \u2014 Pound Sterling</option>
                  <option value="EUR">EUR \u2014 Euro</option>
                </select>
              </div>
            </div>
          </div>

          <div class="panel card">
            <h2>Payment method</h2>
            <div class="note note-warn">${icon('audit')}<p><strong>Demo mode.</strong> No payment gateway is connected to this deployment, so no card details are requested and nothing is charged. Connect Stripe or Razorpay and a provisioning API to enable live orders.</p></div>
            <div class="pay-options">
              <label class="pay-option is-disabled">
                <input type="radio" name="payment" value="stripe" disabled>
                <span><strong>Card \u2014 Stripe</strong><small>Not configured on this deployment</small></span>
                <span class="status-tag">Not connected</span>
              </label>
              <label class="pay-option is-disabled">
                <input type="radio" name="payment" value="razorpay" disabled>
                <span><strong>UPI / cards \u2014 Razorpay</strong><small>Not configured on this deployment</small></span>
                <span class="status-tag">Not connected</span>
              </label>
              <label class="pay-option">
                <input type="radio" name="payment" value="demo" checked>
                <span><strong>Demo order</strong><small>Creates an order and invoice locally, no charge</small></span>
                <span class="status-tag is-on">Available</span>
              </label>
            </div>
            <div class="field field-check">
              <input id="bill-terms" name="terms" type="checkbox" required>
              <label for="bill-terms">I have read the <a href="terms.html">terms</a>, <a href="refund-policy.html">refund policy</a> and <a href="acceptable-use.html">acceptable use policy</a>. *</label>
            </div>
          </div>

          <div class="field-row checkout-submit-row">
            <a class="btn btn-ghost" href="cart.html">${icon('arrow', 'icon-flip icon-sm')} Back to cart</a>
            <button class="btn btn-primary btn-lg" type="submit">Place demo order</button>
          </div>
          <p class="form-status" data-form-status role="status" aria-live="polite"></p>
        </form>

        <aside class="checkout-side">
          <div class="panel card summary-card">
            <h2>Order summary</h2>
            <div class="checkout-items" data-checkout-items></div>
            <dl class="summary-list" data-checkout-summary>
              <div><dt>Subtotal</dt><dd data-summary-subtotal>$0.00</dd></div>
              <div><dt>Discount</dt><dd data-summary-discount>$0.00</dd></div>
              <div><dt>Tax (18%)</dt><dd data-summary-tax>$0.00</dd></div>
              <div class="summary-total"><dt>Total due</dt><dd data-summary-total>$0.00</dd></div>
            </dl>
            <p class="form-note">Tax is an estimate based on the demo rate and your billing country. Live tax would be calculated by the payment provider.</p>
          </div>
          <div class="card small-card">
            <h3>What happens next</h3>
            <ol class="ordered-list">
              <li>An order and invoice are created in this browser.</li>
              <li>You land on the confirmation page with a printable invoice.</li>
              <li>The order appears in My Account and in the admin dashboard.</li>
            </ol>
          </div>
        </aside>
      </div>
    </section>
`,
};

/* --------------------------------------------------------- order confirmation */
const confirmationPage = {
  slug: 'order-confirmation.html',
  title: 'Order Confirmation \u2014 Webdoor',
  description: 'Your Webdoor order confirmation and invoice.',
  extraScripts: ['assets/js/commerce.js'],
  body: `
    <section class="section">
      <div class="container narrow" data-confirmation-root>
        <div class="panel card confirmation-card" data-confirmation-empty hidden>
          <h1>No order to show</h1>
          <p>This page displays the confirmation for an order you just placed. Orders are stored in this browser only.</p>
          <div class="btn-row"><a class="btn btn-primary" href="hosting.html">Browse hosting</a><a class="btn btn-outline" href="login.html">Sign in</a></div>
        </div>
        <div data-confirmation-body hidden></div>
      </div>
    </section>
`,
};

/* ---------------------------------------------------------------------- admin */
const adminPage = {
  slug: 'admin.html',
  title: 'Admin Dashboard \u2014 Webdoor',
  description: 'Webdoor administrator dashboard for products, customers, orders, domains, support tickets, content and analytics.',
  extraScripts: ['assets/js/admin.js'],
  body: `
    <section class="admin-section">
      <div class="container">
        <div class="panel card guard-panel" data-admin-guard hidden>
          <h1>Admin sign in</h1>
          <p>This dashboard is separate from customer accounts and requires an administrator role.</p>
          <div class="demo-note">
            <strong>Demo administrator</strong>
            <p>Email <code>admin@webdoor.studio</code> \u00b7 Password <code>webdoor-admin</code></p>
          </div>
          <form data-admin-login novalidate>
            <div class="field"><label for="admin-email">Email</label><input id="admin-email" name="email" type="email" value="admin@webdoor.studio" autocomplete="username" required></div>
            <div class="field"><label for="admin-password">Password</label><input id="admin-password" name="password" type="password" value="webdoor-admin" autocomplete="current-password" required></div>
            <button class="btn btn-primary" type="submit">Sign in to admin</button>
            <p class="form-status" data-form-status role="status" aria-live="polite"></p>
          </form>
        </div>

        <div data-admin-app hidden>
          <div class="dashboard-head">
            <div>
              <p class="kicker">Administration</p>
              <h1>Platform overview</h1>
              <p class="section-lede" data-admin-subtitle>Demo data is stored in this browser.</p>
            </div>
            <div class="dashboard-head-actions">
              <span class="pill pill-soft">Demo data</span>
              <a class="btn btn-ghost" href="index.html">View site</a>
              <button class="btn btn-outline" type="button" data-admin-logout>${icon('logout', 'icon-sm')} Sign out</button>
            </div>
          </div>

          <div class="dashboard">
            <aside class="dash-sidebar">
              <div class="dash-user">
                <span class="avatar avatar-lg">AD</span>
                <div><strong>Administrator</strong><span>admin@webdoor.studio</span></div>
              </div>
              <nav class="dash-nav" aria-label="Admin sections">
                <button type="button" class="is-active" data-admin-tab="overview">${icon('chart')} Overview</button>
                <button type="button" data-admin-tab="products">${icon('box')} Products</button>
                <button type="button" data-admin-tab="customers">${icon('user')} Customers</button>
                <button type="button" data-admin-tab="orders">${icon('cart')} Orders</button>
                <button type="button" data-admin-tab="domains">${icon('globe')} Domains</button>
                <button type="button" data-admin-tab="tickets">${icon('ticket')} Support</button>
                <button type="button" data-admin-tab="content">${icon('panel')} Content</button>
                <button type="button" data-admin-tab="analytics">${icon('chart')} Analytics</button>
                <button type="button" data-admin-tab="settings">${icon('settings')} Settings</button>
              </nav>
              <div class="dash-sidebar-foot">
                <a href="account.html">${icon('user', 'icon-sm')} Customer dashboard</a>
                <a href="about.html#demo">${icon('audit', 'icon-sm')} Integration status</a>
              </div>
            </aside>
            <div class="dash-main">
              <div class="dash-panel" data-admin-panel="overview"></div>
              <div class="dash-panel" data-admin-panel="products" hidden></div>
              <div class="dash-panel" data-admin-panel="customers" hidden></div>
              <div class="dash-panel" data-admin-panel="orders" hidden></div>
              <div class="dash-panel" data-admin-panel="domains" hidden></div>
              <div class="dash-panel" data-admin-panel="tickets" hidden></div>
              <div class="dash-panel" data-admin-panel="content" hidden></div>
              <div class="dash-panel" data-admin-panel="analytics" hidden></div>
              <div class="dash-panel" data-admin-panel="settings" hidden></div>
            </div>
          </div>
        </div>
      </div>
    </section>
`,
};

/* ------------------------------------------------------------------------- 404 */
const notFoundPage = {
  slug: '404.html',
  title: 'Page not found \u2014 Webdoor',
  description: 'The page you requested could not be found. Browse hosting, domains and support from the Webdoor homepage.',
  body: `
    <section class="section notfound">
      <div class="container narrow center">
        <p class="kicker">404</p>
        <h1>That door does not open.</h1>
        <p class="section-lede">The page may have moved, or the link may be wrong. Here are the useful ways back.</p>
        <div class="btn-row center">
          <a class="btn btn-primary" href="index.html">Homepage</a>
          <a class="btn btn-outline" href="hosting.html">Hosting</a>
          <a class="btn btn-ghost" href="contact.html">Contact</a>
        </div>
      </div>
    </section>
`,
};

export default [loginPage, registerPage, accountPage, cartPage, checkoutPage, confirmationPage, adminPage, notFoundPage];

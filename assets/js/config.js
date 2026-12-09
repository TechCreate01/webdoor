/**
 * Webdoor runtime configuration.
 *
 * This file is intentionally public and contains no secrets. Server-side keys
 * (payment secret keys, registrar credentials, provisioning tokens) belong in
 * a backend environment, never in the browser.
 *
 * storeMode: 'demo' means orders are recorded locally and nothing is charged.
 * Switching to 'live' requires a backend endpoint plus the integrations below.
 */
window.WEBDOOR_CONFIG = {
  storeMode: 'demo',
  siteUrl: 'https://techcreate01.github.io/webdoor',
  api: {
    // Base URL of the checkout/provisioning backend. Leave null while demo.
    baseUrl: null,
    checkoutEndpoint: null,
  },
  payments: {
    stripe: null, // publishable key only; secret key stays server-side
    razorpay: null, // public key id only
  },
  provisioning: {
    hosting: null,
    registrar: null,
    ssl: null,
  },
  forms: {
    // Optional Formspree (or compatible) endpoint for the contact form.
    contactEndpoint: null,
  },
  support: {
    email: 'hello@webdoor.studio',
    whatsapp: null, // e.g. '919876543210' once a business number exists
  },
  domainSearch: {
    rdapBase: 'https://rdap.org/domain/',
  },
};

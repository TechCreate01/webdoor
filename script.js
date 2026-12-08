/* Northline Studio — site interactions */
(() => {
  'use strict';

  /* ---------- Header state ---------- */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Mobile navigation ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');

  if (navToggle && nav) {
    const closeNav = () => {
      document.body.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', () => {
      const open = document.body.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNav));

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && document.body.classList.contains('nav-open')) {
        closeNav();
        navToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) closeNav();
    });
  }

  /* ---------- Scroll reveal ---------- */
  const revealItems = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window && revealItems.length) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  /* ---------- Portfolio filtering ---------- */
  const filterButtons = document.querySelectorAll('[data-filter]');
  const portfolio = document.querySelector('[data-portfolio]');

  if (filterButtons.length && portfolio) {
    const items = Array.from(portfolio.querySelectorAll('[data-category]'));
    const countLabel = document.querySelector('[data-work-count]');
    const emptyState = document.querySelector('[data-portfolio-empty]');

    const applyFilter = (filter) => {
      let visible = 0;

      items.forEach((item) => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('is-hidden', !match);
        if (match) visible += 1;
      });

      filterButtons.forEach((button) => {
        const active = button.dataset.filter === filter;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });

      if (countLabel) {
        countLabel.textContent = `${visible} ${visible === 1 ? 'project' : 'projects'}`;
      }
      if (emptyState) {
        emptyState.hidden = visible !== 0;
      }
    };

    filterButtons.forEach((button) => {
      button.addEventListener('click', () => applyFilter(button.dataset.filter));
    });
  }

  /* ---------- Contact form ----------
     Posts to a Formspree endpoint (form action). The endpoint is set in
     index.html; submissions are emailed to the address connected to the form. */
  const form = document.querySelector('[data-contact-form]');

  if (form) {
    const status = form.querySelector('.form-status');
    const submitButton = form.querySelector('button[type="submit"]');
    const submitMarkup = submitButton.innerHTML;
    let submitting = false;

    const fields = {
      name: form.querySelector('#name'),
      email: form.querySelector('#email'),
      budget: form.querySelector('#budget'),
      message: form.querySelector('#message'),
    };

    const setStatus = (message, state = '') => {
      status.textContent = message;
      status.className = `form-status${state ? ` is-${state}` : ''}`;
    };

    const setInvalid = (field, invalid) => {
      if (!field) return;
      if (invalid) {
        field.setAttribute('aria-invalid', 'true');
      } else {
        field.removeAttribute('aria-invalid');
      }
    };

    const validate = () => {
      let firstInvalid = null;

      const checks = [
        [fields.name, fields.name && fields.name.value.trim().length >= 2],
        [fields.email, fields.email && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.value.trim())],
        [fields.budget, fields.budget && fields.budget.value !== ''],
        [fields.message, fields.message && fields.message.value.trim().length >= 10],
      ];

      checks.forEach(([field, valid]) => {
        setInvalid(field, !valid);
        if (!valid && !firstInvalid) firstInvalid = field;
      });

      return firstInvalid;
    };

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (submitting) return;

      const invalidField = validate();

      if (invalidField) {
        setStatus('Please complete the highlighted fields so we can reply properly.', 'error');
        invalidField.focus();
        return;
      }

      const endpoint = form.getAttribute('action') || '';

      if (!endpoint || endpoint.includes('YOUR_FORM_ID')) {
        setStatus("This form isn't connected to an inbox yet — please email hello@northline.studio in the meantime.", 'error');
        return;
      }

      submitting = true;
      submitButton.disabled = true;
      submitButton.textContent = 'Sending…';
      setStatus('Sending your brief…');

      try {
        const response = await fetch(endpoint, {
          method: form.method || 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' },
        });

        let payload = null;
        try {
          payload = await response.json();
        } catch {
          payload = null;
        }

        if (response.ok) {
          form.reset();
          Object.values(fields).forEach((field) => setInvalid(field, false));
          setStatus("Thanks — your brief is on its way. We'll reply within two business days.", 'success');
        } else {
          const details =
            payload && Array.isArray(payload.errors)
              ? payload.errors
                  .map((error) => error.message)
                  .filter(Boolean)
                  .join(' ')
              : '';
          setStatus(
            details ||
              "That didn't send. Please check your details and try again, or email hello@northline.studio.",
            'error'
          );
        }
      } catch {
        setStatus(
          "That didn't send — check your connection and try again, or email hello@northline.studio.",
          'error'
        );
      } finally {
        submitting = false;
        submitButton.disabled = false;
        submitButton.innerHTML = submitMarkup;
      }
    });

    // Clear the error state as the visitor corrects a field.
    Object.values(fields).forEach((field) => {
      if (!field) return;
      field.addEventListener('input', () => setInvalid(field, false));
      field.addEventListener('change', () => setInvalid(field, false));
    });
  }
})();

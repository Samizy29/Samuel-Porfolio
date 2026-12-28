/* ==========================================================================
   Samuel Akintola Oni — Portfolio interactions
   No dependencies. Every enhancement is progressive and keyboard friendly.
   ========================================================================== */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.querySelector('.site-header');
  const nav = document.querySelector('.nav');
  const navToggle = document.querySelector('.nav-toggle');
  const navLabel = document.querySelector('.nav-toggle__label');
  const navLinks = [...document.querySelectorAll('.nav .nav__link, .nav .nav__cta')];
  const allMenuLinks = [...document.querySelectorAll('.nav a')];

  /* ---------- Current year ---------- */
  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Header on scroll ---------- */
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* ---------- Mobile navigation ---------- */
  if (header && nav && navToggle) {
    let focusTimer = 0;
    const isMenuOpen = () => header.classList.contains('nav-open');

    const setMenu = (open, { returnFocus = false } = {}) => {
      window.clearTimeout(focusTimer);
      header.classList.toggle('nav-open', open);
      document.body.classList.toggle('menu-open', open);
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (navLabel) navLabel.textContent = open ? 'Close' : 'Menu';

      if (open) {
        focusTimer = window.setTimeout(() => {
          if (isMenuOpen()) nav.querySelector('a')?.focus({ preventScroll: true });
        }, 280);
      } else if (returnFocus) {
        navToggle.focus({ preventScroll: true });
      }
    };

    navToggle.addEventListener('click', () => {
      const nextState = !isMenuOpen();
      setMenu(nextState, { returnFocus: !nextState });
    });

    allMenuLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (isMenuOpen()) setMenu(false);
      });
    });

    document.addEventListener('keydown', (event) => {
      if (!isMenuOpen()) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        setMenu(false, { returnFocus: true });
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = [
        ...header.querySelectorAll('a[href], button:not([disabled])'),
      ].filter((element) => element.offsetParent !== null);

      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900 && isMenuOpen()) setMenu(false);
    });
  }

  /* ---------- Hero word rotator ---------- */
  const rotator = document.querySelector('#rotator');
  const words = ['Book it.', 'Order it.', 'Visit us.', 'Ask for it.'];

  if (rotator && !reduceMotion.matches) {
    let wordIndex = 0;
    let swapTimer = 0;

    window.setInterval(() => {
      if (document.hidden) return;
      wordIndex = (wordIndex + 1) % words.length;
      rotator.classList.add('is-changing');
      window.clearTimeout(swapTimer);
      swapTimer = window.setTimeout(() => {
        rotator.textContent = words[wordIndex];
        rotator.classList.remove('is-changing');
      }, 240);
    }, 2800);
  }

  /* ---------- Reveal on scroll ---------- */
  const reveals = [...document.querySelectorAll('.reveal')];

  if (reveals.length) {
    if (reduceMotion.matches || !('IntersectionObserver' in window)) {
      reveals.forEach((element) => element.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -7% 0px' }
      );

      reveals.forEach((element) => revealObserver.observe(element));
    }
  }

  /* ---------- Active navigation link ---------- */
  if (navLinks.length) {
    const sections = navLinks
      .map((link) => {
        const id = link.getAttribute('href')?.slice(1);
        const element = id ? document.getElementById(id) : null;
        return element ? { id, element } : null;
      })
      .filter(Boolean);

    const setActiveLink = (id) => {
      navLinks.forEach((link) => {
        if (id && link.getAttribute('href') === `#${id}`) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    let navTicking = false;

    const updateActiveLink = () => {
      navTicking = false;
      const doc = document.documentElement;
      const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 2;
      let activeId = null;

      if (atBottom) {
        activeId = 'contact';
      } else {
        // The "reading line" sits a little above the middle of the viewport.
        const readingLine = window.scrollY + Math.min(window.innerHeight * 0.4, 440);
        sections.forEach(({ id, element }) => {
          if (element.getBoundingClientRect().top + window.scrollY <= readingLine) {
            activeId = id;
          }
        });
      }

      setActiveLink(activeId);
    };

    const scheduleNavUpdate = () => {
      if (navTicking) return;
      navTicking = true;
      window.requestAnimationFrame(updateActiveLink);
    };

    window.addEventListener('scroll', scheduleNavUpdate, { passive: true });
    window.addEventListener('resize', scheduleNavUpdate);
    updateActiveLink();
  }

  /* ---------- Copy email with a fallback for non-secure contexts ---------- */
  const copyButton = document.querySelector('#copy-email');
  const copyLabel = copyButton?.querySelector('.copy-label');
  const copyIcon = copyButton?.querySelector('svg');
  const copyStatus = document.querySelector('#copy-status');
  let copyResetTimer = 0;
  let copyIconMarkup = copyIcon?.innerHTML ?? '';

  const legacyCopy = (text) => {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.setAttribute('readonly', '');
    textArea.style.position = 'fixed';
    textArea.style.top = '0';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    }
    textArea.remove();
    return copied;
  };

  const copyEmail = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall through to the legacy method if permission is denied.
      }
    }
    return legacyCopy(text);
  };

  if (copyButton && copyLabel) {
    copyButton.addEventListener('click', async () => {
      window.clearTimeout(copyResetTimer);
      const email = copyButton.dataset.email || '';
      const copied = await copyEmail(email);

      if (copied) {
        copyLabel.textContent = 'Email copied';
        copyButton.classList.add('is-copied');
        if (copyIcon) {
          copyIcon.innerHTML = '<path d="m5 12 4.5 4.5L19 7"/>';
        }
        if (copyStatus) copyStatus.textContent = 'Email address copied to clipboard.';
      } else {
        copyLabel.textContent = 'Copy unavailable';
        if (copyStatus) copyStatus.textContent = 'Email address could not be copied. Please select it manually.';
      }

      copyResetTimer = window.setTimeout(() => {
        copyLabel.textContent = 'Copy email';
        copyButton.classList.remove('is-copied');
        if (copyIcon) copyIcon.innerHTML = copyIconMarkup;
        if (copyStatus) copyStatus.textContent = '';
      }, 2400);
    });
  }
})();

/* La Corte Italiana — interactions */
(function(){
  'use strict';

  // ---- Sticky header shadow ----
  const header = document.getElementById('siteHeader');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 20) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ---- Mobile nav toggle ----
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    });
    // close after navigating
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  // ---- Auto year in footer ----
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // ---- Reveal-on-scroll ----
  const revealCandidates = document.querySelectorAll(
    '.section, .specialties, .menu-preview, .stats, .quote, .testimonials, ' +
    '.cta-final, .schedule, .values, .team, .press, .event-types, ' +
    '.event-process, .story-section, .menu-section, .gallery-item, ' +
    '.spec, .menu-card, .test-card, .value-card, .team-card, .event-card, .process-step'
  );
  revealCandidates.forEach(el => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    revealCandidates.forEach(el => io.observe(el));
  } else {
    revealCandidates.forEach(el => el.classList.add('visible'));
  }

  // ---- Gallery filter ----
  const tabs = document.querySelectorAll('.gallery-tabs button');
  const items = document.querySelectorAll('.gallery-item');
  if (tabs.length && items.length) {
    tabs.forEach(btn => {
      btn.addEventListener('click', () => {
        tabs.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        items.forEach(it => {
          if (filter === 'all' || it.dataset.cat === filter) it.classList.remove('hide');
          else it.classList.add('hide');
        });
      });
    });
  }

  // ---- Reservation form: min date = today, basic submit ----
  const dateInput = document.getElementById('date');
  if (dateInput) {
    const today = new Date();
    const off = today.getTimezoneOffset();
    const local = new Date(today.getTime() - off * 60000);
    dateInput.min = local.toISOString().slice(0, 10);
  }

  const reservationForm = document.getElementById('reservationForm');
  if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!reservationForm.checkValidity()) {
        reservationForm.reportValidity();
        return;
      }
      reservationForm.querySelectorAll('input, select, textarea, button').forEach(el => el.disabled = true);
      const success = document.getElementById('successMsg');
      if (success) {
        success.hidden = false;
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  // ---- Contact form ----
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }
      contactForm.querySelectorAll('input, select, textarea, button').forEach(el => el.disabled = true);
      const ok = document.getElementById('contactSuccess');
      if (ok) {
        ok.hidden = false;
        ok.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  // ---- Smooth-scroll active link on menu page ----
  const menuNavLinks = document.querySelectorAll('.menu-nav a');
  if (menuNavLinks.length && 'IntersectionObserver' in window) {
    const sections = Array.from(menuNavLinks)
      .map(a => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);
    const setActive = (id) => {
      menuNavLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + id);
      });
    };
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(s => obs.observe(s));
  }

})();

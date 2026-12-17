/* Clémentine & Louis · progressive enhancements.
   Everything works without this file: it only adds the menu toggle,
   the sticky bar, the reveal animation and the map consent facade. */
(() => {
  'use strict';

  /* ---------- Mobile menu ---------- */
  const menu = document.querySelector('.menu');
  const menuBtn = document.querySelector('.menu-btn');
  const menuLinks = document.querySelectorAll('.menu-list a');

  const closeMenu = (returnFocus = false) => {
    if (!menu || !menuBtn) return;
    menu.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    if (returnFocus) menuBtn.focus();
  };

  if (menu && menuBtn) {
    menuBtn.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    menuLinks.forEach((a) => a.addEventListener('click', () => closeMenu()));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) closeMenu(true);
    });
  }

  /* ---------- Sticky RSVP bar after the hero ---------- */
  const sticky = document.querySelector('[data-sticky]');
  const hero = document.querySelector('.hero');
  if (sticky && hero && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      ([entry]) => sticky.classList.toggle('is-visible', !entry.isIntersecting),
      { rootMargin: '-30% 0px 0px 0px' }
    );
    io.observe(hero);
  }

  /* ---------- Reveal on scroll (CSS only hides when motion is allowed) ---------- */
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const revealables = document.querySelectorAll('.sec-head, .story, .timeline, .venue, .access, .map-facade, .info-grid, .faq, .rsvp-inner');
  revealables.forEach((el) => el.classList.add('reveal'));

  if ('IntersectionObserver' in window && !reduced.matches) {
    const ro = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            ro.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    revealables.forEach((el) => ro.observe(el));
  } else {
    revealables.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Map: load OpenStreetMap only after consent ---------- */
  const map = document.querySelector('[data-map]');
  const mapShow = map && map.querySelector('[data-map-show]');
  if (map && mapShow) {
    mapShow.addEventListener('click', () => {
      const iframe = document.createElement('iframe');
      iframe.className = 'map-frame';
      iframe.src = map.dataset.src;
      iframe.title = 'Carte de Talcy';
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer';
      map.querySelector('.map-address')?.remove();
      map.querySelector('.map-consent')?.remove();
      mapShow.remove();
      map.insertBefore(iframe, map.querySelector('.map-attribution'));
      map.classList.add('is-loaded');
      iframe.focus();
    });
  }
})();

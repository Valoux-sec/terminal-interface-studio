/* ==========================================================================
   TERMINAL INTERFACE STUDIO — interactions légères
   Header au scroll · menu mobile · apparition des sections · scrollspy · année
   ========================================================================== */
(function () {
  'use strict';

  var header = document.getElementById('site-header');
  var navToggle = header ? header.querySelector('.nav-toggle') : null;
  var navPanel = document.getElementById('nav-panel');

  /* ---------- Header au scroll ---------- */
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 8) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Menu mobile ---------- */
  if (navToggle && header && navPanel) {
    navToggle.addEventListener('click', function () {
      var open = header.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    navPanel.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        header.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('is-open')) {
        header.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.focus();
      }
    });
  }

  /* ---------- Apparition des sections au scroll ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  function revealAll() {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealAll();
  }

  /* ---------- Sommaire actif (pages juridiques) ---------- */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a'));

  if (tocLinks.length && 'IntersectionObserver' in window) {
    var pairs = [];

    var spyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        pairs.forEach(function (pair) { pair.link.removeAttribute('aria-current'); });
        var active = pairs.filter(function (pair) { return pair.el === entry.target; })[0];
        if (active) active.link.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-15% 0px -70% 0px', threshold: 0 });

    tocLinks.forEach(function (link) {
      var target = document.getElementById(link.getAttribute('href').slice(1));
      if (target) {
        pairs.push({ id: target.id, link: link, el: target });
        spyObserver.observe(target);
      }
    });
  }

  /* ---------- Année courante dans le pied de page ---------- */
  document.querySelectorAll('.js-year').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
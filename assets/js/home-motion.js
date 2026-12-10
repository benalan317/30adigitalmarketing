// Homepage motion helpers (loaded only on pages with `motion: true`). The animations themselves live in
// assets/css/home-motion.css. This file does two small jobs, and the page works fully without it.
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Compact header: slides in once the hero has scrolled out of view.
  var bar = document.getElementById('home-sticky');
  var hero = document.querySelector('.hero');
  if (bar && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        bar.classList.toggle('is-on', !en.isIntersecting && en.boundingClientRect.bottom < 0);
      });
    }, { threshold: 0 }).observe(hero);
  }

  // Phone menu button in the compact header: opens the main menu, which pins itself to the screen while open.
  var menuBtn = bar && bar.querySelector('.home-sticky-menu');
  var mainToggle = document.querySelector('.menu-toggle');
  if (menuBtn && mainToggle) {
    menuBtn.addEventListener('click', function () {
      var hdr = document.getElementById('site-header');
      if (hdr && !hdr.classList.contains('is-open')) mainToggle.click();
    });
  }

  // 2. Point of view: split the sentence into words so each darkens in turn as it scrolls into view.
  //    Skipped when motion is turned off or the browser has no scroll-driven animations.
  var supportsScroll = window.CSS && CSS.supports && CSS.supports('animation-timeline: view()');
  var h = document.querySelector('.statement h2');
  if (h && !reduce && supportsScroll) {
    var words = h.textContent.trim().split(/\s+/);
    h.textContent = '';
    words.forEach(function (w, i) {
      var s = document.createElement('span');
      s.className = 'mo-w';
      s.style.setProperty('--i', i);
      s.textContent = w;
      h.appendChild(s);
      if (i < words.length - 1) h.appendChild(document.createTextNode(' '));
    });
  }
})();

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Dark mode toggle
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('themeToggle');

  function current() {
    var set = root.getAttribute('data-theme');
    if (set) return set;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  btn.addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
})();

// Gentle fade-in on scroll
(function () {
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('visible'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(function (el, i) {
    el.style.transitionDelay = Math.min(i * 80, 240) + 'ms';
    io.observe(el);
  });
})();

// Staggered entrances, icon drawing and timeline growth
(function () {
  var groups = document.querySelectorAll('.focus, .cards, .svc, .timeline, .yt-list, .now');
  groups.forEach(function (g) {
    if (!g.classList.contains('focus')) g.classList.add('stagger');
    Array.prototype.forEach.call(g.children, function (el, i) { el.style.setProperty('--i', i); });
  });
  var icons = document.querySelectorAll('.svc, .yt-head');
  if (!('IntersectionObserver' in window)) {
    groups.forEach(function (g) { g.classList.add('in'); });
    icons.forEach(function (g) { g.classList.add('in'); });
    return;
  }
  var io2 = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io2.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  groups.forEach(function (g) { io2.observe(g); });
  icons.forEach(function (g) { io2.observe(g); });
})();

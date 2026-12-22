// Theme toggle, mobile menu, scroll reveal, trailer. No inline code: the page's CSP allows only this file.
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var KEY = 'arkenda-site-theme';
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* storage blocked: follow the system */ }
  if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);

  var toggle = document.getElementById('theme-toggle');
  function isDark() {
    var t = root.getAttribute('data-theme');
    return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function paint() { if (toggle) toggle.setAttribute('aria-pressed', String(isDark())); }
  if (toggle) toggle.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem(KEY, next); } catch (e) { /* ignore */ }
    paint();
  });
  paint();

  var btn = document.getElementById('menu-btn'), nav = document.getElementById('nav');
  if (btn && nav) btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });

  // The language menu is a <details> of links (it works without this script); close it on Escape or a click outside.
  var langs = document.querySelector('.langs');
  if (langs) {
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && langs.open) { langs.open = false; langs.querySelector('summary').focus(); } });
    document.addEventListener('click', function (e) { if (langs.open && !langs.contains(e.target)) langs.open = false; });
  }

  var els = document.querySelectorAll('.reveal');
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); }
  else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  // The trailer never plays with sound by itself: it starts muted and the viewer unmutes it.
  var v = document.getElementById('trailer');
  if (v) v.addEventListener('play', function () { if (!v.dataset.touched) { v.muted = true; v.dataset.touched = '1'; } });
})();

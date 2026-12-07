/* Ana sayfa dışındaki sayfalar (ör. tbd.html) için: dil, tema ve mobil menü.
   Metinler js/data.js içindeki SITE.ui'dan gelir. */
(function () {
  const S = SITE, root = document.documentElement;
  let lang = localStorage.getItem('lang') || ((navigator.language || 'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en');
  function render() {
    root.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = S.ui[lang][el.dataset.i18n] ?? el.dataset.i18n; });
    document.querySelectorAll('[data-lang]').forEach((b) => b.classList.toggle('on', b.dataset.lang === lang));
  }
  document.addEventListener('click', (e) => {
    const lb = e.target.closest('[data-lang]');
    if (lb) { lang = lb.dataset.lang; localStorage.setItem('lang', lang); render(); }
    if (e.target.closest('#nav a')) document.body.classList.remove('menu-open');
  });
  document.getElementById('themeBtn').addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next); localStorage.setItem('theme', next);
  });
  document.getElementById('menuBtn').addEventListener('click', () => document.body.classList.toggle('menu-open'));
  addEventListener('scroll', () => document.body.classList.toggle('scrolled', scrollY > 10), { passive: true });
  document.getElementById('year').textContent = new Date().getFullYear();
  render();
})();

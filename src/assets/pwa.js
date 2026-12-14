/* DummyDetail PWA: registers the service worker and shows an "Install app" button when the browser allows it. */
(() => {
  if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
  let deferred = null;
  const btns = () => document.querySelectorAll('[data-install]');
  const show = (on) => btns().forEach((b) => (b.hidden = !on));
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; show(true); });
  addEventListener('appinstalled', () => { deferred = null; show(false); });
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-install]'); if (!b || !deferred) return;
    deferred.prompt(); await deferred.userChoice.catch(() => {}); deferred = null; show(false);
  });
})();
/* Mobile header menu and the sticky "Open studio" bar on content pages. */
(() => {
  const btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  if (btn && nav) {
    const set = (on) => { nav.classList.toggle('open', on); btn.setAttribute('aria-expanded', on); btn.setAttribute('aria-label', on ? 'Close menu' : 'Open menu'); document.body.classList.toggle('menu-open', on); };
    btn.addEventListener('click', () => set(!nav.classList.contains('open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
    document.addEventListener('click', (e) => { if (nav.classList.contains('open') && !e.target.closest('.hd')) set(false); });
  }
  const bar = document.querySelector('.m-cta');
  if (bar) {
    const ft = document.querySelector('.ft'), studio = document.querySelector('#studio');
    let ftOn = false, stOn = false;
    const upd = () => { const on = scrollY > 480 && !ftOn && !stOn; bar.classList.toggle('on', on); bar.setAttribute('aria-hidden', !on); bar.tabIndex = on ? 0 : -1; };
    if ('IntersectionObserver' in window) {
      if (ft) new IntersectionObserver(([e]) => { ftOn = e.isIntersecting; upd(); }).observe(ft);
      if (studio) new IntersectionObserver(([e]) => { stOn = e.isIntersecting; upd(); }, { rootMargin: '-35% 0px -35% 0px' }).observe(studio);
    }
    addEventListener('scroll', upd, { passive: true }); upd();
  }
})();

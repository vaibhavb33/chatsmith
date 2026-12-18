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
/* Generators menu: click or keyboard on all screens, hover on desktop. */
(() => {
  const dd = document.querySelector('.nav-dd'); if (!dd) return;
  const btn = dd.querySelector('.dd-btn'), wide = matchMedia('(min-width:861px) and (hover:hover)');
  let t;
  const set = (on) => { dd.classList.toggle('open', on); btn.setAttribute('aria-expanded', on); };
  let hoverAt = 0;
  btn.addEventListener('click', () => set(wide.matches && Date.now() - hoverAt < 600 ? true : !dd.classList.contains('open')));
  dd.addEventListener('mouseenter', () => { if (wide.matches) { clearTimeout(t); if (!dd.classList.contains('open')) hoverAt = Date.now(); set(true); } });
  dd.addEventListener('mouseleave', () => { if (wide.matches) t = setTimeout(() => set(false), 160); });
  dd.addEventListener('focusout', (e) => { if (wide.matches && !dd.contains(e.relatedTarget)) set(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && dd.classList.contains('open')) { set(false); btn.focus(); } });
  document.addEventListener('click', (e) => { if (!dd.contains(e.target)) set(false); });
})();
/* Mobile header menu and the sticky "Open studio" bar on content pages. */
(() => {
  const btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  if (btn && nav) {
    const set = (on) => { nav.classList.toggle('open', on); btn.setAttribute('aria-expanded', on); btn.setAttribute('aria-label', on ? 'Close menu' : 'Open menu'); document.body.classList.toggle('menu-open', on); };
    btn.addEventListener('click', () => { const on = !nav.classList.contains('open'); set(on); if (on) setTimeout(() => { const dd = nav.querySelector('.nav-dd'); if (dd) { dd.classList.add('open'); dd.querySelector('.dd-btn')?.setAttribute('aria-expanded', true); } }, 0); });
    nav.querySelector('.nav-x')?.addEventListener('click', () => { set(false); btn.focus(); });
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
    document.addEventListener('click', (e) => { if (nav.classList.contains('open') && !e.target.closest('.nav') && !e.target.closest('.menu-btn')) set(false); });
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
/* Offline note: the generators keep working offline once a page has been opened before. */
(() => {
  let el;
  const upd = () => {
    if (navigator.onLine) { if (el) el.hidden = true; return; }
    if (!el) { el = document.createElement('div'); el.className = 'offline-note'; el.setAttribute('role', 'status'); el.textContent = 'You’re offline. Pages you’ve opened before still work, and everything you make stays on this device.'; document.body.appendChild(el); }
    el.hidden = false;
  };
  addEventListener('online', upd); addEventListener('offline', upd); if (document.body) upd(); else addEventListener('DOMContentLoaded', upd);
})();
/* Search boxes (home page, Generators menu, phone menu): type an app name, pick a generator. */
(() => {
  const inputs = document.querySelectorAll('[data-find]'); if (!inputs.length) return;
  let list = null;
  const load = () => list || (list = fetch('/assets/find.json').then((r) => r.json()).catch(() => []));
  const norm = (x) => String(x).toLowerCase();
  const escH = (x) => x.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  inputs.forEach((inp) => {
    const out = document.getElementById(inp.getAttribute('aria-controls')); if (!out) return;
    inp.addEventListener('focus', load);
    inp.addEventListener('input', async () => {
      const q = norm(inp.value).trim(), all = await load();
      if (!q) { out.hidden = true; out.innerHTML = ''; return; }
      const words = q.split(/\s+/);
      const hits = all.map(([n, u, k]) => { const h = norm(n + ' ' + k); if (!words.every((w) => h.includes(w))) return null; return [norm(n).startsWith(q) ? 0 : norm(n).includes(q) ? 1 : 2, n, u]; })
        .filter(Boolean).sort((a, b) => a[0] - b[0] || a[1].length - b[1].length).slice(0, 8);
      out.innerHTML = hits.length ? hits.map(([, n, u]) => `<li><a href="${u}">${escH(n)}</a></li>`).join('')
        : '<li class="none">No match. <a href="/generators/">See all generators</a></li>';
      out.hidden = false;
    });
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { const a = out.querySelector('a'); if (a) { e.preventDefault(); location.href = a.href; } }
      else if (e.key === 'ArrowDown') { const a = out.querySelector('a'); if (a) { e.preventDefault(); a.focus(); } }
      else if (e.key === 'Escape') { inp.value = ''; out.hidden = true; }
    });
    out.addEventListener('keydown', (e) => {
      const as = [...out.querySelectorAll('a')], k = as.indexOf(document.activeElement); if (k < 0) return;
      if (e.key === 'ArrowDown' && as[k + 1]) { e.preventDefault(); as[k + 1].focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); (as[k - 1] || inp).focus(); }
    });
    document.addEventListener('click', (e) => { if (!out.hidden && !e.target.closest('.find')) out.hidden = true; });
  });
})();
/* App tiles: "+N more" shows the rest of an app's generators on small screens. */
document.addEventListener('click', (e) => {
  const b = e.target.closest('.app-more'); if (!b) return;
  const on = b.closest('.app').classList.toggle('all'); b.setAttribute('aria-expanded', on); b.textContent = on ? 'Show less' : b.dataset.t || b.textContent;
  if (!b.dataset.t && on) b.dataset.t = '+' + (b.closest('.app').querySelectorAll('.app-links a').length - 3) + ' more';
});
/* App tiles on the home page: tap a tile to pick one of that app's tools. */
(() => {
  const grid = document.querySelector('.apps'); if (!grid) return;
  let open = null;
  const phone = matchMedia('(max-width:760px)');
  const place = (li, p) => {
    p.style.top = p.style.left = p.style.right = '';
    if (phone.matches) { p.style.top = (li.offsetTop + li.offsetHeight + 10) + 'px'; return; }
    const g = grid.getBoundingClientRect(), r = li.getBoundingClientRect();
    if (r.left - g.left + 440 > g.width) { p.style.left = 'auto'; p.style.right = '0'; }
  };
  const close = () => { if (!open) return; open.p.hidden = true; open.a.setAttribute('aria-expanded', 'false'); open.li.classList.remove('on'); open = null; };
  grid.addEventListener('click', (e) => {
    const x = e.target.closest('.pick-x'); if (x) { const a = open && open.a; close(); a && a.focus(); return; }
    const a = e.target.closest('[data-pick]'); if (!a) return;
    e.preventDefault();
    const li = a.closest('.app'), p = document.getElementById(a.dataset.pick);
    if (open && open.p === p) { close(); return; }
    close(); p.hidden = false; a.setAttribute('aria-expanded', 'true'); li.classList.add('on'); open = { a, p, li }; place(li, p);
    const pr = p.getBoundingClientRect(); if (pr.bottom > innerHeight) scrollBy({ top: Math.min(pr.bottom - innerHeight + 16, pr.top - 80), behavior: 'smooth' });
  });
  document.addEventListener('click', (e) => { if (open && !e.target.closest('.app')) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) { const a = open.a; close(); a.focus(); } });
  addEventListener('resize', () => { if (open) place(open.li, open.p); });
})();
/* Generators menu: tap an app to see its tools, "All apps" to go back. */
(() => {
  const body = document.querySelector('.mega-body'); if (!body) return;
  const home = body.querySelector('.mega-home');
  const show = (i) => { home.hidden = i != null; body.querySelectorAll('.mega-drill').forEach((d) => (d.hidden = d.dataset.drillP !== String(i))); const f = i != null ? body.querySelector('.mega-drill:not([hidden]) .md-back') : body.querySelector(`[data-drill]`); f && f.focus({ preventScroll: true }); };
  body.addEventListener('click', (e) => {
    const t = e.target.closest('[data-drill]'); if (t) { e.stopPropagation(); show(t.dataset.drill); return; }
    if (e.target.closest('.md-back')) { e.stopPropagation(); show(null); }
  });
  const dd = document.querySelector('.nav-dd');
  if (dd) new MutationObserver(() => { if (!dd.classList.contains('open')) { home.hidden = false; body.querySelectorAll('.mega-drill').forEach((d) => (d.hidden = true)); } }).observe(dd, { attributes: true, attributeFilter: ['class'] });
})();

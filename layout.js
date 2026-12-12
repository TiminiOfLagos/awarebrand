/* ============================================================
   AWARRI · shared layout: nav, mega menus, mobile menu, footer,
   cursor and light/dark theme. Injected into every page.
   ============================================================ */
(() => {
const page = document.body.dataset.page || 'home';
const is = p => (p === page ? ' is-active' : '');

const SUN = '<svg class="ico-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>';
const MOON = '<svg class="ico-moon" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1z"/></svg>';

const header = `
<a href="#main" class="skip">Skip to content</a>
<header class="nav" id="nav">
  <a href="index.html" class="nav-logo" aria-label="Awarri home"><span class="logo"><span class="logo-mark"></span><span class="logo-word"></span></span></a>

  <nav class="nav-links" id="navLinks" aria-label="Main">
    <span class="nav-ind" id="navInd" aria-hidden="true"></span>
    <div class="nl-item" data-mega="products"><a href="ai-products.html" class="nl${is('products')}">AI Products<i class="chev"></i></a></div>
    <div class="nl-item"><a href="ai-services.html" class="nl${is('services')}">AI Services</a></div>
    <div class="nl-item"><a href="robotics-education.html" class="nl${is('robotics')}">Robotics</a></div>
    <div class="nl-item" data-mega="company"><a href="about.html" class="nl${is('company')}">Company<i class="chev"></i></a></div>
    <div class="nl-item"><a href="blog.html" class="nl${is('blog')}">Blog</a></div>
  </nav>

  <div class="nav-actions">
    <button class="theme-toggle" data-theme-toggle aria-label="Switch between light and dark mode">${SUN}${MOON}</button>
    <a href="contact.html" class="btn btn-red btn-sm magnetic nav-cta"><span>Let’s talk</span><i class="btn-arrow">→</i></a>
    <button class="nav-menu" id="menuBtn" aria-label="Open menu" aria-expanded="false"><span class="nav-menu-txt">Menu</span><span class="nav-menu-ico"><i></i><i></i></span></button>
  </div>

  <div class="mega" id="mega">
    <div class="mega-panel" data-panel="products">
      <div class="mega-grid">
        <a href="ai-products.html#studio" class="mega-item"><span class="mega-ico mi-studio"></span><b>Awarri Studio</b><small>Voiceovers, cloning and translation in Nigerian languages</small><em class="tag-live">Live</em></a>
        <a href="ai-products.html#assistant" class="mega-item"><span class="mega-ico mi-assistant"></span><b>Multilingual Assistant</b><small>Nigeria’s first locally trained, voice-first AI assistant</small><em>Beta</em></a>
        <a href="ai-products.html#natlas" class="mega-item"><span class="mega-ico mi-natlas"></span><b>N-ATLAS</b><small>Open-source multilingual, multimodal LLM</small><em>Open</em></a>
        <a href="ai-products.html#data" class="mega-item"><span class="mega-ico mi-data"></span><b>Langeasy &amp; RootLens</b><small>Language and visual data collection platforms</small></a>
      </div>
      <a href="ai-products.html" class="mega-feature"><span class="mono">All products</span><strong>Natively intelligent.<br><i class="serif">Built for Africa.</i></strong><span class="mega-go">→</span></a>
    </div>
    <div class="mega-panel" data-panel="company">
      <div class="mega-grid">
        <a href="about.html" class="mega-item"><span class="mega-ico mi-about"></span><b>About Awarri</b><small>Awari: to seek and find. Our story since 2019</small></a>
        <a href="about.html#impact" class="mega-item"><span class="mega-ico mi-impact"></span><b>Social Impact</b><small>Talent pipelines and lasting community benefit</small></a>
        <a href="about.html#careers" class="mega-item"><span class="mega-ico mi-careers"></span><b>Careers</b><small>Seekers, builders and pioneers wanted</small><em>Hiring</em></a>
        <a href="contact.html" class="mega-item"><span class="mega-ico mi-contact"></span><b>Contact</b><small>Partner with us or say hello</small></a>
      </div>
      <a href="about.html" class="mega-feature mega-feature-red"><span class="mono">Our tagline</span><strong>Find your<br><i class="serif">genius.</i></strong><span class="mega-go">→</span></a>
    </div>
  </div>
</header>

<div class="menu" id="menu" aria-hidden="true">
  <span class="menu-sun" aria-hidden="true"></span>
  <svg class="menu-trail" viewBox="0 0 100 100" aria-hidden="true">
    <path class="mt-arc" d="M45.82 2.18 L43.34 2.60 L40.89 3.14 L38.48 3.81 L36.12 4.61 L33.81 5.52 L31.56 6.55 L29.37 7.70 L27.25 8.95 L25.20 10.31 L23.23 11.77 L21.35 13.33 L19.56 14.98 L17.86 16.72 L16.26 18.54 L14.76 20.43 L13.37 22.40 L12.09 24.43 L10.91 26.51 L9.86 28.65 L8.91 30.84 L8.09 33.07 L7.39 35.33 L6.81 37.61 L6.35 39.92 L6.01 42.24 L5.80 44.57 L5.71 46.90 L5.74 49.23 L5.89 51.54 L6.17 53.83 L2.18 54.18 L2.18 54.18 L2.60 56.66 L3.14 59.11 L3.81 61.52 L4.61 63.88 L5.52 66.19 L6.55 68.44 L7.70 70.63 L8.95 72.75 L10.31 74.80 L11.77 76.77 L13.33 78.65 L14.98 80.44 L16.72 82.14 L18.54 83.74 L20.43 85.24 L22.40 86.63 L24.43 87.91 L26.51 89.09 L28.65 90.14 L30.84 91.09 L33.07 91.91 L35.33 92.61 L37.61 93.19 L39.92 93.65 L42.24 93.99 L44.57 94.20 L46.90 94.29 L49.23 94.26 L51.54 94.11 L53.83 93.83 L54.18 97.82 L54.18 97.82 L56.66 97.40 L59.11 96.86 L61.52 96.19 L63.88 95.39 L66.19 94.48 L68.44 93.45 L70.63 92.30 L72.75 91.05 L74.80 89.69 L76.77 88.23 L78.65 86.67 L80.44 85.02 L82.14 83.28 L83.74 81.46 L85.24 79.57 L86.63 77.60 L87.91 75.57 L89.09 73.49 L90.14 71.35 L91.09 69.16 L91.91 66.93 L92.61 64.67 L93.19 62.39 L93.65 60.08 L93.99 57.76 L94.20 55.43 L94.29 53.10 L94.26 50.77 L94.11 48.46 L93.83 46.17 L97.82 45.82 L97.82 45.82 L97.40 43.34 L96.86 40.89 L96.19 38.48 L95.39 36.12 L94.48 33.81 L93.45 31.56 L92.30 29.37 L91.05 27.25 L89.69 25.20 L88.23 23.23 L86.67 21.35 L85.02 19.56 L83.28 17.86 L81.46 16.26 L79.57 14.76 L77.60 13.37 L75.57 12.09 L73.49 10.91 L71.35 9.86 L69.16 8.91 L66.93 8.09 L64.67 7.39 L62.39 6.81 L60.08 6.35 L57.76 6.01 L55.43 5.80 L53.10 5.71 L50.77 5.74 L48.46 5.89 L46.17 6.17 L45.82 2.18 Z"/>
    <path class="mt-eye" d="M14 54.5 C23 45 34 40.5 45 40.6 C56 40.8 66 43.6 75 45 C68 55 57 60.6 45.5 60.2 C34 59.8 23 57.6 14 54.5 Z"/>
    <circle class="mt-seeker" r="1.7"><animateMotion dur="14s" repeatCount="indefinite" rotate="auto" path="M45.82 2.18 L43.34 2.60 L40.89 3.14 L38.48 3.81 L36.12 4.61 L33.81 5.52 L31.56 6.55 L29.37 7.70 L27.25 8.95 L25.20 10.31 L23.23 11.77 L21.35 13.33 L19.56 14.98 L17.86 16.72 L16.26 18.54 L14.76 20.43 L13.37 22.40 L12.09 24.43 L10.91 26.51 L9.86 28.65 L8.91 30.84 L8.09 33.07 L7.39 35.33 L6.81 37.61 L6.35 39.92 L6.01 42.24 L5.80 44.57 L5.71 46.90 L5.74 49.23 L5.89 51.54 L6.17 53.83 L2.18 54.18 L2.18 54.18 L2.60 56.66 L3.14 59.11 L3.81 61.52 L4.61 63.88 L5.52 66.19 L6.55 68.44 L7.70 70.63 L8.95 72.75 L10.31 74.80 L11.77 76.77 L13.33 78.65 L14.98 80.44 L16.72 82.14 L18.54 83.74 L20.43 85.24 L22.40 86.63 L24.43 87.91 L26.51 89.09 L28.65 90.14 L30.84 91.09 L33.07 91.91 L35.33 92.61 L37.61 93.19 L39.92 93.65 L42.24 93.99 L44.57 94.20 L46.90 94.29 L49.23 94.26 L51.54 94.11 L53.83 93.83 L54.18 97.82 L54.18 97.82 L56.66 97.40 L59.11 96.86 L61.52 96.19 L63.88 95.39 L66.19 94.48 L68.44 93.45 L70.63 92.30 L72.75 91.05 L74.80 89.69 L76.77 88.23 L78.65 86.67 L80.44 85.02 L82.14 83.28 L83.74 81.46 L85.24 79.57 L86.63 77.60 L87.91 75.57 L89.09 73.49 L90.14 71.35 L91.09 69.16 L91.91 66.93 L92.61 64.67 L93.19 62.39 L93.65 60.08 L93.99 57.76 L94.20 55.43 L94.29 53.10 L94.26 50.77 L94.11 48.46 L93.83 46.17 L97.82 45.82 L97.82 45.82 L97.40 43.34 L96.86 40.89 L96.19 38.48 L95.39 36.12 L94.48 33.81 L93.45 31.56 L92.30 29.37 L91.05 27.25 L89.69 25.20 L88.23 23.23 L86.67 21.35 L85.02 19.56 L83.28 17.86 L81.46 16.26 L79.57 14.76 L77.60 13.37 L75.57 12.09 L73.49 10.91 L71.35 9.86 L69.16 8.91 L66.93 8.09 L64.67 7.39 L62.39 6.81 L60.08 6.35 L57.76 6.01 L55.43 5.80 L53.10 5.71 L50.77 5.74 L48.46 5.89 L46.17 6.17 L45.82 2.18 Z"/></circle>
  </svg>
  <div class="menu-inner">
    <nav class="menu-links" aria-label="Main">
      <a href="ai-products.html" class="ml${is('products')}">AI Products</a>
      <a href="ai-services.html" class="ml${is('services')}">AI Services</a>
      <a href="robotics-education.html" class="ml${is('robotics')}">Robotics</a>
      <a href="about.html" class="ml${is('company')}">Company</a>
      <a href="blog.html" class="ml${is('blog')}">Blog</a>
      <span class="ml-ind" aria-hidden="true"></span>
    </nav>
    <div class="menu-foot">
      <p class="menu-tag">Find your <i class="serif">genius.</i></p>
      <a href="contact.html" class="btn btn-red menu-cta"><span>Let’s talk</span><i class="btn-arrow">→</i></a>
    </div>
  </div>
</div>

<div class="cursor" id="cursor"><span class="cursor-label" id="cursorLabel"></span></div>`;

const footer = `
<footer class="footer" id="footer">
  <div class="foot-top">
    <div class="foot-brand">
      <span class="logo logo-lg"><span class="logo-mark"></span><span class="logo-word"></span></span>
      <p>From the Yoruba <em>Awari</em>, to seek and find. Building AI for Africa from Lagos.</p>
    </div>
    <div class="foot-col"><h5>What we do</h5><a href="ai-products.html">AI Products</a><a href="ai-services.html">AI Services</a><a href="robotics-education.html">Robotics Education</a></div>
    <div class="foot-col"><h5>Company</h5><a href="about.html">About</a><a href="about.html#impact">Social Impact</a><a href="about.html#careers">Careers</a></div>
    <div class="foot-col"><h5>Resources</h5><a href="blog.html">Blog</a><a href="contact.html">Contact us</a><a href="#">Privacy Policy</a></div>
    <div class="foot-col"><h5>Address</h5><p>1 Muba Abiru Street, Ebute, Ikorodu, Lagos</p></div>
  </div>
  <div class="foot-scene">
    <canvas id="ridges"></canvas>
    <svg class="seeker" id="seeker" viewBox="0 0 40 90" aria-hidden="true"><circle cx="20" cy="9" r="7"/><path d="M12 20 Q20 16 28 20 L30 52 L24 52 L23 88 L17 88 L16 52 L10 52 Z"/></svg>
    <div class="foot-big" aria-hidden="true">find your genius</div>
  </div>
  <div class="foot-legal">
    <span>© 2026 Awarri. All rights reserved.</span>
    <span class="mono">Made in Lagos with native intelligence</span>
    <a href="#" data-top>Back to top ↑</a>
  </div>
</footer>`;

const join = `
<section class="join" id="join">
  <div class="join-inner">
    <div class="join-copy">
      <h2 class="join-title"><span class="line"><span class="word">Find</span> <span class="word">what</span> <span class="word">you</span> <span class="word serif">seek.</span></span></h2>
      <p class="lead">Awarri is a call to everyone who believes in Africa’s potential to lead in AI and robotics. Together, we turn curiosity into solutions, ideas into impact and dreams into reality.</p>
    </div>
    <form class="news" data-demo>
      <label class="mono" for="join-email">Stay ahead with Awarri: project updates, beta access and AI insights</label>
      <div class="news-row"><input id="join-email" type="email" placeholder="you@domain.com" autocomplete="email" required><button class="btn btn-red magnetic" type="submit"><span>Join the movement</span><i class="btn-arrow">→</i></button></div>
      <span class="news-ok mono">✓ You’re in. Welcome, seeker.</span>
      <small>We respect your privacy.</small>
    </form>
  </div>
</section>`;

document.body.insertAdjacentHTML('afterbegin', header);
const mainEl = document.querySelector('main');
if (mainEl && !document.getElementById('join')) mainEl.insertAdjacentHTML('beforeend', join);
const fslot = document.getElementById('site-footer');
fslot ? fslot.outerHTML = footer : document.body.insertAdjacentHTML('beforeend', footer);

/* ---------- theme ---------- */
const root = document.documentElement;
const setTheme = t => {
  root.dataset.theme = t; localStorage.setItem('awarri-theme', t);
  document.dispatchEvent(new CustomEvent('themechange', { detail: t }));
};
document.querySelectorAll('[data-theme-toggle]').forEach(b => b.addEventListener('click', () => {
  root.classList.add('theme-anim');
  setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  setTimeout(() => root.classList.remove('theme-anim'), 600);
}));

/* ---------- nav: compact on scroll, sliding indicator, mega menus ---------- */
const nav = document.getElementById('nav'), ind = document.getElementById('navInd'), links = document.getElementById('navLinks');
const mega = document.getElementById('mega');
/* Joins into one capsule once you scroll. While you read it steps out of the way;
   it comes back when you scroll up, reach for the top of the screen, or arrive at the footer. */
let lastY = scrollY, nearTop = false, atFoot = false;
const setNav = () => {
  const y = scrollY, dy = y - lastY;
  nav.classList.toggle('compact', y > 60);
  const busy = nav.classList.contains('mega-open') || document.body.classList.contains('menu-open');
  if (y < innerHeight * 0.5 || atFoot || nearTop || busy) nav.classList.remove('hide');
  else if (dy > 6) nav.classList.add('hide');
  else if (dy < -10) nav.classList.remove('hide');
  if (Math.abs(dy) > 6) lastY = y;
};
addEventListener('scroll', setNav, { passive: true }); setNav();
addEventListener('mousemove', e => { const t = e.clientY < 90; if (t !== nearTop) { nearTop = t; setNav(); } }, { passive: true });
const footEl = document.querySelector('.site-foot, footer');
if (footEl) new IntersectionObserver(es => { atFoot = es[0].isIntersecting; setNav(); }, { rootMargin: '0px 0px -25% 0px' }).observe(footEl);
nav.addEventListener('focusin', () => nav.classList.remove('hide'));

let indX = null; /* a short red line: it stretches like elastic as it travels, then settles short */
const stretch = el => { el.classList.remove('go'); void el.offsetWidth; el.classList.add('go'); };
const moveInd = el => {
  if (!el) { ind.style.opacity = 0; return; }
  const r = el.getBoundingClientRect(), p = links.getBoundingClientRect();
  const x = r.left - p.left + r.width / 2 - ind.offsetWidth / 2;
  if (indX !== null && Math.abs(x - indX) > 1) stretch(ind); indX = x;
  ind.style.opacity = 1; ind.style.transform = `translateX(${x}px)`;
};
const active = () => links.querySelector('.nl.is-active');
let closeT;
links.querySelectorAll('.nl-item').forEach(item => {
  item.addEventListener('mouseenter', () => {
    clearTimeout(closeT); moveInd(item.querySelector('.nl'));
    links.querySelectorAll('.nl').forEach(n => n.classList.remove('hot')); item.querySelector('.nl').classList.add('hot');
    const m = item.dataset.mega;
    if (m) { nav.classList.add('mega-open'); mega.dataset.show = m; } else closeMega();
  });
});
const closeMega = () => { nav.classList.remove('mega-open'); mega.dataset.show = ''; };
nav.addEventListener('mouseleave', () => { closeT = setTimeout(() => { closeMega(); links.querySelectorAll('.nl').forEach(n => n.classList.remove('hot')); moveInd(active()); }, 160); });
mega.addEventListener('mouseenter', () => clearTimeout(closeT));
addEventListener('load', () => moveInd(active())); addEventListener('resize', () => moveInd(active()));
setTimeout(() => moveInd(active()), 300);

/* ---------- page veil: pages open the way the menu closes (a dawn circle shrinking into the menu corner)
   and leave the way it opens (the circle growing out from where you clicked) ---------- */
(() => {
  const html = document.documentElement;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { html.classList.add('veil-off'); return; }
  const firstLoad = document.getElementById('loader') && !sessionStorage.getItem('awarri-loaded');
  if (firstLoad) html.classList.add('veil-off');            // the home loader does this job on a first visit
  else requestAnimationFrame(() => requestAnimationFrame(() => html.classList.add('veil-in')));
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/(\.html|\/)$/.test(url.pathname)) return;
    if (url.pathname === location.pathname && url.hash) return;  // in-page jumps stay smooth scrolls
    e.preventDefault();
    html.style.setProperty('--vx', e.clientX ? e.clientX + 'px' : 'calc(100% - 60px)');
    html.style.setProperty('--vy', e.clientY ? e.clientY + 'px' : '38px');
    html.classList.remove('veil-off', 'veil-in'); html.classList.add('veil-out');
    setTimeout(() => { location.href = a.href; }, 650);
  });
  addEventListener('pageshow', e => { if (e.persisted) { html.classList.remove('veil-out'); html.classList.add('veil-in'); } });
})();

/* ---------- mobile / full menu ---------- */
const menu = document.getElementById('menu'), btn = document.getElementById('menuBtn');
btn.addEventListener('click', () => {
  const open = !menu.classList.contains('open');
  menu.classList.toggle('open', open); btn.classList.toggle('open', open); document.body.classList.toggle('menu-open', open);
  btn.setAttribute('aria-expanded', open); menu.setAttribute('aria-hidden', !open);
});
const closeMenu = () => { menu.classList.remove('open'); btn.classList.remove('open'); document.body.classList.remove('menu-open'); btn.setAttribute('aria-expanded', false); menu.setAttribute('aria-hidden', true); };
/* The wave is a voice line: it rests under the current page, follows your finger or pointer,
   and on a tap it travels to the chosen link and draws itself before the page changes. */
const mList = menu.querySelector('.menu-links'), mInd = menu.querySelector('.ml-ind');
const mCurrent = () => mList.querySelector('.ml.is-active');
let mY = null;
const placeWave = (a) => {
  if (!a) { mInd.style.opacity = 0; return; }
  const y = a.offsetTop + a.offsetHeight - 9;
  if (mY !== null && Math.abs(y - mY) > 1) stretch(mInd); mY = y;
  mInd.style.opacity = 1; mInd.style.transform = `translateY(${y}px)`;
  mList.querySelectorAll('.ml').forEach(x => x.classList.toggle('lit', x === a));
};
btn.addEventListener('click', () => { if (menu.classList.contains('open')) setTimeout(() => placeWave(mCurrent()), 350); });
mList.querySelectorAll('.ml').forEach(a => {
  a.addEventListener('pointerenter', () => placeWave(a));
  a.addEventListener('focus', () => placeWave(a));
  a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    if (a.classList.contains('is-active')) { closeMenu(); return; }
    placeWave(a); a.classList.add('picked'); mList.classList.add('leaving');
    setTimeout(() => { if (document.documentElement.classList.contains('veil-off') && !document.getElementById('loader')) document.documentElement.classList.remove('veil-off'); document.documentElement.style.setProperty('--vx', a.getBoundingClientRect().left + 20 + 'px'); document.documentElement.style.setProperty('--vy', a.getBoundingClientRect().top + 16 + 'px'); document.documentElement.classList.remove('veil-in'); document.documentElement.classList.add('veil-out'); setTimeout(() => { location.href = a.href; }, 600); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 320);
  });
});
mList.addEventListener('pointerleave', () => { if (!mList.classList.contains('leaving')) placeWave(mCurrent()); });
addEventListener('resize', () => { if (menu.classList.contains('open')) placeWave(mList.querySelector('.ml.lit') || mCurrent(), false); });
addEventListener('pageshow', () => { mList.classList.remove('leaving'); mList.querySelectorAll('.picked').forEach(x => x.classList.remove('picked')); });
menu.querySelectorAll('a:not(.ml)').forEach(a => a.addEventListener('click', closeMenu));
document.querySelectorAll('[data-top]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); window.__lenis ? window.__lenis.scrollTo(0, { duration: 2 }) : scrollTo({ top: 0, behavior: 'smooth' }); }));
})();

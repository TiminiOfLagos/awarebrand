/* ============================================================
   AWARRI · motion layer (all pages)
   ============================================================ */
(() => {
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const RED = '#EC233F';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const hasGSAP = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
const mouse = { x: innerWidth / 2, y: innerHeight / 2, nx: 0, ny: 0 };
addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.nx = e.clientX / innerWidth - .5; mouse.ny = e.clientY / innerHeight - .5; });

/* theme-aware colours for canvases */
const T = {};
const readTheme = () => { const s = getComputedStyle(document.documentElement); T.fg = s.getPropertyValue('--fg-rgb').trim(); T.bg2 = s.getPropertyValue('--bg-2').trim(); T.fgHex = s.getPropertyValue('--fg').trim(); };
readTheme(); document.addEventListener('themechange', () => requestAnimationFrame(readTheme));

function fitCanvas(c) {
  const r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
  c.width = Math.max(1, r.width * d); c.height = Math.max(1, r.height * d);
  const ctx = c.getContext('2d'); ctx.setTransform(d, 0, 0, d, 0, 0);
  return { ctx, w: r.width, h: r.height };
}
const seen = new Map();
const vio = new IntersectionObserver(es => es.forEach(e => seen.set(e.target, e.isIntersecting)), { rootMargin: '150px' });
const watch = el => { if (el) { seen.set(el, true); vio.observe(el); } };
const visible = el => seen.get(el) !== false;

/* ---------- smooth scroll ---------- */
let lenis = null;
if (hasGSAP) {
  gsap.registerPlugin(ScrollTrigger);
  if (typeof Lenis !== 'undefined' && !reduce) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
}
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href'); if (id.length < 2) return;
  const t = $(id); if (!t) return; e.preventDefault();
  lenis ? lenis.scrollTo(t, { offset: -20, duration: 1.6 }) : t.scrollIntoView({ behavior: 'smooth' });
}));
// arriving on another page with a #hash
if (location.hash && lenis) addEventListener('load', () => { const t = $(location.hash); t && setTimeout(() => lenis.scrollTo(t, { offset: -20, immediate: true }), 50); });

/* ---------- intro ---------- */
function intro() {
  if (!hasGSAP) { $$('.reveal-up').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; }); return; }
  const tl = gsap.timeline();
  tl.from('.hero-title .word, .page-title .word', { yPercent: 115, rotate: 4, duration: 1.2, stagger: .07, ease: 'expo.out' })
    .to('.reveal-up', { opacity: 1, y: 0, duration: 1, stagger: .07, ease: 'expo.out' }, '-=.85')
    .from('#nav', { y: -30, opacity: 0, duration: .9, ease: 'expo.out', clearProps: 'all' }, '<');
}
(function loader() {
  const el = $('#loader');
  if (!el) return intro();
  if (!hasGSAP || reduce || sessionStorage.getItem('awarri-loaded')) { el.remove(); return intro(); }
  sessionStorage.setItem('awarri-loaded', 1);
  lenis && lenis.stop();
  /* hold on the spinning mark and "Find your genius", then close like the menu: a circle shrinking into the menu corner */
  const ox = innerWidth - 60, oy = 38, r = Math.hypot(innerWidth, innerHeight) + 40;
  gsap.timeline({ delay: 1.6 })
    .to(['.loader-mark', '.loader-word'], { opacity: 0, y: -12, duration: .4, ease: 'power2.in', stagger: .05 })
    .fromTo(el, { clipPath: `circle(${r}px at ${ox}px ${oy}px)` }, { clipPath: `circle(0px at ${ox}px ${oy}px)`, duration: .9, ease: 'expo.inOut', onStart: intro }, '-=.1')
    .add(() => { el.remove(); lenis && lenis.start(); });
})();

/* ---------- cursor ---------- */
if (fine && $('#cursor')) {
  const c = $('#cursor'), lab = $('#cursorLabel'); let cx = mouse.x, cy = mouse.y;
  (function loop() { cx += (mouse.x - cx) * .2; cy += (mouse.y - cy) * .2; c.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
  document.addEventListener('mouseover', e => {
    const lbl = e.target.closest('[data-cursor]'), link = e.target.closest('a,button,.svc,input,textarea,select,label');
    c.classList.toggle('is-link', !!link);
    c.classList.toggle('is-label', !!lbl && !link);
    if (lbl) lab.textContent = lbl.dataset.cursor;
  });
} else { $('#cursor')?.remove(); }

/* ---------- magnetic buttons ---------- */
if (fine) $$('.magnetic').forEach(b => {
  b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
  b.addEventListener('mouseleave', () => { b.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1)'; b.style.transform = ''; setTimeout(() => b.style.transition = '', 600); });
});

/* ---------- lazy images ---------- */
const lazyIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.src = e.target.dataset.src; lazyIO.unobserve(e.target); } }), { rootMargin: '900px' });
$$('img.lazy').forEach(i => lazyIO.observe(i));

/* ============================================================
   HERO: Africa in 3D data points. Voice arcs fly out from Lagos.
   ============================================================ */
(function africa() {
  const c = $('#africa'); if (!c) return; const hero = c.parentElement; watch(hero);
  let ctx, W, H, pts = [], ripples = [], box = {}, rx = 0, ry = 0;
  const geo = (lon, lat) => ({ u: .08 + (lon + 17.5) / 68.9 * .82, v: .07 + (37.3 - lat) / 72.1 * .87 });
  const LAGOS = geo(3.38, 6.52);
  const CITIES = [['Accra', -0.19, 5.6], ['Dakar', -17.44, 14.69], ['Cairo', 31.24, 30.04], ['Addis Ababa', 38.75, 9.03], ['Nairobi', 36.82, -1.29], ['Kinshasa', 15.27, -4.32], ['Johannesburg', 28.05, -26.2]].map(([n, lo, la]) => ({ n, ...geo(lo, la), t: Math.random() }));
  const img = new Image(); img.src = 'assets/site/africa.png';
  function build() {
    ({ ctx, w: W, h: H } = fitCanvas(c));
    // phones keep the original layout (map up top, text at the foot of the screen);
    // tablets stack the text right under the map so the two never drift apart
    const tablet = W >= 600 && (W < 900 || innerHeight > W * 1.15);
    const mobile = W < 900 || tablet;
    // where the continent actually sits inside the image (it has transparent margins)
    if (!build.bounds) {
      const k = 200, t = document.createElement('canvas'); t.width = t.height = k;
      const tc = t.getContext('2d', { willReadFrequently: true }); tc.drawImage(img, 0, 0, k, k);
      const td = tc.getImageData(0, 0, k, k).data; let x0 = k, x1 = 0, y0 = k, y1 = 0;
      for (let y = 0; y < k; y++) for (let x = 0; x < k; x++) { const i = (y * k + x) * 4; if (td[i + 3] > 40 && td[i] < 200) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }
      build.bounds = { x0: x0 / k, x1: (x1 + 1) / k, y0: y0 / k, y1: (y1 + 1) / k };
    }
    const B = build.bounds, bw = B.x1 - B.x0, bh = B.y1 - B.y0, top = mobile ? 80 : 84;
    // desktop: the continent fills the right half, top to bottom, close to the edge
    const size = tablet ? Math.min(W * .92 / bw, (innerHeight * .44) / bh) : mobile ? Math.min(W * 1.05 / bw, (H * .5) / bh) : Math.min((H - top - 20) * .96 / bh, W * .58 / bw);
    const ox = mobile ? W - B.x1 * size + W * .06 : W - W * .025 - B.x1 * size;
    const oy = mobile ? top - B.y0 * size : top + ((H - top) - bh * size) / 2 - B.y0 * size;
    box = { ox, oy, size, cx: ox + size / 2, cy: oy + size / 2 };
    // stacked: the text starts right under the map, whatever the screen height
    hero.classList.toggle('hero-stack', tablet);
    if (tablet) hero.style.setProperty('--map-b', Math.round(top + bh * size) + 'px');
    requestAnimationFrame(() => { if (Math.abs(c.clientHeight - H) > 2) build(); });
    const gap = mobile ? 7 : 9, n = Math.floor(size / gap);
    const off = document.createElement('canvas'); off.width = off.height = n;
    const o = off.getContext('2d', { willReadFrequently: true }); o.drawImage(img, 0, 0, n, n);
    const d = o.getImageData(0, 0, n, n).data; pts = [];
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const i = (y * n + x) * 4;
      if (d[i + 3] > 40 && d[i] < 200) { const hx = ox + x * gap, hy = oy + y * gap; pts.push({ hx, hy, x: hx, y: hy, vx: 0, vy: 0, s: Math.random() }); }
    }
  }
  const P = (u, v) => ({ x: box.ox + u * box.size, y: box.oy + v * box.size });
  function project(x, y, z) {
    const X = x - box.cx, Y = y - box.cy, cY = Math.cos(ry), sY = Math.sin(ry), cX = Math.cos(rx), sX = Math.sin(rx);
    const x1 = X * cY - z * sY, z1 = X * sY + z * cY, y1 = Y * cX - z1 * sX, z2 = Y * sX + z1 * cX, s = 900 / (900 + z2);
    return { x: box.cx + x1 * s, y: box.cy + y1 * s, s };
  }
  img.onload = () => { build(); addEventListener('resize', build); requestAnimationFrame(draw); };
  setInterval(() => ripples.push({ t: performance.now() }), 2200);
  hero.addEventListener('click', e => { if (!e.target.closest('a,button')) ripples.push({ t: performance.now() }); });
  function draw(now) {
    requestAnimationFrame(draw);
    if (!visible(hero)) return;
    const r = c.getBoundingClientRect(), over = mouse.y > r.top && mouse.y < r.bottom;
    const tY = over && fine ? mouse.nx * .55 : Math.sin(now * .0003) * .22, tX = over && fine ? -mouse.ny * .4 + .12 : .18 + Math.sin(now * .0004) * .06;
    ry += (tY - ry) * .05; rx += (tX - rx) * .05;
    ctx.clearRect(0, 0, W, H);
    const L = P(LAGOS.u, LAGOS.v), mx = mouse.x - r.left, my = mouse.y - r.top;
    ripples = ripples.filter(p => now - p.t < 3400);
    for (const p of pts) {
      const ldx = p.hx - L.x, ldy = p.hy - L.y, ld = Math.hypot(ldx, ldy) || 1;
      let z = Math.sin(ld * .025 - now * .0018) * 7, heat = 0;
      for (const rp of ripples) {
        const radius = (now - rp.t) * .3, band = Math.abs(ld - radius);
        if (band < 34) { const k = (1 - band / 34) * (1 - (now - rp.t) / 3400); z -= k * 70; heat = Math.max(heat, k); }
      }
      const pr = project(p.hx, p.hy, z);
      let ax = 0, ay = 0; const dx = p.x - mx, dy = p.y - my, dist = Math.hypot(dx, dy);
      if (dist < 110 && fine) { const f = (1 - dist / 110) * 3; ax += dx / dist * f; ay += dy / dist * f; heat = Math.max(heat, (1 - dist / 110) * .9); }
      p.vx = (p.vx + ax + (pr.x - p.x) * .09) * .8; p.vy = (p.vy + ay + (pr.y - p.y) * .09) * .8;
      p.x += p.vx; p.y += p.vy;
      const tw = .6 + Math.sin(now * .0015 + p.s * 20) * .15;
      ctx.fillStyle = heat > .08 ? `rgba(236,35,63,${.35 + heat * .65})` : `rgba(${T.fg},${(.2 * tw + .1) * pr.s})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, (1.5 + heat * 2.2) * pr.s, 0, 6.283); ctx.fill();
    }
    // voice arcs from Lagos (lifted off the map in 3D)
    for (const city of CITIES) {
      const C = P(city.u, city.v); city.t = (city.t + .004) % 1.4;
      const len = Math.hypot(C.x - L.x, C.y - L.y), lift = Math.min(170, len * .55);
      ctx.beginPath(); ctx.strokeStyle = 'rgba(236,35,63,.35)'; ctx.lineWidth = 1;
      let head = null;
      for (let i = 0; i <= 40; i++) {
        const k = i / 40, pr = project(L.x + (C.x - L.x) * k, L.y + (C.y - L.y) * k, -Math.sin(Math.PI * k) * lift);
        i ? ctx.lineTo(pr.x, pr.y) : ctx.moveTo(pr.x, pr.y);
        if (Math.abs(k - Math.min(1, city.t)) < .013) head = pr;
      }
      ctx.stroke();
      if (head && city.t < 1) { ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(head.x, head.y, 3.2, 0, 6.283); ctx.fill(); }
      const cp = project(C.x, C.y, 0);
      ctx.fillStyle = `rgba(${T.fg},.85)`; ctx.beginPath(); ctx.arc(cp.x, cp.y, 2.6, 0, 6.283); ctx.fill();
      if (city.t > 1 && city.t < 1.3) { ctx.strokeStyle = `rgba(236,35,63,${1.3 - city.t})`; ctx.beginPath(); ctx.arc(cp.x, cp.y, 4 + (city.t - 1) * 40, 0, 6.283); ctx.stroke(); }
    }
    const lp = project(L.x, L.y, 0), pulse = now % 2200 / 2200;
    ctx.strokeStyle = `rgba(236,35,63,${1 - pulse})`; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(lp.x, lp.y, 6 + pulse * 30, 0, 6.283); ctx.stroke();
    ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(lp.x, lp.y, 5.5, 0, 6.283); ctx.fill();
    ctx.font = '500 11px "JetBrains Mono", monospace'; ctx.fillStyle = `rgb(${T.fg})`;
    if (W > 700) ctx.fillText('LAGOS · 6.52°N 3.37°E', lp.x + 14, lp.y + 4);
  }
})();

/* ---------- inner-page hero dot field ---------- */
$$('.dotfield').forEach(c => {
  const host = c.parentElement; watch(host); let ctx, w, h, dots = [];
  const build = () => { ({ ctx, w, h } = fitCanvas(c)); dots = []; const g = 28; for (let y = g / 2; y < h; y += g) for (let x = g / 2; x < w; x += g) dots.push({ x, y }); };
  build(); addEventListener('resize', build);
  (function loop(t) {
    requestAnimationFrame(loop); if (!visible(host)) return;
    ctx.clearRect(0, 0, w, h); const r = c.getBoundingClientRect(), mx = mouse.x - r.left, my = mouse.y - r.top;
    const ox = w * .78, oy = h * .38;
    for (const d of dots) {
      const dm = Math.hypot(d.x - mx, d.y - my), dc = Math.hypot(d.x - ox, d.y - oy);
      const wave = Math.max(0, Math.sin(dc * .03 - t * .0025)) * Math.max(0, 1 - dc / (w * .6));
      const near = Math.max(0, 1 - dm / 160);
      const a = .07 + wave * .25 + near * .6;
      ctx.fillStyle = near > .15 || wave > .85 ? `rgba(236,35,63,${a})` : `rgba(${T.fg},${a})`;
      ctx.beginPath(); ctx.arc(d.x - (mx - d.x) * near * .12, d.y - (my - d.y) * near * .12, 1.2 + near * 2 + wave * .8, 0, 6.283); ctx.fill();
    }
  })(0);
});

/* ---------- waveform helper ---------- */
function waveBars(canvas, color, opts = {}) {
  let { ctx, w, h } = fitCanvas(canvas); const bars = opts.bars || 48; let energy = 1;
  addEventListener('resize', () => ({ ctx, w, h } = fitCanvas(canvas)));
  watch(canvas);
  (function loop(t) {
    requestAnimationFrame(loop); if (!visible(canvas)) return;
    ctx.clearRect(0, 0, w, h); energy += ((opts.target ? opts.target() : 1) - energy) * .08;
    const bw = w / bars;
    for (let i = 0; i < bars; i++) {
      const env = Math.sin(Math.PI * (i + .5) / bars);
      const v = (Math.sin(i * .5 + t * .006) * Math.sin(i * .17 - t * .0031) + Math.sin(i * 1.3 + t * .011) * .4);
      const bh = Math.max(2, Math.abs(v) * h * .9 * env * energy);
      ctx.fillStyle = typeof color === 'function' ? color() : color; ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(i * bw + bw * .25, (h - bh) / 2, bw * .5, bh, bw * .25) : ctx.rect(i * bw + bw * .25, (h - bh) / 2, bw * .5, bh);
      ctx.fill();
    }
  })(0);
}

/* ---------- text scramble ---------- */
function scramble(el, to, dur = 900) {
  const chars = 'ẸỌṢỤỊƊƘƁÁÀÉÈÍÓÚŃabcdefghijklmnoprstuvwyz';
  const len = Math.max(el.textContent.length, to.length), start = performance.now();
  (function step(now) {
    const p = Math.min(1, (now - start) / dur); let out = '';
    for (let k = 0; k < len; k++) out += k / len < p ? (to[k] || '') : (to[k] === ' ' ? ' ' : chars[Math.floor(Math.random() * chars.length)]);
    el.textContent = out; if (p < 1) requestAnimationFrame(step); else el.textContent = to;
  })(start);
}

/* ---------- marquee ---------- */
(function marquee() {
  $$('.marquee-track').forEach(tr => {
    const dir = +(tr.dataset.dir || -1);
    tr.innerHTML += tr.innerHTML; let x = 0, vel = 0, last = scrollY;
    (function loop() {
      const y = lenis ? lenis.scroll : scrollY; vel += ((y - last) * .5 - vel) * .1; last = y;
      const half = tr.scrollWidth / 2;
      x += (1.1 + Math.abs(vel) * .35) * dir;
      if (-x > half) x += half; if (x > 0) x -= half;
      tr.style.transform = 'translateX(' + x + 'px) skewX(' + Math.max(-12, Math.min(12, vel * .4 * dir)) + 'deg)';
      requestAnimationFrame(loop);
    })();
  });
})();

/* ---------- manifesto ---------- */
(function manifesto() {
  const p = $('#manifestoText'); if (!p) return;
  [...p.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) frag.append(t); else { const s = document.createElement('span'); s.className = 'w'; s.textContent = t; frag.append(s); } });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) n.classList.add('w');
  });
  const words = $$('.w', p);
  if (!hasGSAP) return words.forEach(w => w.classList.add('on'));
  ScrollTrigger.create({ trigger: p, start: 'top 80%', end: 'bottom 45%', scrub: true,
    onUpdate: s => { const n = Math.round(s.progress * words.length); words.forEach((w, i) => w.classList.toggle('on', i < n)); } });
})();

/* ---------- the eye ---------- */
$$('.manifesto-eye').forEach(e => {
  const iris = $('.eye-iris', e), ball = $('.eye-ball', e);
  (function loop() {
    const r = e.getBoundingClientRect(), dx = mouse.x - (r.left + r.width / 2), dy = mouse.y - (r.top + r.height / 2), a = Math.atan2(dy, dx), d = Math.min(1, Math.hypot(dx, dy) / 400);
    iris.style.transform = `translate(${Math.cos(a) * d * r.width * .22}px,${Math.sin(a) * d * r.height * .1}px)`;
    requestAnimationFrame(loop);
  })();
  setInterval(() => { ball.classList.remove('blink'); void ball.offsetWidth; ball.classList.add('blink'); }, 4200);
});

/* ============================================================
   PRODUCTS REEL: pinned, snaps to each card, tabs + arrows
   ============================================================ */
(function reel() {
  const sec = $('#products'); if (!sec) return;
  const track = $('#productsTrack'), cards = $$('.pcard', track), n = cards.length;
  const prev = $('#reelPrev'), next = $('#reelNext'), count = $('#reelCount'), fill = $('#reelFill'), name = $('#reelName');
  const NAMES = ['Awarri Studio', 'Multilingual Assistant', 'N-ATLAS', 'Data Platforms'];
  // whole card opens its product page (buttons inside keep their own links)
  cards.forEach(c => c.addEventListener('click', e => { if (!e.target.closest('a,button') && c.dataset.href) location.href = c.dataset.href; }));
  if (!hasGSAP) return;
  let st = null, idx = 0, busy = false;
  const snapStep = v => busy ? v : Math.round(v * (n - 1)) / (n - 1);
  const goTo = i => {
    i = Math.max(0, Math.min(n - 1, i)); if (!st) return;
    const y = st.start + (st.end - st.start) * (i / (n - 1));
    busy = true; idx = i;
    const done = () => setTimeout(() => { busy = false; }, 250);
    lenis ? lenis.scrollTo(y, { duration: 1.1, onComplete: done }) : (scrollTo({ top: y, behavior: 'smooth' }), setTimeout(done, 1000));
  };
  prev && prev.addEventListener('click', () => goTo(idx - 1));
  next && next.addEventListener('click', () => goTo(idx + 1));
  addEventListener('keydown', e => { if (!st || !st.isActive) return; if (e.key === 'ArrowRight') { e.preventDefault(); goTo(idx + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(idx - 1); } });
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    const dist = () => track.scrollWidth - innerWidth;
    const tween = gsap.to(track, { x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist() * 1.1, pin: '#productsPin', scrub: .8, invalidateOnRefresh: true,
        snap: { snapTo: snapStep, directional: false, duration: { min: .35, max: .9 }, delay: .12, ease: 'power3.inOut' },
        onUpdate: s => {
          const f = s.progress * (n - 1); if (!busy) idx = Math.round(f);
          if (fill) fill.style.transform = `scaleX(${s.progress})`; if (name) name.textContent = NAMES[idx] || '';
          if (count) count.innerHTML = `<b>0${idx + 1}</b> / 0${n}`;
          if (prev) prev.disabled = idx === 0; if (next) next.disabled = idx === n - 1;
        } } });
    st = tween.scrollTrigger;
    return () => { st = null; };
  });
})();
$$('.split').forEach(h => hasGSAP && gsap.from(h, { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));

/* ============================================================
   LIVE PRODUCT MOCK-UPS
   ============================================================ */
const sleep = ms => new Promise(r => setTimeout(r, ms));
const whenVisible = el => new Promise(r => { const chk = () => visible(el) ? r() : setTimeout(chk, 400); chk(); });

/* Studio: type a script, generate the voice in another language */
$$('.m-studio').forEach(async el => {
  watch(el);
  const script = $('.m-script', el), out = $('.m-out', el), gen = $('.m-gen', el), pair = $('.m-pair b', el), wave = $('.m-wave', el);
  let energy = .15; waveBars(wave, RED, { bars: 36, target: () => energy });
  const LINES = [['Good morning, Lagos!', 'Yorùbá', 'Ẹ káàárọ̀, Èkó!'], ['Good morning, Lagos!', 'Hausa', 'Ina kwana, Lagos!'], ['Good morning, Lagos!', 'Igbo', 'Ụtụtụ ọma, Lagos!'], ['Good morning, Lagos!', 'Pidgin', 'Good morning o, Lagos!']];
  let i = 0;
  while (true) {
    await whenVisible(el);
    const [src, lang, dst] = LINES[i++ % LINES.length];
    pair.textContent = '→ ' + lang; out.textContent = ''; energy = .15;
    script.innerHTML = '<span class="caret"></span>';
    for (let k = 1; k <= src.length; k++) { script.innerHTML = src.slice(0, k) + '<span class="caret"></span>'; await sleep(45); }
    await sleep(400); gen.classList.add('press'); await sleep(180); gen.classList.remove('press');
    out.textContent = '·'; scramble(out, dst, 800); energy = 1.1;
    await sleep(2600); energy = .15; await sleep(900);
  }
});

/* Assistant: voice orb + conversation */
$$('.m-phone').forEach(async el => {
  watch(el);
  const chat = $('.m-chat', el), orb = $('.m-orb', el), hint = $('.m-hint', el);
  const CONVOS = [
    [['u', 'Pidgin', 'How you dey?'], ['a', 'Awarri', 'I dey kampe! Wetin I fit do for you today?']],
    [['u', 'Yorùbá', 'Báwo ni?'], ['a', 'Awarri', 'Dáadáa ni! Kí ni mo lè ṣe fún ọ?']],
    [['u', 'Hausa', 'Sannu!'], ['a', 'Awarri', 'Sannu da zuwa! Yaya zan taimake ka?']],
    [['u', 'Igbo', 'Ndewo!'], ['a', 'Awarri', 'Ndewo! Kedụ ka m ga-esi nyere gị aka?']]
  ];
  let i = 0;
  while (true) {
    await whenVisible(el);
    const convo = CONVOS[i++ % CONVOS.length]; chat.innerHTML = '';
    hint.textContent = 'Listening…'; orb.classList.add('listen'); await sleep(1200); orb.classList.remove('listen');
    for (const [who, lang, txt] of convo) {
      const b = document.createElement('div'); b.className = 'm-b ' + who; b.innerHTML = `<small>${lang}</small>${txt}`; chat.append(b);
      hint.textContent = who === 'u' ? 'Thinking…' : 'Tap to speak'; await sleep(1500);
    }
    await sleep(1800);
  }
});

/* Langeasy: record a sentence */
$$('.m-lang').forEach(el => {
  const wave = $('.m-wave', el), time = $('.m-time', el); let s = 0;
  waveBars(wave, RED, { bars: 30 });
  setInterval(() => { if (!visible(el)) return; s = (s + 1) % 9; time.textContent = `Recording · 00:0${s}`; }, 1000);
  watch(el);
});

/* RootLens: boxes find things in the frame */
$$('.m-lens').forEach(el => {
  const boxes = $$('.m-box', el), bar = $('.m-lens-bar b', el); let k = 0; watch(el);
  setInterval(() => {
    if (!visible(el)) return;
    if (k === boxes.length) { boxes.forEach(b => b.classList.remove('on')); k = 0; if (bar) bar.textContent = '0'; return; }
    boxes[k++].classList.add('on'); if (bar) bar.textContent = k;
  }, 700);
});

/* N-ATLAS token field */
$$('.tokens').forEach(c => {
  watch(c);
  const G = 'ẹọṣụịńɗƙɓáàéèíóúabdefgiklmnoprstuwyz'.split(''), HOT = ['ẹ', 'ọ', 'ṣ', 'ụ', 'ị', 'ɗ', 'ƙ', 'ɓ', 'ń', 'à'];
  let ctx, w, h, cells = [], links = [];
  const build = () => { ({ ctx, w, h } = fitCanvas(c)); cells = []; const s = 30; for (let y = s; y < h - 10; y += s) for (let x = s; x < w - 10; x += s) cells.push({ x, y, g: G[Math.random() * G.length | 0], hot: 0 }); };
  build(); addEventListener('resize', build);
  setInterval(() => { if (!cells.length || !visible(c)) return; const a = cells[Math.random() * cells.length | 0], b = cells[Math.random() * cells.length | 0]; a.hot = b.hot = 1; a.g = HOT[Math.random() * HOT.length | 0]; links.push({ a, b, t: 1 }); }, 260);
  (function loop() {
    requestAnimationFrame(loop); if (!visible(c)) return;
    ctx.clearRect(0, 0, w, h); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const r = c.getBoundingClientRect(), mx = mouse.x - r.left, my = mouse.y - r.top;
    links = links.filter(l => (l.t -= .012) > 0);
    for (const l of links) { ctx.strokeStyle = `rgba(236,35,63,${l.t * .7})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(l.a.x, l.a.y); ctx.quadraticCurveTo((l.a.x + l.b.x) / 2, Math.min(l.a.y, l.b.y) - 60, l.b.x, l.b.y); ctx.stroke(); }
    for (const k of cells) {
      if (Math.random() < .004) k.g = G[Math.random() * G.length | 0];
      const near = Math.max(0, 1 - Math.hypot(k.x - mx, k.y - my) / 90); if (near > .5) k.hot = Math.max(k.hot, near);
      k.hot *= .97;
      ctx.font = `${k.hot > .1 ? 600 : 400} ${14 + k.hot * 8}px "JetBrains Mono", monospace`;
      ctx.fillStyle = k.hot > .1 ? `rgba(236,35,63,${.4 + k.hot * .6})` : 'rgba(255,255,255,.18)';
      ctx.fillText(k.g, k.x, k.y);
    }
  })();
});

/* ---------- voice playground ---------- */
(function voice() {
  const phrase = $('#voicePhrase'), c = $('#voiceWave'); if (!c) return; watch(c);
  let { ctx, w, h } = fitCanvas(c); let amp = .3;
  addEventListener('resize', () => ({ ctx, w, h } = fitCanvas(c)));
  const btns = $$('#voiceLangs button'); let user = false;
  btns.forEach(b => b.addEventListener('click', e => {
    if (e.isTrusted) user = true;
    btns.forEach(x => x.classList.remove('on')); b.classList.add('on'); scramble(phrase, b.dataset.t, 650); amp = 1.4;
  }));
  setInterval(() => { if (user || !visible(c)) return; const i = (btns.findIndex(x => x.classList.contains('on')) + 1) % btns.length; btns[i].click(); }, 3600);
  (function loop(t) {
    requestAnimationFrame(loop); if (!visible(c)) return;
    amp += (.32 - amp) * .02; ctx.clearRect(0, 0, w, h);
    for (let L = 0; L < 5; L++) {
      ctx.beginPath(); ctx.strokeStyle = `rgba(255,255,255,${.25 + L * .12})`; ctx.lineWidth = L === 4 ? 2 : 1;
      for (let x = 0; x <= w; x += 4) {
        const k = x / w, env = Math.sin(Math.PI * k) ** 2;
        const y = h / 2 + Math.sin(k * (8 + L * 3) + t * .002 * (1 + L * .3)) * Math.sin(k * 3 - t * .001) * h * .38 * env * amp * (1 - L * .12);
        x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.stroke();
    }
  })(0);
})();

/* ---------- format mini-visuals (services page) ---------- */
$$('.fmt canvas').forEach((c, i) => waveBars(c, () => i % 2 ? RED : `rgb(${T.fg})`, { bars: 24 + i * 6 }));
$$('.featured-art canvas').forEach(c => waveBars(c, 'rgba(255,255,255,.85)', { bars: 60 }));

/* ---------- services floating image ---------- */
(function services() {
  const f = $('#svcFloat'); if (!f || !fine) return;
  f.innerHTML = `
    <div class="sf sf-label"><img src="assets/site/labelling.png" alt="">
      <i class="sf-box" style="left:56%;top:38%;width:18%;height:28%"><span>image · fruit</span></i>
      <i class="sf-box" style="left:83%;top:53%;width:16%;height:33%"><span>image · fruit</span></i>
      <b class="sf-cap">Annotation in progress</b></div>
    <div class="sf sf-train"><div class="sf-head"><span>Training run</span><b>epoch 12</b></div>
      <svg viewBox="0 0 300 130" preserveAspectRatio="none"><path class="sf-grid" d="M0 32H300M0 65H300M0 98H300"/><path class="sf-loss" pathLength="1" d="M0 14 C40 58 70 78 110 90 S190 108 300 114"/><path class="sf-acc" pathLength="1" d="M0 122 C50 98 90 68 140 50 S230 28 300 22"/></svg>
      <div class="sf-legend"><span><i style="background:#EC233F"></i>loss</span><span><i style="background:#fff"></i>accuracy</span><span>eval: Yorùbá · Hausa · Igbo · Pidgin</span></div></div>
    <div class="sf sf-rlhf"><span class="sf-q mono">PROMPT · “Ṣé o lè ràn mí lọ́wọ́?”</span>
      <div class="sf-opt sf-win"><b>A</b>Bẹ́ẹ̀ni, kí ni o nílò?<em>✓</em></div>
      <div class="sf-opt"><b>B</b>Yes, what do you need?</div>
      <span class="sf-pick mono">Rater prefers A · replies in the user’s language</span></div>
    <div class="sf sf-plat"><img data-src="assets/site/langeasy-read.gif" alt=""><b class="sf-cap">Langeasy · read-aloud collection</b></div>`;
  let fx = 0, fy = 0;
  $$('.svc').forEach(s => {
    s.addEventListener('mouseenter', () => {
      const g = $('.sf-plat img', f);
      if (s.dataset.svc === 'platform' && !g.getAttribute('src')) g.src = g.dataset.src;
      f.dataset.show = s.dataset.svc; f.classList.add('on');
    });
    s.addEventListener('mouseleave', () => f.classList.remove('on'));
  });
  (function loop() { fx += (mouse.x + 30 - fx) * .14; fy += (mouse.y - 130 - fy) * .14; f.style.left = fx + 'px'; f.style.top = fy + 'px'; f.style.rotate = ((mouse.x - fx) * .04) + 'deg'; requestAnimationFrame(loop); })();
})();

/* ---------- principle cards: the seek & find eye looks at you ---------- */
$$('.value-eye .pupil').forEach(p => {
  const svg = p.ownerSVGElement;
  addEventListener('mousemove', e => {
    const r = svg.getBoundingClientRect(); if (!r.width) return;
    const a = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
    p.setAttribute('transform', `translate(${(Math.cos(a) * 7).toFixed(1)} ${(Math.sin(a) * 4).toFixed(1)})`);
  }, { passive: true });
});

/* ---------- company timeline: the rod draws as you scroll, milestones light up ---------- */
(function timeline() {
  const t = $('#tlTrack'); if (!t) return;
  const items = $$('.tl-item', t), rod = $('.tl-rod i', t), end = $('.tl-end', t);
  const run = () => {
    const r = t.getBoundingClientRect(), line = innerHeight * .64;
    const f = Math.max(0, Math.min(1, (line - r.top) / Math.max(1, r.height - 90)));
    rod.style.transform = 'scaleY(' + f + ')';
    items.forEach(it => { const n = $('.tl-node', it).getBoundingClientRect(); it.classList.toggle('lit', n.top + 9 < line); });
    if (end) end.classList.toggle('lit', end.getBoundingClientRect().top < line + 40);
  };
  addEventListener('scroll', run, { passive: true }); addEventListener('resize', run); run();
  if (lenis) lenis.on('scroll', run);
})();

/* ---------- services: modality visuals + one-open accordion ---------- */
$$('.mv-audio canvas').forEach(c => waveBars(c, () => getComputedStyle(document.documentElement).getPropertyValue('--fg').trim() || '#0B0B0B', { bars: 48 }));
$$('#howSteps details').forEach((d, i, all) => d.addEventListener('toggle', () => { if (d.open) all.forEach(o => { if (o !== d) o.open = false; }); }));

/* ---------- robotics pathway: line fills as the section scrolls past ---------- */
(function path() {
  const p = $('#path'); if (!p) return;
  const run = () => { const r = p.getBoundingClientRect(); const f = Math.max(0, Math.min(1, (innerHeight * .8 - r.top) / (r.height + innerHeight * .3)));
    p.style.setProperty('--f', f); $$('li', p).forEach((li, i, all) => li.classList.toggle('on', f >= (i + .5) / all.length - .05)); };
  addEventListener('scroll', run, { passive: true }); run(); if (lenis) lenis.on('scroll', run);
})();

/* ---------- videos: YouTube loads only on play; hosted films stream only on play ---------- */
$$('.yt').forEach(f => {
  const go = () => {
    if (f.classList.contains('on')) return;
    const id = f.dataset.yt, ifr = document.createElement('iframe');
    ifr.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
    ifr.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; ifr.allowFullscreen = true;
    ifr.title = ($('figcaption b', f) || {}).textContent || 'Video';
    f.classList.add('on'); f.insertBefore(ifr, f.firstChild);
  };
  $('.yt-play', f).addEventListener('click', go);
});
$$('.film').forEach(f => {
  const v = $('video', f), b = $('.yt-play', f);
  b.addEventListener('click', () => { if (!v.src) v.src = v.dataset.src; f.classList.add('on'); v.controls = true; v.play(); });
});
$$('video[data-autoplay]').forEach(v => {
  new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause(); }), { threshold: .25 }).observe(v);
});

/* ---------- Foundations: the first card settles back as the next one slides over it ---------- */
(function foundations() {
  const cards = $$('.fcard'); if (cards.length < 2 || !hasGSAP) return;
  gsap.matchMedia().add('(min-width: 901px) and (min-height: 640px)', () => {
    cards.slice(0, -1).forEach((c, i) => {
      gsap.to(c, { scale: .94, opacity: .55, ease: 'none', transformOrigin: '50% 0%',
        scrollTrigger: { trigger: cards[i + 1], start: 'top 62%', end: 'top 20%', scrub: true } });
    });
  });
})();

/* ---------- Product index: built from every [data-product] section. It stays two rows tall:
   products 5+ continue sideways in pairs, with a "more" arrow, so the hero never grows ---------- */
function buildProductIndex() {
  const nav = $('#prodIndex'); if (!nav) return;
  const items = $$('[data-product]');
  if (items.length) nav.innerHTML = items.map(el => `<a href="#${el.id}"><b>${el.dataset.product}</b><span>${el.dataset.role || ''}</span></a>`).join('');
  const more = $('#prodMore'), wrap = nav.parentElement;
  const sync = () => {
    const over = nav.scrollWidth > nav.clientWidth + 2;
    more.hidden = !over; wrap.classList.toggle('overflows', over);
    wrap.classList.toggle('at-end', nav.scrollLeft + nav.clientWidth >= nav.scrollWidth - 2);
  };
  more.onclick = () => {
    const to = wrap.classList.contains('at-end') ? 0 : Math.min(nav.scrollLeft + nav.clientWidth, nav.scrollWidth - nav.clientWidth);
    if (!hasGSAP) { nav.scrollLeft = to; return; }
    nav.style.scrollSnapType = 'none';
    gsap.to(nav, { scrollLeft: to, duration: .8, ease: 'power3.inOut', overwrite: true, onComplete: () => { nav.style.scrollSnapType = ''; sync(); } });
  };
  nav.onscroll = sync; addEventListener('resize', sync); sync();
  nav.onclick = e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); const t = $(a.getAttribute('href')); if (t) lenis ? lenis.scrollTo(t, { offset: -20, duration: 1.2 }) : t.scrollIntoView({ behavior: 'smooth' }); };
}
buildProductIndex(); window.buildProductIndex = buildProductIndex;

/* ---------- count up ---------- */
$$('[data-count]').forEach(el => {
  const end = +el.dataset.count;
  const run = () => { const s = performance.now(); (function step(n) { const p = Math.min(1, (n - s) / 1800), e = 1 - Math.pow(1 - p, 4); el.textContent = el.hasAttribute("data-raw") ? Math.round(end * e) : Math.round(end * e).toLocaleString(); if (p < 1) requestAnimationFrame(step); })(s); };
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { run(); o.disconnect(); } }), { threshold: .6 }).observe(el);
});

/* ---------- scroll choreography ---------- */
if (hasGSAP) {
  $$('.robo-img').forEach(el => gsap.to(el, { yPercent: +el.dataset.speed * -100, ease: 'none', scrollTrigger: { trigger: el.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true } }));
  $$('.impact-media').forEach(m => {
    gsap.to(m, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: m, start: 'top 90%', end: 'top 10%', scrub: true } });
    gsap.to($('img', m), { scale: 1, ease: 'none', scrollTrigger: { trigger: m, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  const up = (sel, trig, extra = {}) => $$(trig).forEach(t => gsap.from($$(sel, t), { y: 60, opacity: 0, stagger: .1, duration: 1, ease: 'expo.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: t, start: 'top 85%', once: true }, ...extra }));
  up('.value', '.values'); up('.jy', '.journey'); up('.post:not(.hidden)', '.posts'); up('.gcard', '.grid-cards'); up('.fmt', '.formats'); up('.person', '.people'); up('.founder', '.founder-grid'); up('.fdr', '.fdr-grid');
  $$('.case, .feature-media, .featured, .contact-card, .form').forEach(el => gsap.from(el, { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
  $$('.join-title, .cta-band h2').forEach(t => gsap.from($$('.word', t).length ? $$('.word', t) : t, { yPercent: 110, opacity: 0, rotate: 4, stagger: .07, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: t, start: 'top 85%' } }));
}

/* ---------- careers image trail ---------- */
$$('.careers').forEach(sec => {
  const box = $('.trail', sec); if (!box || !fine) return;
  const SRC = ['assets/site/team.png', 'assets/site/lab-mentor.png', 'assets/site/lab-women.png', 'assets/site/lab-class.png', 'assets/site/studio-promo.png'];
  let lx = 0, ly = 0, i = 0;
  sec.addEventListener('mousemove', e => {
    const r = sec.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (Math.hypot(x - lx, y - ly) < 110) return; lx = x; ly = y;
    const im = document.createElement('img'); im.src = SRC[i++ % SRC.length]; im.alt = '';
    im.style.left = x + 'px'; im.style.top = y + 'px'; im.style.rotate = (Math.random() * 16 - 8) + 'deg'; box.append(im);
    im.animate([{ opacity: 0, transform: 'translate(-50%,-50%) scale(.3)' }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1)', offset: .2 }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1)', offset: .7 }, { opacity: 0, transform: 'translate(-50%,-40%) scale(.85)' }], { duration: 1400, easing: 'cubic-bezier(.22,1,.36,1)' }).onfinish = () => im.remove();
  });
});

/* ---------- card tilt ---------- */
if (fine) $$('.tilt').forEach(c => {
  c.addEventListener('mousemove', e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`; });
  c.addEventListener('mouseleave', () => c.style.transform = '');
});

/* ---------- blog filters ---------- */
$$('.filters button').forEach(b => b.addEventListener('click', () => {
  $$('.filters button').forEach(x => x.classList.remove('on')); b.classList.add('on');
  $$('.posts .post').forEach(p => p.classList.toggle('hidden', b.dataset.f !== 'all' && p.dataset.cat !== b.dataset.f));
  hasGSAP && ScrollTrigger.refresh();
}));

/* ---------- forms (concept: no backend) ---------- */
$$('form[data-demo]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); f.classList.add('sent'); }));

/* ============================================================
   FOOTER: sound-ridge landscape + the seeker
   ============================================================ */
(function ridges() {
  const c = $('#ridges'), seeker = $('#seeker'); if (!c) return; watch(c);
  let ctx, w, h; const LINES = 26, PEAK = 9;
  const size = () => ({ ctx, w, h } = fitCanvas(c)); size(); addEventListener('resize', size);
  let sx = .5;
  const ridgeY = (L, x, t, mx) => {
    const base = h * .14 + L * (h * .78 / LINES), k = x / w;
    const env = Math.exp(-Math.pow((k - .5) / .28, 2));
    let n = Math.sin(k * 9 + L * 1.7 + t * .0004) * .5 + Math.sin(k * 23 + L * .9 - t * .0007) * .25 + Math.sin(k * 51 + L * 3.1 + t * .0011) * .12;
    n = Math.abs(n) + .2;
    const m = Math.exp(-Math.pow((k - mx) / .06, 2)) * .9;
    return base - (n * env * 1.3 + m * env) * h * .16;
  };
  (function loop(t) {
    requestAnimationFrame(loop); if (!visible(c)) return;
    const r = c.getBoundingClientRect(); const mx = Math.min(.95, Math.max(.05, (mouse.x - r.left) / w));
    ctx.clearRect(0, 0, w, h);
    for (let L = 0; L < LINES; L++) {
      ctx.beginPath(); ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 6) ctx.lineTo(x, ridgeY(L, x, t, mx));
      ctx.lineTo(w, h); ctx.closePath();
      ctx.fillStyle = T.bg2 || '#FFFCF6'; ctx.fill();
      ctx.strokeStyle = L === PEAK ? `rgb(${T.fg})` : `rgba(236,35,63,${.35 + L / LINES * .6})`;
      ctx.lineWidth = L === PEAK ? 1.6 : 1.2; ctx.stroke();
    }
    sx += (mx - sx) * .01;
    const px = sx * w, py = ridgeY(PEAK, px, t, mx);
    seeker.style.left = px + 'px'; seeker.style.top = (py + 1) + 'px';
  })(0);
})();

addEventListener('load', () => hasGSAP && ScrollTrigger.refresh());
})();

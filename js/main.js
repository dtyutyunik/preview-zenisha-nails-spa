import { NAILS } from './nails-data.js';

const root = document.documentElement;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SVGNS = 'http://www.w3.org/2000/svg';

/* ---------- language (EN / RU) ---------- */
let lang = 'en';
try { lang = localStorage.getItem('zenisha-lang') === 'ru' ? 'ru' : 'en'; } catch (e) { /* storage blocked */ }

const UI = {
  en: { open: 'Open now', closed: 'Closed now', finish: { gloss: 'glossy', matte: 'matte', french: 'French tip' }, close: 'Close', photo: 'Photo' },
  ru: { open: 'Сейчас открыто', closed: 'Сейчас закрыто', finish: { gloss: 'глянец', matte: 'матовый', french: 'френч' }, close: 'Закрыть', photo: 'Фото' }
};

function applyLang(next) {
  lang = next;
  root.lang = lang;
  document.querySelectorAll('[data-ru]').forEach((el) => {
    if (el.dataset.en === undefined) el.dataset.en = el.textContent;
    el.textContent = lang === 'ru' ? el.dataset.ru : el.dataset.en;
  });
  document.querySelectorAll('[data-ru-aria]').forEach((el) => {
    if (el.dataset.enAria === undefined) el.dataset.enAria = el.getAttribute('aria-label') || '';
    el.setAttribute('aria-label', lang === 'ru' ? el.dataset.ruAria : el.dataset.enAria);
  });
  document.querySelectorAll('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  updateOpenBadges();
  painter && painter.refresh();
  try { localStorage.setItem('zenisha-lang', lang); } catch (e) { /* ignore */ }
}
document.querySelectorAll('.lang button').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang)));

/* ---------- open now (America/New_York, daily 10:00 to 20:00) ---------- */
function updateOpenBadges() {
  const hour = Number(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', hourCycle: 'h23' }).format(new Date()));
  const open = hour >= 10 && hour < 20;
  document.querySelectorAll('[data-open-badge]').forEach((el) => {
    el.textContent = open ? UI[lang].open : UI[lang].closed;
    el.classList.toggle('is-closed', !open);
  });
}

/* ---------- the nail painter ---------- */
const SHADES = [
  { id: 'ruby', c: '#a3193f', en: 'Ruby', ru: 'Рубин' },
  { id: 'wine', c: '#5c0d24', en: 'Cherry wine', ru: 'Вишнёвое вино' },
  { id: 'ballet', c: '#f4b3c2', en: 'Ballet pink', ru: 'Балетный розовый' },
  { id: 'nude', c: '#dba28c', en: 'Nude', ru: 'Нюд' },
  { id: 'milk', c: '#fff8f4', en: 'Milky white', ru: 'Молочный' },
  { id: 'espresso', c: '#4d2a21', en: 'Espresso', ru: 'Эспрессо' },
  { id: 'olive', c: '#7a7440', en: 'Olive', ru: 'Оливковый' },
  { id: 'plum', c: '#3d1f4a', en: 'Midnight plum', ru: 'Ночная слива' }
];
const FRENCH_BASE = '#f6d6d6';

function makePainter(svg) {
  const el = (name, attrs = {}) => {
    const n = document.createElementNS(SVGNS, name);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    return n;
  };
  const defs = svg.querySelector('defs');
  const clip = svg.querySelector('[data-nails-clip]');
  const gPolish = svg.querySelector('[data-layer="polish"]');
  const gTips = svg.querySelector('[data-layer="tips"]');
  const gVelvet = svg.querySelector('[data-layer="velvet"]');
  const sweep = svg.querySelector('[data-sweep]');
  const polish = [], velvet = [], tips = [];

  NAILS.forEach((n, i) => {
    clip.appendChild(el('path', { d: n.d }));
    const p = el('path', { d: n.d, fill: '#ffffff' });
    p.style.transitionDelay = `${i * 45}ms`;
    gPolish.appendChild(p); polish.push(p);
    const v = el('path', { d: n.d, fill: '#ffffff' });
    gVelvet.appendChild(v); velvet.push(v);
    if (n.base) {
      // French tip: the whole nail in the tip color, masked out where the nail bed stays sheer.
      // The base ellipse sits toward the cuticle, so the smile line dips deeper at the sides.
      const b = n.base;
      const mask = el('mask', { id: `tip-${i}`, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 1280, height: 1600 });
      mask.appendChild(el('rect', { width: 1280, height: 1600, fill: '#fff' }));
      mask.appendChild(el('ellipse', { cx: b.cx, cy: b.cy, rx: b.rx, ry: b.ry, transform: `rotate(${b.rot} ${b.cx} ${b.cy})`, fill: '#000' }));
      defs.appendChild(mask);
      const t = el('path', { d: n.d, mask: `url(#tip-${i})`, fill: '#ffffff' });
      t.style.transitionDelay = `${i * 45}ms`;
      gTips.appendChild(t); tips.push(t);
    } else {
      // thumbs seen from the side: the visible part is the free edge, so it takes the tip color
      tips.push(p);
    }
  });

  const state = { shade: 0, finish: 'gloss', painted: false };
  const swatchWrap = document.querySelector('[data-swatches]');
  const readout = document.querySelector('[data-readout]');
  swatchWrap.setAttribute('role', 'radiogroup');
  const swatches = SHADES.map((s, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'swatch';
    b.style.setProperty('--c', s.c);
    b.setAttribute('role', 'radio');
    b.addEventListener('click', () => { setShade(i); });
    b.addEventListener('keydown', (ev) => {
      const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[ev.key];
      if (!dir) return;
      ev.preventDefault();
      const next = (state.shade + dir + SHADES.length) % SHADES.length;
      setShade(next); swatches[next].focus();
    });
    swatchWrap.appendChild(b);
    return b;
  });

  function paint() {
    const s = SHADES[state.shade];
    const french = state.finish === 'french';
    polish.forEach((p, i) => {
      const isThumb = !NAILS[i].base;
      p.setAttribute('fill', french && !isThumb ? FRENCH_BASE : s.c);
    });
    velvet.forEach((v) => v.setAttribute('fill', s.c));
    tips.forEach((t) => { if (t.hasAttribute('mask')) t.setAttribute('fill', s.c); });
    svg.dataset.finish = state.finish;
  }

  function shine() {
    if (reduceMotion || state.finish === 'matte') return;
    sweep.animate(
      [{ transform: 'skewX(-18deg) translateX(0px)' }, { transform: 'skewX(-18deg) translateX(2100px)' }],
      { duration: 900, delay: 260, easing: 'cubic-bezier(.3,.6,.2,1)' }
    );
  }

  function refresh() {
    swatches.forEach((b, i) => {
      b.setAttribute('aria-checked', String(i === state.shade));
      b.tabIndex = i === state.shade ? 0 : -1;
      b.setAttribute('aria-label', SHADES[i][lang]);
      b.title = SHADES[i][lang];
    });
    readout.textContent = `${SHADES[state.shade][lang]}, ${UI[lang].finish[state.finish]}`;
  }

  function setShade(i) {
    state.shade = i;
    state.painted = true;
    paint(); refresh(); shine();
  }

  document.querySelectorAll('[data-finishes] input').forEach((r) => {
    r.addEventListener('change', () => {
      state.finish = r.value;
      if (state.painted) { paint(); shine(); }
      refresh();
    });
  });

  // load the photo only when the section is near, then paint once as the reveal
  const images = svg.querySelectorAll('image[data-src]');
  const load = () => images.forEach((im) => im.setAttribute('href', im.dataset.src));
  const intro = () => setTimeout(() => setShade(state.shade), reduceMotion ? 0 : 500);
  if ('IntersectionObserver' in window) {
    const near = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { load(); near.disconnect(); }
    }, { rootMargin: '600px 0px' });
    near.observe(svg);
    const seen = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { intro(); seen.disconnect(); }
    }, { threshold: 0.4 });
    seen.observe(svg);
  } else { load(); setShade(0); }

  refresh();
  return { refresh, setShade };
}

const painterSvg = document.querySelector('[data-painter]');
const painter = painterSvg ? makePainter(painterSvg) : null;

/* ---------- gallery lightbox (opens through a nail shape, see CSS) ---------- */
const dialog = document.querySelector('[data-lightbox]');
if (dialog && typeof dialog.showModal === 'function') {
  const img = dialog.querySelector('[data-lightbox-img]');
  const cap = dialog.querySelector('[data-lightbox-cap]');
  document.querySelectorAll('.tile-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      img.src = btn.dataset.full;
      img.alt = btn.querySelector('img').alt;
      cap.textContent = lang === 'ru' ? btn.dataset.capRu : btn.dataset.capEn;
      dialog.showModal();
    });
  });
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
}

/* ---------- start ---------- */
applyLang(lang);
setTimeout(() => root.classList.add('is-ready'), 60);

/* ---------- smooth scroll and scroll reveals: desktop only, lazy, skipped for reduced motion ---------- */
const desktop = matchMedia('(min-width: 861px) and (pointer: fine)').matches;
if (desktop && !reduceMotion) {
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 300));
  idle(async () => {
    try {
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import('https://cdn.jsdelivr.net/npm/lenis@1.3.32/+esm'),
        import('https://cdn.jsdelivr.net/npm/gsap@3.15.1/+esm'),
        import('https://cdn.jsdelivr.net/npm/gsap@3.15.1/ScrollTrigger/+esm')
      ]);
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ lerp: 0.12 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
      document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -80 }); }
      }));

      // gallery arches rise out of a nail-shaped mask, once
      gsap.utils.toArray('.tile .arch').forEach((arch, i) => {
        gsap.from(arch, {
          clipPath: 'inset(100% 0% 0% 0% round 999px 999px 22px 22px)',
          y: 12, duration: 1.1, ease: 'power3.out', delay: (i % 3) * 0.08,
          scrollTrigger: { trigger: arch, start: 'top 88%', once: true },
          clearProps: 'clipPath'
        });
      });
      // slow drift on the polish strip
      gsap.fromTo('.praise-strip img', { yPercent: -8 }, {
        yPercent: 8, ease: 'none',
        scrollTrigger: { trigger: '.praise-strip', start: 'top bottom', end: 'bottom top', scrub: true }
      });
    } catch (err) {
      /* CDN unreachable: the page works without smooth scroll */
    }
  });
}

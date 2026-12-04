// Mouvement de tout le site : défilement fluide (Lenis), apparitions au défilement,
// titres révélés mot à mot, compteurs, schémas qui se dessinent, boutons magnétiques,
// cartes inclinées au survol, en-tête qui se cache. Tout est coupé si l'appareil
// demande de réduire les animations.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Découpe le texte d'un élément en mots masqués, en gardant <em>, <strong>, <br>. */
export function splitWords(el: HTMLElement) {
  if (el.dataset.splitDone) return [...el.querySelectorAll<HTMLElement>('.wi')];
  const walk = (node: Node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === 3) {
        const parts = (child.textContent || '').split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
          const o = document.createElement('span'); o.className = 'wo';
          const i = document.createElement('span'); i.className = 'wi'; i.textContent = p;
          o.appendChild(i); frag.appendChild(o);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1 && (child as Element).tagName !== 'BR') walk(child);
    });
  };
  walk(el);
  el.dataset.splitDone = '1';
  return [...el.querySelectorAll<HTMLElement>('.wi')];
}

let lenis: Lenis | null = null;
export const getLenis = () => lenis;

function smoothScroll() {
  if (reduced) return;
  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  // Ancres internes : défilement doux
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a || a.getAttribute('href') === '#') return;
    const target = document.querySelector(a.getAttribute('href')!);
    if (target) { e.preventDefault(); lenis!.scrollTo(target as HTMLElement, { offset: -80 }); }
  });
}

function header() {
  const h = document.querySelector<HTMLElement>('.site-head');
  if (!h) return;
  let lastY = 0;
  const darks = [...document.querySelectorAll<HTMLElement>('[data-dark], .page-hero, .band-ink, .site-foot')];
  const onScroll = () => {
    const y = window.scrollY;
    h.classList.toggle('is-scrolled', y > 10);
    h.classList.toggle('is-hidden', !reduced && y > 500 && y > lastY + 2 && !h.matches(':focus-within'));
    if (y < lastY - 2) h.classList.remove('is-hidden');
    lastY = y;
    const mid = h.offsetHeight / 2;
    h.classList.toggle('on-dark', darks.some((s) => { const r = s.getBoundingClientRect(); return r.top <= mid && r.bottom >= mid; }));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function reveals() {
  // Titres : mot à mot
  document.querySelectorAll<HTMLElement>('.page-hero .h1, .section .h2, .cta-band .h2, .offering h3').forEach((el) => {
    const words = splitWords(el);
    gsap.from(words, {
      yPercent: 115, rotate: 3, duration: 1.05, ease: 'power4.out', stagger: 0.035,
      scrollTrigger: { trigger: el, start: 'top 88%' },
    });
  });
  // Éléments : apparition en cascade
  const sel = '.page-hero .eyebrow, .page-hero .lead, .page-hero .cta-row, .section .eyebrow, .section-head .lead, .card, .who > div, .qlist li, .offering, .steps > li, .faq details, .compare, .demo, .rules li, .facts li, .offer > div, .form, .cta-side, .cta-band .lead, .stat, .flowmap, .tools-head, .prose > *';
  const items = gsap.utils.toArray<HTMLElement>(sel).filter((el) => !el.closest('.story'));
  gsap.set(items, { autoAlpha: 0, y: 48 });
  ScrollTrigger.batch(items, {
    start: 'top 90%',
    onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.08, overwrite: true }),
  });
  // Parallaxe légère des en-têtes de page
  document.querySelectorAll<HTMLElement>('.page-hero').forEach((hero) => {
    gsap.to(hero.querySelector('.container'), { yPercent: 18, opacity: 0.4, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  });
}

function counters() {
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const o = { v: 0 };
    ScrollTrigger.create({
      trigger: el, start: 'top 90%', once: true,
      onEnter: () => gsap.to(o, { v: end, duration: 1.6, ease: 'power2.out', onUpdate: () => { el.textContent = String(Math.round(o.v)); } }),
    });
  });
}

function drawings() {
  // Schémas SVG : les traits se dessinent, les points circulent
  document.querySelectorAll<SVGSVGElement>('svg[data-draw]').forEach((svg) => {
    const paths = [...svg.querySelectorAll<SVGPathElement>('path.wire')];
    paths.forEach((p) => { const len = p.getTotalLength(); p.style.strokeDasharray = `${len}`; p.style.strokeDashoffset = `${len}`; });
    gsap.set(svg.querySelectorAll('.node-in'), { x: -30 });
    gsap.set(svg.querySelectorAll('.node-out'), { x: 30 });
    gsap.set(svg.querySelectorAll('.hub'), { scale: 0.6, transformOrigin: '50% 50%' });
    const tl = gsap.timeline({ scrollTrigger: { trigger: svg, start: 'top 75%', end: 'bottom 45%', scrub: 1 } });
    tl.to(svg.querySelectorAll('.node-in'), { autoAlpha: 1, x: 0, stagger: 0.1, duration: 0.4 }, 0)
      .to(paths.filter((p) => p.classList.contains('in')), { strokeDashoffset: 0, stagger: 0.08, duration: 0.6 }, 0.2)
      .to(svg.querySelectorAll('.hub'), { autoAlpha: 1, scale: 1, duration: 0.4 }, 0.7)
      .to(paths.filter((p) => p.classList.contains('out')), { strokeDashoffset: 0, stagger: 0.08, duration: 0.6 }, 0.95)
      .to(svg.querySelectorAll('.node-out'), { autoAlpha: 1, x: 0, stagger: 0.1, duration: 0.4 }, 1.2);
    svg.querySelectorAll<SVGCircleElement>('circle.pulse').forEach((c, i) => {
      const p = svg.querySelector<SVGPathElement>(`#${c.dataset.path}`); if (!p) return;
      const len = p.getTotalLength(); const o = { t: 0 };
      gsap.to(o, { t: 1, duration: 2.2, repeat: -1, delay: i * 0.35, ease: 'none', onUpdate: () => { const pt = p.getPointAtLength(o.t * len); c.setAttribute('cx', String(pt.x)); c.setAttribute('cy', String(pt.y)); } });
    });
  });
}

function micro() {
  if (!finePointer) return;
  // Boutons magnétiques
  document.querySelectorAll<HTMLElement>('.magnetic, .btn-lg').forEach((b) => {
    const xTo = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'power3' }), yTo = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'power3' });
    b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.25); yTo((e.clientY - r.top - r.height / 2) * 0.35); });
    b.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });
  // Cartes inclinées
  document.querySelectorAll<HTMLElement>('.offering, .card-hover').forEach((c) => {
    const rx = gsap.quickTo(c, 'rotationX', { duration: 0.6, ease: 'power3' }), ry = gsap.quickTo(c, 'rotationY', { duration: 0.6, ease: 'power3' });
    gsap.set(c, { transformPerspective: 900 });
    c.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - 0.5) * 7); rx(-((e.clientY - r.top) / r.height - 0.5) * 7); c.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`); c.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`); });
    c.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });
  // Lueur qui suit la souris dans les en-têtes sombres
  document.querySelectorAll<HTMLElement>('.page-hero').forEach((h) => {
    h.addEventListener('pointermove', (e) => { const r = h.getBoundingClientRect(); h.style.setProperty('--gx', `${e.clientX - r.left}px`); h.style.setProperty('--gy', `${e.clientY - r.top}px`); });
  });
}

export function initMotion() {
  document.documentElement.classList.add(reduced ? 'motion-off' : 'motion-on');
  header();
  if (reduced) return;
  smoothScroll();
  reveals();
  counters();
  drawings();
  micro();
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

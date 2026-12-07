// Récit de l'accueil : une timeline GSAP épinglée, pilotée par le défilement.
// Elle anime le texte et les cartes HTML, et fait évoluer `state` que la scène 3D lit.
import { gsap, ScrollTrigger, reduced, splitWords } from './motion';
import type { StoryState, AnchorKey } from './story-scene';

export function initStory() {
  const root = document.querySelector<HTMLElement>('[data-story]');
  if (!root) return;
  const mobile = matchMedia('(max-width: 760px)').matches;

  if (reduced) { root.classList.add('story-static'); return; }
  root.classList.add('story-live');

  const state: StoryState = { cam: 0, alarm: 0, pile: 0, manual: 0, connect: 0, flow: 0, calm: 0 };
  const $ = <T extends Element = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const $$ = <T extends Element = HTMLElement>(s: string) => [...root.querySelectorAll<T>(s)];
  const cap = (i: number) => $(`.story-cap[data-step="${i}"]`);
  const words = (i: number) => splitWords(cap(i).querySelector<HTMLElement>('[data-split]')!);
  const caps = $$('.story-cap');
  const mail = $('[data-card="1"]'), inbox = $('[data-card="2"]'), tasks = $$('.task'), notify = $('[data-card="5"]');
  const typed = $('.typed'), fullText = typed.dataset.text || '';
  const unread = $('[data-unread]');
  const rows = $$('.inbox li');
  const stepN = $('[data-step-n]'), bar = $('.story-progress .bar i');

  // État initial
  gsap.set(caps.slice(1), { autoAlpha: 0 });
  caps.slice(1).forEach((_, i) => gsap.set(words(i + 1), { yPercent: 115 }));
  gsap.set([mail, inbox, notify, ...tasks], { autoAlpha: 0, y: 60, rotateX: -12, transformPerspective: 1000 });
  typed.textContent = '';

  // Entrée du héros au chargement
  const heroWords = words(0);
  gsap.from(heroWords, { yPercent: 115, rotate: 4, duration: 1.2, ease: 'power4.out', stagger: 0.03, delay: 0.15 });
  gsap.from(cap(0).querySelectorAll('.eyebrow, .lead, .cta-row, .hero-meta'), { autoAlpha: 0, y: 30, duration: 1, ease: 'power3.out', stagger: 0.1, delay: 0.5 });

  const capIn = (tl: gsap.core.Timeline, i: number, at: number) => {
    tl.set(cap(i), { autoAlpha: 1 }, at)
      .to(words(i), { yPercent: 0, duration: 0.45, stagger: 0.025, ease: 'power3.out' }, at)
      .fromTo(cap(i).querySelectorAll('.cap-time, p, .cta-row'), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.06 }, at + 0.1);
  };
  const capOut = (tl: gsap.core.Timeline, i: number, at: number) => {
    tl.to(cap(i), { autoAlpha: 0, y: -40, duration: 0.35, ease: 'power2.in' }, at).set(cap(i), { y: 0 }, at + 0.36);
  };
  const cardIn = { autoAlpha: 1, y: 0, rotateX: 0, duration: 0.5, ease: 'power3.out' };
  const cardOut = { autoAlpha: 0, y: -50, scale: 0.92, duration: 0.4, ease: 'power2.in' };

  const tl = gsap.timeline({ defaults: { ease: 'none' } });
  const rowH = () => rows[0].offsetHeight;

  // 1 · La demande
  capOut(tl, 0, 0.3);
  tl.to(state, { cam: 1, duration: 0.9, ease: 'power2.inOut' }, 0.3)
    .to(state, { alarm: 1, duration: 0.3 }, 0.7);
  capIn(tl, 1, 0.8);
  tl.to(mail, cardIn, 0.9)
    .to({ n: 0 }, { n: fullText.length, duration: 0.6, onUpdate() { typed.textContent = fullText.slice(0, Math.round((this.targets()[0] as { n: number }).n)); } }, 1.0);

  // 2 · La boîte pleine
  capOut(tl, 1, 1.8);
  tl.to(mail, { ...cardOut, x: -120, rotate: -6 }, 1.8)
    .to(state, { cam: 2, duration: 0.8, ease: 'power2.inOut' }, 1.8)
    .to(state, { alarm: 0.25, duration: 0.4 }, 1.9);
  capIn(tl, 2, 2.3);
  tl.to(inbox, cardIn, 2.3)
    .to(state, { pile: 1, duration: 0.7 }, 2.45)
    .to({ v: 31 }, { v: 47, duration: 0.7, onUpdate() { unread.textContent = String(Math.round((this.targets()[0] as { v: number }).v)); } }, 2.45)
    .to(rows[0], { y: () => rowH() * (rows.filter((r) => r.offsetParent).length - 1), opacity: 0.6, duration: 0.6, ease: 'power2.inOut' }, 2.6)
    .to(rows.slice(1), { y: () => -rowH(), duration: 0.6, ease: 'power2.inOut' }, 2.6);

  // 3 · À la main
  capOut(tl, 2, 3.2);
  tl.to(inbox, cardOut, 3.2)
    .to(state, { cam: 3, duration: 0.8, ease: 'power2.inOut' }, 3.2)
    .to(state, { manual: 1, alarm: 0.5, duration: 0.4 }, 3.4);
  capIn(tl, 3, 3.7);
  tl.to(tasks, { ...cardIn, stagger: 0.12 }, 3.8)
    .to(root, { '--panic': 1, duration: 0.3 }, 3.9);

  // 4 · Avec AxioPilot
  capOut(tl, 3, 4.6);
  tl.to(state, { cam: 4, duration: 1, ease: 'power2.inOut' }, 4.6)
    .to(state, { connect: 1, duration: 1.1, ease: 'power1.inOut' }, 4.7)
    .to(state, { manual: 0, alarm: 0, duration: 0.4 }, 4.8)
    .to(root, { '--panic': 0, duration: 0.3 }, 4.8);
  capIn(tl, 4, 5.0);
  // Retournement en deux temps : la face rouge s'efface à mi-course, la face verte apparaît
  tasks.forEach((t, i) => {
    const at = 5.05 + i * 0.25;
    tl.to(t, { rotateY: 90, duration: 0.17, ease: 'power2.in' }, at)
      .set(t.querySelector('.front'), { autoAlpha: 0 }, at + 0.17)
      .set(t.querySelector('.back'), { autoAlpha: 1 }, at + 0.17)
      .fromTo(t, { rotateY: -90 }, { rotateY: 0, duration: 0.18, ease: 'power2.out', immediateRender: false }, at + 0.17);
  });
  tl.to(state, { flow: 1, duration: 0.4 }, 5.4);

  // 5 · Résultat
  capOut(tl, 4, 6.2);
  tl.to(tasks, { ...cardOut, stagger: 0.05 }, 6.2)
    .to(state, { cam: 5, duration: 1, ease: 'power2.inOut' }, 6.2)
    .to(state, { calm: 1, duration: 0.7 }, 6.3);
  capIn(tl, 5, 6.5);
  tl.to(notify, cardIn, 6.6)
    .to({}, { duration: 0.6 }, 7.1);

  const marks = [0, 0.8, 2.3, 3.7, 5.0, 6.5];
  let shown = -1;
  const onProgress = () => {
    const t = tl.time();
    let s = 0; marks.forEach((m, i) => { if (t >= m) s = i; });
    if (s !== shown) { shown = s; stepN.textContent = String(s).padStart(2, '0'); root.dataset.phase = String(s); }
    bar.style.transform = `scaleX(${tl.progress()})`;
  };

  ScrollTrigger.create({
    trigger: root, start: 'top top', end: () => `+=${window.innerHeight * (mobile ? 6 : 6.5)}`,
    pin: true, scrub: mobile ? 0.6 : 1, animation: tl, anticipatePin: 1, invalidateOnRefresh: true,
    onUpdate: onProgress,
  });
  root.dataset.phase = '0';
  onProgress();

  // Étiquettes ancrées sur la scène 3D
  const badges = new Map($$('.badge').map((b) => [b.dataset.anchor as AnchorKey, b]));
  // Une étiquette est masquée si elle tombe sur le texte ou sur une carte visible
  let blockers: DOMRect[] = [], tick = 0;
  const visibleEls = () => [...caps, mail, inbox, ...tasks, notify].filter((el) => getComputedStyle(el).visibility !== 'hidden' && Number(getComputedStyle(el).opacity) > 0.05);
  const onAnchors = (a: Record<AnchorKey, { x: number; y: number; vis: boolean }>) => {
    if (tick++ % 6 === 0) {
      const base = root.getBoundingClientRect();
      blockers = visibleEls().map((el) => { const r = el.getBoundingClientRect(); return new DOMRect(r.left - base.left - 24, r.top - base.top - 16, r.width + 48, r.height + 40); });
    }
    for (const [k, b] of badges) {
      const p = a[k]; if (!p) continue;
      b.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -100%)`;
      const edge = p.x < 56 || p.x > root.clientWidth - 56;
      const hit = edge || blockers.some((r) => p.x > r.left && p.x < r.right && p.y > r.top && p.y < r.bottom);
      b.classList.toggle('off', !p.vis || hit);
    }
  };

  // Scène 3D : chargée quand le navigateur est libre, après l'affichage du titre
  const canvas = $<HTMLCanvasElement>('.story-canvas');
  const gl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } })();
  if (!gl) { root.classList.add('no-gl'); return; }
  const start = () => import('./story-scene').then(({ createStory }) => {
    const scene = createStory(canvas, state, { reduced, mobile, onAnchors });
    root.classList.add('gl-ready');
    new IntersectionObserver(([e]) => scene.setVisible(e.isIntersecting)).observe(root);
  }).catch(() => root.classList.add('no-gl'));
  if ('requestIdleCallback' in window) (window as any).requestIdleCallback(start, { timeout: 900 }); else setTimeout(start, 200);
}

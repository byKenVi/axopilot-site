// Scène 3D de l'accueil : « une demande qui traverse vos outils ».
// Tout est construit en code (aucun modèle à télécharger) pour rester léger.
// La progression (0 → 5) vient du défilement : chaque unité = un chapitre.
//   0 l'immeuble et ses intervenants · 1 une demande arrive par courriel
//   2 elle circule à la main (liens rouges pointillés, paquets qui hésitent)
//   3 on relie les outils (liens bleus qui se dessinent)
//   4 ça circule seul + approbation du propriétaire · 5 rapport, vue d'ensemble
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, Group, Mesh, MeshStandardMaterial,
  MeshBasicMaterial, BoxGeometry, PlaneGeometry, CircleGeometry, SphereGeometry, TorusGeometry,
  TubeGeometry, QuadraticBezierCurve3, Vector3, HemisphereLight, DirectionalLight, InstancedMesh,
  Object3D, CanvasTexture, SRGBColorSpace, BufferGeometry, Line, LineDashedMaterial, GridHelper,
  AdditiveBlending, DoubleSide, MathUtils,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export type Labels = { tenant: string; pms: string; crm: string; accounting: string; vendor: string; owner: string; report: string; approved: string };

const C = {
  ink: 0x0b1230, paper: 0xf5f4ef, cream: 0xe9e5d8, blue: 0x3d5bff, blueLight: 0x9db2ff,
  red: 0xe0663a, green: 0x2fbf86, warm: 0xffc98a,
};

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (a: number, b: number, x: number) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function labelTexture(text: string, sub: string, accent: string) {
  const w = 512, h = 288, c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d')!;
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
  g.fillStyle = accent; g.fillRect(0, 0, 14, h);
  g.fillStyle = '#4B5270'; g.font = '500 30px "Geist Mono", ui-monospace, monospace';
  g.fillText(sub, 52, 92);
  g.fillStyle = '#0B1230'; g.font = '600 50px Geist, system-ui, sans-serif';
  const words = text.split(' '); let line = '', y = 170;
  for (const wd of words) {
    const test = line ? `${line} ${wd}` : wd;
    if (g.measureText(test).width > w - 90 && line) { g.fillText(line, 52, y); line = wd; y += 58; } else line = test;
  }
  g.fillText(line, 52, y);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4;
  return t;
}

function reportTexture(title: string) {
  const w = 384, h = 512, c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d')!;
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#0B1230'; g.font = '600 34px Geist, system-ui, sans-serif'; g.fillText(title, 36, 70);
  g.fillStyle = '#3D5BFF'; g.fillRect(36, 92, 80, 6);
  const bars = [0.55, 0.8, 0.4, 0.7, 0.95];
  bars.forEach((b, i) => { g.fillStyle = i === 4 ? '#3D5BFF' : '#C9CFE6'; g.fillRect(36 + i * 62, 330 - b * 190, 40, b * 190); });
  g.fillStyle = '#E3E6F2';
  for (let i = 0; i < 4; i++) g.fillRect(36, 370 + i * 30, i % 2 ? 230 : 310, 12);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace;
  return t;
}

export function createStory(canvas: HTMLCanvasElement, labels: Labels, opts: { reduced: boolean; mobile: boolean }) {
  const renderer = new WebGLRenderer({ canvas, antialias: !opts.mobile, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, opts.mobile ? 1.5 : 1.75));
  renderer.setClearColor(C.ink, 1);

  const scene = new Scene();
  scene.background = new Color(C.ink);
  scene.fog = new Fog(C.ink, 18, 42);

  const camera = new PerspectiveCamera(opts.mobile ? 50 : 38, 1, 0.1, 100);

  scene.add(new HemisphereLight(0xdfe6ff, 0x1a2250, 1.35));
  const sun = new DirectionalLight(0xffffff, 2.1); sun.position.set(6, 12, 8); scene.add(sun);
  const rim = new DirectionalLight(0x6f86ff, 1.2); rim.position.set(-8, 5, -6); scene.add(rim);

  const world = new Group(); scene.add(world);

  // Sol : disque et grille façon plan d'architecte
  const ground = new Mesh(new CircleGeometry(16, 64), new MeshStandardMaterial({ color: 0x111a44, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; world.add(ground);
  const grid = new GridHelper(32, 32, 0x2a3878, 0x1a2558); (grid.material as any).transparent = true; (grid.material as any).opacity = 0.55; grid.position.y = 0.01; world.add(grid);

  // Immeuble : étages, fenêtres instanciées, toit
  const building = new Group(); world.add(building);
  const floors = 6, fw = 2.6, fd = 1.9, fh = 0.5;
  const slabMat = new MeshStandardMaterial({ color: C.cream, roughness: 0.75 });
  const coreMat = new MeshStandardMaterial({ color: 0xd8d3c2, roughness: 0.8 });
  const plinth = new Mesh(new BoxGeometry(fw + 0.8, 0.22, fd + 0.8), slabMat); plinth.position.y = 0.11; building.add(plinth);
  for (let i = 0; i < floors; i++) {
    const y = 0.22 + i * fh;
    const core = new Mesh(new BoxGeometry(fw, fh - 0.08, fd), coreMat); core.position.y = y + (fh - 0.08) / 2; building.add(core);
    const slab = new Mesh(new BoxGeometry(fw + 0.18, 0.08, fd + 0.18), slabMat); slab.position.y = y + fh - 0.04; building.add(slab);
  }
  const roof = new Mesh(new BoxGeometry(1, 0.35, 0.8), slabMat); roof.position.set(0.5, 0.22 + floors * fh + 0.17, -0.2); building.add(roof);

  const winGeo = new PlaneGeometry(0.28, 0.24);
  const winMat = new MeshBasicMaterial({ color: C.warm, toneMapped: false, side: DoubleSide });
  const perFront = 6, perSide = 4;
  const winCount = floors * (perFront * 2 + perSide * 2);
  const windows = new InstancedMesh(winGeo, winMat, winCount);
  const dummy = new Object3D(); const winColor = new Color();
  const lit: number[] = [];
  let k = 0;
  for (let f = 0; f < floors; f++) {
    const y = 0.22 + f * fh + 0.22;
    for (let s = 0; s < 4; s++) {
      const n = s < 2 ? perFront : perSide;
      for (let j = 0; j < n; j++) {
        const along = (j - (n - 1) / 2) * (s < 2 ? fw / perFront : fd / perSide);
        if (s === 0) dummy.position.set(along, y, fd / 2 + 0.005), dummy.rotation.set(0, 0, 0);
        if (s === 1) dummy.position.set(along, y, -fd / 2 - 0.005), dummy.rotation.set(0, Math.PI, 0);
        if (s === 2) dummy.position.set(fw / 2 + 0.005, y, along), dummy.rotation.set(0, Math.PI / 2, 0);
        if (s === 3) dummy.position.set(-fw / 2 - 0.005, y, along), dummy.rotation.set(0, -Math.PI / 2, 0);
        dummy.updateMatrix(); windows.setMatrixAt(k, dummy.matrix);
        lit.push(Math.random()); k++;
      }
    }
  }
  building.add(windows);
  const setWindows = (amount: number, tint: number) => {
    for (let i = 0; i < winCount; i++) {
      const on = lit[i] < amount;
      winColor.set(on ? tint : 0x2b3466);
      windows.setColorAt(i, winColor);
    }
    windows.instanceColor!.needsUpdate = true;
  };
  setWindows(0.35, C.warm);

  // Intervenants et outils, en anneau autour de l'immeuble
  const hub = new Vector3(0, 2.1, 0);
  const nodeDefs: [keyof Labels, string, string][] = [
    ['tenant', '01', '#E0663A'], ['pms', '02', '#3D5BFF'], ['vendor', '03', '#E0663A'],
    ['owner', '04', '#2FBF86'], ['accounting', '05', '#3D5BFF'], ['crm', '06', '#3D5BFF'],
  ];
  const radius = opts.mobile ? 5.2 : 6.2;
  const tileGeo = new RoundedBoxGeometry(2.3, 1.3, 0.12, 4, 0.08);
  const nodes = nodeDefs.map(([key, num, accent], i) => {
    const a = (i / nodeDefs.length) * Math.PI * 2 + Math.PI / 6;
    const pos = new Vector3(Math.cos(a) * radius, 2.2 + (i % 2) * 0.9, Math.sin(a) * radius);
    const g = new Group(); g.position.copy(pos);
    const face = new MeshBasicMaterial({ map: labelTexture(labels[key], num, accent), toneMapped: false });
    const side = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 });
    const tile = new Mesh(tileGeo, [side, side, side, side, face, side]);
    g.add(tile);
    const pole = new Mesh(new BoxGeometry(0.03, pos.y, 0.03), new MeshBasicMaterial({ color: 0x2a3878 }));
    pole.position.y = -pos.y / 2; g.add(pole);
    const foot = new Mesh(new CircleGeometry(0.35, 24), new MeshBasicMaterial({ color: 0x3d5bff, transparent: true, opacity: 0.35 }));
    foot.rotation.x = -Math.PI / 2; foot.position.y = -pos.y + 0.02; g.add(foot);
    world.add(g);
    // Lien immeuble ↔ outil : une courbe, en pointillés rouges (manuel) et en tube bleu (automatisé)
    const mid = hub.clone().lerp(pos, 0.5); mid.y += 2.2;
    const curve = new QuadraticBezierCurve3(hub.clone(), mid, pos.clone());
    const dashed = new Line(new BufferGeometry().setFromPoints(curve.getPoints(60)), new LineDashedMaterial({ color: C.red, dashSize: 0.22, gapSize: 0.18, transparent: true, opacity: 0 }));
    dashed.computeLineDistances(); world.add(dashed);
    const tubeGeo = new TubeGeometry(curve, 80, 0.035, 6, false);
    const tube = new Mesh(tubeGeo, new MeshBasicMaterial({ color: C.blue, transparent: true, opacity: 0, toneMapped: false }));
    world.add(tube);
    return { key, g, tile, curve, dashed, tube, tubeIndex: tubeGeo.index!.count, base: pos.clone(), phase: Math.random() * Math.PI * 2 };
  });
  const byKey = (k: keyof Labels) => nodes.find((n) => n.key === k)!;

  // Paquets de données qui circulent sur les liens
  const packetGeo = new SphereGeometry(0.09, 12, 12);
  const packets = nodes.flatMap((n, i) => [0, 1, 2].map((j) => {
    const m = new Mesh(packetGeo, new MeshBasicMaterial({ color: C.blueLight, transparent: true, opacity: 0, toneMapped: false, blending: AdditiveBlending }));
    world.add(m);
    return { m, n, off: j / 3 + i * 0.07, dir: (i + j) % 2 ? 1 : -1 };
  }));

  // Enveloppe : la demande du locataire
  const env = new Group();
  const envBody = new Mesh(new BoxGeometry(0.9, 0.58, 0.05), new MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 }));
  const flapGeo = new BufferGeometry().setFromPoints([new Vector3(-0.45, 0.29, 0.03), new Vector3(0.45, 0.29, 0.03), new Vector3(0, -0.03, 0.03)]);
  const flap = new Mesh(flapGeo, new MeshBasicMaterial({ color: C.red, side: DoubleSide }));
  env.add(envBody, flap); env.visible = false; world.add(env);
  const envCurveFrom = () => byKey('tenant').g.position.clone();

  // Approbation : anneau vert et coche au-dessus du propriétaire
  const owner = byKey('owner');
  const check = new Group();
  const ring = new Mesh(new TorusGeometry(0.42, 0.06, 12, 40), new MeshBasicMaterial({ color: C.green, toneMapped: false }));
  const tick1 = new Mesh(new BoxGeometry(0.22, 0.08, 0.05), ring.material); tick1.position.set(-0.1, -0.05, 0); tick1.rotation.z = -Math.PI / 4;
  const tick2 = new Mesh(new BoxGeometry(0.42, 0.08, 0.05), ring.material); tick2.position.set(0.1, 0.05, 0); tick2.rotation.z = Math.PI / 4;
  check.add(ring, tick1, tick2); check.position.copy(owner.base).add(new Vector3(0, 1.25, 0)); check.scale.setScalar(0.001); world.add(check);

  // Rapport qui s'élève au-dessus de l'immeuble
  const report = new Mesh(new PlaneGeometry(1.5, 2), new MeshBasicMaterial({ map: reportTexture(labels.report), side: DoubleSide, transparent: true, opacity: 0, toneMapped: false }));
  report.position.set(0, 4.6, 0); world.add(report);

  // Halo sous l'immeuble
  const halo = new Mesh(new CircleGeometry(3.4, 48), new MeshBasicMaterial({ color: C.blue, transparent: true, opacity: 0.0, blending: AdditiveBlending }));
  halo.rotation.x = -Math.PI / 2; halo.position.y = 0.02; world.add(halo);

  // Positions de caméra par chapitre [position, cible]
  const mob = opts.mobile ? 1.18 : 1;
  const keys: [Vector3, Vector3][] = [
    [new Vector3(9.5, 6.4, 12.5).multiplyScalar(mob), new Vector3(-1.6, 2.2, 0)],
    [new Vector3(7, 5.5, 13).multiplyScalar(mob), new Vector3(1.6, 2.4, 1)],
    [new Vector3(-7.5, 7.5, 10).multiplyScalar(mob), new Vector3(0, 2.2, 0)],
    [new Vector3(-10, 11, 7).multiplyScalar(mob), new Vector3(0, 2, 0)],
    [new Vector3(4, 8, 14).multiplyScalar(mob), new Vector3(-1.6, 2.6, -0.6)],
    [new Vector3(0.01, 17, 14).multiplyScalar(mob), new Vector3(0, 2.2, 0)],
  ];
  if (!opts.mobile) keys[0][1].x = -3.2; // laisse de la place au titre à gauche
  // Sur téléphone, le texte occupe le bas de l'écran : on remonte la scène dans le cadre.
  if (opts.mobile) keys.forEach(([, t]) => { t.y -= 3.2; t.x *= 0.4; });
  const camPos = new Vector3(), camTarget = new Vector3();
  const curPos = keys[0][0].clone(), curTarget = keys[0][1].clone();

  let progress = 0, visible = true, raf = 0, last = performance.now(), time = 0;
  const tmp = new Vector3();

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    if (!visible) { last = now; return; }
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!opts.reduced) time += dt;
    const p = progress;

    // Caméra : interpolation entre les deux chapitres voisins
    const i0 = Math.min(keys.length - 1, Math.floor(p)), i1 = Math.min(keys.length - 1, i0 + 1);
    const t = easeInOut(clamp01(p - i0));
    camPos.lerpVectors(keys[i0][0], keys[i1][0], t);
    camTarget.lerpVectors(keys[i0][1], keys[i1][1], t);
    const follow = opts.reduced ? 1 : 1 - Math.pow(0.0015, dt);
    curPos.lerp(camPos, follow); curTarget.lerp(camTarget, follow);
    camera.position.copy(curPos); camera.lookAt(curTarget);
    world.rotation.y = opts.reduced ? 0 : Math.sin(time * 0.15) * 0.06;

    // États dérivés de la progression
    const appear = smooth(0, 0.6, p + 0.35);
    const manual = smooth(1.4, 1.9, p) * (1 - smooth(2.6, 3.1, p));
    const connect = smooth(2.55, 3.35, p);
    const flow = smooth(3.2, 3.7, p);
    const approve = smooth(3.85, 4.25, p);
    const rep = smooth(4.45, 4.95, p);

    for (const n of nodes) {
      n.g.scale.setScalar(MathUtils.lerp(0.001, 1, appear));
      const bob = opts.reduced ? 0 : Math.sin(time * 1.2 + n.phase) * 0.08;
      n.g.position.set(n.base.x, n.base.y + bob, n.base.z);
      n.tile.lookAt(tmp.copy(camera.position).setY(n.g.position.y));
      n.tile.rotation.x = 0; n.tile.rotation.z = 0;
      (n.dashed.material as LineDashedMaterial).opacity = manual * 0.95;
      const tm = n.tube.material as MeshBasicMaterial;
      tm.opacity = connect * 0.9;
      n.tube.geometry.setDrawRange(0, Math.floor(n.tubeIndex * connect / 3) * 3);
    }

    // Paquets : hésitants et rouges (manuel), puis fluides et bleus (automatisé)
    for (const pk of packets) {
      const mat = pk.m.material as MeshBasicMaterial;
      let u: number;
      if (flow > 0.01) {
        u = (pk.off + time * 0.32 * pk.dir + 10) % 1;
        mat.color.set(C.blueLight); mat.opacity = flow;
      } else {
        const raw = (pk.off + time * 0.12 + 10) % 1;
        u = raw < 0.5 ? raw * 0.6 : 0.3 + Math.max(0, raw - 0.85) * 4.6; // avance, s'arrête, repart
        mat.color.set(C.red); mat.opacity = manual * (pk.off % 0.5 < 0.25 ? 1 : 0);
      }
      pk.n.curve.getPoint(u, pk.m.position);
      pk.m.visible = mat.opacity > 0.01;
    }

    // Enveloppe : du locataire vers l'immeuble
    const e = smooth(0.55, 1.6, p);
    env.visible = e > 0.001 && e < 0.999 && p < 2.2;
    if (env.visible) {
      const from = envCurveFrom(), to = hub.clone().add(new Vector3(0, 0.4, 0));
      const mid = from.clone().lerp(to, 0.5); mid.y += 2.5;
      new QuadraticBezierCurve3(from, mid, to).getPoint(e, env.position);
      env.lookAt(camera.position);
      env.rotation.z = Math.sin(e * Math.PI) * 0.35;
      env.scale.setScalar(1 - e * 0.5);
    }

    // Fenêtres : chaudes puis bleues quand tout est relié
    const wantTint = flow > 0.5 ? C.blueLight : C.warm;
    const wantAmount = 0.35 + smooth(1.4, 1.9, p) * 0.35 + flow * 0.2;
    if ((setWindows as any).a !== Math.round(wantAmount * 20) || (setWindows as any).t !== wantTint) {
      (setWindows as any).a = Math.round(wantAmount * 20); (setWindows as any).t = wantTint;
      setWindows(wantAmount, wantTint);
    }
    (halo.material as MeshBasicMaterial).opacity = flow * 0.18;

    // Approbation et rapport
    const s = approve * (1 + Math.sin(approve * Math.PI) * 0.25);
    check.scale.setScalar(Math.max(0.001, s));
    check.position.y = owner.g.position.y + 1.25;
    check.lookAt(camera.position);
    const rm = report.material as MeshBasicMaterial;
    rm.opacity = rep; report.position.y = 4.4 + rep * 1.1 + (opts.reduced ? 0 : Math.sin(time) * 0.05);
    report.lookAt(camera.position);

    renderer.render(scene, camera);
  }

  resize();
  window.addEventListener('resize', resize);
  raf = requestAnimationFrame(frame);

  return {
    setProgress(v: number) { progress = v; },
    setVisible(v: boolean) { visible = v; },
    resize,
    dispose() { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); renderer.dispose(); },
  };
}

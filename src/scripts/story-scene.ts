// Scène 3D de l'accueil (v3) : un immeuble au crépuscule et le trajet d'une demande.
// Appartement 4B → boîte courriel → logiciel de gestion → plombier → propriétaire → 4B.
// Tout est construit en code (aucun modèle à télécharger). La scène ne décide de rien :
// elle lit un objet `state` que la timeline GSAP du récit fait évoluer au défilement.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, Group, Mesh, MeshStandardMaterial,
  MeshBasicMaterial, BoxGeometry, PlaneGeometry, CylinderGeometry, ConeGeometry, SphereGeometry,
  TorusGeometry, TubeGeometry, CatmullRomCurve3, Vector3, HemisphereLight, DirectionalLight,
  PointLight, InstancedMesh, Object3D, ACESFilmicToneMapping, SRGBColorSpace, PCFSoftShadowMap,
  PMREMGenerator, ShaderMaterial, BackSide, AdditiveBlending, BufferGeometry, Line,
  LineDashedMaterial, CanvasTexture, DoubleSide, Points, PointsMaterial, Float32BufferAttribute,
  ExtrudeGeometry, Shape,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export type StoryState = { cam: number; alarm: number; pile: number; manual: number; connect: number; flow: number; calm: number };
export type AnchorKey = 'unit' | 'inbox' | 'pms' | 'vendor' | 'owner';

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function screenTexture() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 320;
  const g = c.getContext('2d')!;
  g.fillStyle = '#0E1A4F'; g.fillRect(0, 0, 512, 320);
  g.fillStyle = '#3D5BFF'; g.fillRect(0, 0, 512, 44);
  g.fillStyle = '#ffffff'; g.fillRect(20, 16, 120, 12);
  for (let i = 0; i < 6; i++) {
    g.fillStyle = i === 0 ? 'rgba(157,178,255,.35)' : 'rgba(255,255,255,.08)';
    g.fillRect(20, 64 + i * 40, 472, 30);
    g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(34, 75 + i * 40, 150 + (i * 37) % 120, 8);
    g.fillStyle = i < 2 ? '#2FBF86' : '#9DB2FF'; g.fillRect(420, 72 + i * 40, 56, 14);
  }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}

export function createStory(canvas: HTMLCanvasElement, state: StoryState, opts: { reduced: boolean; mobile: boolean; onAnchors?: (a: Record<AnchorKey, { x: number; y: number; vis: boolean }>) => void }) {
  const { mobile } = opts;
  const renderer = new WebGLRenderer({ canvas, antialias: !mobile, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.4 : 1.8));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.shadowMap.enabled = !mobile;
  renderer.shadowMap.type = PCFSoftShadowMap;

  const scene = new Scene();
  const horizon = new Color(0x2a2f66);
  scene.fog = new Fog(horizon, 26, 70);
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  // Ciel du crépuscule : dégradé vertical sur une sphère inversée
  const sky = new Mesh(new SphereGeometry(80, 32, 16), new ShaderMaterial({
    side: BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new Color(0x070c26) }, mid: { value: new Color(0x1c2363) }, low: { value: new Color(0x5a3d6e) } },
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 mid; uniform vec3 low; varying vec3 vP; void main(){ float h = vP.y; vec3 c = mix(low, mid, smoothstep(-0.05, 0.18, h)); c = mix(c, top, smoothstep(0.18, 0.75, h)); gl_FragColor = vec4(c,1.0); }',
  }));
  scene.add(sky);

  const camera = new PerspectiveCamera(mobile ? 52 : 36, 1, 0.1, 200);

  scene.add(new HemisphereLight(0x9fb0ff, 0x1a1838, 0.55));
  const moon = new DirectionalLight(0xbfcaff, 1.6);
  moon.position.set(-10, 18, 12);
  moon.castShadow = !mobile;
  moon.shadow.mapSize.set(1024, 1024);
  Object.assign(moon.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 50 });
  moon.shadow.bias = -0.0008; moon.shadow.radius = 4;
  scene.add(moon);
  const warmFill = new PointLight(0xffb36b, 18, 14, 2); warmFill.position.set(2, 2.5, 4); scene.add(warmFill);

  const world = new Group(); scene.add(world);
  const std = (color: number, roughness = 0.8, metalness = 0) => new MeshStandardMaterial({ color, roughness, metalness, envMapIntensity: 0.45 });

  // Sol, trottoir, gazon
  const ground = new Mesh(new PlaneGeometry(140, 140), std(0x141a3c, 0.95)); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; world.add(ground);
  const plaza = new Mesh(new CylinderGeometry(11.5, 11.5, 0.06, 72), std(0x2a3160, 0.9)); plaza.position.y = 0.03; plaza.receiveShadow = true; world.add(plaza);
  const lawn = new Mesh(new CylinderGeometry(4.4, 4.4, 0.08, 48), std(0x1f3b33, 0.95)); lawn.position.set(0, 0.04, 0); lawn.receiveShadow = true; world.add(lawn);

  // Immeuble
  const B = new Group(); world.add(B);
  const floors = 7, fh = 0.62, W = 4, D = 2.8, base = 0.3;
  const facade = std(0xe7e0cf, 0.82), trim = std(0xf4efe3, 0.7), darkTrim = std(0x2b2f45, 0.6, 0.2);
  const podium = new Mesh(new BoxGeometry(W + 0.5, base, D + 0.5), darkTrim); podium.position.y = base / 2; podium.castShadow = podium.receiveShadow = true; B.add(podium);
  const body = new Mesh(new BoxGeometry(W, floors * fh, D), facade); body.position.y = base + (floors * fh) / 2; body.castShadow = body.receiveShadow = true; B.add(body);
  for (let f = 1; f <= floors; f++) {
    const band = new Mesh(new BoxGeometry(W + 0.06, 0.06, D + 0.06), trim); band.position.y = base + f * fh - 0.03; band.castShadow = true; B.add(band);
  }
  const parapet = new Mesh(new BoxGeometry(W + 0.12, 0.22, D + 0.12), trim); parapet.position.y = base + floors * fh + 0.11; B.add(parapet);
  const roofBox = new Mesh(new BoxGeometry(1.2, 0.5, 0.9), darkTrim); roofBox.position.set(-0.9, base + floors * fh + 0.35, -0.4); roofBox.castShadow = true; B.add(roofBox);
  const tank = new Mesh(new CylinderGeometry(0.32, 0.32, 0.6, 20), std(0x8a6a4f, 0.7)); tank.position.set(1.1, base + floors * fh + 0.52, 0.3); tank.castShadow = true; B.add(tank);
  const canopy = new Mesh(new BoxGeometry(1.4, 0.06, 0.7), darkTrim); canopy.position.set(0, base + 0.75, D / 2 + 0.35); canopy.castShadow = true; B.add(canopy);
  const door = new Mesh(new PlaneGeometry(0.8, 0.65), new MeshBasicMaterial({ color: 0xffc98a })); door.position.set(0, base + 0.33, D / 2 + 0.006); B.add(door);

  // Fenêtres (instanciées) : façades avant/arrière 5 colonnes, côtés 3 colonnes
  const winGeo = new PlaneGeometry(0.46, 0.36);
  const winMat = new MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  type Win = { lit: number; front: boolean; f: number; c: number };
  const wins: Win[] = [];
  const cols = 5, side = 3;
  const total = (floors - 0) * (cols * 2 + side * 2);
  const windows = new InstancedMesh(winGeo, winMat, total);
  const d = new Object3D(); let k = 0;
  for (let f = 0; f < floors; f++) {
    const y = base + f * fh + fh * 0.5;
    for (let s = 0; s < 4; s++) {
      const n = s < 2 ? cols : side;
      for (let j = 0; j < n; j++) {
        const along = (j - (n - 1) / 2) * (s < 2 ? W / cols : D / side);
        if (s === 0) { d.position.set(along, y, D / 2 + 0.004); d.rotation.set(0, 0, 0); }
        if (s === 1) { d.position.set(-along, y, -D / 2 - 0.004); d.rotation.set(0, Math.PI, 0); }
        if (s === 2) { d.position.set(W / 2 + 0.004, y, -along); d.rotation.set(0, Math.PI / 2, 0); }
        if (s === 3) { d.position.set(-W / 2 - 0.004, y, along); d.rotation.set(0, -Math.PI / 2, 0); }
        d.updateMatrix(); windows.setMatrixAt(k++, d.matrix);
        wins.push({ lit: (Math.sin(f * 12.9898 + j * 78.233 + s * 3.1) * 43758.5453) % 1, front: s === 0, f, c: j });
      }
    }
  }
  B.add(windows);
  // Balcons en façade avant
  for (let f = 1; f < floors; f++) for (const c of [0, 2, 4]) {
    const x = (c - 2) * (W / cols);
    const slab = new Mesh(new BoxGeometry(0.62, 0.05, 0.36), trim); slab.position.set(x, base + f * fh + 0.02, D / 2 + 0.18); slab.castShadow = true; B.add(slab);
    const rail = new Mesh(new BoxGeometry(0.62, 0.22, 0.02), new MeshStandardMaterial({ color: 0x9db2ff, transparent: true, opacity: 0.25, roughness: 0.1 })); rail.position.set(x, base + f * fh + 0.15, D / 2 + 0.36); B.add(rail);
  }
  // Appartement 4B : 4e étage, colonne 3 de la façade avant
  const unitF = 3, unitC = 3;
  const unitPos = new Vector3((unitC - 2) * (W / cols), base + unitF * fh + fh * 0.5, D / 2 + 0.02);
  const unitGlow = new Mesh(new PlaneGeometry(0.62, 0.5), new MeshBasicMaterial({ color: 0xff5a36, transparent: true, opacity: 0, toneMapped: false, blending: AdditiveBlending, depthWrite: false }));
  unitGlow.position.copy(unitPos).add(new Vector3(0, 0, 0.01)); B.add(unitGlow);
  const unitLight = new PointLight(0xff5a36, 0, 4, 2); unitLight.position.copy(unitPos).add(new Vector3(0, 0, 0.6)); B.add(unitLight);

  const tint = new Color();
  const paintWindows = (warm: number, calm: number, alarm: number, t: number) => {
    wins.forEach((w, i) => {
      const isUnit = w.front && w.f === unitF && w.c === unitC;
      const on = w.lit < 0.42 + calm * 0.3;
      if (isUnit) tint.setRGB(1, 0.45 + 0.45 * (1 - alarm) - Math.sin(t * 6) * 0.15 * alarm, 0.3 * (1 - alarm));
      else if (on) tint.setHex(0xffc98a).multiplyScalar(0.75 + warm * 0.35);
      else tint.setHex(0x263056);
      windows.setColorAt(i, tint);
    });
    windows.instanceColor!.needsUpdate = true;
  };

  // Arbres
  const treeMat = std(0x1f4a3c, 0.9), trunkMat = std(0x4a3426, 0.9);
  for (const [x, z, s] of [[-3.4, 2.6, 1], [3.5, 2.4, 0.9], [-3.2, -2.4, 1.1], [3.3, -2.6, 0.95], [0, -3.6, 1], [-4.6, 0.2, 0.8], [4.7, 0, 0.85]]) {
    const t = new Group(); t.position.set(x, 0, z); t.scale.setScalar(s);
    const trunk = new Mesh(new CylinderGeometry(0.06, 0.08, 0.5, 8), trunkMat); trunk.position.y = 0.25; t.add(trunk);
    const crown = new Mesh(new ConeGeometry(0.55, 1.4, 12), treeMat); crown.position.y = 1.15; crown.castShadow = true; t.add(crown);
    world.add(t);
  }

  // Les quatre étapes du trajet, chacune sur un socle
  const pedestal = (pos: Vector3) => {
    const g = new Group(); g.position.copy(pos);
    const p = new Mesh(new CylinderGeometry(0.95, 1.05, 0.28, 40), std(0x39407a, 0.6, 0.1)); p.position.y = 0.14; p.receiveShadow = p.castShadow = true; g.add(p);
    const ring = new Mesh(new TorusGeometry(1.0, 0.035, 10, 64), new MeshBasicMaterial({ color: 0xff6a3d, toneMapped: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.29; g.add(ring);
    world.add(g);
    return { g, ring };
  };
  const P = {
    inbox: new Vector3(-7.2, 0, 3.2), pms: new Vector3(-3.6, 0, 7.6),
    vendor: new Vector3(2.4, 0, 8.2), owner: new Vector3(7.2, 0, 4.2),
  };
  if (mobile) { P.inbox.set(-5.8, 0, 3.4); P.pms.set(-2.9, 0, 7.2); P.vendor.set(2.2, 0, 7.6); P.owner.set(5.9, 0, 4.2); }
  const nodes = { inbox: pedestal(P.inbox), pms: pedestal(P.pms), vendor: pedestal(P.vendor), owner: pedestal(P.owner) };

  // Boîte courriel : pile d'enveloppes qui grossit
  const envGeo = new BoxGeometry(0.9, 0.06, 0.6);
  const envMat = std(0xf7f5ef, 0.6);
  const maxEnv = 22;
  const pile = new InstancedMesh(envGeo, envMat, maxEnv); pile.castShadow = true;
  for (let i = 0; i < maxEnv; i++) {
    d.position.set(Math.sin(i * 2.1) * 0.08, 0.32 + i * 0.065, Math.cos(i * 1.7) * 0.08);
    d.rotation.set(0, Math.sin(i * 3.3) * 0.5, 0); d.updateMatrix(); pile.setMatrixAt(i, d.matrix);
  }
  pile.count = 5; nodes.inbox.g.add(pile);
  const flapShape = new Shape(); flapShape.moveTo(-0.45, 0); flapShape.lineTo(0.45, 0); flapShape.lineTo(0, -0.32); flapShape.closePath();
  const topFlap = new Mesh(new ExtrudeGeometry(flapShape, { depth: 0.01, bevelEnabled: false }), new MeshStandardMaterial({ color: 0xe0663a, roughness: 0.5 }));
  topFlap.rotation.x = -Math.PI / 2; nodes.inbox.g.add(topFlap);

  // Logiciel de gestion : écran
  const mon = new Group(); mon.position.y = 0.28; nodes.pms.g.add(mon);
  const stand = new Mesh(new BoxGeometry(0.12, 0.7, 0.12), std(0x2b2f45, 0.4, 0.5)); stand.position.y = 0.35; mon.add(stand);
  const foot = new Mesh(new BoxGeometry(0.6, 0.04, 0.36), std(0x2b2f45, 0.4, 0.5)); foot.position.y = 0.02; mon.add(foot);
  const screen = new Mesh(new RoundedBoxGeometry(1.7, 1.06, 0.08, 3, 0.03), std(0x1b1f33, 0.35, 0.4)); screen.position.y = 1.15; screen.castShadow = true; mon.add(screen);
  const ui = new Mesh(new PlaneGeometry(1.58, 0.96), new MeshBasicMaterial({ map: screenTexture(), toneMapped: false })); ui.position.set(0, 1.15, 0.045); mon.add(ui);
  mon.rotation.y = 0.35;

  // Plombier : coffre à outils
  const tb = new Group(); tb.position.y = 0.28; nodes.vendor.g.add(tb);
  const box = new Mesh(new RoundedBoxGeometry(1.2, 0.55, 0.6, 3, 0.05), std(0xd9532c, 0.5, 0.1)); box.position.y = 0.3; box.castShadow = true; tb.add(box);
  const lid = new Mesh(new BoxGeometry(1.22, 0.06, 0.62), std(0xb8431f, 0.5)); lid.position.y = 0.6; tb.add(lid);
  const handle = new Mesh(new TorusGeometry(0.22, 0.04, 8, 20, Math.PI), std(0x2b2f45, 0.3, 0.6)); handle.position.y = 0.63; tb.add(handle);
  const wrench = new Mesh(new BoxGeometry(0.9, 0.08, 0.14), std(0xc9cfe6, 0.25, 0.9)); wrench.position.set(0.1, 0.95, 0); wrench.rotation.z = 0.5; wrench.castShadow = true; tb.add(wrench);
  tb.rotation.y = -0.3;

  // Propriétaire : petite maison
  const house = new Group(); house.position.y = 0.28; nodes.owner.g.add(house);
  const hb = new Mesh(new BoxGeometry(0.9, 0.7, 0.8), std(0xf1ead8, 0.8)); hb.position.y = 0.35; hb.castShadow = true; house.add(hb);
  const roofShape = new Shape(); roofShape.moveTo(-0.56, 0); roofShape.lineTo(0.56, 0); roofShape.lineTo(0, 0.45); roofShape.closePath();
  const roof = new Mesh(new ExtrudeGeometry(roofShape, { depth: 0.9, bevelEnabled: false }), std(0x3d5bff, 0.5)); roof.position.set(0, 0.7, -0.45); roof.castShadow = true; house.add(roof);
  const hw = new Mesh(new PlaneGeometry(0.22, 0.22), new MeshBasicMaterial({ color: 0xffc98a })); hw.position.set(0.18, 0.4, 0.405); house.add(hw);
  const hd = new Mesh(new PlaneGeometry(0.2, 0.34), new MeshBasicMaterial({ color: 0x2b2f45 })); hd.position.set(-0.18, 0.17, 0.405); house.add(hd);

  // Trajet : 4B → courriel → logiciel → plombier → propriétaire → 4B
  const lift = (v: Vector3, h: number) => v.clone().setY(h);
  const pts = [
    unitPos.clone().add(new Vector3(0, 0, 0.3)),
    lift(unitPos.clone().lerp(P.inbox, 0.5), 4.6),
    lift(P.inbox, 2.2),
    lift(P.inbox.clone().lerp(P.pms, 0.5), 3.4),
    lift(P.pms, 2.6),
    lift(P.pms.clone().lerp(P.vendor, 0.5), 3.4),
    lift(P.vendor, 2.0),
    lift(P.vendor.clone().lerp(P.owner, 0.5), 3.4),
    lift(P.owner, 2.1),
    lift(P.owner.clone().lerp(unitPos, 0.5), 4.8),
    unitPos.clone().add(new Vector3(0.25, 0.1, 0.3)),
  ];
  const path = new CatmullRomCurve3(pts, false, 'catmullrom', 0.4);
  const dashed = new Line(new BufferGeometry().setFromPoints(path.getPoints(300)), new LineDashedMaterial({ color: 0xff6a3d, dashSize: 0.28, gapSize: 0.22, transparent: true, opacity: 0 }));
  dashed.computeLineDistances(); world.add(dashed);
  const tubeGeo = new TubeGeometry(path, 400, 0.05, 8, false);
  const tubeIdx = tubeGeo.index!.count;
  const tube = new Mesh(tubeGeo, new MeshBasicMaterial({ color: 0x6f8bff, toneMapped: false, transparent: true, opacity: 0.95 }));
  tube.geometry.setDrawRange(0, 0); world.add(tube);
  const tubeGlow = new Mesh(new TubeGeometry(path, 400, 0.16, 8, false), new MeshBasicMaterial({ color: 0x3d5bff, transparent: true, opacity: 0.18, blending: AdditiveBlending, depthWrite: false, toneMapped: false }));
  tubeGlow.geometry.setDrawRange(0, 0); world.add(tubeGlow);

  // Paquets lumineux sur le trajet
  const pCount = mobile ? 40 : 80;
  const pGeo = new BufferGeometry();
  pGeo.setAttribute('position', new Float32BufferAttribute(new Float32Array(pCount * 3), 3));
  const pMat = new PointsMaterial({ color: 0xcfe0ff, size: mobile ? 0.22 : 0.18, transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false, toneMapped: false });
  const particles = new Points(pGeo, pMat); world.add(particles);
  const stuck = new Mesh(new SphereGeometry(0.16, 16, 16), new MeshBasicMaterial({ color: 0xff6a3d, toneMapped: false, transparent: true, opacity: 0 })); world.add(stuck);

  // Poussière lumineuse dans l'air
  const dust = new Points((() => { const g = new BufferGeometry(); const a = new Float32Array(300 * 3); for (let i = 0; i < 300; i++) { a[i * 3] = (Math.random() - 0.5) * 40; a[i * 3 + 1] = Math.random() * 14; a[i * 3 + 2] = (Math.random() - 0.5) * 40; } g.setAttribute('position', new Float32BufferAttribute(a, 3)); return g; })(),
    new PointsMaterial({ color: 0x9db2ff, size: 0.05, transparent: true, opacity: 0.5, depthWrite: false }));
  world.add(dust);

  // Caméra : une position par chapitre [position, cible]
  const K: [Vector3, Vector3][] = mobile ? [
    [new Vector3(13, 10, 20), new Vector3(0, 6.6, 0)],
    [new Vector3(6.5, 6.2, 15), new Vector3(0, 5.4, 1)],
    [new Vector3(-3.5, 5.6, 11), new Vector3(-5.2, 3.6, 3.2)],
    [new Vector3(0, 20, 22), new Vector3(0, 4.5, 3.5)],
    [new Vector3(9, 13, 20), new Vector3(0, 4, 4)],
    [new Vector3(-6, 19, 22), new Vector3(0, 4.5, 2.5)],
  ] : [
    [new Vector3(13, 7.5, 15), new Vector3(-3.4, 3.1, 0.5)],
    [new Vector3(7.5, 4.6, 13.5), new Vector3(-1.6, 3.0, 1)],
    [new Vector3(-3.4, 4.6, 10.5), new Vector3(-5.4, 2.2, 3.2)],
    [new Vector3(-2, 15, 19), new Vector3(1.5, 1.4, 4)],
    [new Vector3(11, 8.5, 17), new Vector3(2.2, 1.6, 4)],
    [new Vector3(-9, 16, 17), new Vector3(1.8, 1.8, 2.5)],
  ];
  const camPos = new Vector3(), camTarget = new Vector3();
  const curPos = K[0][0].clone(), curTarget = K[0][1].clone();

  const anchorsWorld: Record<AnchorKey, () => Vector3> = {
    unit: () => unitPos.clone().add(new Vector3(0, 0.45, 0.2)),
    inbox: () => P.inbox.clone().setY(2.1),
    pms: () => P.pms.clone().setY(2.5),
    vendor: () => P.vendor.clone().setY(1.7),
    owner: () => P.owner.clone().setY(1.75),
  };
  const anchorOut = {} as Record<AnchorKey, { x: number; y: number; vis: boolean }>;
  const proj = new Vector3();

  let visible = true, raf = 0, last = performance.now(), time = 0, w = 1, h = 1;
  let lastPaint = '';
  const red = new Color(0xff6a3d), blue = new Color(0x6f8bff), green = new Color(0x2fbf86), tmpC = new Color();

  function resize() {
    w = canvas.clientWidth; h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    if (!visible) { last = now; return; }
    const dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now;
    if (!opts.reduced) time += dt;
    const s = state;

    const i0 = Math.min(K.length - 1, Math.floor(s.cam)), i1 = Math.min(K.length - 1, i0 + 1);
    const t = ease(clamp01(s.cam - i0));
    camPos.lerpVectors(K[i0][0], K[i1][0], t);
    camTarget.lerpVectors(K[i0][1], K[i1][1], t);
    if (!opts.reduced && s.cam < 0.6) { camPos.x += Math.sin(time * 0.25) * 0.8 * (1 - s.cam); camPos.y += Math.sin(time * 0.31) * 0.3; }
    const follow = opts.reduced ? 1 : 1 - Math.pow(0.002, dt);
    curPos.lerp(camPos, follow); curTarget.lerp(camTarget, follow);
    camera.position.copy(curPos); camera.lookAt(curTarget);

    // Fenêtres : repeintes seulement quand l'état change
    const key = `${(s.calm * 10) | 0}-${(s.alarm * 10) | 0}-${s.alarm > 0.05 ? (time * 6) | 0 : 0}`;
    if (key !== lastPaint) { lastPaint = key; paintWindows(1 - s.manual * 0.3, s.calm, s.alarm, time); }
    (unitGlow.material as MeshBasicMaterial).opacity = s.alarm * (0.55 + Math.sin(time * 6) * 0.25);
    unitLight.intensity = s.alarm * 6;

    pile.count = Math.round(5 + s.pile * (maxEnv - 5));
    topFlap.position.y = 0.32 + pile.count * 0.065 + 0.04;

    // Anneaux des socles : rouge (manuel) → bleu (relié) → vert (terminé)
    const ringColor = tmpC.copy(red).lerp(blue, s.connect).lerp(green, s.calm);
    Object.values(nodes).forEach((n, i) => {
      (n.ring.material as MeshBasicMaterial).color.copy(ringColor);
      n.ring.scale.setScalar(1 + Math.sin(time * 2 + i) * 0.03);
    });

    (dashed.material as LineDashedMaterial).opacity = s.manual * (0.75 + Math.sin(time * 9) * 0.15);
    const draw = Math.floor((tubeIdx * clamp01(s.connect)) / 3) * 3;
    tube.geometry.setDrawRange(0, draw); tubeGlow.geometry.setDrawRange(0, draw);

    // Point rouge qui avance, s'arrête, hésite (manuel)
    const sm = stuck.material as MeshBasicMaterial;
    sm.opacity = s.manual;
    const cyc = (time * 0.08) % 1;
    const stepU = Math.floor(cyc * 5) / 5 + Math.min(0.2, (cyc * 5 % 1) * 0.5) * (cyc * 5 % 1 > 0.6 ? 1 : 0.15);
    path.getPoint(Math.min(0.999, stepU), stuck.position);

    // Flux automatisé
    pMat.opacity = s.flow;
    if (s.flow > 0.01) {
      const arr = pGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < pCount; i++) { path.getPoint(((i / pCount) + time * 0.09) % 1, proj); arr[i * 3] = proj.x; arr[i * 3 + 1] = proj.y; arr[i * 3 + 2] = proj.z; }
      pGeo.attributes.position.needsUpdate = true;
    }

    dust.rotation.y = time * 0.01;
    mon.rotation.y = 0.35 + Math.sin(time * 0.6) * 0.05;
    wrench.rotation.z = 0.5 + Math.sin(time * 1.4) * 0.08;

    // Points d'ancrage projetés à l'écran pour les étiquettes HTML
    if (opts.onAnchors) {
      (Object.keys(anchorsWorld) as AnchorKey[]).forEach((a) => {
        proj.copy(anchorsWorld[a]()).project(camera);
        anchorOut[a] = { x: (proj.x * 0.5 + 0.5) * w, y: (-proj.y * 0.5 + 0.5) * h, vis: proj.z < 1 && Math.abs(proj.x) < 1.1 && Math.abs(proj.y) < 1.1 };
      });
      opts.onAnchors(anchorOut);
    }

    renderer.render(scene, camera);
  }

  resize();
  const ro = new ResizeObserver(resize); ro.observe(canvas);
  raf = requestAnimationFrame(frame);

  return {
    setVisible(v: boolean) { visible = v; },
    dispose() { cancelAnimationFrame(raf); ro.disconnect(); renderer.dispose(); },
  };
}

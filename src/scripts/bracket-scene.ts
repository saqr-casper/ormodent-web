import * as THREE from 'three';
import { baseGeometry, bodyGeometry, doorGeometry, meshPadGeometry, meshTexture, wireGeometry, WIRE_HALF, WIRE_Y, wireDrop } from './bracket-geometry';

/**
 * The home page's pinned 3D stage. One scroll-driven timeline (p = 0 → 1 across the tall
 * section) moves the bracket through four beats:
 *   hero      — assembled, turning slowly beside the headline
 *   anatomy   — centred, it comes apart and each part is labelled
 *   closing   — it closes up again, the door sliding shut over the wire
 *   outro     — back beside the closing line
 * The page reads the same beats from data attributes, so copy and motion stay in step.
 */

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const TAU = Math.PI * 2;

const ACCENT = 0x1da1dc; // Ormodent blue

/** A dark studio of glowing panels: what the polished steel reflects. */
function studio(renderer: THREE.WebGLRenderer) {
  const env = new THREE.Scene();
  // Flat machined faces mirror whatever sits behind the camera or above the part: the studio
  // is a soft grey room with broad panels on every side, so no face ever turns black.
  env.background = new THREE.Color(0x3f474f);
  const panel = (w: number, h: number, color: THREE.ColorRepresentation, k: number, pos: [number, number, number]) => {
    const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide, toneMapped: false });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
    mesh.position.set(...pos);
    mesh.lookAt(0, 0, 0);
    env.add(mesh);
  };
  panel(26, 12, 0xffffff, 6.5, [0, 15, 4]); // overhead softbox
  panel(24, 9, 0xffffff, 4, [0, 10, -14]); // high back panel: what the tilted top faces see
  panel(18, 12, 0xffffff, 2.6, [-5, 4, 16]); // broad front fill, behind the camera
  panel(12, 20, 0xd8e6ff, 2.8, [-15, 3, 2]); // cool panel, left
  panel(12, 20, 0xf2f4f6, 2.4, [15, 3, 4]); // neutral panel, right
  panel(2, 18, ACCENT, 3, [12, 3, -11]); // brand-blue strip, back right
  panel(2, 18, 0xffffff, 3.2, [-11, 3, -11]); // white strip, back left
  panel(20, 3, 0xffffff, 2.4, [0, -4, -15]); // back rim
  panel(30, 30, 0x58606a, 1, [0, -16, 0]); // floor bounce
  const pmrem = new THREE.PMREMGenerator(renderer);
  const tex = pmrem.fromScene(env, 0.035, 0.1, 100, { size: 512 }).texture;
  pmrem.dispose();
  return tex;
}

function dustSprite() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.35)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

type Callout = {
  el: HTMLElement;
  part: THREE.Object3D;
  /** The labelled point, in the part's own frame (it turns and moves with the part). */
  at3: THREE.Vector3;
  side: 1 | -1;
  at: number;
  dot: SVGCircleElement;
  line: SVGPathElement;
};

export function mountBracketStage(stage: HTMLElement) {
  const canvas = stage.querySelector<HTMLCanvasElement>('[data-canvas]')!;
  const pin = stage.querySelector<HTMLElement>('[data-pin]')!;
  const svg = stage.querySelector<SVGSVGElement>('[data-lines]')!;
  const beats = [...stage.querySelectorAll<HTMLElement>('[data-beat]')];
  const bar = stage.querySelector<HTMLElement>('[data-progress]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    stage.classList.add('no-webgl');
    return;
  }
  const small = Math.min(innerWidth, innerHeight) < 700;
  const q = small ? 0.75 : 1.2; // geometry detail
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.environment = studio(renderer);
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 400);

  scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x0b0d0e, 0.35));
  const key = new THREE.DirectionalLight(0xffffff, 2.6);
  key.position.set(6, 10, 10);
  const rim = new THREE.DirectionalLight(ACCENT, 4.2);
  rim.position.set(9, 3, -10);
  const fill = new THREE.DirectionalLight(0x9cc3ff, 0.9);
  fill.position.set(-10, 2, 5);
  scene.add(key, rim, fill);

  // Materials: mirror-polished 17-4 stainless for the body and door, a satin archwire,
  // a blasted pad with its woven retention mesh underneath.
  const steel = new THREE.MeshPhysicalMaterial({ color: 0xe6e9ec, metalness: 1, roughness: 0.17, envMapIntensity: 1.3 });
  const doorSteel = steel.clone();
  const wireMat = new THREE.MeshPhysicalMaterial({ color: 0xd3d8de, metalness: 1, roughness: 0.2, envMapIntensity: 1.25, side: THREE.DoubleSide });
  const padSteel = new THREE.MeshPhysicalMaterial({ color: 0xcdd2d7, metalness: 1, roughness: 0.32, envMapIntensity: 1.25 });
  const weave = meshTexture();
  const meshMat = new THREE.MeshPhysicalMaterial({
    color: 0xb4bbc2,
    metalness: 1,
    roughness: 0.42,
    bumpMap: weave,
    bumpScale: 2.2,
    roughnessMap: weave,
    envMapIntensity: 1.1,
    side: THREE.DoubleSide,
  });
  const engraving = new THREE.MeshPhysicalMaterial({ color: 0x4a5058, metalness: 1, roughness: 0.45 });

  const assembly = new THREE.Group();
  const base = new THREE.Group();
  base.add(new THREE.Mesh(baseGeometry(q), padSteel), new THREE.Mesh(meshPadGeometry(), meshMat));
  const body = new THREE.Mesh(bodyGeometry(q), steel);
  const w = wireGeometry(q);
  const wire = new THREE.Group();
  wire.add(new THREE.Mesh(w.tube, wireMat), ...w.caps.map((c) => new THREE.Mesh(c, wireMat)));
  const d = doorGeometry(q);
  const door = new THREE.Group();
  door.add(new THREE.Mesh(d.door, doorSteel), new THREE.Mesh(d.line, engraving));
  assembly.add(base, body, wire, door);
  // The assembled bracket runs from y = 0 (pad) to about 2.1 (door): centre it on the pivot,
  // then tip it towards the camera so the labial face, the door and the wire read clearly.
  assembly.position.y = -1.05;
  const TILT = 0.52;
  const inner = new THREE.Group();
  inner.add(assembly);
  const rig = new THREE.Group();
  rig.add(inner);
  scene.add(rig);

  // How far each part travels when the bracket comes apart, what it is called, and a plain
  // box around it for picking (much cheaper to hit-test than the real mesh).
  type Part = {
    o: THREE.Object3D;
    open: number;
    name: string;
    note: string;
    callout: string;
    mats: THREE.MeshPhysicalMaterial[];
    pick: [x0: number, x1: number, y0: number, y1: number, z0: number, z1: number];
    glow: number;
  };
  const parts: Part[] = [
    { o: door, open: 2.9, name: 'Volet coulissant', note: 'Facile à ouvrir et à fermer pendant tout le traitement', callout: 'door', mats: [doorSteel], pick: [-0.75, 0.75, 1.78, 2.3, -1.1, 1.1], glow: 0 },
    { o: wire, open: 1.55, name: 'Arc Damon Ultima™', note: 'Rectangulaire à bords arrondis, .018 × .0275', callout: 'wire', mats: [wireMat], pick: [-WIRE_HALF, WIRE_HALF, 0.85, 1.85, -0.36, 0.36], glow: 0 },
    { o: body, open: 0, name: 'Corps du bracket', note: 'Gorge en parallélogramme, 4 parois solides', callout: 'slot', mats: [steel], pick: [-1.45, 1.45, 0.25, 1.99, -1.5, 1.5], glow: 0 },
    { o: base, open: -1.75, name: 'Base en treillis', note: 'Calibre 80 : adhérence optimale, dépose facile', callout: 'base', mats: [padSteel, meshMat], pick: [-1.8, 1.8, -0.12, 0.4, -1.62, 1.62], glow: 0 },
  ];
  const pickables: THREE.Mesh[] = [];
  const hidden = new THREE.MeshBasicMaterial({ visible: false });
  for (const part of parts) {
    const [x0, x1, y0, y1, z0, z1] = part.pick;
    const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), hidden);
    m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    m.userData.part = part;
    part.o.add(m);
    pickables.push(m);
    for (const mat of part.mats) mat.emissive = new THREE.Color(ACCENT);
  }
  // Screen-space size of the bracket (world units, tilt included): closed, open, and how far
  // the open one's middle sits above the closed one's. The wire makes it wide rather than tall.
  const SPAN = { closedH: 3.4, closedW: 2 * WIRE_HALF + 0.3, openH: 8.4, openW: 2 * WIRE_HALF + 0.6, rise: 0.5 };
  // During the guided anatomy the bracket holds a three-quarter view (radians of turn).
  const ANATOMY_YAW = -0.62;

  // Dust in the light.
  const N = small ? 220 : 460;
  const dustPos = new Float32Array(N * 3);
  const dustSpeed = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 40;
    dustPos[i * 3 + 1] = (Math.random() - 0.5) * 26;
    dustPos[i * 3 + 2] = -18 + Math.random() * 24;
    dustSpeed[i] = 0.08 + Math.random() * 0.25;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({ size: 0.12, map: dustSprite(), color: 0x9fd6f2, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  scene.add(dust);

  // Callouts: label elements tied to a point on a part, with a leader line drawn to them.
  const NS = 'http://www.w3.org/2000/svg';
  const anchors: Record<string, { part: THREE.Object3D; at3: THREE.Vector3 }> = {
    door: { part: door, at3: new THREE.Vector3(0.3, 2.06, -0.55) },
    wire: { part: wire, at3: new THREE.Vector3(-2.8, WIRE_Y - wireDrop(-2.8) + 0.2, 0) },
    slot: { part: body, at3: new THREE.Vector3(1.2, 1.5, 0) },
    wings: { part: body, at3: new THREE.Vector3(-0.95, 1.95, 1.2) },
    base: { part: base, at3: new THREE.Vector3(1.25, 0.1, -0.9) },
  };
  const callouts: Callout[] = [...stage.querySelectorAll<HTMLElement>('[data-callout]')].map((el) => {
    const a = anchors[el.dataset.callout!];
    const line = document.createElementNS(NS, 'path');
    const dot = document.createElementNS(NS, 'circle');
    dot.setAttribute('r', '4');
    svg.append(line, dot);
    return { el, ...a, side: el.dataset.side === 'left' ? -1 : 1, at: Number(el.dataset.at), dot, line };
  });

  let W = 0;
  let H = 0;
  let compact = false;
  let titleBottom = 0;
  const title = stage.querySelector<HTMLElement>('.beat--title');
  const resize = () => {
    const r = pin.getBoundingClientRect();
    W = r.width;
    H = r.height;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    compact = W < 820;
    stage.classList.toggle('is-compact', compact);
    titleBottom = title ? title.offsetTop + title.offsetHeight : H * 0.2;
  };
  resize();
  new ResizeObserver(resize).observe(pin);

  // Drag to turn the bracket (with inertia), click or tap a part to open it and name it.
  const user = { yaw: 0, pitch: 0, vel: 0, open: 0, openTo: 0, idle: 0 };
  let selected: Part | null = null;
  let hovered: Part | null = null;
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const partAt = (x: number, y: number) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(pickables, false)[0];
    return hit ? (hit.object.userData.part as Part) : null;
  };
  const drag = { on: false, id: 0, x: 0, y: 0, t: 0, moved: 0 };
  canvas.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    Object.assign(drag, { on: true, id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), moved: 0 });
    user.vel = 0;
    canvas.setPointerCapture(e.pointerId);
    stage.classList.add('is-grabbing');
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag.on) {
      if (e.pointerType === 'mouse') {
        hovered = partAt(e.clientX, e.clientY);
        canvas.style.cursor = hovered ? 'pointer' : '';
      }
      return;
    }
    const now = performance.now();
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    const dt = Math.max(1, now - drag.t) / 1000;
    user.yaw += dx * 0.011;
    user.pitch = clamp(user.pitch + dy * 0.006, -0.45, 0.5);
    user.vel = lerp(user.vel, (dx * 0.011) / dt, 0.5);
    drag.moved += Math.abs(dx) + Math.abs(dy);
    Object.assign(drag, { x: e.clientX, y: e.clientY, t: now });
    user.idle = 0;
  });
  const release = (e: PointerEvent, cancelled = false) => {
    if (!drag.on || e.pointerId !== drag.id) return;
    drag.on = false;
    stage.classList.remove('is-grabbing');
    if (performance.now() - drag.t > 80) user.vel = 0; // held still before letting go: no fling
    if (cancelled || drag.moved > 6) return;
    // A click: open on a part (or switch part), close on the same part or on empty space.
    const hit = partAt(e.clientX, e.clientY);
    if (hit && hit !== selected) {
      selected = hit;
      user.openTo = 1;
    } else {
      selected = null;
      user.openTo = 0;
    }
    stage.classList.toggle('has-selection', !!selected);
  };
  canvas.addEventListener('pointerup', (e) => release(e));
  canvas.addEventListener('pointercancel', (e) => release(e, true));
  canvas.addEventListener('pointerleave', () => {
    hovered = null;
    canvas.style.cursor = '';
  });

  // A label that follows the chosen (or hovered) part outside the guided anatomy beat.
  const tip = document.createElement('div');
  tip.className = 'part-tip';
  tip.innerHTML = '<strong></strong><span></span>';
  pin.append(tip);
  const hint = stage.querySelector<HTMLElement>('[data-hint]');
  let tipFor: Part | null = null;

  // Pointer parallax.
  const look = { x: 0, y: 0, tx: 0, ty: 0 };
  addEventListener(
    'pointermove',
    (e) => {
      look.tx = (e.clientX / innerWidth - 0.5) * 2;
      look.ty = (e.clientY / innerHeight - 0.5) * 2;
    },
    { passive: true },
  );

  let visible = true;
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) loop();
  }).observe(stage);
  document.addEventListener('visibilitychange', () => !document.hidden && loop());

  const clock = new THREE.Clock();
  const t0 = performance.now();
  let spin = 0.35;
  // The anatomy view is latched to the turn nearest the free spin when the beat starts,
  // so the bracket eases round the short way and never unwinds whole turns.
  let anatomyYaw: number | null = null;
  let raf = 0;
  const tmp = new THREE.Vector3();
  const beatState = new Map<HTMLElement, string>();

  function progress() {
    const r = stage.getBoundingClientRect();
    const total = r.height - innerHeight;
    return total > 0 ? clamp(-r.top / total) : 0;
  }

  const toScreen = (v: THREE.Vector3) => {
    v.project(camera);
    return { x: (v.x * 0.5 + 0.5) * W, y: (-v.y * 0.5 + 0.5) * H };
  };
  // Distance that fits a span to a share of the screen's height (h) or width (w).
  const fit = (spanH: number, shareH: number, spanW: number, shareW: number, tan: number) =>
    Math.max(spanH / shareH / (2 * tan), spanW / shareW / (2 * tan * camera.aspect));

  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05);
    const p = progress();
    // The opening: parts fly in and settle, the camera eases in.
    const intro = reduced ? 1 : easeInOut(clamp((performance.now() - t0 - 250) / 2200));

    // Beats.
    const toCentre = smooth(0.1, 0.28, p);
    const opened = easeInOut(smooth(0.28, 0.5, p)) * (1 - easeInOut(smooth(0.76, 0.88, p)));
    const back = smooth(0.86, 0.97, p);
    // Leaving the hero (before the outro) closes anything the visitor opened.
    if (p > 0.16 && p < 0.9) user.openTo = 0;
    user.open += (user.openTo - user.open) * (1 - Math.pow(0.0015, dt));
    const handOpen = easeInOut(clamp(user.open));
    const apart = Math.max(opened, 1 - intro, handOpen);

    for (const { o, open } of parts) o.position.y = open * apart;
    // The door slides gingivally to open before it lifts, and slides home last when closing.
    const slid = Math.max(clamp(apart * 3), p > 0.6 ? 1 - smooth(0.875, 0.915, p) : 0);
    door.position.z = -0.95 * slid;
    // The pad tips forward as it drops, showing the retention mesh underneath.
    base.rotation.x = -1.05 * apart;

    // Framing. Hero and outro: the closed bracket sits right of the copy, its wire within the
    // right half. Anatomy: the open bracket fits the space under the title, centred in it.
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const room = Math.max(0.4, (H - titleBottom - 40) / H); // share of the height under the title
    const distHero = compact ? fit(SPAN.closedH, 0.3, SPAN.closedW, 0.92, tan) : fit(SPAN.closedH, 0.44, SPAN.closedW, 0.42, tan);
    const distOpen = fit(SPAN.openH, room * 0.9, SPAN.openW, compact ? 0.94 : 0.62, tan);
    const distHand = fit(SPAN.openH, compact ? 0.62 : 0.8, SPAN.openW, compact ? 0.94 : 0.52, tan); // opened by hand, in place
    const dist = lerp(lerp(lerp(distHero, distHero * 1.08, toCentre) * lerp(1, 1.12, back), distHand, handOpen * (1 - opened)), distOpen, opened) + (1 - intro) * 14;
    const halfW = tan * dist * camera.aspect;
    const halfH = tan * dist;
    const side = compact ? 0 : halfW * (W < 1280 ? 0.52 : 0.5);
    const centred = toCentre * (1 - back);
    // Screen offset of the free space's middle, in world units at the bracket's depth.
    const below = ((titleBottom + 40 + H) / 2 / H - 0.5) * 2 * halfH;
    rig.position.x = lerp(side, 0, centred);
    rig.position.y = lerp((compact ? halfH * 0.4 : 0) - SPAN.rise * handOpen, -below - SPAN.rise, opened);
    rig.rotation.z = lerp(-0.12, 0, centred);
    camera.position.set(0, 0, dist);
    camera.lookAt(0, 0, 0);

    // Turning: the idle spin pauses while the visitor holds or has just let go; a fling coasts.
    // From the anatomy on, it eases into a fixed three-quarter view instead.
    user.idle += dt;
    const auto = drag.on ? 0 : smooth(1.2, 3, user.idle);
    // Once the anatomy begins the view stays at three-quarters through the outro, with a slow sway.
    const held = smooth(0.12, 0.3, p);
    if (held > 0 && anatomyYaw === null) anatomyYaw = ANATOMY_YAW + TAU * Math.round((spin - ANATOMY_YAW) / TAU);
    if (held === 0) anatomyYaw = null;
    if (!reduced) spin += dt * (0.3 - 0.18 * handOpen) * auto * (1 - held);
    if (!drag.on) {
      user.yaw += user.vel * dt;
      user.vel *= Math.pow(0.04, dt);
      user.pitch *= Math.pow(0.2, dt * auto);
    }
    look.x += (look.tx - look.x) * 0.05;
    look.y += (look.ty - look.y) * 0.05;
    const sway = reduced ? 0 : Math.sin((performance.now() - t0) / 2600) * 0.38 * smooth(0.88, 0.98, p);
    const yaw = anatomyYaw === null ? spin : lerp(spin, anatomyYaw + sway, easeInOut(held));
    assembly.rotation.y = yaw + look.x * 0.18 * auto + user.yaw;
    inner.rotation.x = TILT + look.y * 0.06 * auto + user.pitch;

    // The chosen part glows faintly blue; a hovered one a little less.
    for (const part of parts) {
      const want = part === selected ? 1 : part === hovered ? 0.55 : 0;
      part.glow += (want - part.glow) * (1 - Math.pow(0.002, dt));
      for (const mat of part.mats) mat.emissiveIntensity = part.glow * 0.2;
    }

    const pos = dustGeo.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < N; i++) {
      let y = pos.getY(i) + dustSpeed[i] * dt * (reduced ? 0 : 1);
      if (y > 13) y = -13;
      pos.setY(i, y);
    }
    pos.needsUpdate = true;
    dust.rotation.y = p * 0.4;

    renderer.render(scene, camera);

    // Copy beats: each fades on its own window, read from data-beat="in,out".
    for (const el of beats) {
      const [a, b] = el.dataset.beat!.split(',').map(Number);
      const o = smooth(a, a + 0.06, p) * (1 - smooth(b - 0.06, b, p));
      const key = o.toFixed(3);
      if (beatState.get(el) === key) continue;
      beatState.set(el, key);
      el.style.opacity = key;
      el.style.transform = `translate3d(0, ${(1 - o) * 24}px, 0)`;
      el.style.visibility = o < 0.01 ? 'hidden' : 'visible';
    }

    // Callouts follow their parts on screen.
    let active = -1;
    callouts.forEach((c, i) => {
      if (p >= c.at) active = i;
    });
    const placed: { c: Callout; x: number; y: number; top: number; h: number; shown: number }[] = [];
    for (const [i, c] of callouts.entries()) {
      c.el.classList.toggle('is-focus', !!selected && selected.callout === c.el.dataset.callout);
      const o = smooth(c.at, c.at + 0.05, p) * (1 - smooth(0.74, 0.79, p));
      const shown = compact ? (i === active ? o : 0) : o;
      c.el.style.opacity = shown.toFixed(3);
      c.el.style.visibility = shown < 0.01 ? 'hidden' : 'visible';
      if (compact || shown < 0.01) {
        c.line.style.opacity = c.dot.style.opacity = '0';
        if (compact) c.el.style.transform = '';
        continue;
      }
      const { x, y } = toScreen(c.part.localToWorld(tmp.copy(c.at3)));
      const h = c.el.offsetHeight;
      placed.push({ c, x, y, top: y - h / 2, h, shown });
    }
    for (const sideOf of [-1, 1]) {
      const col = placed.filter((q) => q.c.side === sideOf).sort((a, b) => a.y - b.y);
      if (col[0]) col[0].top = Math.max(col[0].top, titleBottom + 16);
      for (let k = 1; k < col.length; k++) col[k].top = Math.max(col[k].top, col[k - 1].top + col[k - 1].h + 14);
      // If the column now runs off the bottom, slide it back up.
      const last = col[col.length - 1];
      const over = last ? last.top + last.h - (H - 16) : 0;
      if (over > 0) col.forEach((q) => (q.top -= over));
    }
    // Labels stand in a column beyond the bracket's widest reach on their side.
    const edge = (sideOf: number) => {
      const p0 = toScreen(rig.localToWorld(tmp.set(sideOf * SPAN.openW * 0.5, 0, 0)));
      return p0.x;
    };
    const colX = { [-1]: edge(-1) - 18, [1]: edge(1) + 18 } as Record<number, number>;
    for (const { c, x, y, top, h, shown } of placed) {
      const w = c.el.offsetWidth;
      const lx = c.side > 0 ? Math.max(colX[1], x + 40) : Math.min(colX[-1], x - 40);
      const ly = top + h / 2;
      const left = clamp(c.side > 0 ? lx + 12 : lx - 12 - w, 16, W - w - 16);
      const tx = c.side > 0 ? Math.min(lx, left - 12) : Math.max(lx, left + w + 12);
      c.el.style.transform = `translate3d(${left}px, ${top}px, 0)`;
      // Out level from the dot, then an elbow to the label.
      const drawn = smooth(c.at, c.at + 0.035, p);
      const ex = lerp(x, tx, 0.55);
      const end = { x: lerp(x, tx, drawn), y: lerp(y, ly, smooth(0.45, 1, drawn)) };
      c.line.setAttribute('d', `M${x},${y} L${lerp(x, ex, Math.min(1, drawn / 0.45))},${y} L${end.x},${end.y}`);
      c.dot.setAttribute('cx', String(x));
      c.dot.setAttribute('cy', String(y));
      c.line.style.opacity = c.dot.style.opacity = shown.toFixed(3);
    }
    // Part label: shown for the chosen (else hovered) part while the guided labels are away.
    const guided = smooth(0.38, 0.42, p) * (1 - smooth(0.74, 0.79, p));
    const focus = guided < 0.5 ? (selected ?? hovered) : null;
    if (focus && focus !== tipFor) {
      tip.querySelector('strong')!.textContent = focus.name;
      tip.querySelector('span')!.textContent = focus.note;
    }
    tipFor = focus ?? tipFor;
    tip.classList.toggle('is-on', !!focus);
    if (tipFor) {
      const [x0, x1, y0, y1, z0, z1] = tipFor.pick;
      const s = toScreen(tipFor.o.localToWorld(tmp.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)));
      const tw = tip.offsetWidth;
      const left = s.x + 90 + tw > W - 16 ? s.x - 90 - tw : s.x + 90;
      tip.style.transform = `translate3d(${clamp(left, 16, W - tw - 16)}px, ${clamp(s.y - tip.offsetHeight / 2, 90, H - tip.offsetHeight - 16)}px, 0)`;
    }
    // The "drag / click" hint sits under the bracket in the hero.
    if (hint) {
      const s = toScreen(rig.localToWorld(tmp.set(0, -SPAN.closedH * 0.62, 0)));
      hint.style.left = `${clamp(s.x, 140, W - 140)}px`;
      hint.style.top = `${clamp(s.y + 18, 0, H - 60)}px`;
      hint.classList.toggle('is-used', user.yaw !== 0 || !!selected);
    }
    if (bar) bar.style.transform = `scaleX(${p.toFixed(4)})`;
  }

  function loop() {
    cancelAnimationFrame(raf);
    const tick = () => {
      if (!visible || document.hidden) return;
      frame();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }
  // For automated captures (the before/after video): where each part sits on screen right now.
  (window as unknown as { __stage?: unknown }).__stage = {
    parts: () =>
      parts.map((part) => {
        const [x0, x1, y0, y1, z0, z1] = part.pick;
        const s = toScreen(part.o.localToWorld(tmp.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)));
        return { name: part.name, x: s.x, y: s.y };
      }),
  };
  stage.classList.add('is-ready');
  loop();
}

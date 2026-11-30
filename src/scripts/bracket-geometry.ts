import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/**
 * A passive self-ligating bracket in the Damon family, built from numbers rather than a model
 * file. Units are millimetres. Axes: x mesio-distal (along the archwire), y labial (away from
 * the tooth), z occluso-gingival. The base pad sits on y = 0, the door closes at y ≈ 2.
 */

/** Damon brackets are rhomboid seen from the front: a slight shear of x along z. */
const SHEAR = new THREE.Matrix4().set(1, 0, 0.14, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);

function box(w: number, h: number, d: number, r: number, at: [number, number, number], seg = 5) {
  const g = new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3));
  g.translate(...at);
  return g;
}

function sheared(parts: THREE.BufferGeometry[]) {
  const g = mergeGeometries(parts.map((p) => p.index ? p.toNonIndexed() : p))!;
  g.applyMatrix4(SHEAR);
  return g;
}

/** A rounded rectangle in the x/z plane, as a THREE.Shape (shape y is -z once laid flat). */
function roundedRect(w: number, d: number, r: number) {
  const s = new THREE.Shape();
  const x = w / 2;
  const y = d / 2;
  s.moveTo(-x + r, -y);
  s.lineTo(x - r, -y);
  s.quadraticCurveTo(x, -y, x, -y + r);
  s.lineTo(x, y - r);
  s.quadraticCurveTo(x, y, x - r, y);
  s.lineTo(-x + r, y);
  s.quadraticCurveTo(-x, y, -x, y - r);
  s.lineTo(-x, -y + r);
  s.quadraticCurveTo(-x, -y, -x + r, -y);
  return s;
}

/** Extrudes a flat outline upwards (along +y) from y0 by h, with soft bevelled edges. */
function slab(shape: THREE.Shape, y0: number, h: number, bevel: number, q: number) {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: h - bevel * 2,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: Math.max(3, Math.round(5 * q)),
    curveSegments: Math.round(18 * q),
  });
  g.rotateX(-Math.PI / 2);
  g.translate(0, y0 + bevel, 0);
  return g;
}

/** The mesh pad bonded to the tooth: a rounded rhomboid plate with a raised rim. */
export function baseGeometry(q: number) {
  const plate = slab(roundedRect(3.3, 3.05, 0.62), 0, 0.24, 0.07, q);
  const rimShape = roundedRect(3.3, 3.05, 0.62);
  const hole = roundedRect(2.84, 2.59, 0.42);
  rimShape.holes.push(new THREE.Path(hole.getPoints(48)));
  const rim = slab(rimShape, 0.18, 0.14, 0.05, q);
  return sheared([plate, rim]);
}

/** The 80-gauge retention mesh on the underside, as a flat face for a bump-mapped material. */
export function meshPadGeometry() {
  const s = roundedRect(3.12, 2.87, 0.55);
  const g = new THREE.ShapeGeometry(s, 24);
  g.rotateX(Math.PI / 2); // faces -y, towards the tooth
  g.translate(0, -0.004, 0);
  // UVs in millimetres, so the weave keeps its pitch whatever the outline.
  const p = g.getAttribute('position') as THREE.BufferAttribute;
  const uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    uv[i * 2] = p.getX(i) / 3.2 + 0.5;
    uv[i * 2 + 1] = p.getZ(i) / 3.2 + 0.5;
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.applyMatrix4(SHEAR);
  return g;
}

/**
 * The body: a pedestal, the two solid slot walls (the archwire slot runs between them along x),
 * and four tie wings that overhang the walls, leaving the undercut that holds chains and ligatures.
 */
export function bodyGeometry(q: number) {
  const seg = Math.max(3, Math.round(5 * q));
  const parts = [
    box(2.5, 0.8, 2.3, 0.18, [0, 0.66, 0], seg), // pedestal, slot floor at y ≈ 1.03
    box(2.5, 0.86, 0.72, 0.13, [0, 1.37, 0.66], seg), // occlusal wall
    box(2.5, 0.86, 0.72, 0.13, [0, 1.37, -0.66], seg), // gingival wall
  ];
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) {
      parts.push(box(0.8, 0.44, 0.66, 0.17, [sx * 0.86, 1.76, sz * 1.07], seg)); // wing
      parts.push(box(0.72, 0.36, 0.24, 0.11, [sx * 0.86, 1.6, sz * 1.34], seg)); // its curled lip
    }
  // The door's track: two low rails between the wings.
  parts.push(box(0.9, 0.12, 0.3, 0.05, [0, 1.79, 0.86], seg), box(0.9, 0.12, 0.3, 0.05, [0, 1.79, -0.86], seg));
  return sheared(parts);
}

/** The sliding door that closes the slot over the wire, and the engraved line along its middle. */
export function doorGeometry(q: number) {
  const seg = Math.max(3, Math.round(5 * q));
  return {
    door: sheared([box(0.9, 0.24, 2.02, 0.1, [0, 1.94, 0], seg), box(0.62, 0.1, 0.28, 0.05, [0, 2.07, 0.82], seg)]),
    line: sheared([box(0.045, 0.02, 1.3, 0.008, [0, 2.065, -0.12], 1)]),
  };
}

/** Height of the slot's middle, where the wire runs. */
export const WIRE_Y = 1.41;
/** Half-length of the archwire segment, and how it curves away towards the back teeth. */
export const WIRE_HALF = 3.5;
export const wireDrop = (x: number) => 0.075 * Math.max(0, Math.abs(x) - 1.3) ** 2;

/**
 * A rectangular archwire with rounded edges (.018 × .0275 in, 0.46 × 0.70 mm), swept along a
 * gentle arch. Built as one indexed tube so the seam shades smoothly, plus two flat end caps.
 */
export function wireGeometry(q: number) {
  const hz = 0.46 / 2;
  const hy = 0.7 / 2;
  const rr = 0.12;
  // Cross-section: a rounded rectangle in (y, z), counter-clockwise.
  const loop: [number, number][] = [];
  const corner = (cy: number, cz: number, a0: number) => {
    for (let k = 0; k <= 5; k++) {
      const a = a0 + (k / 5) * (Math.PI / 2);
      loop.push([cy + Math.cos(a) * rr, cz + Math.sin(a) * rr]);
    }
  };
  corner(hy - rr, hz - rr, 0);
  corner(-hy + rr, hz - rr, Math.PI / 2);
  corner(-hy + rr, -hz + rr, Math.PI);
  corner(hy - rr, -hz + rr, (3 * Math.PI) / 2);
  const n = loop.length;
  const steps = Math.round(160 * q);
  const pos: number[] = [];
  const idx: number[] = [];
  const at = (x: number) => new THREE.Vector3(x, WIRE_Y - wireDrop(x), 0);
  for (let s = 0; s <= steps; s++) {
    const x = -WIRE_HALF + (2 * WIRE_HALF * s) / steps;
    const p = at(x);
    const t = at(x + 0.01).sub(at(x - 0.01)).normalize();
    const nrm = new THREE.Vector3(-t.y, t.x, 0); // in the arch's plane, towards labial
    for (const [cy, cz] of loop) pos.push(p.x + nrm.x * cy, p.y + nrm.y * cy, p.z + cz);
  }
  for (let s = 0; s < steps; s++)
    for (let i = 0; i < n; i++) {
      const a = s * n + i;
      const b = s * n + ((i + 1) % n);
      idx.push(a, b, a + n, b, b + n, a + n);
    }
  const tube = new THREE.BufferGeometry();
  tube.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  tube.setIndex(idx);
  tube.computeVertexNormals();

  const cap = (x: number, dir: 1 | -1) => {
    const shape = new THREE.Shape(loop.map(([cy, cz]) => new THREE.Vector2(cz, cy)));
    const g = new THREE.ShapeGeometry(shape);
    // Shape plane is x/y facing +z; turn it to face along the wire.
    g.rotateY((dir * Math.PI) / 2);
    const p = at(x);
    const t = at(x + 0.01).sub(at(x - 0.01)).normalize();
    g.rotateZ(Math.atan2(t.y, t.x));
    g.translate(p.x, p.y, p.z);
    return g;
  };
  return { tube, caps: [cap(WIRE_HALF, 1), cap(-WIRE_HALF, -1)] };
}

/** A woven-mesh bump texture for the pad's underside (drawn once, tiled). */
export function meshTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#202020';
  g.fillRect(0, 0, 256, 256);
  const n = 16; // cells per tile
  const w = 256 / n;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      // Over-under weave: alternate which strand rides on top.
      const over = (i + j) % 2 === 0;
      const grad = g.createLinearGradient(i * w, j * w, over ? i * w + w : i * w, over ? j * w : j * w + w);
      grad.addColorStop(0, '#5a5a5a');
      grad.addColorStop(0.5, '#e8e8e8');
      grad.addColorStop(1, '#5a5a5a');
      g.fillStyle = grad;
      if (over) g.fillRect(i * w, j * w + w * 0.22, w, w * 0.56);
      else g.fillRect(i * w + w * 0.22, j * w, w * 0.56, w);
    }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(5, 5);
  t.anisotropy = 4;
  return t;
}

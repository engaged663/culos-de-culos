// Modelado orgánico: primitivas SDF fundidas -> malla (surface nets) con color por vértice.
import * as THREE from 'three';
const col = (c) => new THREE.Color(c);
export function sdfMesh(prims, { cell = 0.05, k = 0.08, noise = null, kc = 0.05 } = {}) {
  const P = prims.map((q) => {
    const o = { ...q, c: col(q.c || '#fff'), k: q.k ?? k };
    if (q.t === 'c') { o.ab = [q.b[0] - q.a[0], q.b[1] - q.a[1], q.b[2] - q.a[2]]; o.l2 = o.ab[0] ** 2 + o.ab[1] ** 2 + o.ab[2] ** 2 || 1e-6; o.r2 = q.r2 ?? q.r; }
    else { if (typeof q.r === 'number') o.r = [q.r, q.r, q.r]; if (q.rot) { const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...q.rot)).invert().elements; o.m = m; } }
    return o;
  });
  const min = [1e9, 1e9, 1e9], max = [-1e9, -1e9, -1e9];
  for (const o of P) if (!o.sub) for (let i = 0; i < 3; i++) { let a, b; if (o.t === 'c') { const r = Math.max(o.r, o.r2); a = Math.min(o.a[i], o.b[i]) - r; b = Math.max(o.a[i], o.b[i]) + r; } else { const r = o.m ? Math.max(...o.r) : o.r[i]; a = o.p[i] - r; b = o.p[i] + r; } min[i] = Math.min(min[i], a); max[i] = Math.max(max[i], b); }
  for (let i = 0; i < 3; i++) { min[i] -= cell * 2.5; max[i] += cell * 2.5; }
  const dist = (o, x, y, z) => {
    if (o.t === 'c') { const px = x - o.a[0], py = y - o.a[1], pz = z - o.a[2]; let h = (px * o.ab[0] + py * o.ab[1] + pz * o.ab[2]) / o.l2; h = h < 0 ? 0 : h > 1 ? 1 : h; return Math.hypot(px - o.ab[0] * h, py - o.ab[1] * h, pz - o.ab[2] * h) - (o.r + (o.r2 - o.r) * h); }
    let px = x - o.p[0], py = y - o.p[1], pz = z - o.p[2]; if (o.m) { const m = o.m, a = m[0] * px + m[4] * py + m[8] * pz, b = m[1] * px + m[5] * py + m[9] * pz; pz = m[2] * px + m[6] * py + m[10] * pz; px = a; py = b; }
    const r = o.r, k0 = Math.hypot(px / r[0], py / r[1], pz / r[2]), k1 = Math.hypot(px / (r[0] * r[0]), py / (r[1] * r[1]), pz / (r[2] * r[2])); return k1 < 1e-6 ? -Math.min(...r) : k0 * (k0 - 1) / k1;
  };
  const f = (x, y, z) => { let d = 1e9; for (const o of P) { const e = dist(o, x, y, z), kk = o.k; if (o.sub) { const h = Math.max(kk - Math.abs(-e - d), 0) / kk; d = Math.max(d, -e) + h * h * kk * 0.25; } else { const h = Math.max(kk - Math.abs(d - e), 0) / kk; d = Math.min(d, e) - h * h * kk * 0.25; } } return noise ? d + noise(x, y, z) : d; };
  const n = [0, 1, 2].map((i) => Math.ceil((max[i] - min[i]) / cell) + 1), [nx, ny, nz] = n, V = new Float32Array(nx * ny * nz);
  for (let k2 = 0, i = 0; k2 < nz; k2++) for (let j = 0; j < ny; j++) for (let a = 0; a < nx; a++, i++) V[i] = f(min[0] + a * cell, min[1] + j * cell, min[2] + k2 * cell);
  const id = new Int32Array(nx * ny * nz).fill(-1), pos = [], idx = [], X = 1, Y = nx, Z = nx * ny, C = [0, X, Y, X + Y, Z, X + Z, Y + Z, X + Y + Z];
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let c = 0; c < nz - 1; c++) for (let b = 0; b < ny - 1; b++) for (let a = 0; a < nx - 1; a++) {
    const o = a + b * Y + c * Z; let m = 0; for (let q = 0; q < 8; q++) if (V[o + C[q]] < 0) m |= 1 << q; if (m === 0 || m === 255) continue;
    let sx = 0, sy = 0, sz = 0, cnt = 0; for (const [p, q] of E) { if (((m >> p) & 1) === ((m >> q) & 1)) continue; const va = V[o + C[p]], vb = V[o + C[q]], t = va / (va - vb); sx += (p & 1) + ((q & 1) - (p & 1)) * t; sy += ((p >> 1) & 1) + (((q >> 1) & 1) - ((p >> 1) & 1)) * t; sz += (p >> 2) + ((q >> 2) - (p >> 2)) * t; cnt++; }
    id[o] = pos.length / 3; pos.push(min[0] + (a + sx / cnt) * cell, min[1] + (b + sy / cnt) * cell, min[2] + (c + sz / cnt) * cell);
  }
  for (let c = 1; c < nz - 1; c++) for (let b = 1; b < ny - 1; b++) for (let a = 1; a < nx - 1; a++) {
    const o = a + b * Y + c * Z, s = V[o] < 0; const q = (i, j, k3, l, fl) => { if (i < 0 || j < 0 || k3 < 0 || l < 0) return; fl ? idx.push(i, j, k3, i, k3, l) : idx.push(i, k3, j, i, l, k3); };
    if (s !== V[o + X] < 0) q(id[o], id[o - Y], id[o - Y - Z], id[o - Z], !s); if (s !== V[o + Y] < 0) q(id[o], id[o - Z], id[o - Z - X], id[o - X], !s); if (s !== V[o + Z] < 0) q(id[o], id[o - X], id[o - X - Y], id[o - Y], !s);
  }
  const N = pos.length / 3, nor = new Float32Array(N * 3), colr = new Float32Array(N * 3), e = cell * 0.5;
  for (let i = 0; i < N; i++) { const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2]; let a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), c = f(x, y, z + e) - f(x, y, z - e); const l = Math.hypot(a, b, c) || 1; nor[i * 3] = a / l; nor[i * 3 + 1] = b / l; nor[i * 3 + 2] = c / l;
    let r = 0, g = 0, bl = 0, w = 0; let best = 1e9; const ds = P.map((o) => { const d = o.sub ? Math.abs(dist(o, x, y, z)) * (o.paint ? 0.4 : 4) + (o.paint ? 0 : 1) : dist(o, x, y, z); if (d < best) best = d; return d; }); P.forEach((o, j) => { const q = Math.exp(-(ds[j] - best) / kc * 3); r += o.c.r * q; g += o.c.g * q; bl += o.c.b * q; w += q; }); colr[i * 3] = r / w; colr[i * 3 + 1] = g / w; colr[i * 3 + 2] = bl / w; }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); geo.setAttribute('color', new THREE.BufferAttribute(colr, 3)); geo.setIndex(idx); geo.computeBoundingSphere(); return geo;
}

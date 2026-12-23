// Constructor de niveles + catálogo de retos. Cada reto se escribe en coordenadas locales:
// x = lateral, z = hacia delante, y = altura de la superficie superior.
import { clamp, smooth, hash, rng, CHARM_TIME } from './sim.js';
const HH = (h, ph = 0) => h - Math.floor(h) + 0 * ph; // parte fraccionaria

export class Builder {
  constructor(seed) {
    Object.assign(this, { solids: [], buttons: [], hazards: [], fans: [], enemies: [], hearts: [], cps: [], nodes: [], latches: [], segs: [], decor: [] });
    this.rnd = rng(seed); this.seed = seed; this.O = [0, 0, 0]; this.R = 0; this.mi = 0;
  }
  rv(x, z, R = this.R) { return R === 0 ? [x, z] : R === 1 ? [z, -x] : R === 2 ? [-x, -z] : [-z, x]; }
  w(x, z) { const [a, b] = this.rv(x, z); return [a + this.O[0], b + this.O[2]]; }
  Y(y) { return y + this.O[1]; }
  key(k) { return `m${this.mi}.${k}`; }
  box(x, z, w, d, o = {}) {
    const h = o.h ?? 1, y = o.y ?? 0, [wx, wz] = this.w(x, z), odd = this.R % 2, R = this.R;
    const s = { ...o, bx: wx, by: this.Y(y) - h / 2, bz: wz, hx: (odd ? d : w) / 2, hy: h / 2, hz: (odd ? w : d) / 2, mat: o.mat || 'floor', seg: this.mi, rotv: (a, b) => this.rv(a, b, R), lx: x, lz: z, ly: y };
    if (o.conv) s.conv = this.rv(o.conv[0], o.conv[1]);
    if (s.key === undefined) delete s.key; this.solids.push(s); return s;
  }
  idx(s) { return this.solids.indexOf(s); }
  btn(x, z, o) { const [wx, wz] = this.w(x, z); const b = { r: 0.9, mode: 'hold', ...o, x: wx, y: this.Y(o.y ?? 0), z: wz, seg: this.mi, lx: x, lz: z }; if (o.on) b.on_ = this.idx(o.on); this.buttons.push(b); return b; }
  node(kind, x, z, o) { const [wx, wz] = this.w(x, z); const n = { range: 9, ...o, kind, x: wx, y: this.Y(o.y ?? 0), z: wz, seg: this.mi }; this.nodes.push(n); return n; }
  heart(x, z, y = 0) { const [wx, wz] = this.w(x, z); this.hearts.push({ x: wx, y: this.Y(y) + 0.9, z: wz, key: 'h' + this.hearts.length, seg: this.mi }); }
  fan(x, z, w, d, h, o = {}) { const [wx, wz] = this.w(x, z), odd = this.R % 2; const f = { ...o, x: wx, z: wz, y: this.Y(o.y ?? 0), hx: (odd ? d : w) / 2, hz: (odd ? w : d) / 2, h, seg: this.mi }; this.fans.push(f); return f; }
  enemy(x, z, ax, az, w = 1, y = 0) { const [wx, wz] = this.w(x, z), [a, b] = this.rv(ax, az); const e = { bx: wx, bz: wz, y: this.Y(y), ax: a, az: b, w, ph: this.rnd() * 6, key: `e${this.enemies.length}`, seg: this.mi, x: wx, z: wz }; this.enemies.push(e); return e; }
  latch(key, test) { this.latches.push({ key, test }); }
  hz(kind, o, hit) { const h = { kind, ...o, hit, seg: this.mi }; this.hazards.push(h); return h; }
  // Muro con puerta que baja al activarse `open(w)`
  gate(z, open, o = {}) {
    const H = 7.5, W = o.w ?? 12; for (const s of [-1, 1]) this.box(s * (2 + (W / 2 + 5 - 2) / 2), z, W / 2 + 3, 0.8, { y: H, h: H + 1, mat: 'wall' });
    return this.box(0, z, 4, 0.7, { y: H - 0.4, h: H, mat: 'gate', fn: (w, s, dt) => { s.k += ((open(w) ? 1 : 0) - s.k) * (1 - Math.exp(-5 * dt)); s.oy = -s.k * (H + 0.6); } });
  }
  // sólido que emerge al activarse
  riser(x, z, w, d, o, open) { const depth = o.depth ?? 7; return this.box(x, z, w, d, { ...o, fn: (W, s, dt) => { s.k += ((open(W) ? 1 : 0) - s.k) * (1 - Math.exp(-6 * dt)); if (s.k > 0.995) s.k = 1; s.oy = -(1 - s.k) * depth; s.on = s.k > 0.35; } }); }
  // plataforma que aparece/desaparece
  phase(x, z, w, d, o, vis) { return this.box(x, z, w, d, { ...o, fn: (W, s) => { const v = vis(W); s.on = v > 0; s.vis = v; } }); }
}
const J = (x, z, y = 0) => ['j', x, z, y], G = (x, z) => ['g', x, z], W = (f) => ['w', f], JS = (s) => ['js', s], T = (s) => ['t', s], SAY = (s) => ['say', s];
const heard = (s) => W((w) => w.tags?.has(s));

export const M = {
  saltos(b, { n = 4, gap = 3, s = 3, dy = 0, mv = 0, crumble = 0, zig = 1.5, sp = 1 }) {
    let z = 0, y = 0; const P = [], off = b.rnd() > 0.5 ? 1 : -1;
    for (let i = 0; i < n; i++) {
      z += gap; y += dy; const m = mv && i % 2 === (n > 2 ? 1 : 0) || (mv && n < 3), ph = i * 1.7, x = m ? 0 : (i % 2 ? off : -off) * zig * 0.8;
      const key = b.key('c' + i);
      P.push(b.box(x, z + s / 2, s, s, { y, h: 1.2, mat: crumble ? 'crumble' : m ? 'plat' : 'floor', ...(m ? { fn: (w, o) => { o.ox = Math.sin(w.ht * sp + ph) * mv; } } : crumble ? { key, onStep: (w) => { if (w.age(key) > 3.4) w.set(key, true); }, fn: (w, o) => { const a = w.age(key); o.on = !(a > 0.75 && a < 3.2); o.vis = o.on ? 1 : 0; o.shake = a < 0.75 ? 1 : 0; } } : {}) }));
      if (i % 2 === 0 || crumble) b.heart(x, z + s / 2, y); z += s;
    }
    z += gap; const p = [...P.map(JS), J(0, z + 2.5, y)];
    return { len: z, dy: y, hint: mv ? 'Plataformas con ritmo propio. Salta cuando se acerquen.' : crumble ? 'Este suelo no aguanta tanto culo: ¡no te quedes quieto!' : 'Salta de plataforma en plataforma. El Cerdito tiene doble salto y el León, zarpazo.', pig: p, lion: [T(1.3), ...p] };
  },
  gemelos(b, { d = 1 }) {
    const k = b.key('g'), L = 11; b.box(0, L / 2, 12, L); let x1 = -4.4, x2 = 4.4, y1 = 0, y2 = 0;
    if (d > 1) { y1 = 1.6; b.box(-4.4, 5.5, 2.6, 2.6, { y: 1.6, h: 1.6, mat: 'plat' }); b.box(4.4, 5.5, 2.6, 2.6, { y: 1.6, h: 1.6, mat: 'plat' }); y2 = 1.6; }
    b.btn(x1, 5.5, { key: k + 'a', by: 'pig', y: y1 }); b.btn(x2, 5.5, { key: k + 'b', by: 'lion', y: y2 });
    if (d > 2) { b.enemy(0, 3.4, 4.5, 0, 1.3); }
    b.latch(k, (w) => w.sig[k + 'a'] && w.sig[k + 'b']); b.gate(L - 1, (w) => w.has(k)); b.heart(0, 2.5); b.heart(-4.4, 5.5, y1 + 0.4); b.heart(4.4, 5.5, y2 + 0.4);
    const go = (x, y) => [...(d > 1 ? [G(x, 1.5), J(x, 5.5, y)] : [G(x, 5.5)]), W((w) => w.has(k)), T(0.8), G(x * 0.6, 7.6), G(0, 8), G(0, L + 2)];
    return { len: L, dy: 0, hint: 'Cada uno a su botón: rosa para el Cerdito, dorado para el León. ¡A la vez!', pig: go(x1, y1), lion: go(x2, y2) };
  },
  relevo(b, { n = 1, d = 1 }) {
    let z = 0; const pig = [], lion = [];
    for (let i = 0; i < n; i++) {
      const a = b.key('a' + i), c = b.key('c' + i), len = 12.5, z0 = z; b.box(0, z + 3, 9, 6); b.btn(-3, z + 3, { key: a }); b.heart(3, z + 3);
      const zb = z + 6 + len / 2, on = (w) => w.sig[a] || w.sig[c];
      b.box(0, zb, d > 1 ? 1.8 : 3, len, { h: 0.5, mat: 'cloud', fn: (w, s, dt) => { s.k += ((on(w) ? 1 : 0) - s.k) * (1 - Math.exp(-9 * dt)); s.on = s.k > 0.25; s.vis = s.k; } }); b.heart(0, zb);
      if (d > 2) b.hz('ball', { ...pend(b, 0, zb, 1.1, 3.2, 1.7) }, ballHit);
      z += 6 + len; b.box(0, z + 3, 9, 6); b.btn(3, z + 3, { key: c }); b.heart(-3, z + 3); const z1 = z;
      const A = i % 2 ? pig : lion, B = i % 2 ? lion : pig, t = `rl${b.mi}.${i}`;
      const cross = d > 2 ? [W((w) => ballSafe(w, b.hazards, b_mi))] : []; const b_mi = b.mi;
      A.push(G(-3, z0 + 3), heard(t), W(on), G(-1.5, z0 + 3), G(0, z0 + 5), ...cross, G(0, z1 + 1), SAY(t + 'x'));
      B.push(G(0, z0 + 3), W((w) => w.sig[a]), T(0.5), G(0, z0 + 5), ...cross, G(0, z1 + 1), G(3, z1 + 3), SAY(t), heard(t + 'x')); z += 6;
    }
    pig.push(G(0, z + 2)); lion.push(G(0, z + 2));
    return { len: z, dy: 0, hint: 'Uno pisa la placa y mantiene el puente. El que cruza, que devuelva el favor.', pig, lion };
  },
  lanzamiento(b, { d = 1 }) {
    const gap = 12.5 + Math.min(d, 3) * 0.5, k = b.key('b'); b.box(0, 3, 9, 6); b.box(0, 6 + gap + 4, 8, 8); b.heart(0, 6 + gap / 2, 3); b.heart(-3, 6 + gap + 2); b.heart(3, 6 + gap + 2);
    b.btn(0, 6 + gap + 5, { key: k, mode: 'slam', r: 1.2 }); if (d > 1) b.enemy(0, 6 + gap + 2.2, 3, 0, 1.1);
    b.riser(0, 6 + gap / 2, 3, gap, { h: 0.8, mat: 'plat' }, (w) => w.has(k)); const t = 'lz' + b.mi;
    return { len: 14 + gap, dy: 0, hint: 'León: acércate al Cerdito, apunta y ¡lánzalo! Cerdito: doble salto en el aire y culazo al botón.',
      pig: [G(0, 5.2), SAY(t), ['fly', 0, 6 + gap + 5], G(0, 6 + gap + 5), ['a1'], W((w) => w.has(k)), G(0, 16 + gap)],
      lion: [G(0, 3.4), heard(t), G(0, 3.9), ['face', 0, 30], ['e', (w) => w.players.pig.z !== undefined && w.has(k)], W((w) => w.has(k)), T(1.2), G(0, 16 + gap)] };
  },
  muralla(b, { h = 4.4, d = 1 }) {
    const k = b.key('b'); b.box(0, 4.5, 10, 9); b.box(0, 12, 10, 6, { y: h, h: h + 1, mat: 'wall2' }); b.btn(0, 12.4, { key: k, mode: 'slam', y: h, r: 1.2 }); if (d > 1) b.enemy(0, 4, 3.5, 0, 1.2);
    for (let i = 1; i <= 3; i++) b.riser(3.4, 9 - (4 - i) * 2 + 1 - 0.01, 2.6, 2, { y: h * i / 4, h: 1, mat: 'plat', depth: 5 }, (w) => w.has(k));
    b.heart(-3, 3); b.heart(3, 12, h); b.heart(-3, 12, h); b.heart(-1, 7.5, 3.6); const t = 'mu' + b.mi;
    const steps = [G(3.4, 1.5), J(3.4, 4, h / 4), J(3.4, 6, h / 2), J(3.4, 8, h * 0.75), J(3.4, 11, h), G(0, 13), G(0, 17)];
    return { len: 15, dy: h, hint: 'Muy alto... Cerdito: salta sobre el lomo del León para rebotar y usa el doble salto. Arriba, ¡culazo!',
      pig: [G(-1.5, 3.5), heard(t), T(0.3), ['on', -1.5, 11.5, h], G(0, 12.4), ['a1'], W((w) => w.has(k)), T(0.6), G(0, 13), G(0, 17)],
      lion: [G(-1.5, 7), SAY(t), W((w) => w.has(k)), T(1.4), ...steps] };
  },
  grietas(b, { d = 1 }) {
    const c = b.key('f'), cr = b.key('cr'), L = 18, y = -4.5; // sala con sótano
    b.box(0, 1.5, 9, 3); b.box(-3, 5, 3, 4); b.box(3, 5, 3, 4); b.box(0, 5, 3, 4, { mat: 'crack', h: 0.7, key: c, crack: 1, fn: (w, s) => { s.on = !w.has(c); s.vis = s.on ? 1 : 0; } });
    b.box(0, 9.25, 9, 4.5, { mat: 'floor' }); b.gate(8, () => false, { w: 9 });
    b.box(0, 9, 9, 18, { y, h: 1, mat: 'floor' }); for (const s of [-1, 1]) b.box(s * 5, 9, 1, 18, { y: 0, h: 5.5, mat: 'wall' });
    for (const x of [-3, 0, 3]) b.box(x, 9, 3, 2, { y: y + 3.5, h: 3.5, mat: 'crate', crate: 1, key: cr + (x + 3), fn: (w, s) => { s.on = !w.has(cr + (x + 3)); s.vis = s.on ? 1 : 0; } });
    b.box(0, 13.2, 9, 1.6, { y: y + 1.5, h: 1.5, mat: 'plat' }); b.box(0, 14.8, 9, 1.6, { y: y + 3, h: 3, mat: 'plat' }); b.box(0, 16.8, 9, 2.4, { y: 0, h: 4.5, mat: 'floor' });
    b.heart(-3, 5, y); b.heart(3, 5, y); b.heart(0, 11.2, y); if (d > 1) b.enemy(0, 4.5, 3, 0, 1.1, y);
    const up = [G(0, 11.5), J(0, 13.2, y + 1.5), J(0, 14.8, y + 3), J(0, 16.6, 0), G(0, L + 2)];
    return { len: L, dy: 0, low: y, hint: 'Suelo agrietado: ¡culazo del Cerdito! Abajo, el León rompe las cajas con su zarpazo.',
      pig: [G(0, 5), ['a1'], W((w) => w.has(c)), T(1), G(3, 5), W((w) => w.has(cr + 3)), T(0.5), G(0, 6), ...up], lion: [G(-3, 5), W((w) => w.has(c)), T(0.6), G(0, 5), T(1), G(0, 6), ['face', 0, 30], ['a2'], T(0.4), W((w) => w.has(cr + 3)), ...up] };
  },
  rugido(b, { n = 3, dur = 0 }) {
    const lion = [], pig = []; b.box(0, 2.5, 8, 5); let z = 5; const ks = [];
    for (let i = 0; i < n; i++) { z += 2.4; const k = b.key('r' + i), x = i % 2 ? 1 : -1; ks.push(k); const up = (w) => w.age(k) < (dur || 1e8); const s = b.riser(x, z + 1.6, 3.2, 3.2, { h: 1.6, mat: 'rune', key: k, dur }, up); s.key = k; b.node('rune', x, z + 1.6, { key: k, range: 8.5, dur, y: 0 }); b.heart(x, z + 1.6);
      const px = i ? (i % 2 ? -1 : 1) : 0, pz = i ? z - 4 : 4; lion.push(['face', x, z + 1.6], ['rr', k], W(((s) => (w) => s.k > 0.98)(s)), ['js', s]); pig.push(W(((s) => (w) => s.k > 0.98)(s)), T(0.4), ['js', s]); z += 3.2; }
    z += 2.4; lion.unshift(G(0, 4)); pig.unshift(G(-2, 3)); lion.push(J(0, z + 2.5)); pig.push(J(0, z + 2.5));
    return { len: z, dy: 0, hint: dur ? 'Los pilares se cansan pronto: ruge y ¡corred juntos!' : 'León: ruge hacia las runas doradas para levantar pilares.', pig, lion };
  },
  cristales(b, { n = 4, dur = 9, s = 2.8 }) {
    b.box(0, 2.5, 8, 5); let z = 5; const k = b.key('x'), P = []; b.node('crystal', -2.6, 3, { key: k, range: 6 }); const vis = (w) => { const a = w.age(k); return a < dur ? (a > dur - 2 ? 0.35 + 0.65 * Math.abs(Math.sin(a * 9)) : 1) : 0; };
    for (let i = 0; i < n; i++) { z += 2.8; const x = (i % 2 ? 1 : -1) * 1.2; P.push(b.phase(x, z + s / 2, s, s, { h: 0.6, mat: 'rainbow', y: 0 }, vis)); if (i % 2) b.heart(x, z + s / 2); if (i === (n >> 1) && n > 3) b.node('crystal', x, z + s / 2, { key: k, range: 6, y: 3.2 }); z += s; }
    z += 2.8; const go = [W((w) => w.age(k) < 0.6), ...P.map(JS), J(0, z + 2.5)];
    return { len: z, dy: 0, hint: 'Cerdito: haz «uwu» junto al cristal y aparecerá un camino arcoíris. ¡Dura poco!', pig: [G(-0.5, 2.6), T(1), ['a2'], ...go.slice(1)], lion: [G(1.5, 2.6), ...go] };
  },
  molinos(b, { d = 1, n = 1 }) {
    let z = 0; const p = []; for (let i = 0; i < n; i++) { b.box(0, z + 6.5, 13, 13); b.box(0, z + 6.5, 1.6, 1.6, { y: 1.6, h: 1.6, mat: 'plat' }); const dir = i % 2 ? -1 : 1; rotor(b, 0, z + 6.5, 6, 0.45, (1 + d * 0.16) * dir, d > 3 ? 3 : 2); if (d > 2) rotor(b, 0, z + 6.5, 6, 2.0, -0.9 * dir, 1);
      for (const [x, q] of [[-4, 3], [4, 3], [-4, 10], [4, 10]]) b.heart(x, z + q); p.push(G(3.5, z + 2), G(4.2, z + 6.5), G(3, z + 11), G(0, z + 13.5)); z += 14.5; if (i < n - 1) p.push(J(0, z + 1)); }
    z -= 1.5; return { len: z, dy: 0, hint: 'Aspas giratorias: salta en el momento justo o saldrás volando.', pig: [['dodge'], ...p, G(0, z + 2)], lion: [['dodge'], T(1), ...p, G(0, z + 2)] };
  },
  nalgadas(b, { n = 4, per = 3 }) {
    const L = n * 4 + 2, p = []; b.box(0, L / 2, 6, L); for (let i = 0; i < n; i++) { const z = 3 + i * 4, ph = (i * 0.37) % 1, x = 0; crusher(b, x, z, 6, 2.6, per, ph); if (i < n - 1) b.heart(i % 2 ? 1.8 : -1.8, z + 2); p.push(G(0, z - 1.95), W((w) => { const u = HH(w.ht / per + ph); return u > 0.36 && u < 0.45; }), G(0, z + 1.95)); }
    return { len: L, dy: 0, hint: '¡Lluvia de culos! Pasa justo cuando se levanten.', pig: [...p, G(0, L + 2)], lion: [T(0.5), ...p, G(0, L + 2)] };
  },
  enemigos(b, { n = 2, h = 4.2 }) {
    b.box(0, 7, 12, 14); const E = []; for (let i = 0; i < n; i++) E.push(b.enemy(0, 10.5 - (n - 1 - i) * 4, 3.6, 0, 0.9 + i * 0.25)); b.box(0, 17, 12, 6, { y: h, h: h + 1, mat: 'wall2' }); b.heart(-4, 2); b.heart(4, 7); b.heart(-3, 17, h); b.heart(3, 17, h); const e = E[n - 1];
    const go = [G(5, 1.5), G(5, 9), ['on', e, 16.5, h], G(0, 17), G(0, 22)];
    return { len: 20, dy: h, hint: 'Los Gritones empujan. Con un «uwu» se ablandan: ¡rebota en ellos para subir!', pig: [G(5, 1.5), G(5, 8.8), ['charm', e], ['on', e, 16.5, h], G(0, 17), SAY('en' + b.mi), W((w) => w.players.lion.y > e.y + h - 1), G(0, 22)].map((o) => o), lion: [G(-5, 1.5), G(-5, 8.8), ['waitcharm', e], ['on', e, 16.5, h], G(0, 17), G(0, 22)] };
  },
  colores(b, { n = 5, gap = 2.7, mv = 0 }) {
    let z = 0; const pig = [], lion = [T(0.2)]; for (let i = 0; i < n; i++) { z += gap; const side = i % 4 < 2 ? -1 : 1, sz = 2.7, dy = i % 2 ? 0.5 : 0; const f = mv ? { fn: (w, s) => { s.oy = Math.sin(w.ht * 1.4 + i) * mv; } } : {}; const a = b.box(side * 2, z + sz / 2, sz, sz, { only: 'pig', mat: 'pig', h: 0.8, y: dy, ...f }), c = b.box(-side * 2, z + sz / 2, sz, sz, { only: 'lion', mat: 'lion', h: 0.8, y: dy, ...f }); pig.push(JS(a)); lion.push(JS(c)); if (i % 2) { b.heart(-2, z + 1.3, dy); b.heart(2, z + 1.3, dy); } z += sz; }
    z += gap; pig.push(J(0, z + 2.5)); lion.push(J(0, z + 2.5)); return { len: z, dy: 0, hint: 'El rosa solo sostiene al Cerdito y el dorado solo al León. ¡Los caminos se cruzan!', pig, lion };
  },
  fantasma(b, { rows = 5 }) {
    let z = 0; const pig = [], lion = []; b.box(0, 2, 13, 4); z = 4;
    for (const [role, cx, plan] of [['pig', -3.6, pig], ['lion', 3.6, lion]]) { let c = 1; for (let r = 0; r < rows; r++) { const zz = z + 1.6 + r * 4 + 1.2; c = clamp(c + (b.rnd() < 0.5 ? -1 : 1), 0, 2); if (r === 0) c = b.rnd() < 0.5 ? 0 : 2;
      for (let i = 0; i < 3; i++) { const key = b.key(`${role}${r}${i}`), ok = i === c; const s = b.box(cx + (i - 1) * 2.45, zz, 2.2, 2.4, { mat: 'glass', h: 0.5, safe: ok, sees: role === 'pig' ? 'lion' : 'pig', key, ...(ok ? {} : { onStep: (w) => { if (w.age(key) > 2.4) w.set(key, true); }, fn: (w, o) => { const a = w.age(key); o.on = !(a > 0.12 && a < 2.4); o.vis = o.on ? 1 : 0; } }) }); if (ok) { plan.push(JS(s)); if (r % 2) b.heart(cx + (i - 1) * 2.45, zz); } } } }
    z += 1.6 + rows * 4; b.box(0, z + 2, 13, 4); pig.unshift(G(-3.6, 3)); lion.unshift(G(3.6, 3)); pig.push(J(-3.6, z + 1.5), G(0, z + 5)); lion.push(J(3.6, z + 1.5), G(0, z + 5));
    return { len: z + 4, dy: 0, hint: 'Cristales falsos: solo TÚ ves con un corazón el camino seguro de tu compi. ¡Guíale!', pig, lion };
  },
  balanza(b, { h = 5 }) {
    const k = b.key('b'); b.box(0, 3, 10, 6); const mk = (x, me, ot) => b.box(x, 7.8, 3.2, 3.2, { mat: 'lift', h: 0.6, y: 0, fn: (w, s, dt) => { const l = w.has(k); const tgt = l ? smooth((Math.sin(w.ht * 0.9 + (x > 0 ? 0 : 3.14)) * 0.9 + 0.5)) : occ(w, s.mate) && !occ(w, s) ? 0.0001 : occ(w, s.mate) ? 1 : 0; s.k += (tgt - s.k) * (1 - Math.exp(-(l ? 3 : 1.6) * dt)); s.oy = s.k * h; } });
    const A = mk(-2.6), B = mk(2.6); A.mate = b.idx(B); B.mate = b.idx(A); A.heavy = 1; // el que suba primero a A hace de contrapeso
    A.fn = (w, s, dt) => { const l = w.has(k), tgt = l ? smooth(Math.sin(w.ht * 0.9) * 0.9 + 0.5) : 0; s.k += (tgt - s.k) * (1 - Math.exp(-3 * dt)); s.oy = s.k * h; };
    B.fn = (w, s, dt) => { const l = w.has(k), tgt = l ? smooth(Math.sin(w.ht * 0.9 + 3.14) * 0.9 + 0.5) : occ(w, A) ? 1 : 0; s.k += (tgt - s.k) * (1 - Math.exp(-(l ? 3 : 1.8) * dt)); s.oy = s.k * h; };
    b.box(0, 13, 10, 6.8, { y: h, h: h + 1, mat: 'wall2' }); b.btn(-3, 14, { key: k + 'p', y: h }); b.latch(k, (w) => w.sig[k + 'p']); b.heart(2.6, 7.8, h); b.heart(3, 14, h); b.heart(-3, 2); const up = [G(0, 12.5), G(0, 18)];
    return { len: 16.4, dy: h, hint: 'Una balanza: si uno se sienta en la izquierda, la derecha sube. Arriba hay una placa para ayudar al otro.',
      pig: [G(2.6, 4), J(2.6, 7.8), W((w) => B.k > 0.94), J(2, 11.5, h), G(-3, 14), W((w) => w.has(k)), G(0, 14), G(0, 18)], lion: [G(-2.6, 4), J(-2.6, 7.8), W((w) => w.has(k)), W((w) => A.k > 0.93), J(-1.5, 11.5, h), ...up] };
  },
  ventiladores(b, { h = 6 }) {
    const a = b.key('a'), c = b.key('c'); b.box(0, 5, 10, 10); b.btn(-3.4, 3, { key: a }); b.fan(2.6, 7.6, 3, 3, h + 1.6, { sig: (w) => w.sig[a] || w.sig[c] }); b.box(0, 13, 10, 6, { y: h, h: h + 1, mat: 'wall2' }); b.btn(-3, 13, { key: c, y: h }); b.heart(2.6, 7.6, 3); b.heart(2.6, 7.6, 5.5); b.heart(3.4, 2); b.heart(3, 13.5, h);
    const yy = b.Y(h), up = (l) => [G(2.6, 4), G(2.6, 7.6), ['up', h + 0.6], ['fly', 2.2, 12.5]];
    return { len: 16, dy: h, hint: 'Una placa enciende el géiser. Uno flota arriba, pisa la otra placa y sube al compi.',
      pig: [G(2.6, 3), W((w) => w.sig[a]), T(0.4), ...up(), G(-3, 13), W((w) => w.players.lion.y > yy - 0.5 && w.players.lion.grounded), G(0, 14), G(0, 18)], lion: [G(-3.4, 3), W((w) => w.sig[c]), T(0.4), ...up(), T(0.5), G(0, 14), G(0, 18)] };
  },
  laseres(b, { n = 4, d = 1 }) {
    const L = n * 4 + 2, p = []; b.box(0, L / 2, 6, L); for (let i = 0; i < n; i++) { const z = 3 + i * 4, per = 2.8 - d * 0.12, ph = i * 0.41; if (i % 2 && d > 1) { laser(b, z, 0.45, () => true); p.push(G(0, z - 1.5), ['j', 0, z + 1.7, 0, 1]); } else { const on = (w) => HH(w.ht / per + ph) < 0.5; for (const y of [0.4, 1.3, 2.2, 3.1, 4]) laser(b, z, y, on); p.push(G(0, z - 1.6), W((w) => { const u = HH(w.ht / per + ph); return u > 0.52 && u < 0.62; }), G(0, z + 1.7)); } if (i < n - 1) b.heart(i % 2 ? 2 : -2, z + 2); }
    return { len: L, dy: 0, hint: 'Rayos: espera a que se apaguen. Los bajos se saltan.', pig: [...p, G(0, L + 2)], lion: [T(0.4), ...p, G(0, L + 2)] };
  },
  pendulos(b, { n = 3, w: wd = 2.6, sp = 1.8 }) {
    const L = n * 4.4 + 2, p = [], mi = b.mi; b.box(0, L / 2, wd, L, { mat: 'plat' }); const B = []; for (let i = 0; i < n; i++) { const z = 3.2 + i * 4.4; B.push(b.hz('ball', pend(b, 0, z, 1.05, 4.4, sp + (i % 2) * 0.25, i * 1.1), ballHit)); if (i < n - 1) b.heart(0, z + 2.2); p.push(G(0, z - 2), W((w) => ballSafe1(w, B[i])), G(0, z + 2)); }
    return { len: L, dy: 0, hint: 'Bolas de demolición. Calcula el vaivén y cruza.', pig: [...p, G(0, L + 2)], lion: [T(0.8), ...p, G(0, L + 2)] };
  },
  baile(b, { k = 5, per = 4.5 }) {
    const key = b.key('d'), S = 3, c = []; const L = 14; b.box(0, 1, 12, 2); b.box(0, 13, 12, 2); for (let i = 0; i < 9; i++) c.push(b.box((i % 3 - 1) * S, 3.5 + Math.floor(i / 3) * S, S, S, { mat: 'dance', h: 1, di: i }));
    b.box(-5.25, 6.5, 1.5, 9); b.box(5.25, 6.5, 1.5, 9);
    const pair = (w) => { const s = Math.floor(w.ht / per), a = Math.floor(hash(b.seed, s, 5) * 9), z = (a + 1 + Math.floor(hash(b.seed, s, 6) * 8)) % 9; return [a, z, s]; };
    const D = { key, k, pair, cells: c, z: 0 }; for (const s of c) s.dance = D; const ln = (w) => w.count(key, k);
    b.latches.push({ key: '__' + key, test: (w) => { const n = ln(w); if (n >= k) return false; const [p, q, s] = pair(w); if (n && Math.floor(w.st.get(key + (n - 1)) * w.hs / per) === s) return false; const on = (i) => w.pl.map((pl) => !pl.dead && pl.grounded && pl.ground === c[i]); const A = on(p), B = on(q); if ((A[0] && B[1]) || (A[1] && B[0])) w.set(key + n); return false; } });
    b.gate(L - 1, (w) => w.has(key + (k - 1))); b.heart(-5, 6.5); b.heart(5, 6.5); b.heart(0, 6.5);
    const pl = (r) => [G(r ? 1 : -1, 1), ['dance', D, r], G(r ? 5 : -5, 10), G(r ? 4 : -4, 12.3), G(0, 12.3), G(0, L + 2)];
    return { len: L, dy: 0, hint: `¡Pista de baile! Se iluminan dos baldosas: ocupadlas a la vez. ${k} aciertos abren la puerta.`, pig: pl(0), lion: pl(1) };
  },
  persecucion(b, { L = 46, v = 5.3 }) {
    const k = b.key('ch'), n = Math.floor((L - 8) / 6), p = []; let z = 0; b.box(0, 4, 8, 8); z = 8; const mi = b.mi; p.push(G(0, 4));
    for (let i = 0; i < n; i++) { const t = Math.floor(b.rnd() * 3); if (t === 0) { b.box(0, z + 1.5 + 2.25, 8, 4.5); p.push(J(0, z + 2.6), G(0, z + 5.6)); b.heart(i % 2 ? 2 : -2, z + 3.6); } else if (t === 1) { b.box(0, z + 3, 8, 6); b.box(0, z + 3, 8, 0.8, { y: 1.1, h: 1.1, mat: 'plat' }); p.push(G(0, z + 1.2), ['j', 0, z + 4.6, 0, 1], G(0, z + 5.5)); b.heart(i % 2 ? 2 : -2, z + 3, 1.6); } else { b.box(0, z + 3, 8, 6); const s = i % 2 ? 1 : -1; b.box(s * 1.6, z + 3, 4.8, 1, { y: 5, h: 5, mat: 'wall2' }); p.push(G(-s * 2.5, z + 1.5), G(-s * 2.5, z + 5)); b.heart(-s * 2.5, z + 3); } z += 6; }
    const len = z, start = b.O.slice(), R = b.R; const loc = (p) => { const dx = p.x - start[0], dz = p.z - start[2]; return R === 0 ? dz : R === 1 ? dx : R === 2 ? -dz : -dx; };
    const front = (w) => { const a = w.age(k); return a * v * w.hs < len + 6 ? a * v * w.hs - 6 : null; };
    b.hz('chase', { key: k, front, loc, len, O: start, R, w: 9 }, (w, p) => { const q = loc(p), f = front(w); const lat = R % 2 ? Math.abs(p.z - start[2]) : Math.abs(p.x - start[0]); if (lat > 9 || Math.abs(p.y - start[1]) > 12) return; if (f === null) { if (q > 1.5 && q < 5) w.set(k, true); return; } if (q > 1.5 && q < 5 && f > 7 && !w.pl.some((o) => !o.dead && loc(o) > f && loc(o) < len + 7)) { w.set(k, true); return; } if (q > 0.5 && q < len && q < f && q > f - 9) return 'kill'; });
    const T0 = 'pc' + mi; return { len, dy: 0, hint: '¡El Gran Grito os persigue! Corred y no miréis atrás.', pig: [G(-1.5, 0), SAY(T0), heard(T0 + 'l'), ...p, G(0, len + 2)], lion: [G(1.5, 0), SAY(T0 + 'l'), heard(T0), T(0.35), ...p, G(0, len + 2)] };
  },
  antorchas(b, { dur = 9 }) {
    const k = b.key('t'), L = 15; b.box(0, L / 2, 15, L); const N = [['torch', 5.5, 3], ['crystal', -5.5, 3], ['torch', -5.5, 11], ['crystal', 5.5, 11]].map(([t, x, z], i) => { b.box(x, z, 1.2, 1.2, { y: 1.4, h: 1.4, mat: 'plat' }); return b.node(t, x, z, { key: k + i, range: 3.6, y: 0, dur, lit: 1 }); });
    b.latch(k, (w) => N.every((n) => w.age(n.key) < dur)); b.gate(L - 1, (w) => w.has(k), { w: 15 }); b.enemy(0, 7.2, 4.5, 0, 1.2); b.heart(0, 4); b.heart(-5.5, 7); b.heart(5.5, 7);
    return { len: L, dy: 0, hint: 'Antorchas para el rugido, cristales para el «uwu». Encended los cuatro antes de que se apague el primero.',
      pig: [['loop', (w) => w.has(k), [G(-5, 1), ['a2'], G(-2, 1.2), G(6.6, 1.2), G(7, 9), ['a2'], T(1.5)]], G(3, 12.3), G(0, 12.3), G(0, L + 2)], lion: [['loop', (w) => w.has(k), [G(5, 1), ['face', 5.5, 3], ['a1'], G(2, 1), G(-3.5, 1), G(-7, 1.5), G(-7, 9), ['face', -5.5, 11], ['a1'], T(1.5)]], G(-3, 12.3), G(0, 12.3), G(0, L + 2)] };
  },
  cinta(b, { n = 3, v = 3 }) {
    let z = 0; const p = []; for (let i = 0; i < n; i++) { const L = 8, s = i % 2 ? 1 : -1; b.box(0, z + L / 2, 6, L, { mat: 'conv', conv: i % 3 === 2 ? [0, -v] : [s * v, 0] }); b.box(-s * 1.4, z + 3, 3.2, 0.8, { y: 2.6, h: 2.6, mat: 'plat' }); b.box(s * 1.4, z + 6.2, 3.2, 0.8, { y: 2.6, h: 2.6, mat: 'plat' }); spikes(b, 3.35, z + L / 2, 0.7, L); spikes(b, -3.35, z + L / 2, 0.7, L); b.heart(s * 1.6, z + 3); b.heart(-s * 1.6, z + 6.2); p.push(G(s * 1.5, z + 1.2), G(s * 1.5, z + 4.5), G(-s * 1.5, z + 4.6), G(-s * 1.5, z + 7.7)); z += L; }
    return { len: z, dy: 0, hint: 'Cintas transportadoras: te arrastran hacia los pinchos. ¡Corre a contramano!', pig: [...p, G(0, z + 2)], lion: [T(1.2), ...p, G(0, z + 2)] };
  },
  escalada(b, { n = 8, crumble = 0 }) {
    const p = [], C = 3.6; let y = 0; b.box(0, 3, 10, 6); b.box(0, 9.5, 3, 3, { y: n * 1.35 - 0.5, h: n * 1.35 + 6, mat: 'wall' }); const ring = [[-C, 7], [-C, 11], [0, 13.2], [C, 11], [C, 7], [0, 5.8]];
    for (let i = 0; i < n; i++) { y += 1.35; const [x, z] = ring[i % 6], key = b.key('c' + i), cr = crumble && i % 2; p.push(b.box(x, z, 2.7, 2.7, { y, h: 0.7, mat: cr ? 'crumble' : 'plat', ...(cr ? { key, onStep: (w) => { if (w.age(key) > 3.4) w.set(key, true); }, fn: (w, o) => { const a = w.age(key); o.on = !(a > 0.9 && a < 3); o.vis = o.on ? 1 : 0; o.shake = a < 0.9 ? 1 : 0; } } : {}) })); if (i % 2 === 0) b.heart(x, z, y); }
    const [ex, ez] = ring[(n - 1) % 6]; b.box(0, 17.5, 10, 5, { y, h: 1 }); const plan = [...p.map(JS), J(clamp(ex, -3, 3), 16.5, y), G(0, 18), G(0, 22)];
    return { len: 20, dy: y, hint: 'Torre arriba. Si uno se queda corto, que use al otro de trampolín.', pig: [G(-3, 4), ...plan], lion: [G(3, 2), T(2), G(-3, 4), ...plan] };
  },
  trampolines(b, { n = 3, h = 3.6 }) {
    b.box(0, 2.5, 8, 5); let z = 5; const p = [G(0, 4)]; for (let i = 0; i < n; i++) { z += 3.4; const x = (i % 2 ? 1 : -1) * 1.2; b.box(x, z + 1.4, 2.8, 2.8, { mat: 'bounce', bounce: 16, h: 1.2, y: 0 }); b.heart(x, z + 1.4, 3); p.push(['b', x, z + 1.4]); z += 2.8; }
    z += 2.8; b.box(0, z + 3, 8, 6, { y: h, h: 1.4 }); b.heart(-2, z + 3, h); b.heart(2, z + 3, h); p.push(['fly', 0, z + 2.5], G(0, z + 4), G(0, z + 8)); return { len: z + 6, dy: h, hint: 'Duraznos elásticos: rebota de culo en culo sin parar. ¡Boing!', pig: p, lion: [T(2.2), ...p] };
  },
  unicornio(b, { L = 44, v = 5, d = 1 }) {
    const k = b.key('u'), O = b.O.slice(), R = b.R; b.box(0, 2, 8, 4); const occAll = (w, s) => w.pl.every((p) => !p.dead && p.grounded && p.ground === s);
    const S = b.box(0, 7, 4, 5, { mat: 'unicorn', h: 0.8, fn: (w, s) => { const a = w.age(k) * v * w.hs, run = L - 9.2; let u; if (a < run) u = a; else if (a < run + 5 * v) u = run; else { const c = a - run - 5 * v; u = Math.max(0, run - c * 2.2); if (u <= 0) { u = 0; s.ready = 1; if (occAll(w, s)) w.set(k, true); } } if (u > 0) s.ready = 0; s.oz = u; s.u = u; s.oy = Math.sin(w.T * 2) * 0.12; } });
    const bars = Math.floor((L - 16) / 5.5); for (let i = 0; i < bars; i++) { const z = 14 + i * 5.5, t = i % 3; if (t === 1 && d > 1) b.hz('ball', pend(b, 0, z, 1, 3.6, 1.9, i), ballHit); else laserAt(b, 0, z, t === 0 ? 3.4 : 3.4, 0.55, t === 2 ? 0 : 0); b.heart(i % 2 ? 1.2 : -1.2, z, 0.8); }
    b.box(0, L + 2, 8, 4); const ride = [W(() => S.u >= L - 9.3)];
    return { len: L + 4, dy: 0, hint: '¡El Expreso Unicornio! Arranca cuando subís los dos. Salta las barras.', pig: [G(-1.2, 3), W(() => S.u === 0), J(-1.1, 6.5), ['ride', S, -1.1, L - 9.3], J(0, L + 2), G(0, L + 6)], lion: [G(1.2, 2.5), W(() => S.u === 0), J(1.1, 7.8), ['ride', S, 1.1, L - 9.3], J(0, L + 2.5), G(0, L + 6)] };
  },
};
function occ(w, s) { if (typeof s === 'number') s = w.solids[s]; return w.pl.some((p) => !p.dead && p.grounded && Math.abs(p.x - s.x) < s.hx + 0.2 && Math.abs(p.z - s.z) < s.hz + 0.2 && Math.abs(p.y - s.y - s.hy) < 0.4); }
function rotor(b, x, z, len, y, sp, arms) {
  const [cx, cz] = b.w(x, z), Y = b.Y(y); return b.hz('rotor', { x: cx, y: Y, z: cz, len, sp, arms }, function (w, p) {
    if (p.y > Y + 0.3 || p.y + p.h < Y - 0.3) return; const dx = p.x - cx, dz = p.z - cz; for (let i = 0; i < arms; i++) { const a = w.ht * sp + i * 6.2832 / arms, al = dx * Math.cos(a) + dz * Math.sin(a), pe = -dx * Math.sin(a) + dz * Math.cos(a); if (al > 0.6 && al < len + 0.2 && Math.abs(pe) < p.r + 0.18) { const s = Math.sign(sp); return [-Math.sin(a) * s + dx * 0.04, Math.cos(a) * s + dz * 0.04, 11, 8]; } } });
}
export function crushH(u) { return u < 0.12 ? 5 * (1 - (u / 0.12) ** 2) : u < 0.3 ? 0 : u < 0.62 ? 5 * smooth((u - 0.3) / 0.32) : u > 0.9 ? 5 + Math.sin((u - 0.9) * 90) * 0.12 : 5; }
function crusher(b, x, z, w, d, per, ph) { const [cx, cz] = b.w(x, z), Y = b.Y(0), odd = b.R % 2, hx = (odd ? d : w) / 2, hz = (odd ? w : d) / 2; return b.hz('squash', { x: cx, y: Y, z: cz, hx, hz, per, ph, hAt: (W) => crushH(HH(W.ht / per + ph)) }, function (W, p) { const u = HH(W.ht / per + ph); if (u > 0.31 && u < 0.99) return; if (Math.abs(p.x - cx) < hx && Math.abs(p.z - cz) < hz + p.r * 0.4 && p.y + p.h > Y + this.hAt(W) && p.y < Y + this.hAt(W) + 2) return 'kill'; }); }
function pend(b, x, z, r, amp, sp, ph = 0) { const [cx, cz] = b.w(x, z), [ax, az] = b.rv(1, 0); return { x: cx, y: b.Y(1.05), z: cz, r, amp, sp, ph, ax, az, len: 9, at(w) { const s = Math.sin(w.ht * sp + ph) * amp; return [cx + ax * s, this.y + (s * s) / (2 * this.len), cz + az * s, s]; } }; }
function ballHit(w, p) { const [x, y, z] = this.at(w), dy = p.y + p.h / 2 - y; const d = Math.hypot(p.x - x, p.z - z); if (d < this.r + p.r * 0.8 && Math.abs(dy) < this.r + p.h * 0.35) { const v = Math.cos(w.ht * this.sp + this.ph); return [this.ax * v + (p.x - x) * 0.3, this.az * v + (p.z - z) * 0.3, 12, 7]; } }
function ballSafe1(w, h) { const s = h.at(w)[3], v = Math.cos(w.ht * h.sp + h.ph); return Math.abs(s) > h.amp * 0.45 && Math.abs(s) < h.amp * 0.8 && s * v > 0; }
function ballSafe(w, hs, mi) { const h = hs.find((q) => q.kind === 'ball' && q.seg === mi); return !h || ballSafe1(w, h); }
function laser(b, z, y, on) { return laserAt(b, 0, z, 3.1, y, 0, on); }
function laserAt(b, x, z, half, y, _, on = () => true) { const [cx, cz] = b.w(x, z), odd = b.R % 2, Y = b.Y(y); return b.hz('laser', { x: cx, y: Y, z: cz, half, odd, on }, function (w, p) { if (!on(w)) return; const al = odd ? p.z - cz : p.x - cx, pe = odd ? p.x - cx : p.z - cz; if (Math.abs(al) < half + p.r && Math.abs(pe) < p.r * 0.7 && p.y < Y + 0.08 && p.y + p.h > Y - 0.08) return 'kill'; }); }
function spikes(b, x, z, w, d) { const [cx, cz] = b.w(x, z), odd = b.R % 2, hx = (odd ? d : w) / 2, hz = (odd ? w : d) / 2, Y = b.Y(0); return b.hz('spikes', { x: cx, y: Y, z: cz, hx, hz }, (W, p) => (Math.abs(p.x - cx) < hx + p.r * 0.3 && Math.abs(p.z - cz) < hz && p.y < Y + 0.6 && p.y > Y - 1.5 ? 'kill' : null)); }

export function buildLevel(def) {
  const b = new Builder(def.seed || 1); let R = 0, turn = 1; const mods = []; const pad = (goal) => {
    b.mi = b.segs.length; const s = b.box(0, 3.5, 7, 7, { mat: goal ? 'goal' : 'pad', h: 1.4 }); const [x, z] = b.w(0, 3.5), [sx, sz] = b.rv(1, 0), [fx, fz] = b.rv(0, 1); b.cps.push({ x, y: b.O[1], z, sx, sz, yaw: Math.atan2(fx, fz), goal, seg: b.mi }); b.segs.push({ x, y: b.O[1], z, pad: 1 }); return [x, z]; };
  let [px, pz] = pad(false);
  def.mods.forEach(([name, o = {}], i) => {
    // a partir del segundo reto el camino gira alternando izquierda/derecha
    let ext = 0; if (i > 0 && (i % 2 === 1 || def.twisty)) { R = turn > 0 ? 1 : 0; turn = -turn; ext = 9.5; }
    b.R = R; { const c = b.cps[b.cps.length - 1], [fx, fz] = b.rv(0, 1), [sx, sz] = b.rv(1, 0); Object.assign(c, { yaw: Math.atan2(fx, fz), sx, sz }); } if (ext) { const [cx, cz] = b.rv(0, 3.5); b.O = [px + cx, b.O[1], pz + cz]; b.box(0, ext / 2, 5, ext, { mat: 'floor', h: 1, path: 1 }); }
    const [ex, ez] = b.rv(0, 3.5 + ext); b.O = [px + ex, b.O[1], pz + ez]; b.mi = b.segs.length; b.segs.push({ x: b.O[0], y: b.O[1], z: b.O[2] });
    const r = M[name](b, o); mods.push({ name, seg: b.mi, O: b.O.slice(), R, ...r }); const [dx, dz] = b.rv(0, r.len); b.O = [b.O[0] + dx, b.O[1] + r.dy, b.O[2] + dz]; [px, pz] = pad(i === def.mods.length - 1 && !def.boss);
  });
  const L = { ...def, builder: b, mlist: mods, mods: def.mod || {} };
  for (const k of ['solids', 'buttons', 'hazards', 'fans', 'enemies', 'hearts', 'cps', 'nodes', 'latches', 'segs']) L[k] = b[k];
  if (def.boss) {
    b.R = R; const [ex, ez] = b.rv(0, 3.5), Ra = 12.5; b.O = [px + ex, b.O[1], pz + ez]; b.mi = b.segs.length; b.segs.push({ x: b.O[0], y: b.O[1], z: b.O[2] }); b.box(0, Ra, Ra * 2, Ra * 2, { mat: 'arena', h: 2 }); const [cx, cz] = b.w(0, Ra);
    const s = b.box(0, Ra, 3.6, 3.6, { y: 4, h: 4, mat: 'boss', boss: 1 }); s.hidden = 1;
    const c = b.cps[b.cps.length - 1]; const [ax, az] = b.w(0, 2.2); b.cps.push({ x: ax, y: b.O[1], z: az, sx: c.sx, sz: c.sz, yaw: c.yaw, seg: b.mi, arena: 1 });
    L.boss = { kind: def.boss, name: def.bossName, cx, cz, y: b.O[1], R: Ra, solid: b.idx(s), hp: def.hp || 3, moves: def.moves, seed: def.seed, hard: def.hard, rings: [], met: [], strips: [], atk: [], phase: 0, state: 'idle', x: cx, z: cz, h: 0 };
    mods.push({ name: 'jefe', seg: b.mi, O: b.O.slice(), R, len: 25, dy: 0, hint: 'Esquiva hasta que el jefe se canse. El León ruge para marearlo; el Cerdito rebota en el León y le da un culazo en la cabeza.' });
  }
  return L;
}

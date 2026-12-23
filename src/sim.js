// Núcleo de simulación: sin gráficos, determinista por tiempo compartido (T).
// Todo el estado del nivel vive en `st`: un mapa clave -> instante. Se fusiona con max(),
// así que dos jugadores pueden sincronizarlo sin conflictos.
export const DT = 1 / 60, GRAV = 30;
export const ROLES = {
  pig: { h: 0.95, r: 0.42, speed: 7, jump: 10.5, djump: 9.5 },
  lion: { h: 1.25, r: 0.5, speed: 7.8, jump: 12, djump: 0 },
};
export const PARTNER_BOUNCE = 15, CHARM_TIME = 7, STUN_TIME = 4;
const EPS = 1e-4;
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, k) => a + (b - a) * k;
export const smooth = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
export function hash(a, b = 0, c = 0) {
  let h = (a * 374761393 + b * 668265263 + c * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177); h = Math.imul(h ^ (h >>> 16), 2246822519);
  return ((h ^ (h >>> 15)) >>> 0) / 4294967296;
}
export function rng(seed) { let i = 0; return () => hash(seed, ++i, 77); }

export function makePlayer(role) {
  return { role, ...ROLES[role], x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, pvx: 0, pvz: 0, yaw: 0, px: 0, py: 0, pz: 0,
    grounded: false, ground: null, air: 0, jumps: 0, jbuf: 0, cut: false, slam: 0, slamHover: 0, dashT: 0, dashCd: 0, airDash: false,
    a1Cd: 0, a2Cd: 0, eCd: 0, stun: 0, inv: 0, thrown: false, dead: false, deadT: 0, deadKind: '', falls: 0, cp: 0, local: true,
    anim: '', animT: 0, sq: 0, dx: 0, dz: 1 };
}

export class World {
  constructor(level, opt = {}) {
    Object.assign(this, level); // solids, buttons, hazards, fans, enemies, hearts, cps, nodes, boss, mods...
    this.level = level; this.hs = opt.speed ?? 1; this.T = 0; this.ht = 0;
    this.st = new Map(); this.sig = {}; this.fx = []; this.out = []; this.solo = !!opt.solo;
    this.players = { pig: makePlayer('pig'), lion: makePlayer('lion') };
    this.pl = [this.players.pig, this.players.lion];
    this.won = false; this.wind = { x: 0, z: 0 };
    for (const s of this.solids) { s.id = this.solids.indexOf(s); s.k = 0; s.on = true; s.ox = s.oy = s.oz = 0; s.dx = s.dy = s.dz = 0; s.x = s.bx; s.y = s.by; s.z = s.bz; s.px = s.x; s.py = s.y; s.pz = s.z; }
    this.updateSolids(0);
    for (const s of this.solids) { s.dx = s.dy = s.dz = 0; s.px = s.x; s.py = s.y; s.pz = s.z; }
    for (const p of this.pl) this.respawn(p, true);
  }
  // --- estado compartido
  has(k) { return this.st.has(k); }
  age(k) { const t = this.st.get(k); return t === undefined ? 1e9 : this.T - t; }
  set(k, again) { // again: permite refrescar el instante
    if (this.st.has(k) && !again) return false;
    this.st.set(k, this.T); this.out.push({ t: 'k', k, v: this.T }); this.onSet(k); return true;
  }
  merge(k, v) { const o = this.st.get(k); if (o === undefined || v > o + 1e-6) { this.st.set(k, v); if (o === undefined || v - o > 0.5) this.onSet(k); } }
  onSet(k) { this.fx.push({ t: 'set', k }); if (k === 'win') this.won = true; }
  count(prefix, max) { let n = 0; while (n < max && this.st.has(prefix + n)) n++; return n; }
  other(p) { return p.role === 'pig' ? this.players.lion : this.players.pig; }
  emit(t, p, extra) { this.fx.push({ t, p, x: p.x, y: p.y, z: p.z, ...extra }); if (p.local) this.out.push({ t: 'fx', f: t, r: p.role, x: +p.x.toFixed(2), y: +p.y.toFixed(2), z: +p.z.toFixed(2) }); }

  step(inputs) {
    const dt = DT;
    this.T += dt; this.ht = this.T * this.hs;
    this.updateSignals(); this.updateSolids(dt); this.updateEnemies();
    if (this.mods.wind) { const g = Math.max(0, Math.sin(this.ht * 0.7)) ** 2 * this.mods.wind; const s = Math.sin(this.ht * 0.35) > 0 ? 1 : -1; this.wind.x = g * s; this.wind.z = 0; }
    if (this.boss) this.updateBoss();
    for (const p of this.pl) { p.px = p.x; p.py = p.y; p.pz = p.z; if (p.local) this.stepPlayer(p, inputs[p.role] || NOIN, dt); p.animT += dt; }
    this.triggers();
  }

  updateSignals() {
    const sig = this.sig; for (const k in sig) sig[k] = false;
    for (const b of this.buttons) {
      const s = b.on_ ? this.solids[b.on_] : null; const by = s ? s.y + s.hy : b.y, bx = s ? s.x : b.x, bz = s ? s.z : b.z;
      b.cx = bx; b.cy = by; b.cz = bz; let pr = false;
      if (b.mode === 'slam') pr = this.has(b.key);
      else for (const p of this.pl) if (!p.dead && p.grounded && (!b.by || b.by === p.role) && Math.abs(p.y - by) < 0.35 && Math.hypot(p.x - bx, p.z - bz) < b.r + 0.35) pr = true;
      if (pr && !b.down) this.fx.push({ t: 'btn', x: bx, y: by, z: bz }); b.down = pr; if (pr) sig[b.key] = true;
    }
    for (const g of this.latches) if (!this.has(g.key) && g.test(this)) this.set(g.key);
  }

  updateSolids(dt) {
    for (const s of this.solids) {
      if (!s.fn) continue;
      s.px = s.x; s.py = s.y; s.pz = s.z; s.ox = s.oy = s.oz = 0; const was = s.on; s.fn(this, s, dt);
      const [wx, wz] = s.rotv(s.ox, s.oz); s.x = s.bx + wx; s.y = s.by + s.oy; s.z = s.bz + wz;
      if (s.on && !was) { s.px = s.x; s.py = s.y; s.pz = s.z; }
      s.dx = s.x - s.px; s.dy = s.y - s.py; s.dz = s.z - s.pz;
      if (Math.abs(s.dx) + Math.abs(s.dz) + Math.abs(s.dy) > 1.5) { s.dx = s.dy = s.dz = 0; s.px = s.x; s.py = s.y; s.pz = s.z; }
    }
  }
  updateEnemies() {
    for (const e of this.enemies) {
      const pos = (ht) => { const a = Math.sin(ht * e.w + e.ph); return [e.bx + e.ax * a, e.bz + e.az * a]; };
      let [x, z] = pos(this.ht); const ca = this.age(e.key + 'c'), sa = this.age(e.key + 's');
      const a = Math.min(ca - CHARM_TIME, sa - STUN_TIME), base = ca - CHARM_TIME < sa - STUN_TIME ? e.key + 'c' : e.key + 's';
      e.charm = ca < CHARM_TIME; e.stunned = !e.charm && sa < STUN_TIME;
      if (a < 0.8) { const [fx, fz] = pos(this.st.get(base) * this.hs); const k = smooth(a / 0.8); x = lerp(fx, x, k); z = lerp(fz, z, k); }
      e.x = x; e.z = z;
    }
  }

  overlaps(p, s) {
    if (!s.on || (s.only && s.only !== p.role)) return false;
    return p.x + p.r > s.x - s.hx + EPS && p.x - p.r < s.x + s.hx - EPS && p.z + p.r > s.z - s.hz + EPS && p.z - p.r < s.z + s.hz - EPS && p.y + p.h > s.y - s.hy + EPS && p.y < s.y + s.hy - EPS;
  }
  free(p) { for (const s of this.solids) if (this.overlaps(p, s)) return false; return true; }

  stepPlayer(p, inp, dt) {
    if (p.dead) { p.deadT -= dt; if (p.deadT <= 0) this.respawn(p); return; }
    const m = this.mods, ice = m.ice && p.grounded ? 1 : 0;
    p.a1Cd -= dt; p.a2Cd -= dt; p.eCd -= dt; p.dashCd -= dt; p.inv -= dt; p.stun -= dt; p.sq *= 0.86;
    // plataforma móvil
    const g = p.ground;
    if (p.grounded && g) {
      if (!g.on) p.grounded = false;
      else { p.x += g.dx; p.y += g.dy; p.z += g.dz; if (g.conv) { p.x += g.conv[0] * dt; p.z += g.conv[1] * dt; } p.pvx = g.dx / dt + (g.conv ? g.conv[0] : 0); p.pvz = g.dz / dt + (g.conv ? g.conv[1] : 0); }
    }
    // empujes de sólidos en movimiento
    for (const s of this.solids) if (s.fn && this.overlaps(p, s)) {
      const ux = s.x + s.hx + p.r - p.x, dx = p.x - (s.x - s.hx - p.r), uz = s.z + s.hz + p.r - p.z, dz = p.z - (s.z - s.hz - p.r), uy = s.y + s.hy - p.y;
      const mn = Math.min(ux, dx, uz, dz, uy); if (mn > 1.2) continue;
      if (mn === uy) p.y += uy; else if (mn === ux) p.x += ux; else if (mn === dx) p.x -= dx; else if (mn === uz) p.z += uz; else p.z -= dz;
    }
    // entrada
    let mx = inp.mx || 0, mz = inp.mz || 0; const ml = Math.hypot(mx, mz); if (ml > 1) { mx /= ml; mz /= ml; }
    if (p.stun > 0 || p.slam) { mx = mz = 0; }
    if (ml > 0.1 && p.stun <= 0 && !p.slam) { p.yaw = Math.atan2(mx, mz); }
    p.dx = Math.sin(p.yaw); p.dz = Math.cos(p.yaw);
    const acc = p.grounded ? (ice ? 3 : 14) : p.thrown || p.stun > 0 ? (ml > 0.1 ? 2.6 : 0) : 7;
    const k = 1 - Math.exp(-acc * dt);
    const ts = p.thrown ? Math.max(p.speed, Math.min(14, Math.hypot(p.vx, p.vz))) : p.speed; p.vx += (mx * ts - p.vx) * k; p.vz += (mz * ts - p.vz) * k;
    if (inp.jump) p.jbuf = 0.13; else p.jbuf -= dt;
    if (p.grounded) { p.air = 0; p.jumps = 0; p.airDash = false; p.thrown = false; } else p.air += dt;
    if (p.jbuf > 0 && p.stun <= 0 && !p.slam) {
      if (p.air < 0.11 && p.jumps === 0) { p.vy = p.jump; p.jumps = 1; p.air = 1; p.grounded = false; p.jbuf = 0; p.cut = true; p.sq = 0.25; this.emit('jump', p); }
      else if (p.djump && p.jumps < 2) { p.vy = p.djump; p.jumps = 2; p.jbuf = 0; p.cut = false; p.sq = 0.3; this.emit('djump', p); }
    }
    if (p.cut && !inp.jumpHeld && p.vy > 4) { p.vy *= 0.55; p.cut = false; } if (p.vy <= 0) p.cut = false;
    if (inp.a1 && p.a1Cd <= 0 && p.stun <= 0) p.role === 'pig' ? this.slamStart(p) : this.roar(p);
    if (inp.a2 && p.stun <= 0) { if (p.role === 'pig') { if (p.a2Cd <= 0) this.uwu(p); } else if (p.dashCd <= 0 && !(p.airDash && !p.grounded)) { p.dashT = 0.2; p.dashCd = 0.65; p.airDash = true; p.thrown = false; if (ml < 0.1) { mx = p.dx; mz = p.dz; } this.emit('dash', p); } }
    if (inp.act && p.eCd <= 0 && p.stun <= 0) this.toss(p);
    // gravedad
    const gr = GRAV * (m.lowg ? 0.55 : 1);
    if (p.slamHover > 0) { p.slamHover -= dt; p.vy = 0; p.vx = p.vz = 0; if (p.slamHover <= 0) p.vy = -27; }
    else if (p.dashT > 0) { p.dashT -= dt; p.vx = p.dx * 20; p.vz = p.dz * 20; p.vy = 0; if (p.dashT <= 0) { p.vx = p.dx * p.speed; p.vz = p.dz * p.speed; } }
    else { p.vy -= gr * dt; if (p.vy < -30) p.vy = -30; }
    for (const f of this.fans) if ((!f.sig || f.sig(this)) && Math.abs(p.x - f.x) < f.hx + 0.2 && Math.abs(p.z - f.z) < f.hz + 0.2 && p.y > f.y - 0.3 && p.y < f.y + f.h) { const tv = clamp((f.y + f.h - p.y) * 3 + 3.3, 0, 11); p.vy += (tv - p.vy) * (1 - Math.exp(-9 * dt)); p.slam = 0; p.thrown = false; p.jumps = Math.min(p.jumps, 1); p.grounded = false; }
    // movimiento
    const wx = this.wind.x * (p.grounded ? 0.35 : 1), wz = this.wind.z * (p.grounded ? 0.35 : 1);
    const pv = p.grounded ? 0 : 1;
    this.moveH(p, 'x', (p.vx + p.pvx * pv + wx) * dt); this.moveH(p, 'z', (p.vz + p.pvz * pv + wz) * dt); this.moveV(p, p.vy * dt);
    this.partnerBounce(p); this.enemyContact(p); if (!p.dead) this.hazardCheck(p);
    if (p.y < this.killY(p)) this.kill(p, 'fall');
  }
  killY(p) { const a = this.cps[p.cp], b = this.cps[Math.min(p.cp + 1, this.cps.length - 1)]; return Math.min(a.y, b.y) - 11; }

  moveH(p, ax, d) {
    if (!d) return; p[ax] += d; const hk = ax === 'x' ? 'hx' : 'hz';
    for (const s of this.solids) if (this.overlaps(p, s)) {
      if (s.crate && p.dashT > 0) { this.set(s.key); s.on = false; continue; }
      const top = s.y + s.hy;
      if (top - p.y <= 0.42 && p.vy <= 0.5) { const oy = p.y; p.y = top + EPS; if (this.free(p)) continue; p.y = oy; }
      p[ax] = d > 0 ? s[ax] - s[hk] - p.r : s[ax] + s[hk] + p.r;
      if (p.dashT > 0) p.dashT = 0; p['v' + ax] = 0; if (ax === 'x') p.pvx = 0; else p.pvz = 0;
    }
  }
  moveV(p, d) {
    const vy = p.vy; p.y += d; const wasG = p.grounded; p.grounded = false; let hit = null;
    for (const s of this.solids) if (this.overlaps(p, s)) {
      if (d <= 0) { p.y = s.y + s.hy; hit = !hit || s.y + s.hy > hit.y + hit.hy || (s.y + s.hy === hit.y + hit.hy && Math.hypot(s.x - p.x, s.z - p.z) < Math.hypot(hit.x - p.x, hit.z - p.z)) ? s : hit; }
      else { p.y = s.y - s.hy - p.h; p.vy = 0; }
    }
    if (hit) { p.y = hit.y + hit.hy; this.land(p, hit, vy, wasG); }
  }
  land(p, s, vy, wasG) {
    const slam = p.slam; p.ground = s; p.grounded = true; p.vy = -0.5; p.pvx = p.pvz = 0;
    if (!wasG && vy < -6) { p.sq = -clamp(-vy / 45, 0.12, 0.5); this.emit('land', p, { v: vy }); }
    if (s.onStep) s.onStep(this, s, p);
    if (slam) { p.slam = 0; p.a1Cd = 0.25; this.emit('slam', p); this.slamHit(p, s); }
    if (s.bounce) { p.vy = s.bounce * (slam ? 1.32 : 1) * (this.mods.lowg ? 0.75 : 1); p.grounded = false; p.jumps = 1; p.air = 1; p.airDash = false; p.cut = false; p.sq = 0.4; this.emit('boing', p); s.wob = 1; }
    else if (slam) { p.vy = 5; p.grounded = false; p.jumps = 1; p.air = 1; }
  }
  slamStart(p) {
    if (p.slam) return;
    if (p.grounded) { p.vy = 8.5; p.grounded = false; p.jumps = 1; p.air = 1; p.slam = 2; p.slamHover = 0; p.y += 0.02; }
    else { p.slam = 1; p.slamHover = 0.14; } this.emit('slamup', p); p.thrown = false;
  }
  slamHit(p, s) {
    if (s.crack) this.set(s.key);
    for (const b of this.buttons) if (b.mode === 'slam' && Math.abs(p.y - b.cy) < 0.6 && Math.hypot(p.x - b.cx, p.z - b.cz) < b.r + 0.9) this.set(b.key);
    for (const e of this.enemies) if (Math.abs(p.y - e.y) < 1.5 && Math.hypot(p.x - e.x, p.z - e.z) < 2.6) this.set(e.key + 's', true);
    if (this.boss && s.boss) this.bossSlam(p);
  }
  roar(p) {
    p.a1Cd = 0.7; p.anim = 'roar'; p.animT = 0; this.emit('roar', p); let best = null, bd = 1e9;
    for (const n of this.nodes) if (n.kind === 'rune' || n.kind === 'torch') {
      const dx = n.x - p.x, dz = n.z - p.z, d = Math.hypot(dx, dz); if (d > n.range || Math.abs(n.y - p.y) > 6) continue;
      if (d > 2.5 && (dx * p.dx + dz * p.dz) / d < 0.25) continue;
      if (n.kind === 'torch') this.set(n.key, true); else if (!(this.age(n.key) < (n.dur || 1e8) - 2.5) && d < bd) { bd = d; best = n; }
    }
    if (best) this.set(best.key, true);
    for (const e of this.enemies) if (Math.abs(p.y - e.y) < 4 && Math.hypot(p.x - e.x, p.z - e.z) < 7) this.set(e.key + 's', true);
    if (this.boss) this.bossRoar(p);
  }
  uwu(p) {
    p.a2Cd = 0.7; p.anim = 'uwu'; p.animT = 0; this.emit('uwu', p);
    for (const n of this.nodes) if (n.kind === 'crystal' && Math.hypot(n.x - p.x, n.z - p.z) < n.range && Math.abs(n.y - p.y) < 6) this.set(n.key, true);
    for (const e of this.enemies) if (Math.abs(p.y - e.y) < 4 && Math.hypot(p.x - e.x, p.z - e.z) < 6.5) this.set(e.key + 'c', true);
  }
  toss(p) {
    const o = this.other(p); p.eCd = 0.5; if (o.dead || Math.hypot(o.x - p.x, o.z - p.z) > 2.6 || Math.abs(o.y - p.y) > 1.8) { this.emit('miss', p); return; }
    const f = p.role === 'lion' ? 14 : 9, u = p.role === 'lion' ? 12.5 : 11; this.emit('toss', p); p.anim = 'toss'; p.animT = 0;
    const v = { vx: p.dx * f, vy: u * (this.mods.lowg ? 0.8 : 1), vz: p.dz * f, x: p.x, y: p.y + 0.6, z: p.z };
    if (o.local) this.launch(o, v); else this.out.push({ t: 'toss', ...v });
  }
  launch(o, v) { if (o.dead) return; o.vx = v.vx; o.vy = v.vy; o.vz = v.vz; o.yaw = Math.atan2(v.vx, v.vz); o.y += 0.05; o.grounded = false; o.thrown = true; o.jumps = 1; o.air = 1; o.airDash = false; o.slam = 0; o.slamHover = 0; o.dashT = 0; o.pvx = o.pvz = 0; o.cut = false; this.emit('thrown', o); }

  partnerBounce(p) {
    const o = this.other(p); if (o.dead || p.vy > -1.5 || p.grounded || !o.grounded) return;
    const top = o.y + o.h; if (p.y > top + 0.15 || p.y < top - 0.75 || Math.hypot(p.x - o.x, p.z - o.z) > 0.95) return;
    p.vy = PARTNER_BOUNCE * (p.slam ? 1.2 : 1) * (this.mods.lowg ? 0.75 : 1); p.slam = 0; p.jumps = 1; p.air = 1; p.airDash = false; p.cut = false; p.sq = 0.4; p.y = top; o.sq = -0.4; this.emit('boing', p, { partner: 1 });
  }
  enemyContact(p) {
    for (const e of this.enemies) {
      const d = Math.hypot(p.x - e.x, p.z - e.z); if (d > 1.15 || p.y > e.y + 1.35 || p.y + p.h < e.y) continue;
      if (e.charm) { if (p.vy < -1 && p.y > e.y + 0.4) { p.vy = 17 * (this.mods.lowg ? 0.75 : 1); p.y = e.y + 1.3; p.slam = 0; p.grounded = false; p.jumps = 1; p.air = 1; p.airDash = false; p.cut = false; p.sq = 0.4; e.wob = 1; this.emit('boing', p); } }
      else if (!e.stunned) { if (p.slam) { this.set(e.key + 's', true); p.vy = 9; p.slam = 0; } else this.knock(p, p.x - e.x, p.z - e.z, 9); }
    }
  }
  knock(p, dx, dz, f = 10, up = 7) {
    if (p.inv > 0) return; const l = Math.hypot(dx, dz) || 1; p.vx = dx / l * f; p.vz = dz / l * f; p.vy = up; p.grounded = false; p.stun = 0.35; p.inv = 0.9; p.slam = 0; p.dashT = 0; p.jumps = 1; p.air = 1; this.emit('hit', p);
  }
  kill(p, kind) { if (p.dead || (p.inv > 0.9 && kind !== 'fall')) return; p.dead = true; p.deadT = 1.15; p.deadKind = kind; p.falls++; p.slam = 0; p.grounded = false; this.emit('die', p, { kind }); }
  respawn(p, first) {
    let i = 0; for (let n = 0; n < this.cps.length; n++) if (this.cpActive(n)) i = n; const c = this.cps[i];
    Object.assign(p, { x: c.x + (p.role === 'pig' ? -1.2 : 1.2) * c.sx, y: c.y + (first ? 0 : 2), z: c.z + (p.role === 'pig' ? -1.2 : 1.2) * c.sz, vx: 0, vy: 0, vz: 0, pvx: 0, pvz: 0, dead: false, grounded: !!first, ground: null, slam: 0, slamHover: 0, dashT: 0, stun: 0, inv: 2.2, jumps: 0, thrown: false, yaw: c.yaw, cp: i, sq: 0.3 });
    p.px = p.x; p.py = p.y; p.pz = p.z; if (!first) this.emit('spawn', p);
  }
  cpActive(n) { return n === 0 || this.has('skip' + n) || (this.has(`cp${n}pig`) && this.has(`cp${n}lion`)); }
  skip() { let i = 0; for (let n = 0; n < this.cps.length; n++) if (this.cpActive(n)) i = n; if (i + 1 < this.cps.length) { this.set('skip' + (i + 1)); this.set('skipped'); return true; } return false; }

  hazardCheck(p) {
    for (const h of this.hazards) { const r = h.hit(this, p); if (!r) continue; if (r === 'kill') { this.kill(p, h.kind); return; } this.knock(p, r[0], r[1], r[2], r[3]); }
    if (this.boss) this.bossHazard(p);
  }
  triggers() {
    for (const p of this.pl) {
      if (!p.local || p.dead) continue;
      for (const h of this.hearts) if (!h.got) { if (this.has(h.key)) h.got = true; else if (Math.abs(h.x - p.x) < 1.1 && Math.abs(h.z - p.z) < 1.1 && Math.abs(h.y - p.y - 0.5) < 1.3) { this.set(h.key); h.got = true; } }
      for (let n = 1; n < this.cps.length; n++) { const c = this.cps[n]; if (p.grounded && Math.abs(p.x - c.x) < 3.4 && Math.abs(p.z - c.z) < 3.4 && Math.abs(p.y - c.y) < 0.8) { this.set(`cp${n}${p.role}`); if (n > p.cp) p.cp = n;
        if (this.solo && !this.has(`cp${n}${this.other(p).role}`)) { const o = this.other(p); this.set(`cp${n}${o.role}`); this.respawn(o); } } }
    }
    for (const p of this.pl) if (!p.dead && p.local && this.mods.skipped !== 1) for (let n = this.cps.length - 1; n > p.cp; n--) if (this.has('skip' + n)) { this.respawn(p); p.cp = n; break; }
    if (!this.won && !this.boss) { const g = this.cps[this.cps.length - 1]; if (this.pl.every((p) => !p.dead && Math.hypot(p.x - g.x, p.z - g.z) < 3.8 && Math.abs(p.y - g.y) < 3)) this.set('win'); }
  }

  // --- JEFES: patrón determinista a partir de (fase, instante de inicio de fase)
  updateBoss() {
    const b = this.boss; b.phase = this.count('bh', b.hp); b.state = 'idle';
    if (!this.has('bs')) { if (this.pl.some((p) => p.local && !p.dead && Math.hypot(p.x - b.cx, p.z - b.cz) < b.R + 0.5)) this.set('bs'); this.bossMove(b, b.cx, 0, b.cz); return; }
    if (b.phase >= b.hp) { b.state = 'dead'; if (this.age('bh' + (b.hp - 1)) > 2.5) this.set('win'); this.bossMove(b, b.lx ?? b.cx, 0, b.lz ?? b.cz); return; }
    let t0 = this.st.get('bs'); if (b.phase) t0 = this.st.get('bh' + (b.phase - 1)) + 1; const r = this.st.get('br' + b.phase); const STUN = 10;
    if (r !== undefined) { if (this.T - r < STUN) { b.state = 'stun'; b.stunT = this.T - r; } else t0 = Math.max(t0, r + STUN); }
    if (b.state === 'stun') { this.bossMove(b, b.lx ?? b.cx, 0, b.lz ?? b.cz); b.atk = []; return; }
    const u = this.T - t0 - 2.2, ATK = 15, C = ATK + 9; b.atk = [];
    if (u < 0) { b.state = 'taunt'; this.bossMove(b, b.lx ?? b.cx, 0, b.lz ?? b.cz); return; }
    const cyc = Math.floor(u / C), v = u % C, seed = b.seed + b.phase * 31 + cyc * 7; b.v = v; b.sd = seed;
    // salto entre puntos: 3 huecos de 5 s
    const pt = (i) => { if (i < 0) return [0, 0]; const a = hash(seed, i, 1) * 6.283, rr = 2 + hash(seed, i, 2) * (b.R - 5.5); return [Math.cos(a) * rr, Math.sin(a) * rr]; };
    let hx = 0, hz = 0, hy = 0, hops = 0; b.rings.length = 0;
    const list = b.moves, slotOf = (i) => { const a = [list[(b.phase + i + cyc) % list.length]]; if (b.phase >= 2 || b.hard) { const e = list[(b.phase + i + cyc + 1) % list.length]; if (e !== a[0]) a.push(e); } return a; };
    for (let i = 0; i < 3; i++) {
      const atk = slotOf(i), st = i * 5, w = v - st;
      if (atk.includes('hop')) for (let j = 0; j < 2; j++) { // 2 sentones por hueco
        const t = w - j * 2.4; if (t < 0) break; const [ax, az] = pt(hops), k = clamp((t - 0.7) / 0.9, 0, 1); hx = lerp(hx, ax, smooth(k)); hz = lerp(hz, az, smooth(k)); hy = Math.sin(k * Math.PI) * 6; b.crouch = t < 0.7 ? t / 0.7 : 0; hops++;
        if (t > 1.6) { const r = (t - 1.6) * 8.5; if (r < b.R * 2) b.rings.push({ x: b.cx + ax, z: b.cz + az, r }); if (b.lastLand !== seed * 100 + i * 10 + j) { b.lastLand = seed * 100 + i * 10 + j; if (t < 1.75) this.fx.push({ t: 'bossland', x: b.cx + ax, y: b.y, z: b.cz + az }); } }
      }
      if (w >= 0 && w < 5) for (const a of atk) b.atk.push({ a, w, i });
    }
    this.bossMove(b, b.cx + hx, hy, b.cz + hz); b.lx = b.cx + hx; b.lz = b.cz + hz;
    this.wind.x = this.wind.z = 0;
    for (const a of b.atk) if (a.a === 'wind') { const an = hash(seed, a.i, 9) * 6.283, f = Math.sin(clamp(a.w / 5, 0, 1) * Math.PI) * 5.5; this.wind.x = Math.cos(an) * f; this.wind.z = Math.sin(an) * f; }
    if (v >= ATK) { b.state = 'tired'; b.tired = v - ATK; }
    // meteoros y franjas
    b.met.length = 0; b.strips.length = 0;
    for (const a of b.atk) {
      if (a.a === 'meteor') { const n = 4 + b.phase; for (let j = 0; j < 4; j++) { const t = a.w - j * 1.05; if (t < 0 || t > 1.75) continue; for (let q = 0; q < n; q++) { const an = hash(seed, a.i * 10 + j, q) * 6.283, rr = Math.sqrt(hash(seed, a.i * 10 + j, q + 50)) * (b.R - 1); b.met.push({ x: b.cx + Math.cos(an) * rr, z: b.cz + Math.sin(an) * rr, k: clamp(t / 1.35, 0, 1), hit: t > 1.35 && t < 1.65, id: a.i * 1000 + j * 100 + q }); } } }
      if (a.a === 'strip') for (let j = 0; j < 2; j++) { const t = a.w - j * 2.4; if (t < 0 || t > 2) continue; const ax = hash(seed, a.i, j) > 0.5, o = hash(seed, a.i, j + 5) > 0.5 ? 1 : 0; const W = (b.R * 2) / 6; for (let q = 0; q < 6; q++) if (q % 2 === o) b.strips.push({ ax, c: -b.R + W * (q + 0.5), w: W, k: clamp(t / 1.4, 0, 1), hit: t > 1.4 && t < 1.8, id: j }); }
    }
    b.sweep = b.atk.find((a) => a.a === 'sweep'); if (b.sweep) { b.sweep.ang = hash(seed, b.sweep.i, 3) * 6.283 + Math.max(0, b.sweep.w - 1) * (1.3 + b.phase * 0.12) * this.hs; b.sweep.live = b.sweep.w > 1 && b.sweep.w < 4.8; }
  }
  bossMove(b, x, y, z) { const s = this.solids[b.solid]; s.px = s.x; s.py = s.y; s.pz = s.z; s.x = x; s.z = z; s.y = b.y + y + s.hy; b.x = x; b.h = y; b.z = z; s.dx = s.dy = s.dz = 0; if (b.state !== 'taunt') { /* sin deriva */ } }
  bossRoar(p) { const b = this.boss; if (b.state === 'tired' && Math.hypot(p.x - b.x, p.z - b.z) < 8) { this.set('br' + b.phase, true); this.fx.push({ t: 'bossstun', x: b.x, y: b.y + 4, z: b.z }); } }
  bossSlam(p) { const b = this.boss; if (b.state === 'stun') { this.set('bh' + b.phase); this.fx.push({ t: 'bosshit', x: b.x, y: b.y + 4, z: b.z }); p.vy = 13; this.knockOff = 1; } else this.fx.push({ t: 'bossno', x: b.x, y: b.y + 4, z: b.z }); }
  bossHazard(p) {
    const b = this.boss; if (!b.state || b.state === 'dead' || b.state === 'idle' || b.state === 'stun') return; const fy = p.y - b.y;
    if (b.h > 0.3 && b.h < 3 && Math.hypot(p.x - b.x, p.z - b.z) < 2.6 && fy < b.h + 1) { this.kill(p, 'squash'); return; }
    for (const r of b.rings) if (fy < 0.75 && fy > -0.5 && r.r > 1.5 && Math.abs(Math.hypot(p.x - r.x, p.z - r.z) - r.r) < 0.45) { this.knock(p, p.x - r.x, p.z - r.z, 13, 8); return; }
    if (b.state !== 'tired') {
      for (const m of b.met) if (m.hit && fy < 2 && Math.hypot(p.x - m.x, p.z - m.z) < 1.7) { this.kill(p, 'burn'); return; }
      for (const s of b.strips) if (s.hit && fy < 3 && Math.abs((s.ax ? p.x - b.cx : p.z - b.cz) - s.c) < s.w / 2 - 0.1) { this.kill(p, 'burn'); return; }
      if (b.sweep?.live && fy < 0.95) { const dx = p.x - b.x, dz = p.z - b.z, d = Math.hypot(dx, dz); for (let i = 0; i < 2; i++) { const a = b.sweep.ang + i * Math.PI, al = dx * Math.cos(a) + dz * Math.sin(a), pe = -dx * Math.sin(a) + dz * Math.cos(a); if (al > 1 && Math.abs(pe) < 0.55 && d < b.R + 3) { this.knock(p, -Math.sin(a), Math.cos(a), 13, 8); return; } } }
    }
  }
}
export const NOIN = { mx: 0, mz: 0 };

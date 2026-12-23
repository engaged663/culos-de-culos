import { DT } from '../src/sim.js';
export class Bot {
  constructor(w, role) { this.w = w; this.p = w.players[role]; this.role = role; this.mi = -1; }
  load(mi) { this.mi = mi; const m = this.w.mlist[this.w.boss ? Math.min(mi, this.w.mlist.length - 1) : mi]; this.m = m; this.ops = m && m[this.role] ? m[this.role].slice() : []; if (mi > 0 && m && m.name !== 'jefe') this.ops.unshift(['g', this.role === 'pig' ? -1.1 : 1.1, -1]); this.i = 0; this.t = 0; this.dodge = false; this.jumped = 0; }
  world(x, z) { const m = this.m, [a, b] = m.R === 0 ? [x, z] : [z, -x]; return [a + m.O[0], b + m.O[2]]; }
  step() {
    const w = this.w, p = this.p, inp = { mx: 0, mz: 0 }; if (p.dead) { this.wasDead = 1; return inp; }
    let cp = 0; for (let n = 0; n < w.cps.length; n++) if (w.cpActive(n)) cp = n; if (cp !== this.mi || this.wasDead) { this.wasDead = 0; this.load(cp); this.t = -Math.random() * 1.2; }
    this.t += DT; if (this.t < 0 || !this.m) return inp; if (this.m.name === 'jefe') return this.bossAI(inp);
    const op = this.ops[this.i]; if (!op) { const c = w.cps[Math.min(this.mi + 1, w.cps.length - 1)], k = this.role === 'pig' ? -1.9 : 1.9, tx = c.x + c.sx * k, tz = c.z + c.sz * k, dd = Math.hypot(tx - p.x, tz - p.z); if (dd > 0.4 && dd < 6) { inp.mx = (tx - p.x) / dd; inp.mz = (tz - p.z) / dd; } return inp; } const next = () => { this.i++; this.t = 0; this.jumped = 0; this.st = 0; };
    const go = (x, z, tol = 0.35) => { const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz); if (d > tol) { const k = Math.min(1, d / 0.9); inp.mx = dx / d * k; inp.mz = dz / d * k; } return d; };
    const jump = (x, z, y, rel = false) => { // salto hacia un objetivo con doble salto o zarpazo si hace falta
      const d = go(x, z, 0.1), top = y + this.m.O[1]; if (!this.jumped) { if (p.grounded) { // esperar al borde
          let edge = true; const q = 0.55, dx = (x - p.x) / d, dz = (z - p.z) / d, g = p.ground; if (g && Math.abs(p.x + dx * q - g.x) < g.hx && Math.abs(p.z + dz * q - g.z) < g.hz && d > 2.2) edge = false; const wall = top > p.y + 0.5 && this.stuck > 0.1; if (edge || wall || rel) { inp.jump = 1; this.jumped = 1; } } }
      else { const need = d / p.speed, tt = (p.vy + Math.sqrt(Math.max(0, p.vy * p.vy + 60 * (p.y - top)))) / 30; if (this.role === 'pig' && !p.grounded && p.jumps < 2 && p.vy < 0.5 && (tt < need - 0.12 || p.y < top + 0.1) && d > 0.3) inp.jump = 1; if (this.role === 'lion' && !p.airDash && p.vy < 1 && tt < need - 0.1 && d > 2.5) { inp.a2 = 1; } }
      inp.jumpHeld = 1; if (this.jumped && this.t > 0.3 && p.vy > 11 && d < 3 && this.i === this.ops.length - 1) return true; if (p.grounded && this.jumped && this.t > 0.15) { const g = p.ground; if (d < 1.4 || (g && Math.abs(p.y - top) < 0.3 && Math.abs(x - g.x) < g.hx && Math.abs(z - g.z) < g.hz && g.hx + g.hz > 2 && !rel)) return true; if (this.t > 0.6) this.jumped = 0; } return false; };
    const sp = Math.hypot(p.x - p.px, p.z - p.pz); this.stuck = sp < 0.01 ? (this.stuck || 0) + DT : 0;
    if (this.dodge && p.grounded) for (const h of w.hazards) if (h.kind === 'rotor' && h.y - p.y < 1) for (let i = 0; i < h.arms; i++) { const a = w.ht * h.sp + i * 6.2832 / h.arms, dx = p.x - h.x, dz = p.z - h.z, al = dx * Math.cos(a) + dz * Math.sin(a), pe = (-dx * Math.sin(a) + dz * Math.cos(a)) * Math.sign(h.sp); if (al > 0 && al < h.len + 1 && pe > 0 && pe < 1.15 + al * Math.abs(h.sp) * 0.14) inp.jump = 1; } if (this.dodge) inp.jumpHeld = 1;
    switch (op[0]) {
      case 'g': { const [x, z] = this.world(op[1], op[2]); if (go(x, z) < 0.4) { this.hold = [x, z]; next(); } break; }
      case 'j': { const [x, z] = this.world(op[1], op[2]); if (jump(x, z, op[3], op[4])) next(); break; }
      case 'js': { const s = op[1]; if (jump(s.x, s.z, s.y + s.hy - this.m.O[1])) next(); break; }
      case 'w': if (p.grounded && p.ground && p.ground.fn) go(p.ground.x, p.ground.z, 0.5); else if (this.hold && w.mods.ice && p.grounded && Math.hypot(this.hold[0] - p.x, this.hold[1] - p.z) < 3) go(this.hold[0], this.hold[1], 0.15); if (op[1](w)) next(); break;
      case 't': if (this.t > op[1]) next(); break;
      case 'say': w.tags.add(op[1]); next(); break;
      case 'a1': if (p.role === 'pig' ? !p.slam && p.grounded : true) { inp.a1 = 1; this.st = 1; } if (this.st && this.t > 0.05 && (this.role === 'lion' || p.slam)) next(); break;
      case 'a2': inp.a2 = 1; next(); break;
      case 'face': { const [x, z] = this.world(op[1], op[2]); const d = Math.hypot(x - p.x, z - p.z); inp.mx = (x - p.x) / d * 0.12; inp.mz = (z - p.z) / d * 0.12; if (this.t > 0.1) next(); break; }
      case 'e': inp.act = this.t > 0.05 && !this.st; if (inp.act) this.st = 1; if (op[1](w)) next(); else if (this.t > 5) { this.t = 0; this.st = 0; this.i = 1; } break;
      case 'fly': { const [x, z] = this.world(op[1], op[2]); if (p.grounded && !this.st) break; this.st = 1; go(x, z); inp.jumpHeld = 1; if (this.role === 'pig' && p.vy < -2 && p.jumps < 2) inp.jump = 1; if (p.grounded && this.t > 0.3) next(); break; }
      case 'up': go(p.x, p.z); { const f = w.fans.find((f) => f.seg === this.m.seg); go(f.x, f.z, 0.2); } if (p.y - this.m.O[1] > op[1]) { next(); this.st = 1; } break;
      case 'on': { // rebotar encima del compi o de un enemigo y volar al objetivo
        const e = typeof op[1] === 'object' ? op[1] : w.other(p), tx = typeof op[1] === 'object' ? 0 : op[1], [x, z] = this.world(tx, op[2]); inp.jumpHeld = 1;
        if (!this.st) { const d = Math.hypot(e.x - p.x, e.z - p.z); if (d > 2.6 || !p.grounded || this.jumped) go(e.x, e.z, 0.1); if (e.charm === false && p.grounded) { this.i = Math.max(0, this.i - 1); this.t = 0; break; } if (p.grounded && d < 2.9) { inp.jump = 1; this.jumped = 1; } if (p.vy > 13) { this.st = 1; } if (this.t > 6) { this.t = 0; this.jumped = 0; } }
        else { go(x, z, 0.2); if (this.role === 'pig' && p.vy < 1 && p.jumps < 2) inp.jump = 1; if (p.grounded) { if (p.y > this.m.O[1] + op[3] - 0.3) next(); else { this.st = 0; this.t = 0; this.jumped = 0; } } } break; }
      case 'charm': { const e = op[1]; if (e.charm) next(); else if (Math.hypot(e.x - p.x, e.z - p.z) < 6 && p.a2Cd <= 0) inp.a2 = 1; else if (Math.hypot(e.x - p.x, e.z - p.z) >= 6) { const [x, z] = this.world(4.6, 8.8); go(x, z); } break; }
      case 'waitcharm': { const e = op[1]; if (e.charm && p.role === 'lion' && w.age(e.key + 'c') < 3 && w.players.pig.y > e.y + 3) next(); else if (e.charm && w.age(e.key + 'c') > 5) { } const o = w.players.pig; if (!e.charm && o.y > e.y + 3 && Math.hypot(e.x - o.x, e.z - o.z) < 9) this.askCharm = 1; break; }
      case 'b': { const [x, z] = this.world(op[1], op[2]); inp.jumpHeld = 1; if (!this.jumped && p.grounded) { const g = p.ground, [ex, ez] = [x - p.x, z - p.z], l = Math.hypot(ex, ez); if (Math.abs(p.x + ex / l * 0.5 - g.x) > g.hx || Math.abs(p.z + ez / l * 0.5 - g.z) > g.hz) { inp.jump = 1; this.jumped = 1; } } go(x, z, 0.15); if (p.vy > 10.8 && !p.cut && Math.hypot(x - p.x, z - p.z) < 2.2) { next(); this.st = 1; this.jumped = 1; } else if (p.vy > 0) this.air = 1; break; }
      case 'rr': if (w.age(op[1]) < 1) next(); else if (p.a1Cd <= 0 && this.t > 0.2) inp.a1 = 1; break;
      case 'dodge': this.dodge = true; next(); break;
      case 'dance': { const D = op[1]; if (w.has(D.key + (D.k - 1))) { next(); break; } const [a, b] = D.pair(w), s = D.cells[op[2] ? b : a]; go(s.x, s.z, 0.3); break; }
      case 'loop': { if (op[1](w)) { next(); break; } if (!this.sub || this.subOf !== op) { this.sub = 0; this.subOf = op; this.t = 0; } const main = this.ops, mi = this.i; this.ops = op[2]; this.i = this.sub; const saveOp = op; const r = this.stepSub(inp); this.sub = this.i % op[2].length; this.ops = main; this.i = mi; return r; }
      case 'ride': { const s = op[1]; const [ax, az] = this.m.R === 0 ? [op[2], this.role === 'pig' ? -0.6 : 0.8] : [this.role === 'pig' ? -0.6 : 0.8, -op[2]]; go(s.x + ax, s.z + az, 0.15); inp.jumpHeld = 1; if (p.grounded) for (const h of w.hazards) if (h.seg === this.m.seg) { const along = this.m.R === 0 ? h.z - p.z : h.x - p.x; if (h.kind === 'laser' && along > 0 && along < 1.55) inp.jump = 1; if (h.kind === 'ball' && along > 0 && along < 1.9) inp.jump = 1; } if (this.role === 'pig' && !p.grounded && p.jumps < 2 && p.vy < 0) for (const h of w.hazards) if (h.kind === 'ball' && h.seg === this.m.seg && Math.abs(this.m.R === 0 ? h.z - p.z : h.x - p.x) < 2) inp.jump = 1; if (s.u >= op[3] - 0.05) next(); break; }
    }
    if (this.role === 'pig' && w.players.lion && this.w.bots?.lion?.askCharm && p.a2Cd <= 0) { inp.a2 = 1; this.w.bots.lion.askCharm = 0; }
    return inp;
  }
  stepSub(inp) { const op = this.ops[this.i], p = this.p, w = this.w; const next = () => { this.i++; this.t = 0; }; const go = (x, z) => { const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz); if (d > 0.35) { inp.mx = dx / d; inp.mz = dz / d; } return d; }; if (op[0] === 'g') { if (go(...this.world(op[1], op[2])) < 0.4) next(); } else if (op[0] === 'a2' || op[0] === 'a1') { inp[op[0]] = 1; if (this.t > 0.05) next(); } else if (op[0] === 't') { if (this.t > op[1]) next(); } else if (op[0] === 'face') { const [x, z] = this.world(op[1], op[2]), d = Math.hypot(x - p.x, z - p.z); inp.mx = (x - p.x) / d * 0.12; inp.mz = (z - p.z) / d * 0.12; if (this.t > 0.1) next(); } return inp; }
  bossAI(inp) {
    const w = this.w, p = this.p, b = w.boss, o = w.other(p); inp.jumpHeld = 1; const go = (x, z, tol = 0.3) => { const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz); if (d > tol) { inp.mx = dx / d; inp.mz = dz / d; } return d; };
    if (b.state === 'dead') return inp; const dx = p.x - b.x, dz = p.z - b.z, d = Math.hypot(dx, dz) || 1;
    for (const r of b.rings) { const q = Math.hypot(p.x - r.x, p.z - r.z) - r.r; if (q > 0 && q < 1.9 && p.grounded) inp.jump = 1; }
    if (this.role === 'lion') { if (b.state === 'tired' && b.tired > 0.3) { if (d > 5) go(b.x, b.z); else inp.a1 = 1; return inp; } if (b.state === 'stun') { const a = Math.atan2(b.cz - b.z, b.cx - b.x); go(b.x + Math.cos(a) * 3.2, b.z + Math.sin(a) * 3.2, 0.2); return inp; } }
    else if (b.state === 'stun' && b.stunT > 1.6) { if (p.vy > 13) this.bz = 1; if (this.bz) { go(b.x, b.z, 0.3); if (p.vy < 1 && p.jumps < 2 && !p.grounded) inp.jump = 1; if (!p.grounded && d < 1.7 && p.y > b.y + 4.2 && p.vy < 0) inp.a1 = 1; if (p.grounded && p.y < b.y + 1) this.bz = 0; if (p.grounded && p.y > b.y + 3) inp.a1 = 1; } else { const q = Math.hypot(o.x - p.x, o.z - p.z); go(o.x, o.z, 0.05); if (p.grounded && q < 2.8 && q > 1) inp.jump = 1; } return inp; }
    // esquivar
    let tx = 0, tz = 0; const cd = Math.hypot(p.x - b.cx, p.z - b.cz); if (d < 6) { tx += dx / d * 2; tz += dz / d * 2; } if (cd > 8) { tx += (b.cx - p.x) / cd * 2; tz += (b.cz - p.z) / cd * 2; }
    for (const m of b.met) { const q = Math.hypot(p.x - m.x, p.z - m.z) || 1; if (q < 2.4) { tx += (p.x - m.x) / q * 4; tz += (p.z - m.z) / q * 4; } }
    for (const s of b.strips) { const v = (s.ax ? p.x - b.cx : p.z - b.cz) - s.c; if (Math.abs(v) < s.w / 2 + 0.4) { const k = Math.sign(v || 1) * 4; if (s.ax) tx += k; else tz += k; } }
    if (b.sweep && b.sweep.w > 0.5) for (let i = 0; i < 2; i++) { const a = b.sweep.ang + i * Math.PI, al = dx * Math.cos(a) + dz * Math.sin(a), pe = -dx * Math.sin(a) + dz * Math.cos(a); if (al > 0 && pe > 0 && pe < 1 + al * 0.2 && p.grounded) inp.jump = 1; }
    const l = Math.hypot(tx, tz); if (l > 0.5) { inp.mx = tx / l; inp.mz = tz / l; } return inp;
  }
}

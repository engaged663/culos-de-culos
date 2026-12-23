// Bots que juegan cada nivel con las físicas reales. node tools/bots.mjs [niveles] ; en paralelo con worker_threads
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import os from 'node:os';
import { World, DT, clamp } from '../src/sim.js';
import { LEVELS, getLevel } from '../src/levels.js';
import { Bot } from './bot.mjs';
export { Bot };
export function play(id, seed, limit = 420, opt = {}) {
  const w = new World(getLevel(id, seed), opt); w.tags = new Set(); const B = { pig: new Bot(w, 'pig'), lion: new Bot(w, 'lion') }; w.bots = B; let last = 0, cp = 0, stuck = 0; const times = [];
  while (w.T < limit && !w.won) { w.step({ pig: B.pig.step(), lion: B.lion.step() }); w.fx.length = 0; w.out.length = 0; let c = 0; for (let n = 0; n < w.cps.length; n++) if (w.cpActive(n)) c = n; if (c !== cp) { times.push(+(w.T - last).toFixed(1)); cp = c; last = w.T; } else if (w.T - last > 45 * (stuck % 5 + 1) && stuck < 50 && !w.boss?.state?.match?.(/tired|stun|taunt/)) { stuck++; if (w.mlist[c]?.name !== 'jefe') { w.tags.clear(); for (const r of ['pig', 'lion']) { w.respawn(w.players[r]); B[r].mi = -1; } } } }
  const m = w.mlist[cp]; return { id, name: w.level.name, ok: w.won, T: +w.T.toFixed(1), falls: [w.players.pig.falls, w.players.lion.falls], at: w.won ? '' : `${m?.name} #${cp} pig op${B.pig.i}:${B.pig.ops[B.pig.i]?.[0]} lion op${B.lion.i}:${B.lion.ops[B.lion.i]?.[0]} phase=${w.boss?.phase ?? ''}`, times, mods: w.mlist.map((m) => m.name) };
}
if (!isMainThread) { parentPort.on('message', (j) => { if (!j) process.exit(0); let r; try { r = play(j.id, j.seed); if (!r.ok) r = play(j.id, j.seed); } catch (e) { r = { id: j.id, ok: false, at: e.stack.slice(0, 300) }; } parentPort.postMessage(r); }); }
else if (process.argv[1]?.endsWith('bots.mjs')) {
  const a = process.argv[2]; let jobs = a === 'endless' ? Array.from({ length: 40 }, (_, i) => ({ id: 1001 + i % 10, seed: 5000 + i })) : (a ? a.split(',').map(Number) : LEVELS.map((l) => l.id)).map((id) => ({ id })); const N = jobs.length, R = [];
  const n = Math.min(Math.max(1, os.cpus().length - 2), 8, N); await Promise.all(Array.from({ length: n }, () => new Promise((res) => { const w = new Worker(new URL(import.meta.url)); const nx = () => { const j = jobs.shift(); if (!j) { w.postMessage(null); res(); } else w.postMessage(j); }; w.on('message', (r) => { R.push(r); nx(); }); w.on('error', (e) => { console.log(e); res(); }); nx(); })));
  R.sort((x, y) => x.id - y.id); for (const r of R) console.log(r.ok ? 'OK ' : 'MAL', r.id, r.name, r.T, 'caídas', r.falls?.join('/'), r.ok ? '' : r.at, r.ok ? r.times?.join(' ') : r.mods?.join(','));
  console.log(`${R.filter((r) => r.ok).length}/${N} superados`); process.exit(R.every((r) => r.ok) ? 0 : 1);
}

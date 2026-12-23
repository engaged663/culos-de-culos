import { rng } from './sim.js';
import { buildLevel } from './modules.js';
export const WORLDS = [
  { id: 'arcoiris', name: 'Pradera Arcoíris', desc: 'Donde el Conejo Chillón cabalga su unicornio' },
  { id: 'gala', name: 'Gran Gala', desc: 'Mármol, focos y Don Esmoquin' },
  { id: 'cadenas', name: 'Ciudad Cadena', desc: 'Neón, púas y la Reina Cadena' },
  { id: 'bosque', name: 'Bosque del Lobo', desc: 'Tormenta, hielo y aullidos' },
  { id: 'sabana', name: 'Sabana del Durazno', desc: 'El león salió a cazar… duraznos' },
];
const D = (name, mods, x = {}) => ({ name, mods, ...x });
const S = (o) => ['saltos', o], GE = (d) => ['gemelos', { d }], RE = (n, d) => ['relevo', { n, d }], LA = (d) => ['lanzamiento', { d }], MU = (d) => ['muralla', { d }], GR = (d) => ['grietas', { d }],
  RU = (n, dur) => ['rugido', { n, dur }], CR = (n, dur) => ['cristales', { n, dur }], MO = (d, n) => ['molinos', { d, n }], NA = (n, per) => ['nalgadas', { n, per }], EN = (n) => ['enemigos', { n }], CO = (n, mv) => ['colores', { n, mv }],
  FA = (rows) => ['fantasma', { rows }], BA = () => ['balanza', {}], VE = () => ['ventiladores', {}], LZ = (n, d) => ['laseres', { n, d }], PE = (n, sp) => ['pendulos', { n, sp }], DA = (k, per) => ['baile', { k, per }],
  PC = (L, v) => ['persecucion', { L, v }], AN = (dur) => ['antorchas', { dur }], CI = (n, v) => ['cinta', { n, v }], ES = (n, crumble) => ['escalada', { n, crumble }], TR = (n) => ['trampolines', { n }], UN = (L, d, v) => ['unicornio', { L, d, v }];
export const LEVELS = [
  // Mundo 1
  D('Primeros pasitos uwu', [S({ n: 3, gap: 2.2, s: 3.6 }), MU(1), GE(1)]),
  D('Lánzame, Melenas', [LA(1), S({ n: 4, gap: 2.8 }), RE(1, 1)]),
  D('Culos elásticos', [TR(3), GR(1), EN(1)]),
  D('Rugido y suspiro', [RU(3), CR(4, 10), GE(2)]),
  D('Lluvia de culos', [NA(4, 3.2), BA(), S({ n: 4, gap: 2.6, mv: 2 })]),
  D('Molinos de caramelo', [MO(1, 1), CO(5), LA(1), EN(2)]),
  D('Expreso Unicornio', [UN(44, 1, 4.6), TR(4), PC(38, 4.8)]),
  D('Jefe: Conejo Chillón', [S({ n: 3, gap: 2.6 })], { boss: 'conejo', bossName: 'Conejo Chillón', moves: ['hop', 'meteor'], hp: 3 }),
  // Mundo 2
  D('Etiqueta rigurosa', [DA(4, 5), RE(1, 1), S({ n: 5, gap: 3 })]),
  D('Alfombra traicionera', [S({ n: 5, gap: 2.6, crumble: 1 }), VE(), GE(2)]),
  D('Focos indiscretos', [LZ(4, 1), MU(1), CR(5, 10)]),
  D('El vals de los botones', [DA(5, 4.5), BA(), RU(4), NA(4, 3)]),
  D('Copas de cristal', [FA(4), LA(2), S({ n: 4, gap: 3, mv: 2.2 })]),
  D('Ascensor social', [ES(8), VE(), GR(2)]),
  D('Huida del banquete', [PC(44, 5), RE(2, 1), LZ(5, 2), TR(3)]),
  D('Jefe: Don Esmoquin', [DA(3, 5)], { boss: 'esmoquin', bossName: 'Don Esmoquin', moves: ['strip', 'hop'], hp: 3 }),
  // Mundo 3
  D('Bolas de demolición', [PE(3, 1.7), MU(2), CO(6)]),
  D('Fábrica de púas', [CI(3, 2.6), GE(3), NA(5, 2.8)]),
  D('Fuego y suspiros', [AN(10), RU(4, 7), PE(4, 1.8)]),
  D('Cortocircuito', [LZ(5, 2), RE(2, 2), MO(2, 1)]),
  D('Subterráneo', [GR(2), CI(4, 2.8), LA(2), EN(2)]),
  D('Rascacielos', [ES(10, 1), VE(), PE(4, 2)]),
  D('Concierto salvaje', [DA(6, 3.8), PC(50, 5.2), LZ(6, 3), BA()]),
  D('Jefe: Reina Cadena', [PE(3, 1.9)], { boss: 'reina', bossName: 'Reina Cadena', moves: ['sweep', 'meteor', 'hop'], hp: 4 }),
  // Mundo 4
  D('Primera helada', [S({ n: 5, gap: 2.6, s: 3.4 }), GE(2), MO(1, 1)], { mod: { ice: 1 } }),
  D('Ojos en la niebla', [FA(5), RU(4, 7), MU(2)], { mod: { dark: 1 } }),
  D('Ventisca', [CO(6), S({ n: 4, gap: 2.6, s: 3.6 }), VE()], { mod: { wind: 3 } }),
  D('Aullido lejano', [AN(9), TR(4), RE(2, 3)], { mod: { dark: 1 } }),
  D('Lago congelado', [MO(2, 2), ['cristales', { n: 4, dur: 12, s: 3.4 }], RE(2, 1)], { mod: { ice: 1 } }),
  D('La cacería', [PC(56, 5.3), LA(3), EN(2), ES(8)], { mod: { dark: 1 } }),
  D('Ojo de la tormenta', [S({ n: 5, gap: 2.8, mv: 1.6 }), BA(), PE(4, 1.9), CO(7, 0.4)], { mod: { wind: 2.5 } }),
  D('Jefe: Lobo Lunar', [RU(3, 7)], { boss: 'lobo', bossName: 'Lobo Lunar', moves: ['wind', 'strip', 'hop'], hp: 4, mod: { storm: 1 } }),
  // Mundo 5
  D('El león salió a cazar', [PC(56, 5.4), LA(3), MO(3, 1), GE(3)]),
  D('Gravedad opcional', [S({ n: 5, gap: 5, mv: 2 }), ES(8), TR(4)], { mod: { lowg: 1 } }),
  D('Expreso nocturno', [UN(66, 2, 5), FA(6), LZ(6, 3)], { mod: { dark: 1 } }),
  D('Todos a bailar', [DA(8, 3.6), CI(4, 3), AN(8.5), NA(6, 2.6)]),
  D('Confianza ciega', [RE(3, 2), FA(6), CO(8, 0.4), GR(2)]),
  D('Torre Durazno', [ES(12, 1), VE(), TR(5), BA(), MU(2)]),
  D('El gran popurrí', [UN(50, 2, 5.2), DA(6, 3.6), RU(5, 6.5), MO(4, 1), PE(5, 2), LA(3)]),
  D('Jefe final: El Gran Durazno', [NA(4, 2.7)], { boss: 'durazno', bossName: 'El Gran Durazno', moves: ['hop', 'sweep', 'strip', 'meteor'], hp: 5, hard: 1 }),
].map((d, i) => ({ ...d, id: i, world: Math.floor(i / 8), seed: 101 + i * 13 }));

export function endlessDef(seed, stage = 1) {
  const r = rng(seed * 97 + stage * 1013), h = Math.min(1, stage / 10), pick = (a) => a[Math.floor(r() * a.length)];
  const pool = [() => S({ n: 4 + (r() * 3 | 0), gap: 2.4 + h, mv: r() < 0.5 ? 1.5 + h * 0.6 : 0 }), () => S({ n: 5, gap: 2.6, crumble: 1 }), () => GE(1 + (r() * 3 | 0)), () => RE(1 + (r() * 2 | 0), 1 + (r() * 3 | 0)), () => LA(1 + (r() * 3 | 0)), () => MU(1 + (r() * 2 | 0)), () => GR(1 + (r() * 2 | 0)), () => RU(3 + (r() * 2 | 0), r() < h ? 7 : 0), () => CR(4, 10 - h), () => MO(1 + (h * 3 | 0), 1), () => NA(4 + (r() * 3 | 0), 3.2 - h * 0.6), () => EN(1 + (r() * 2 | 0)), () => CO(5 + (r() * 3 | 0)), () => FA(4 + (r() * 3 | 0)), BA, VE, () => LZ(4 + (r() * 3 | 0), 1 + (h * 2 | 0)), () => PE(3 + (r() * 2 | 0), 1.7 + h * 0.3), () => DA(4 + (h * 3 | 0), 5 - h * 1.2), () => PC(38 + (h * 18 | 0), 4.8 + h * 0.5), () => AN(10 - h), () => CI(3, 2.6 + h * 0.4), () => ES(8, r() < h ? 1 : 0), () => TR(3 + (r() * 2 | 0)), () => UN(44, 1 + (h | 0), 4.8)];
  const mods = [], used = new Set(), n = Math.min(5, 3 + (stage / 4 | 0)); while (mods.length < n) { const i = r() * pool.length | 0; if (used.has(i)) continue; used.add(i); mods.push(pool[i]()); }
  return { name: `Reto infinito · etapa ${stage}`, mods, seed: seed + stage * 17, id: 1000 + stage, world: r() * 5 | 0, endless: seed, stage, mod: stage > 3 ? pick([{}, {}, { dark: 1 }, { wind: 2 }]) : {} };
}
export const getLevel = (id, seed) => buildLevel(id >= 1000 ? endlessDef(seed, id - 1000) : LEVELS[id]);
export const buildDef = (id, seed) => (id >= 1000 ? endlessDef(seed, id - 1000) : LEVELS[id]);

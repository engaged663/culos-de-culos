// Conexión entre dos navegadores sin servidor propio: señalización y respaldo por brokers MQTT públicos
// (mensajes cifrados con AES-GCM derivado del código de sala) y canal directo WebRTC en cuanto sea posible.
const BROKERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
const te = new TextEncoder(), td = new TextDecoder(), rid = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => b.toString(16).padStart(2, '0')).join('');
export const newCode = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[b % 31]).join('');
class Mqtt {
  constructor(url, topic, onMsg, onState) { Object.assign(this, { url, topic, onMsg, onState, ok: false, dead: false }); this.open(); }
  open() {
    if (this.dead) return; let ws; try { ws = this.ws = new WebSocket(this.url, 'mqtt'); } catch { return; } ws.binaryType = 'arraybuffer'; const wd = setTimeout(() => { if (!this.ok) ws.close(); }, 9000); let buf = new Uint8Array(0);
    ws.onopen = () => { const id = te.encode('c' + rid()); ws.send(this.pk(0x10, [0, 4, 77, 81, 84, 84, 4, 2, 0, 40, 0, id.length, ...id])); };
    ws.onmessage = (e) => { this.rx = performance.now(); const d = new Uint8Array(e.data), n = new Uint8Array(buf.length + d.length); n.set(buf); n.set(d, buf.length); buf = n; for (;;) { if (buf.length < 2) return; let len = 0, m = 1, i = 1, b; do { if (i >= buf.length) return; b = buf[i++]; len += (b & 127) * m; m *= 128; } while (b & 128); if (buf.length < i + len) return; const t = buf[0] >> 4, p = buf.slice(i, i + len); buf = buf.slice(i + len); if (t === 2) { const q = te.encode(this.topic); ws.send(this.pk(0x82, [0, 1, 0, q.length, ...q, 0])); } else if (t === 9) { this.ok = true; this.onState(); } else if (t === 3) { const tl = (p[0] << 8) | p[1]; this.onMsg(p.slice(2 + tl)); } } };
    ws.onclose = () => { clearTimeout(wd); this.ok = false; clearInterval(this.pi); this.onState(); if (!this.dead) setTimeout(() => this.open(), 2500 + Math.random() * 2000); }; ws.onerror = () => {}; clearInterval(this.pi); this.pi = setInterval(() => { if (ws.readyState === 1) ws.send(new Uint8Array([0xc0, 0])); }, 20000);
  }
  pk(h, body) { const l = []; let n = body.length; do { let b = n % 128; n = (n / 128) | 0; if (n) b |= 128; l.push(b); } while (n); const o = new Uint8Array(1 + l.length + body.length); o[0] = h; o.set(l, 1); o.set(body, 1 + l.length); return o; }
  pub(topic, data) { if (!this.ok || this.ws.readyState !== 1 || this.ws.bufferedAmount > 60000) return false; const t = te.encode(topic), b = new Uint8Array(2 + t.length + data.length); b[1] = t.length; b.set(t, 2); b.set(data, 2 + t.length); this.ws.send(this.pk(0x30, b)); return true; }
  wake() { const ws = this.ws, t = performance.now(); if (ws?.readyState !== 1) return; try { ws.send(new Uint8Array([0xc0, 0])); } catch { /* se cierra abajo */ } setTimeout(() => { if (ws === this.ws && !(this.rx > t) && !this.dead) { ws.onclose?.(); ws.onclose = null; try { ws.close(); } catch { /* ya cerrado */ } } }, 2500); }
  close() { this.dead = true; clearInterval(this.pi); try { this.ws.close(); } catch { /* ya cerrado */ } }
}
export class Net {
  constructor(code, isHost, cb) {
    Object.assign(this, { code, isHost, cb, peer: null, last: 0, rtt: 0.08, up: false, rtc: false, seq: 0, seen: new Set(), closed: false, boot: rid(), pb: null, old: new Set(), gen: '', iq: [] }); const k = 'cdc-id-' + code + (isHost ? 'h' : 'g'); this.id = sessionStorage.getItem(k) || rid(); sessionStorage.setItem(k, this.id); this.init();
  }
  async init() {
    const base = await crypto.subtle.importKey('raw', te.encode('culos-de-culos:' + this.code), 'PBKDF2', false, ['deriveBits', 'deriveKey']), salt = te.encode('uwu-v1'); this.key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 60000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    const h = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: te.encode('tema'), iterations: 60000, hash: 'SHA-256' }, base, 96)), t = 'cdc/' + Array.from(h, (b) => b.toString(16).padStart(2, '0')).join(''); if (this.closed) return;
    this.mine = t + (this.isHost ? '/h' : '/g'); this.their = t + (this.isHost ? '/g' : '/h'); this.br = BROKERS.map((u) => new Mqtt(u, this.mine, (d) => this.recvRelay(d), () => this.cb.status?.()));
    this.timer = setInterval(() => this.tick(), 1000); setTimeout(() => this.tick(), 600); setTimeout(() => this.tick(), 1500);
  }
  wake() { this.br?.forEach((b) => b.wake()); }
  get relay() { return !!this.br?.some((b) => b.ok); }
  tick() {
    if (!this.up) this.relaySend({ t: 'hi', id: this.id }); else { this.send({ t: 'ping', c: performance.now() }, false); if (!this.rtc && this.isHost && performance.now() - (this.rtcAt || 0) > Math.min(20000, 3000 + 3500 * (this.tries || 0))) this.startRtc(); }
    if (this.up && performance.now() - this.last > 6000) { this.up = false; this.rtc = false; this.cb.down?.(); this.cb.status?.(); }
  }
  // cifrar y descifrar es asíncrono: se encadena para conservar el orden de los mensajes
  relaySend(o) { return this.tx = (this.tx || Promise.resolve()).then(() => this.relayNow(o)).catch(() => {}); }
  recvRelay(d) { this.rx = (this.rx || Promise.resolve()).then(() => this.recvNow(d)).catch((e) => console.error(e)); }
  async relayNow(o) { if (!this.key) return; const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, this.key, te.encode(JSON.stringify({ ...o, _: this.id, b: this.boot, n: ++this.seq })))), b = new Uint8Array(12 + c.length); b.set(iv); b.set(c, 12); for (const m of this.br) m.pub(this.their, b); }
  async recvNow(d) { let o; try { o = JSON.parse(td.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.slice(0, 12) }, this.key, d.slice(12)))); } catch { return; } const k = o._ + o.n; if (this.seen.has(k)) return; this.seen.add(k); if (this.seen.size > 900) this.seen = new Set([...this.seen].slice(-300)); this.recv(o); }
  recv(o) {
    if (o._ && o._ !== this.peer) { if (!this.peer || !this.up) { if (this.peer !== o._) { this.peer = o._; this.dropRtc(); } } else { if (o.t === 'hi' && this.isHost) this.relaySend({ t: 'full', to: o._ }); return; } }
    if (o.t === 'full') { if (o.to === this.id) this.cb.full?.(); return; } if (o.to && o.to !== this.id) return;
    // misma persona con la página recargada: el canal directo anterior ya no existe aunque parezca abierto
    if (o.b && o.b !== this.pb) { if (this.old.has(o.b)) return; if (this.pb) { this.old.add(this.pb); this.dropRtc(); this.rtcAt = -1e9; this.tries = 0; } this.pb = o.b; }
    this.last = performance.now(); if (!this.up) { this.up = true; this.relaySend({ t: 'hi', id: this.id }); if (this.isHost) this.startRtc(); this.cb.up?.(); this.cb.status?.(); } else if (o.t === 'hi') { this.relaySend({ t: 'hey' }); if (this.isHost && !this.rtc && performance.now() - (this.rtcAt || 0) > 5000) this.startRtc(); this.cb.again?.(); }
    switch (o.t) { case 'hi': case 'hey': return; case 'ping': this.send({ t: 'pong', c: o.c }, false); return; case 'pong': this.rtt += (clampR((performance.now() - o.c) / 1000) - this.rtt) * 0.3; this.cb.status?.(); return; case 'sdp': this.onSdp(o.s, o.g); return; case 'ice': if (this.iq.push(o) > 60) this.iq.shift(); this.flushIce(); return; case 'bye': this.up = false; this.dropRtc(); this.cb.down?.(); this.cb.status?.(); return; }
    this.cb.msg(o);
  }
  send(o, rel = true) { if (!this.up) return; const c = rel ? this.ch : this.cu; if (this.rtc && c?.readyState === 'open') { if (!rel && c.bufferedAmount > 20000) return; c.send(JSON.stringify(o)); } else this.relaySend(o); }
  dropRtc() { this.rtc = false; const p = this.pc; this.pc = this.ch = this.cu = null; try { p?.close(); } catch { /* nada */ } }
  // los candidatos pueden adelantarse a la oferta: se guardan hasta que haya descripción remota de su misma negociación
  flushIce() { const pc = this.pc; if (!pc?.remoteDescription) return; this.iq = this.iq.filter((o) => { if (o.g !== this.gen) return true; pc.addIceCandidate(o.c).catch(() => {}); return false; }); }
  mkPc(gen) { this.dropRtc(); this.gen = gen; if (!window.RTCPeerConnection) return null; const pc = this.pc = new RTCPeerConnection({ iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }] }); pc.onicecandidate = (e) => e.candidate && this.relaySend({ t: 'ice', g: gen, c: e.candidate.toJSON() }); pc.onconnectionstatechange = () => { if (pc === this.pc && ['failed', 'closed', 'disconnected'].includes(pc.connectionState)) { this.rtc = false; this.cb.status?.(); } }; pc.ondatachannel = (e) => this.bind(e.channel); return pc; }
  bind(ch) { if (ch.label === 'r') this.ch = ch; else this.cu = ch; ch.onopen = () => { if (this.ch?.readyState === 'open' && this.cu?.readyState === 'open') { this.rtc = true; this.tries = 0; this.cb.status?.(); } }; ch.onclose = () => { if (ch === this.ch || ch === this.cu) { this.rtc = false; this.cb.status?.(); } }; ch.onmessage = (e) => { try { this.recv(JSON.parse(e.data)); } catch (x) { console.error(x); } }; }
  async startRtc() { this.rtcAt = performance.now(); this.tries = (this.tries || 0) + 1; const gen = rid(), pc = this.mkPc(gen); if (!pc) return; this.bind(pc.createDataChannel('r')); this.bind(pc.createDataChannel('u', { ordered: false, maxRetransmits: 0 })); await pc.setLocalDescription(await pc.createOffer()); this.relaySend({ t: 'sdp', g: gen, s: pc.localDescription.toJSON() }); }
  async onSdp(s, g) { try { if (s.type === 'offer') { const pc = this.mkPc(g); if (!pc) return; await pc.setRemoteDescription(s); this.flushIce(); await pc.setLocalDescription(await pc.createAnswer()); this.relaySend({ t: 'sdp', g, s: pc.localDescription.toJSON() }); } else if (g === this.gen) { await this.pc?.setRemoteDescription(s); this.flushIce(); } } catch (e) { console.warn('rtc', e); } }
  close() { this.closed = true; if (this.up) this.relaySend({ t: 'bye' }); clearInterval(this.timer); setTimeout(() => { this.br?.forEach((b) => b.close()); }, 300); this.dropRtc(); this.up = false; }
}
const clampR = (v) => Math.min(1.5, Math.max(0, v));

// Interpolación del compañero remoto
export class Remote {
  constructor(p) { this.p = p; this.b = []; p.local = false; }
  push(m) { const l = this.b[this.b.length - 1]; if (l && m.T <= l.T) return; this.b.push(m); if (this.b.length > 40) this.b.shift(); }
  pos(w, m) { const s = m.g >= 0 ? w.solids[m.g] : null; return s ? [s.x + m.p[0], s.y + m.p[1], s.z + m.p[2]] : m.p; }
  apply(w, delay) {
    const b = this.b, p = this.p; if (!b.length) return; const t = w.T - delay; while (b.length > 2 && b[1].T <= t) b.shift(); const a = b[0], c = b[1]; let x, y, z, m = a, yaw = a.y; const A = this.pos(w, a);
    if (c && t >= a.T) { const k = Math.min(1, (t - a.T) / (c.T - a.T || 1)), B = this.pos(w, c), d = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]); const kk = d > 5 ? 1 : k; x = A[0] + (B[0] - A[0]) * kk; y = A[1] + (B[1] - A[1]) * kk; z = A[2] + (B[2] - A[2]) * kk; if (k > 0.5) m = c; let dy = c.y - a.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); yaw = a.y + dy * k; }
    else { const e = Math.max(0, Math.min(0.25, t - a.T)); [x, y, z] = A; if (!(a.f & 2)) { x += a.v[0] * e; z += a.v[2] * e; if (!(a.f & 1)) y += a.v[1] * e; } }
    p.x = x; p.y = y; p.z = z; p.vx = m.v[0]; p.vy = m.v[1]; p.vz = m.v[2]; p.yaw = yaw; p.dx = Math.sin(yaw); p.dz = Math.cos(yaw); p.grounded = !!(m.f & 1); const was = p.dead; p.dead = !!(m.f & 2); if (p.dead && !was) p.deadT = 1.15; if (p.dead) p.deadT = Math.max(0, p.deadT - 1 / 60); p.slam = m.f & 4 ? 1 : 0; p.dashT = m.f & 8 ? 0.1 : 0; p.inv = m.f & 16 ? 1 : 0; p.stun = m.f & 32 ? 0.1 : 0; p.deadKind = m.k || ''; p.sq *= 0.86; p.ground = m.gi >= 0 ? w.solids[m.gi] : null; p.falls = m.c || 0;
  }
}
const r2 = (v) => Math.round(v * 100) / 100;
export function packState(w, p) { const g = p.grounded ? p.ground : null, mv = g?.fn; return { t: 's', T: r2(w.T * 10) / 10, p: mv ? [r2(p.x - g.x), r2(p.y - g.y), r2(p.z - g.z)] : [r2(p.x), r2(p.y), r2(p.z)], v: [r2(p.vx), r2(p.vy), r2(p.vz)], y: r2(p.yaw), f: (p.grounded ? 1 : 0) | (p.dead ? 2 : 0) | (p.slam ? 4 : 0) | (p.dashT > 0 ? 8 : 0) | (p.inv > 0 ? 16 : 0) | (p.stun > 0 ? 32 : 0), g: mv ? g.id : -1, gi: g ? g.id : -1, k: p.dead ? p.deadKind : undefined, c: p.falls }; }

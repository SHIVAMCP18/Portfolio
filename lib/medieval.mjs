// Medieval town kit (Strasbourg 1518) — half-timbered houses, cathedral, stage, bread & ergot, shrine.
import { g, rng } from './inkamber.mjs';
const f = (n) => Math.round(n * 10) / 10;
const INK = '#1E1612';
const SK = `stroke="${INK}" stroke-width="5" stroke-linejoin="round"`;
const SK3 = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
const WALLS = ['#EEDFC0', '#E8D2A8', '#F2E6CC', '#E4CCA2', '#DCC6A0'];
const ROOFS = ['#A23B2A', '#8A3A2A', '#6A4A3A', '#9A4A2E'];

export function medDefs() {
  return `
  <linearGradient id="mdcobble" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9A8E7A"/><stop offset="1" stop-color="#6E6454"/></linearGradient>
  <linearGradient id="mdnight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A2A48"/><stop offset="1" stop-color="#4A3A4A"/></linearGradient>
  <linearGradient id="mdstone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C98A7A"/><stop offset="1" stop-color="#A86A5A"/></linearGradient>
  <radialGradient id="mdtrance"><stop offset="0" stop-color="#B07AE8" stop-opacity="0.7"/><stop offset="1" stop-color="#B07AE8" stop-opacity="0"/></radialGradient>
  <radialGradient id="mdcandle"><stop offset="0" stop-color="#FFD27A" stop-opacity="0.8"/><stop offset="1" stop-color="#FFD27A" stop-opacity="0"/></radialGradient>`;
}

// cobbled street floor from y
export function street(y, o = {}) {
  const r = rng(o.seed || 4); let c = '';
  for (let i = 0; i < 90; i++) c += `<ellipse cx="${f(r() * 2000 - 40)}" cy="${f(y + 30 + r() * 400)}" rx="${f(18 + r() * 14)}" ry="${f(8 + r() * 5)}" fill="#8A7E6A" stroke="#5A5040" stroke-width="2"/>`;
  return `<rect x="-200" y="${y}" width="2320" height="${1500 - y}" fill="url(#mdcobble)"/>${c}`;
}

// half-timbered house with gable roof
export function house(x, base, w = 220, h = 300, o = {}) {
  const r = rng(o.seed || Math.floor(x * 7 + h));
  const wall = o.wall || WALLS[Math.floor(r() * WALLS.length)], roof = o.roof || ROOFS[Math.floor(r() * ROOFS.length)];
  const L = x - w / 2, T = base - h, mid = T + h * 0.5;
  let beams = `<path d="M${L} ${f(mid)}H${L + w}M${L + w * 0.33} ${T}V${base}M${L + w * 0.66} ${T}V${base}M${L} ${T}L${f(L + w * 0.33)} ${f(mid)}M${L + w} ${T}L${f(L + w * 0.66)} ${f(mid)}" stroke="#4A3020" stroke-width="10"/>`;
  const win = (wx, wy) => `<rect class="win" x="${f(wx - 22)}" y="${f(wy - 26)}" width="44" height="52" fill="${o.lit ? '#FFC85A' : '#3A4A5A'}" ${SK3}/><path d="M${f(wx)} ${f(wy - 26)}v52M${f(wx - 22)} ${f(wy)}h44" stroke="${INK}" stroke-width="3"/>`;
  return g(o.cls || 'mh', `<rect x="${L}" y="${T}" width="${w}" height="${h}" fill="${wall}" ${SK}/>${beams}${win(L + w * 0.18, T + h * 0.27)}${win(L + w * 0.82, T + h * 0.27)}${win(L + w * 0.5, T + h * 0.27)}<path d="M${L - 20} ${T}L${x} ${f(T - w * 0.75)}L${L + w + 20} ${T}z" fill="${roof}" ${SK}/><rect x="${f(x - 30)}" y="${f(T - w * 0.42)}" width="60" height="44" fill="${wall}" ${SK3}/><path d="M${f(x - 30)} ${base}v-90h60v90z" fill="#5A3A22" ${SK3}/>`);
}

export function row(base, o = {}) {
  const r = rng(o.seed || 7); let out = '';
  for (let x = o.x0 ?? -80; x < (o.x1 ?? 2000);) { const w = 190 + r() * 80, h = 260 + r() * 140; out += house(f(x + w / 2), base, f(w), f(h), { seed: Math.floor(r() * 999), lit: o.lit && r() < 0.6 }); x += w + 6; }
  return g(o.cls || 'row', out);
}

// gothic cathedral (Strasbourg-like single spire)
export function cathedral(x, base, s = 1, cls = 'cath') {
  let wins = '';
  for (let i = -1; i <= 1; i++) wins += `<path d="M${i * 110 - 26} -260v-110q26 -50 52 0v110z" fill="#3A4A6A" ${SK3}/>`;
  return g(cls, `<g transform="translate(${x} ${base}) scale(${s})"><rect x="-200" y="-460" width="400" height="460" fill="url(#mdstone)" ${SK}/><rect x="60" y="-860" width="140" height="400" fill="url(#mdstone)" ${SK}/><path d="M60 -860l70 -340l70 340z" fill="url(#mdstone)" ${SK}/><circle cx="0" cy="-360" r="70" fill="#D8A84A" ${SK}/><path d="M0 -430v140M-70 -360h140M-50 -410l100 100M50 -410l-100 100" stroke="${INK}" stroke-width="4"/>${wins}<path d="M-60 0v-160q60 -80 120 0v160z" fill="#4A2E1A" ${SK}/><path d="M130 -1200v-50M110 -1230h40" stroke="${INK}" stroke-width="8"/></g>`);
}

// wooden dancing stage
export function stage(x, base, w = 900, cls = 'stage') {
  let planks = '';
  for (let i = 0; i < w / 60; i++) planks += `<path d="M${f(x - w / 2 + i * 60)} ${base - 60}v60" stroke="#5A3A1E" stroke-width="3"/>`;
  return g(cls, `<rect x="${x - w / 2}" y="${base - 60}" width="${w}" height="60" fill="#A8743E" ${SK}/>${planks}<rect x="${x - w / 2 - 10}" y="${base - 74}" width="${w + 20}" height="18" fill="#C48A4A" ${SK3}/>`);
}

export function drum(x, y, s = 1, cls = 'drum') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-50" y="-60" width="100" height="80" fill="#A23B2A" ${SK}/><ellipse cx="0" cy="-60" rx="50" ry="14" fill="#F2E6CC" ${SK}/><path d="M-50 -50l100 60M50 -50l-100 60" stroke="#E2B04A" stroke-width="4"/><path class="stick" d="M30 -120l-30 56" stroke="#5A3A1E" stroke-width="8" stroke-linecap="round"/></g>`);
}

export function notes(x, y, cls = 'notes') {
  const n = (dx, dy) => `<g transform="translate(${x + dx} ${y + dy})"><ellipse cx="0" cy="0" rx="14" ry="10" fill="${INK}"/><path d="M12 0v-50l20 10" stroke="${INK}" stroke-width="5" fill="none"/></g>`;
  return g(cls, n(0, 0) + n(60, -50) + n(120, -10));
}

// loaf of rye bread, optional dark ergot spots
export function bread(x, y, s = 1, o = {}) {
  const spots = o.ergot ? [[-40, -20], [10, -34], [44, -14], [-10, -10]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="10" ry="5" fill="#2A1A2A" transform="rotate(20 ${a} ${b})"/>`).join('') : '';
  return g(o.cls || 'bread', `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-90 0q-10 -60 90 -66q100 6 90 66z" fill="#B07A3A" ${SK}/><path d="M-50 -40l20 -12M-10 -48l20 -10M30 -44l20 -8" stroke="#7A4A1E" stroke-width="5" stroke-linecap="round"/>${spots}</g>`);
}

// rye stalk with ergot sclerotia
export function ergotStalk(x, base, s = 1, cls = 'rye') {
  let grains = '';
  for (let i = 0; i < 7; i++) grains += `<ellipse cx="${i % 2 ? 10 : -10}" cy="${-200 - i * 22}" rx="8" ry="14" fill="#D8B060" ${SK3}/>`;
  return g(cls, `<g transform="translate(${x} ${base}) scale(${s})"><path d="M0 0v-360" stroke="#B89A50" stroke-width="6"/>${grains}<path class="erg" d="M-4 -250q-26 -40 -8 -70q10 30 8 70zM6 -300q30 -30 14 -70q-14 26 -14 70z" fill="#2A1A2A" ${SK3}/></g>`);
}

export function redShoes(x, y, s = 1, cls = 'shoes') {
  const shoe = (dx) => `<path d="M${dx - 40} 0q0 -30 30 -34q30 0 34 20q30 4 30 14z" fill="#C2263A" ${SK}/><path d="M${dx - 8} -26v14M${dx - 15} -19h14" stroke="#F2E6CC" stroke-width="4"/>`;
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s})">${shoe(-60)}${shoe(60)}</g>`);
}

export function cross(x, y, s = 1, cls = 'cross', c = '#E2B04A') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 -80h20v30h30v20h-30v70h-20v-70h-30v-20h30z" fill="${c}" ${SK3}/></g>`);
}

// hill with little chapel
export function chapelHill(x, base, s = 1, cls = 'chapel') {
  return g(cls, `<g transform="translate(${x} ${base}) scale(${s})"><path d="M-500 0q250 -420 500 -440q250 20 500 440z" fill="#6E8A4A" ${SK}/><rect x="-80" y="-560" width="160" height="130" fill="#EEDFC0" ${SK}/><path d="M-100 -560l100 -90l100 90z" fill="#8A3A2A" ${SK}/><path d="M0 -650v-60M-20 -690h40" stroke="${INK}" stroke-width="6"/><path d="M-24 -430v-60q24 -30 48 0v60z" fill="#4A2E1A" ${SK3}/></g>`);
}

// trance spiral around a head
export function trance(x, y, r = 120, cls = 'trance') {
  return g(cls, `<circle cx="${x}" cy="${y}" r="${r * 1.4}" fill="url(#mdtrance)"/><path class="spiral" d="M${x} ${y}m0 -10a10 10 0 1 1 -10 10a20 20 0 1 1 20 20a32 32 0 1 1 -32 -32a46 46 0 1 1 46 46a62 62 0 1 1 -62 -62" fill="none" stroke="#7A4AB0" stroke-width="6" opacity="0.8"/>`);
}

// microscope-ish fungus blob
export function fungus(x, y, s = 1, cls = 'fungus') {
  let h = '';
  for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.28; h += `<path d="M0 0q${f(Math.cos(a) * 60)} ${f(Math.sin(a) * 30)} ${f(Math.cos(a) * 110)} ${f(Math.sin(a) * 110)}" stroke="#5A3A6A" stroke-width="8" fill="none"/><circle cx="${f(Math.cos(a) * 110)}" cy="${f(Math.sin(a) * 110)}" r="12" fill="#7A4A8A" ${SK3}/>`; }
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s})">${h}<circle r="34" fill="#3A1A3A" ${SK}/></g>`);
}

// Siberian taiga kit (comic style, matches lib/toon.mjs): conifers, fallen/stripped trees, radial blast map,
// fireball + streak, air-burst flash, Evenki chum tent, reindeer, log cabin, seismograph, asteroid, DART craft.
import { g, rng } from './inkamber.mjs';
const INK = '#1E1612';
const SK = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const SK3 = `stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
const f = (n) => Math.round(n * 10) / 10;

export function taigaDefs() {
  return `
  <linearGradient id="tgpine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2E5A3A"/><stop offset="1" stop-color="#1E4028"/></linearGradient>
  <linearGradient id="tgpineN" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1A2E30"/><stop offset="1" stop-color="#0E1C1E"/></linearGradient>
  <linearGradient id="tgground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6E7A42"/><stop offset="1" stop-color="#4A5430"/></linearGradient>
  <linearGradient id="tgburnt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A4A3A"/><stop offset="1" stop-color="#3A2E24"/></linearGradient>
  <linearGradient id="tgmarsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5E7A6A"/><stop offset="1" stop-color="#3E5448"/></linearGradient>
  <radialGradient id="tgfire" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.25" stop-color="#FFF2B0"/><stop offset="0.55" stop-color="#FFB040"/><stop offset="0.8" stop-color="#E8542A" stop-opacity="0.7"/><stop offset="1" stop-color="#E8542A" stop-opacity="0"/></radialGradient>
  <radialGradient id="tgflash" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.4" stop-color="#FFF6D0" stop-opacity="0.9"/><stop offset="1" stop-color="#FFE08A" stop-opacity="0"/></radialGradient>
  <linearGradient id="tgtrail" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFE08A" stop-opacity="0"/><stop offset="0.7" stop-color="#FFB040" stop-opacity="0.8"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient>
  <linearGradient id="tgglow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A1A40"/><stop offset="0.6" stop-color="#7A4A8A"/><stop offset="1" stop-color="#F0B07A"/></linearGradient>
  <linearGradient id="tglog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9A6A3A"/><stop offset="1" stop-color="#6A4424"/></linearGradient>
  <radialGradient id="tgrock" cx="0.35" cy="0.35" r="0.7"><stop offset="0" stop-color="#8A7E70"/><stop offset="1" stop-color="#4A4038"/></radialGradient>`;
}

// one conifer, base at (x,y), height h
export function pine(x, y, h = 260, o = {}) {
  const w = h * 0.42, c = o.fill || 'url(#tgpine)';
  let tiers = '';
  for (let i = 0; i < 4; i++) { const ty = y - h * 0.18 - i * h * 0.2, tw = w * (1 - i * 0.2); tiers += `<path d="M${f(x - tw / 2)} ${f(ty)}L${x} ${f(ty - h * 0.34)}L${f(x + tw / 2)} ${f(ty)}q${f(-tw / 4)} ${f(-h * 0.04)} ${f(-tw / 2)} 0q${f(-tw / 4)} ${f(h * 0.04)} ${f(-tw / 2)} 0z" fill="${c}" ${SK3}/>`; }
  return `<g class="${o.cls || 'pine'}"><rect x="${f(x - h * 0.03)}" y="${f(y - h * 0.2)}" width="${f(h * 0.06)}" height="${f(h * 0.2)}" fill="#5E3818" ${SK3}/>${tiers}</g>`;
}
// a stripped standing trunk ("telegraph pole")
export function pole(x, y, h = 260, cls = 'pole') {
  return `<g class="${cls}"><path d="M${x - 8} ${y}L${x - 4} ${y - h}h8L${x + 8} ${y}z" fill="#5A4A3A" ${SK3}/><path d="M${x - 4} ${y - h * 0.6}l-26 -16M${x + 4} ${y - h * 0.75}l22 -14" stroke="#5A4A3A" stroke-width="5" stroke-linecap="round"/></g>`;
}
// fallen trunk lying away from (cx,cy)
export function fallen(x, y, len = 160, ang = 0, cls = 'fall') {
  return `<g class="${cls}" transform="translate(${f(x)} ${f(y)}) rotate(${f(ang)})"><rect x="0" y="-6" width="${len}" height="12" rx="5" fill="#6A5038" ${SK3}/><path d="M${len} 0l22 -14M${len} 0l22 14M${len * 0.6} 0l14 -12" stroke="#6A5038" stroke-width="5" stroke-linecap="round"/></g>`;
}
// forest strip along a horizon (back row darker)
export function forest(y, o = {}) {
  const r = rng(o.seed || 7); let back = '', front = '';
  for (let x = -160; x < 2120; x += 70 + r() * 40) back += pine(f(x), f(y + r() * 10), f(150 + r() * 90), { fill: o.night ? 'url(#tgpineN)' : '#3A5A44' });
  for (let x = -120; x < 2120; x += 110 + r() * 80) front += pine(f(x), f(y + 60 + r() * 30), f(230 + r() * 130), { fill: o.night ? 'url(#tgpineN)' : 'url(#tgpine)' });
  return `<rect x="-200" y="${y}" width="2320" height="${1500 - y}" fill="${o.burnt ? 'url(#tgburnt)' : 'url(#tgground)'}"/><g class="${o.cls || 'forest'}"><g class="fback" opacity="0.85">${back}</g><g class="ffront">${front}</g></g>`;
}
// flattened-forest strip: trunks lying away from blast centre bx
export function flattened(y, bx = 960, o = {}) {
  const r = rng(o.seed || 9); let t = '';
  for (let i = 0; i < (o.n || 70); i++) { const x = -150 + r() * 2220, yy = y + 30 + r() * 360, dir = x < bx ? 180 + (r() - 0.5) * 30 : (r() - 0.5) * 30; t += fallen(x, yy, 100 + r() * 120, dir); }
  return `<rect x="-200" y="${y}" width="2320" height="${1500 - y}" fill="url(#tgburnt)"/><g class="${o.cls || 'flat'}">${t}</g>`;
}
// top-down radial "butterfly" map of fallen trees around (cx,cy)
export function blastMap(cx, cy, R = 420, o = {}) {
  const r = rng(o.seed || 4); let t = '';
  for (let i = 0; i < (o.n || 160); i++) {
    const a = r() * Math.PI * 2, d = R * (0.22 + r() * 0.78) * (1 + 0.25 * Math.sin(a * 2)), x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.9;
    const L = 18 + r() * 22, deg = a * 180 / Math.PI;
    t += `<path d="M${f(x)} ${f(y)}l${f(Math.cos(a) * L)} ${f(Math.sin(a) * L)}" stroke="#5A4030" stroke-width="5" stroke-linecap="round"/>`;
  }
  let core = ''; for (let i = 0; i < 14; i++) { const a = r() * 6.28, d = r() * R * 0.16; core += `<circle cx="${f(cx + Math.cos(a) * d)}" cy="${f(cy + Math.sin(a) * d)}" r="5" fill="#2A2018"/>`; }
  return g(o.cls || 'bmap', `<ellipse cx="${cx}" cy="${cy}" rx="${R * 1.25}" ry="${R * 1.1}" fill="#8A9A5A" ${SK}/><ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="${R * 0.9}" fill="#A89878"/>${t}${core}`);
}
// incoming fireball with a trail; head at (x,y), trail pointing back along angle ang (deg)
export function fireball(x, y, r = 60, ang = -30, len = 900, cls = 'fball') {
  return g(cls, `<g transform="translate(${x} ${y}) rotate(${ang})"><path d="M${-len} ${-r * 0.5}L0 ${-r * 0.8}A${r * 0.8} ${r * 0.8} 0 0 1 0 ${r * 0.8}L${-len} ${r * 0.5}z" fill="url(#tgtrail)"/><circle cx="0" cy="0" r="${r * 2.2}" fill="url(#tgfire)"/><circle cx="0" cy="0" r="${r * 0.7}" fill="#FFFFFF"/></g>`);
}
export function flash(x, y, r = 700, cls = 'bflash') { return `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}" fill="url(#tgflash)"/>`; }
export function shockRings(x, y, n = 3, cls = 'rings') {
  return g(cls, Array.from({ length: n }, (_, i) => `<ellipse class="ring r${i}" cx="${x}" cy="${y}" rx="${120 + i * 40}" ry="${40 + i * 14}" fill="none" stroke="#FFF6D0" stroke-width="${10 - i * 2}" opacity="0.8"/>`).join(''));
}
// Evenki chum (conical tent of poles + hides)
export function chum(x, y, s = 1, cls = 'chum') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-110 0L0 -230L110 0z" fill="#A8885A" ${SK}/><path d="M-60 0L0 -230L40 0" fill="#8A6A40" opacity="0.6"/><path d="M-20 -250L0 -230L22 -256M-8 -258L0 -230" stroke="#5E3818" stroke-width="6" stroke-linecap="round"/><path d="M-26 0q26 -70 52 0z" fill="#3A2616" ${SK3}/></g>`);
}
export function reindeer(x, y, s = 1, o = {}) {
  const c = o.color || '#8A6A4A';
  return g(o.cls || 'deer', `<g transform="translate(${x} ${y}) scale(${o.flip ? -s : s} ${s})"><path d="M-70 -60v60M-40 -60v60M40 -60v60M70 -60v60" stroke="${c}" stroke-width="12" stroke-linecap="round"/><path d="M-70 -60v60M-40 -60v60M40 -60v60M70 -60v60" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity="0.4"/>
    <ellipse cx="0" cy="-80" rx="96" ry="40" fill="${c}" ${SK}/><path d="M80 -100l40 -60l34 10l-10 34l-40 20z" fill="${c}" ${SK}/><circle cx="134" cy="-142" r="4" fill="${INK}"/>
    <path d="M118 -160q-20 -50 10 -80M118 -200l-24 -10M126 -226l-18 -20M138 -160q20 -50 -6 -90M150 -200l20 -14" stroke="#D8C8A8" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-96 -88q-14 -6 -10 -20" stroke="${c}" stroke-width="10" stroke-linecap="round"/></g>`);
}
export function cabin(x, y, s = 1, cls = 'cabin') {
  let logs = ''; for (let i = 0; i < 6; i++) logs += `<rect x="-150" y="${-30 - i * 30}" width="300" height="30" rx="14" fill="url(#tglog)" ${SK3}/>`;
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s})">${logs}<path d="M-180 -200L0 -300L180 -200z" fill="#5E4430" ${SK}/><rect x="-110" y="-150" width="70" height="60" fill="#FFE27A" ${SK3}/><path d="M-75 -150v60M-110 -120h70" ${SK3}/><rect x="40" y="-130" width="60" height="130" fill="#4A3020" ${SK3}/><rect x="60" y="-340" width="30" height="80" fill="#6A6A6A" ${SK3}/></g>`);
}
export function seismo(x, y, w = 520, h = 240, cls = 'seismo') {
  return g(cls, `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="#F7F1E3" ${SK}/><path d="M${x + 20} ${y + h / 2}H${x + w - 20}" stroke="#C9BC9A" stroke-width="2"/><path class="trace" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" d="M${x + 20} ${y + h / 2}h${w * 0.3}l10 -60l14 110l14 -150l14 170l14 -110l14 70l12 -30h${w * 0.32}" fill="none" stroke="#C2263A" stroke-width="4"/>`);
}
export function asteroid(x, y, r = 80, cls = 'astro') {
  const R = rng(Math.round(r)); let d = '';
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283, rr = r * (0.8 + R() * 0.3); d += `${i ? 'L' : 'M'}${f(x + Math.cos(a) * rr)} ${f(y + Math.sin(a) * rr * 0.8)}`; }
  return g(cls, `<path d="${d}z" fill="url(#tgrock)" ${SK}/><circle cx="${x - r * 0.3}" cy="${y - r * 0.2}" r="${r * 0.16}" fill="#3A3028" opacity="0.6"/><circle cx="${x + r * 0.3}" cy="${y + r * 0.2}" r="${r * 0.1}" fill="#3A3028" opacity="0.6"/>`);
}
// comet nucleus with a fuzzy tail (icy)
export function comet(x, y, r = 50, ang = -30, cls = 'comet') {
  return g(cls, `<g transform="translate(${x} ${y}) rotate(${ang})"><path d="M0 ${-r}Q${-500} ${-r * 2} ${-700} 0Q${-500} ${r * 2} 0 ${r}z" fill="#BFE6F6" opacity="0.45"/><circle cx="0" cy="0" r="${r}" fill="#E8F6FC" ${SK}/><circle cx="${-r * 0.3}" cy="${-r * 0.2}" r="${r * 0.2}" fill="#9EC0D4"/></g>`);
}
export function dart(x, y, s = 1, cls = 'dart') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-40" y="-40" width="80" height="80" fill="#D9A43A" ${SK}/><rect x="-300" y="-16" width="250" height="32" fill="#2E4A7A" ${SK3}/><rect x="50" y="-16" width="250" height="32" fill="#2E4A7A" ${SK3}/><circle cx="0" cy="-58" r="18" fill="#E9E2D0" ${SK3}/></g>`);
}
// a city skyline (Chelyabinsk-ish blocks)
export function blocks(y, seed = 5, cls = 'blocks') {
  const r = rng(seed); let b = '';
  for (let x = -150; x < 2100; x += 150 + r() * 60) { const h = 140 + r() * 240, w = 110 + r() * 50; b += `<rect x="${f(x)}" y="${f(y - h)}" width="${f(w)}" height="${f(h)}" fill="#8A93A0" ${SK3}/>`; for (let wy = y - h + 20; wy < y - 20; wy += 40) for (let wx = x + 14; wx < x + w - 20; wx += 30) b += `<rect class="win" x="${f(wx)}" y="${f(wy)}" width="16" height="22" fill="#DDE8F0" opacity="0.9"/>`; }
  return g(cls, `${b}<rect x="-200" y="${y}" width="2320" height="400" fill="#C8CCD0"/>`);
}

// Deccan / Lonar crater kit — volcanoes, basalt layers, crater views, microbes.
import { g, rng } from './inkamber.mjs';
const f = (n) => Math.round(n * 10) / 10;
const INK = '#1E1612';
const SK = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const SK3 = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;

export function dcDefs() {
  return `
  <linearGradient id="dcbasalt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A4A52"/><stop offset="1" stop-color="#2E2E36"/></linearGradient>
  <linearGradient id="dclava" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD24A"/><stop offset="0.5" stop-color="#F0782A"/><stop offset="1" stop-color="#A8281A"/></linearGradient>
  <linearGradient id="dcgreen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A8A4A"/><stop offset="1" stop-color="#3A6A3A"/></linearGradient>
  <linearGradient id="dclake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A9A6A"/><stop offset="1" stop-color="#2E6A4E"/></linearGradient>
  <linearGradient id="dcpink" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F08AA8"/><stop offset="1" stop-color="#C24A6A"/></linearGradient>
  <linearGradient id="dcsoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A6A4A"/><stop offset="1" stop-color="#5A4432"/></linearGradient>
  <radialGradient id="dcglow"><stop offset="0" stop-color="#FFB040" stop-opacity="0.85"/><stop offset="1" stop-color="#FF6020" stop-opacity="0"/></radialGradient>`;
}

export function volcano(x, base, s = 1, o = {}) {
  const lava = o.erupt ? `<g class="erupt"><circle cx="0" cy="-420" r="200" fill="url(#dcglow)"/><path d="M-30 -400q-60 -120 -20 -220M0 -400q10 -140 60 -200M20 -400q60 -100 120 -120" stroke="#F0782A" stroke-width="18" fill="none" stroke-linecap="round"/><path class="flow" d="M-30 -400q-60 120 -150 400h60q60 -260 120 -400z" fill="url(#dclava)"/></g>` : '';
  return g(o.cls || 'volc', `<g transform="translate(${x} ${base}) scale(${s})"><path d="M-420 0l340 -400h160l340 400z" fill="#5A4A42" ${SK}/><path d="M-80 -400q80 30 160 0" fill="#3A2A22" ${SK3}/>${lava}</g>`);
}

// layered basalt cross-section band from y0 to y1
export function basaltLayers(y0, y1, n = 5, cls = 'layers') {
  const h = (y1 - y0) / n; let s = '';
  for (let i = 0; i < n; i++) s += `<rect class="ly ly${i}" x="-200" y="${f(y0 + i * h)}" width="2320" height="${f(h)}" fill="${i % 2 ? '#3A3A44' : '#46464E'}" stroke="#6A3A2A" stroke-width="6"/>`;
  return g(cls, s);
}

// side cross-section of crater: rim at y, depth d, width w; water fill
export function craterSection(cx, y, w = 1200, d = 300, o = {}) {
  const L = cx - w / 2, R = cx + w / 2;
  const bowl = `M-200 ${y}H${L - 80}q40 -40 80 -40Q${cx - w * 0.3} ${y + d} ${cx} ${y + d}Q${cx + w * 0.3} ${y + d} ${R} ${y - 40}q40 0 80 40H2120V1500H-200z`;
  const water = o.water ? `<path class="water" d="M${cx - w * 0.36} ${y + d * 0.45}Q${cx} ${y + d * 1.05} ${cx + w * 0.36} ${y + d * 0.45}z" fill="url(#${o.pink ? 'dcpink' : 'dclake'})" ${SK3}/>` : '';
  return g(o.cls || 'csec', `<path d="${bowl}" fill="url(#dcbasalt)" ${SK}/>${water}<path d="M-200 ${y}H${L - 80}M${R + 80} ${y}H2120" stroke="#5A8A4A" stroke-width="16"/>`);
}

// top-down crater with lake; .lake can be recoloured
export function craterTop(cx, cy, r = 360, o = {}) {
  const rr = rng(o.seed || 5); let trees = '';
  for (let i = 0; i < 40; i++) { const a = rr() * 6.28, d = r * (0.88 + rr() * 0.22); trees += `<circle cx="${f(cx + Math.cos(a) * d)}" cy="${f(cy + Math.sin(a) * d * 0.95)}" r="${f(14 + rr() * 12)}" fill="#3A6A3A" ${SK3}/>`; }
  return g(o.cls || 'ctop', `<ellipse cx="${cx}" cy="${cy}" rx="${r * 1.28}" ry="${r * 1.22}" fill="#8A7A5A" ${SK}/><ellipse cx="${cx}" cy="${cy}" rx="${r * 1.08}" ry="${r * 1.04}" fill="url(#dcgreen)" ${SK3}/><ellipse class="lake" cx="${cx}" cy="${cy}" rx="${r * 0.8}" ry="${r * 0.76}" fill="url(#${o.pink ? 'dcpink' : 'dclake'})" ${SK}/>${trees}`);
}

export function microbe(x, y, s = 1, c = '#5AAA6A', cls = 'mic') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="40" ry="18" fill="${c}" ${SK3}/><circle cx="-14" cy="-2" r="5" fill="${INK}" opacity="0.5"/><circle cx="12" cy="4" r="4" fill="${INK}" opacity="0.5"/><path d="M40 0q20 -10 30 6q10 14 24 4" stroke="${c}" stroke-width="4" fill="none"/></g>`);
}

// magnified lens circle containing microbes
export function lens(x, y, r = 200, pink = false, cls = 'lens') {
  const rr = rng(pink ? 7 : 3); let m = '';
  for (let i = 0; i < 10; i++) m += microbe(f(x - r * 0.6 + rr() * r * 1.2), f(y - r * 0.6 + rr() * r * 1.2), 0.6 + rr() * 0.4, pink ? (i % 3 ? '#E05A7A' : '#F0A0B8') : (i % 3 ? '#5AAA6A' : '#9AD07A'), 'mic');
  return g(cls, `<clipPath id="lc${x}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><circle cx="${x}" cy="${y}" r="${r}" fill="${pink ? '#F8D0DA' : '#D8F0D8'}"/><g clip-path="url(#lc${x})">${m}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#2A2A2A" stroke-width="18"/><path d="M${f(x + r * 0.7)} ${f(y + r * 0.7)}l${r * 0.6} ${r * 0.6}" stroke="#5A3A1E" stroke-width="30" stroke-linecap="round"/>`);
}

// glass bead / impact spherule
export function glassBead(x, y, r = 40, cls = 'bead') {
  return g(cls, `<circle cx="${x}" cy="${y}" r="${r}" fill="#2A4A3A" ${SK}/><ellipse cx="${x - r * 0.3}" cy="${y - r * 0.35}" rx="${r * 0.3}" ry="${r * 0.18}" fill="#FFF" opacity="0.6"/>`);
}

// shocked rock with stress lines
export function shockedRock(x, y, s = 1, cls = 'srock') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-110 40l-20 -90l80 -60l110 20l50 80l-40 70z" fill="#5A5A62" ${SK}/><path d="M-60 -70l40 110M-20 -80l40 110M20 -70l40 100M-100 -20l30 70" stroke="#E8E8F0" stroke-width="4" opacity="0.7"/></g>`);
}

export function trash(x, y, s = 1, cls = 'trash') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-60" y="-30" width="40" height="70" rx="6" fill="#8AC0E0" ${SK3}/><path d="M0 40l20 -60l40 10l-10 50z" fill="#E0E0E0" ${SK3}/><path d="M60 40q10 -30 40 -20q10 20 -10 30z" fill="#C2263A" ${SK3}/></g>`);
}

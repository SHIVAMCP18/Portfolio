// Himalaya kit (Roopkund video): snowy ranges, glacial lake, bones, hail, snow, DNA lab.
// Comic style that matches lib/toon.mjs (ink outlines, flat gradients).
import { g, rng } from './inkamber.mjs';
const f = (n) => Math.round(n * 10) / 10;
const INK = '#1E1612';
const SK = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const SK3 = `stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;

export function himDefs() {
  return `
  <linearGradient id="hrock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7A7E8C"/><stop offset="1" stop-color="#3E4250"/></linearGradient>
  <linearGradient id="hrockD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A4E64"/><stop offset="1" stop-color="#22263A"/></linearGradient>
  <linearGradient id="hrockN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A3458"/><stop offset="1" stop-color="#0E1430"/></linearGradient>
  <linearGradient id="hsnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#D6E4EE"/></linearGradient>
  <linearGradient id="hlake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5FB8C2"/><stop offset="1" stop-color="#1E5E72"/></linearGradient>
  <linearGradient id="hlakeN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E5C78"/><stop offset="1" stop-color="#0C2238"/></linearGradient>
  <linearGradient id="hice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EAF6FA"/><stop offset="1" stop-color="#B6D4E2"/></linearGradient>
  <linearGradient id="hgrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8AAE5A"/><stop offset="1" stop-color="#5A7E3A"/></linearGradient>
  <linearGradient id="hscree" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8E8676"/><stop offset="1" stop-color="#5E584C"/></linearGradient>
  <linearGradient id="hlab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8F0F2"/><stop offset="1" stop-color="#B8C8CE"/></linearGradient>
  <radialGradient id="hglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFE9A8" stop-opacity="0.9"/><stop offset="1" stop-color="#FFC860" stop-opacity="0"/></radialGradient>`;
}

// one snow-capped peak
function peak(cx, base, w, h, rock, seed, snowK = 0.42) {
  const r = rng(seed);
  const L = cx - w / 2, R = cx + w / 2, top = base - h;
  const lx = f(cx - w * (0.08 + r() * 0.06)), rx = f(cx + w * (0.06 + r() * 0.08));
  const body = `M${f(L)} ${base}L${lx} ${f(top + h * 0.12)}L${f(cx)} ${f(top)}L${rx} ${f(top + h * 0.15)}L${f(R)} ${base}z`;
  const sy = top + h * snowK;
  const snow = `M${f(cx - w * 0.26)} ${f(sy)}L${lx} ${f(top + h * 0.12)}L${f(cx)} ${f(top)}L${rx} ${f(top + h * 0.15)}L${f(cx + w * 0.27)} ${f(sy)}l${f(-w * 0.07)} ${f(-h * 0.08)}l${f(-w * 0.06)} ${f(h * 0.1)}l${f(-w * 0.08)} ${f(-h * 0.12)}l${f(-w * 0.07)} ${f(h * 0.09)}l${f(-w * 0.07)} ${f(-h * 0.1)}z`;
  const shade = `M${f(cx)} ${f(top)}L${rx} ${f(top + h * 0.15)}L${f(R)} ${base}L${f(cx + w * 0.05)} ${base}z`;
  return `<path d="${body}" fill="${rock}" ${SK}/><path d="${shade}" fill="#000" opacity="0.18"/><path d="${snow}" fill="url(#hsnow)" ${SK3}/>`;
}
// layered range: far (pale), mid, near. mood: day | dusk | storm | night
export function range(horizon = 700, mood = 'day', o = {}) {
  const r = rng(o.seed || 11);
  const far = { day: '#9AA8C0', dusk: '#8A6A8E', storm: '#5A6270', night: '#24305A' }[mood];
  const mid = { day: 'url(#hrock)', dusk: 'url(#hrockD)', storm: 'url(#hrockD)', night: 'url(#hrockN)' }[mood];
  let out = '';
  out += `<g class="rfar" opacity="0.85">`;
  for (let i = 0; i < 7; i++) out += peak(-150 + i * 330 + r() * 80, horizon, 420 + r() * 160, 260 + r() * 140, far, (o.seed || 11) + i, 0.5);
  out += `</g><g class="rmid">`;
  const peaks = o.peaks || [[260, 560, 420], [760, 700, 560], [1260, 620, 470], [1720, 640, 430]];
  peaks.forEach(([x, w, h], i) => { out += peak(x, horizon + 90, w, h, mid, (o.seed || 11) * 3 + i); });
  out += `</g>`;
  if (o.trishul) out += trishulPeak(o.trishul[0], horizon + 90, o.trishul[1] || 1, mid);
  return out;
}
// Trishul: three summits on one massif
export function trishulPeak(cx, base, s = 1, rock = 'url(#hrock)', cls = 'trishulpk') {
  const P = (dx, h, w) => peak(cx + dx * s, base, w * s, h * s, rock, 77 + dx, 0.46);
  return g(cls, `${P(-260, 430, 520)}${P(260, 450, 520)}${P(0, 620, 640)}`);
}
// foreground ground (scree / snow / meadow)
export function ground(y = 900, kind = 'scree', o = {}) {
  const fill = { scree: 'url(#hscree)', snow: 'url(#hsnow)', meadow: 'url(#hgrass)' }[kind];
  const r = rng(o.seed || 4);
  let d = `M-200 ${y}`; for (let x = -200; x < 2200; x += 160) d += `Q${f(x + 80)} ${f(y - 30 - r() * 40)} ${x + 160} ${f(y + (r() - 0.5) * 30)}`;
  let out = `<path d="${d}V1400H-200z" fill="${fill}" ${SK}/>`;
  if (kind === 'scree') for (let i = 0; i < 40; i++) { const x = r() * 2000 - 40, yy = y + 30 + r() * 200, w = 14 + r() * 26; out += `<path d="M${f(x)} ${f(yy)}l${f(w)} ${f(-w * 0.5)}l${f(w * 0.8)} ${f(w * 0.4)}l${f(-w * 0.4)} ${f(w * 0.4)}z" fill="#6E6858" ${SK3}/>`; }
  if (kind === 'meadow') for (let i = 0; i < 60; i++) { const x = r() * 2000, yy = y + 20 + r() * 220; out += `<circle cx="${f(x)}" cy="${f(yy)}" r="${f(4 + r() * 4)}" fill="${['#F4D03F', '#E86A8A', '#F4F1EA', '#B07ADA'][i % 4]}"/>`; }
  return out;
}
// glacial lake (ellipse) with ice rim; frozen=true shows an ice sheet (.icesheet) over it
export function lake(cx, cy, rx, ry, o = {}) {
  const fill = o.night ? 'url(#hlakeN)' : 'url(#hlake)';
  const r = rng(o.seed || 3);
  let rim = ''; for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2, x = cx + Math.cos(a) * rx * 1.04, y = cy + Math.sin(a) * ry * 1.06; rim += `<path d="M${f(x - 30)} ${f(y)}l${f(20 + r() * 20)} ${f(-14 - r() * 10)}l${f(26 + r() * 10)} ${f(10)}z" fill="#E8F2F6" ${SK3}/>`; }
  let out = `<ellipse cx="${cx}" cy="${cy}" rx="${rx * 1.08}" ry="${ry * 1.12}" fill="url(#hscree)" ${SK}/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${SK}/>`;
  out += `<ellipse cx="${cx - rx * 0.3}" cy="${cy - ry * 0.35}" rx="${rx * 0.35}" ry="${ry * 0.12}" fill="#FFF" opacity="0.18"/>`;
  out += g(o.boneCls || 'lakebones', bonesPile(cx, cy + ry * 0.1, rx * 0.8, ry * 0.6, o.bones ?? 14, (o.seed || 3) + 5, 0.55));
  out += `<ellipse class="ripple" cx="${cx}" cy="${cy}" rx="${rx * 0.5}" ry="${ry * 0.3}" fill="none" stroke="#FFF" stroke-opacity="0.3" stroke-width="4"/>`;
  if (o.frozen) out += g('icesheet', `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#hice)" opacity="0.96" ${SK}/><path d="M${cx - rx * 0.6} ${cy - ry * 0.2}l${rx * 0.3} ${ry * 0.3}l${rx * 0.25} ${-ry * 0.25}l${rx * 0.4} ${ry * 0.35}M${cx - rx * 0.2} ${cy + ry * 0.4}l${rx * 0.2} ${-ry * 0.3}" stroke="#8EB4C8" stroke-width="4" fill="none"/>`);
  out += rim;
  return g(o.cls || 'lake', out);
}
// a cartoon skull (local units ~100 wide) — friendly enough for YouTube
export function skull(x, y, s = 1, o = {}) {
  const c = o.color || '#EFE6CF';
  const crack = o.crack ? `<path d="M-6 -78l10 22l-12 14l14 18" stroke="${INK}" stroke-width="4" fill="none"/>` : '';
  const dent = o.dent ? `<ellipse cx="-14" cy="-72" rx="20" ry="10" fill="#C9BC9A" ${SK3}/><path d="M-30 -74l-12 -10M2 -74l12 -10M-14 -84v-14" stroke="#C2263A" stroke-width="4"/>` : '';
  return g(o.cls || 'skull', `<g transform="translate(${x} ${y}) scale(${s}) rotate(${o.rot || 0})"><path d="M-48 -40q-10 -70 48 -74q58 4 48 74q-6 14 -16 18v20h-64v-20q-10 -4 -16 -18z" fill="${c}" ${SK}/><ellipse cx="-20" cy="-40" rx="15" ry="17" fill="#2A221C"/><ellipse cx="20" cy="-40" rx="15" ry="17" fill="#2A221C"/><path d="M-6 -16l6 -12l6 12z" fill="#2A221C"/><path d="M-22 -2v10M-8 -2v10M8 -2v10M22 -2v10" stroke="${INK}" stroke-width="4"/>${crack}${dent}</g>`);
}
export function bone(x, y, len = 90, rot = 0, c = '#EFE6CF') {
  const h = len / 2;
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})"><path d="M${-h + 10} -6h${len - 20}v12h${-(len - 20)}z" fill="${c}" ${SK3}/><circle cx="${-h + 6}" cy="-8" r="10" fill="${c}" ${SK3}/><circle cx="${-h + 6}" cy="8" r="10" fill="${c}" ${SK3}/><circle cx="${h - 6}" cy="-8" r="10" fill="${c}" ${SK3}/><circle cx="${h - 6}" cy="8" r="10" fill="${c}" ${SK3}/><path d="M${-h + 10} -6h${len - 20}v12h${-(len - 20)}z" fill="${c}"/></g>`;
}
export function bonesPile(cx, cy, w, h, n = 16, seed = 5, s = 1) {
  const r = rng(seed); let out = '';
  for (let i = 0; i < n; i++) {
    const x = cx + (r() - 0.5) * w * 2, y = cy + (r() - 0.5) * h * 2;
    out += i % 4 === 0 ? skull(x, y + 30 * s, 0.55 * s, { rot: (r() - 0.5) * 50, cls: 'sk' }) : bone(x, y, (60 + r() * 50) * s, r() * 180);
  }
  return out;
}
// hailstones: group of white balls (animate .hail y) ; size r
export function hail(cls = 'hail', n = 70, seed = 9, r0 = 10, H = 1300) {
  const r = rng(seed); let o = '';
  for (let i = 0; i < n * 2; i++) { const x = -100 + r() * 2120, y = -H + r() * H * 2, rr = r0 * (0.7 + r() * 0.8); o += `<path d="M${f(x)} ${f(y - rr * 1.2)}v${f(-rr * 3)}" stroke="#F4FAFF" stroke-opacity="0.35" stroke-width="${f(rr)}" stroke-linecap="round"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="#F4FAFF" stroke="#9EC0D4" stroke-width="2.5"/>`; }
  return g(cls, o);
}
export function snowfall(cls = 'snowT', n = 120, seed = 6, H = 1300) {
  const r = rng(seed); let o = '';
  for (let i = 0; i < n; i++) o += `<circle cx="${f(-100 + r() * 2120)}" cy="${f(-H + r() * H * 2)}" r="${f(2 + r() * 4)}" fill="#FFF" opacity="${f(0.5 + r() * 0.5)}"/>`;
  return g(cls, o);
}
// DNA double helix (vertical), .helix for rotation tricks
export function dna(x, y, h = 500, s = 1, cls = 'dna') {
  let a = '', b = '', rungs = '';
  const N = 40, w = 70 * s;
  for (let i = 0; i <= N; i++) {
    const t = i / N, yy = y - h / 2 + t * h, ph = t * Math.PI * 4;
    const x1 = x + Math.sin(ph) * w, x2 = x - Math.sin(ph) * w;
    a += `${i ? 'L' : 'M'}${f(x1)} ${f(yy)}`; b += `${i ? 'L' : 'M'}${f(x2)} ${f(yy)}`;
    if (i % 2 === 0 && i < N) rungs += `<path d="M${f(x1)} ${f(yy)}L${f(x2)} ${f(yy)}" stroke="${['#E8742A', '#2EB0E0', '#F4D03F', '#7AC26A'][i % 4]}" stroke-width="${f(8 * s)}" stroke-linecap="round"/>`;
  }
  return g(cls, `${rungs}<path d="${a}" fill="none" stroke="#C2263A" stroke-width="${f(12 * s)}" stroke-linecap="round"/><path d="${b}" fill="none" stroke="#2A6AB0" stroke-width="${f(12 * s)}" stroke-linecap="round"/>`);
}
// lab bench with test tubes + microscope
export function labBench(x, y, w = 900, cls = 'bench') {
  const tubes = [0, 1, 2, 3, 4].map((i) => `<g class="tube t${i}"><rect x="${x - w / 2 + 80 + i * 46}" y="${y - 150}" width="26" height="120" rx="12" fill="#E8F4F8" fill-opacity="0.7" ${SK3}/><rect x="${x - w / 2 + 82 + i * 46}" y="${y - 90}" width="22" height="58" rx="10" fill="${['#E8742A', '#2EB0E0', '#7AC26A', '#C2263A', '#F4D03F'][i]}"/></g>`).join('');
  const micro = `<g class="micro"><rect x="${x + w / 2 - 260}" y="${y - 30}" width="160" height="26" rx="6" fill="#3A3A42" ${SK3}/><path d="M${x + w / 2 - 150} ${y - 30}v-120l-70 -60" stroke="#3A3A42" stroke-width="26" stroke-linecap="round" fill="none"/><path d="M${x + w / 2 - 150} ${y - 30}v-120l-70 -60" stroke="#6A6E78" stroke-width="16" stroke-linecap="round" fill="none"/><rect x="${x + w / 2 - 250}" y="${y - 230}" width="40" height="70" rx="8" fill="#2A2A2A" transform="rotate(-40 ${x + w / 2 - 230} ${y - 200})" ${SK3}/></g>`;
  return g(cls, `<rect x="${x - w / 2}" y="${y}" width="${w}" height="40" fill="#8A9AA2" ${SK}/><rect x="${x - w / 2 + 30}" y="${y + 40}" width="30" height="220" fill="#6A7A82" ${SK3}/><rect x="${x + w / 2 - 60}" y="${y + 40}" width="30" height="220" fill="#6A7A82" ${SK3}/><rect x="${x - w / 2 + 60}" y="${y - 40}" width="260" height="40" rx="6" fill="#C9D4D8" ${SK3}/>${tubes}${micro}`);
}
// dome tent
export function tent(x, y, s = 1, c = '#E8742A', cls = 'tent') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-140 0q20 -170 140 -180q120 10 140 180z" fill="${c}" ${SK}/><path d="M0 -180v180M-110 -60q110 -50 220 0" stroke="${INK}" stroke-width="4" fill="none"/><path d="M-30 0q30 -90 60 0z" fill="#3A2A1E" ${SK3}/></g>`);
}
// glowing trident emblem (symbol of the goddess / the peak's name)
export function trident(x, y, s = 1, cls = 'trident') {
  return g(cls, `<circle cx="${x}" cy="${y - 120 * s}" r="${180 * s}" fill="url(#hglow)"/><g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0v-260M-70 -190q0 70 70 70q70 0 70 -70M-70 -190l-14 -40l28 0zM70 -190l-14 -40l28 0zM0 -260l-18 -50h36z" fill="none" stroke="#E2B04A" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M-70 -190l-14 -40h28zM70 -190l-14 -40h28zM0 -260l-18 -50h36z" fill="#E2B04A"/><circle cx="0" cy="-60" r="12" fill="#C2263A"/></g>`);
}
// drum (dhol) and a small flag pole for processions
export const dhol = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-50" y="-34" width="100" height="68" rx="30" fill="#B8742A" ${SK}/><ellipse cx="-50" cy="0" rx="12" ry="34" fill="#F2E6C8" ${SK3}/><ellipse cx="50" cy="0" rx="12" ry="34" fill="#F2E6C8" ${SK3}/><path d="M-40 -30l80 60M-40 30l80 -60" stroke="#E2B04A" stroke-width="4"/></g>`;
export const flag = (x, y, h = 300, c = '#E8862A') => `<path d="M${x} ${y}v${-h}" stroke="#5E3818" stroke-width="10"/><path class="flg" d="M${x} ${y - h}l110 30l-110 34z" fill="${c}" ${SK3}/>`;
// "No camping" sign
export function noCamp(x, y, s = 1, cls = 'nocamp') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="-40" width="16" height="200" fill="#5E3818" ${SK3}/><circle cx="0" cy="-120" r="110" fill="#F7F1E3" stroke="#C2263A" stroke-width="22"/><path d="M-60 -80q20 -90 60 -96q40 6 60 96z" fill="#E8742A" ${SK3}/><path d="M-76 -196l152 152" stroke="#C2263A" stroke-width="22" stroke-linecap="round"/></g>`);
}
// isotope / diet icons
export const bowl = (x, y, s = 1, food = '#F4F1EA') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 -10h140q-10 70 -70 70q-60 0 -70 -70z" fill="#8A5A2E" ${SK}/><path d="M-62 -10q62 -50 124 0z" fill="${food}" ${SK3}/></g>`;

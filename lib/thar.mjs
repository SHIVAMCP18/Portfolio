// Thar desert / Kuldhara art kit — sandstone villages, ruins, wells, camels, dunes.
import { g, rng } from './inkamber.mjs';
const f = (n) => Math.round(n * 10) / 10;
const INK = '#1E1612';
const SK = `stroke="${INK}" stroke-width="5" stroke-linejoin="round"`;
const SK3 = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;

export function tharDefs() {
  return `
  <linearGradient id="thsand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8C88A"/><stop offset="1" stop-color="#C99A5A"/></linearGradient>
  <linearGradient id="thsandN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A4A6A"/><stop offset="1" stop-color="#262840"/></linearGradient>
  <linearGradient id="thdune" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0D49A"/><stop offset="1" stop-color="#D8AE6A"/></linearGradient>
  <linearGradient id="thduneN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A5A7E"/><stop offset="1" stop-color="#3A3C5A"/></linearGradient>
  <linearGradient id="thstone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4B872"/><stop offset="1" stop-color="#C8964E"/></linearGradient>
  <linearGradient id="thstoneN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7A7090"/><stop offset="1" stop-color="#565070"/></linearGradient>
  <linearGradient id="thwall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B88446"/><stop offset="1" stop-color="#9E6E36"/></linearGradient>
  <linearGradient id="thsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FB2D8"/><stop offset="0.65" stop-color="#C8E2EA"/><stop offset="1" stop-color="#F6E2B6"/></linearGradient>
  <linearGradient id="thheat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E89A4A"/><stop offset="0.6" stop-color="#F6C878"/><stop offset="1" stop-color="#FBE6B0"/></linearGradient>
  <radialGradient id="thglow"><stop offset="0" stop-color="#FFD27A" stop-opacity="0.9"/><stop offset="1" stop-color="#FFD27A" stop-opacity="0"/></radialGradient>
  <radialGradient id="thghost"><stop offset="0" stop-color="#DDE8FF" stop-opacity="0.7"/><stop offset="1" stop-color="#DDE8FF" stop-opacity="0"/></radialGradient>
  <linearGradient id="thwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A8EB0"/><stop offset="1" stop-color="#2A5E7E"/></linearGradient>`;
}

// sky: 'day' | 'heat' | 'night' | 'dusk'
export function sky(mood = 'day', o = {}) {
  const r = rng(o.seed || 5);
  if (mood === 'day') return `<rect x="-200" y="-200" width="2320" height="2400" fill="url(#thsky)"/><circle cx="${o.sunX || 1560}" cy="${o.sunY || 200}" r="260" fill="url(#thglow)" opacity="0.7"/><circle cx="${o.sunX || 1560}" cy="${o.sunY || 200}" r="70" fill="#FFF4C8"/>`;
  if (mood === 'heat') return `<rect x="-200" y="-200" width="2320" height="2400" fill="url(#thheat)"/><circle cx="${o.sunX || 960}" cy="${o.sunY || 220}" r="380" fill="url(#thglow)"/><circle cx="${o.sunX || 960}" cy="${o.sunY || 220}" r="96" fill="#FFF6D8"/>`;
  if (mood === 'dusk') return `<rect x="-200" y="-200" width="2320" height="2400" fill="url(#tsky_dusk)"/><circle cx="${o.sunX || 960}" cy="${o.horizon || 640}" r="420" fill="url(#tsun)"/><circle cx="${o.sunX || 960}" cy="${(o.horizon || 640) - 10}" r="90" fill="#FFD27A" opacity="0.95"/>`;
  let s = `<rect x="-200" y="-200" width="2320" height="2400" fill="url(#tsky_night)"/>`;
  for (let i = 0; i < 150; i++) s += `<circle class="star${i % 3}" cx="${f(r() * 1920)}" cy="${f(r() * 600)}" r="${f(1 + r() * 2.4)}" fill="#FFF" opacity="${f(0.4 + r() * 0.6)}"/>`;
  if (o.moon !== false) s += `<circle cx="${o.moonX || 1560}" cy="${o.moonY || 180}" r="200" fill="url(#thghost)" opacity="0.6"/><circle cx="${o.moonX || 1560}" cy="${o.moonY || 180}" r="62" fill="#F4F0DC"/>`;
  return s;
}

// rolling dunes + flat sand floor from y down
export function dunes(y, o = {}) {
  const r = rng(o.seed || 3), N = o.night ? 'N' : '';
  let back = '';
  for (let i = 0; i < 4; i++) { const x = -300 + i * 620 + r() * 120, w = 700 + r() * 300, h = 90 + r() * 70; back += `<path d="M${f(x)} ${y}q${f(w * 0.35)} ${f(-h * 1.3)} ${f(w * 0.55)} ${f(-h)}q${f(w * 0.25)} ${f(h * 0.2)} ${f(w * 0.45)} ${f(h)}z" fill="url(#thdune${N})" opacity="0.9"/>`; }
  let ripples = '';
  for (let i = 0; i < 18; i++) { const x = r() * 1920, yy = y + 60 + r() * 420; ripples += `<path d="M${f(x)} ${f(yy)}q40 -10 80 0t80 0" stroke="${o.night ? '#22243A' : '#B88A4A'}" stroke-width="4" fill="none" opacity="0.45"/>`; }
  return `<g class="${o.cls || 'dunes'}">${back}</g><rect x="-200" y="${y}" width="2320" height="${1500 - y}" fill="url(#thsand${N})"/>${ripples}`;
}

// sandstone house. ruin: no roof, jagged top, cracks, empty openings
export function house(x, base, w = 200, h = 170, o = {}) {
  const N = o.night ? 'N' : '', r = rng(o.seed || Math.floor(x + h));
  const L = x - w / 2, top = base - h;
  let body;
  if (o.ruin) {
    let p = `M${L} ${base}V${f(top + 20 + r() * 20)}`; const n = 5;
    for (let i = 1; i <= n; i++) p += `L${f(L + (w * i) / n - w / n / 2)} ${f(top + r() * 50)}L${f(L + (w * i) / n)} ${f(top + 10 + r() * 60)}`;
    body = `<path d="${p}V${base}z" fill="url(#thstone${N})" ${SK}/>`;
    body += `<path d="M${f(L + w * 0.7)} ${f(top + 50)}l-14 30l12 18l-10 26" stroke="${INK}" stroke-width="3" fill="none"/>`;
  } else {
    body = `<rect x="${L}" y="${top}" width="${w}" height="${h}" fill="url(#thstone${N})" ${SK}/><rect x="${L - 10}" y="${top - 16}" width="${w + 20}" height="18" fill="#B8864A" ${SK3}/>`;
    if (o.parapet !== false) for (let i = 0; i < Math.floor(w / 40); i++) body += `<rect x="${f(L + 6 + i * 40)}" y="${top - 34}" width="22" height="18" fill="#C8964E" ${SK3}/>`;
  }
  const door = `<path d="M${f(x - 24)} ${base}v-70q24 -30 48 0v70z" fill="${o.ruin ? '#3A2A1E' : '#6A3E22'}" ${SK3}/>`;
  const win = o.win === false ? '' : `<rect x="${f(L + 22)}" y="${f(top + 40)}" width="34" height="40" fill="${o.lit ? '#FFC85A' : '#3A2A1E'}" ${SK3} class="win"/><rect x="${f(L + w - 56)}" y="${f(top + 40)}" width="34" height="40" fill="${o.lit ? '#FFC85A' : '#3A2A1E'}" ${SK3} class="win"/>`;
  const rubble = o.ruin ? Array.from({ length: 4 }, () => `<rect x="${f(L + r() * w)}" y="${f(base - 10 - r() * 8)}" width="${f(16 + r() * 16)}" height="${f(10 + r() * 8)}" fill="#C8964E" ${SK3} transform="rotate(${f(r() * 40 - 20)} ${f(L + w / 2)} ${base})"/>`).join('') : '';
  return g(o.cls || 'house', `${body}${door}${win}${rubble}`);
}

// a row of houses between x0..x1 on base
export function village(base, o = {}) {
  const r = rng(o.seed || 11); let out = '';
  const x0 = o.x0 ?? -60, x1 = o.x1 ?? 1980;
  for (let x = x0; x < x1;) { const w = 150 + r() * 110, h = 130 + r() * 90; out += house(f(x + w / 2), base + f(r() * 12), f(w), f(h), { ruin: o.ruin, night: o.night, lit: o.lit && r() < 0.6, seed: Math.floor(r() * 999), cls: 'hs' }); x += w + 12 + r() * 30; }
  return g(o.cls || 'village', out);
}

// small shikhara temple
export function temple(x, base, s = 1, o = {}) {
  const N = o.night ? 'N' : '';
  return g(o.cls || 'temple', `<g transform="translate(${x} ${base}) scale(${s})"><rect x="-130" y="-160" width="260" height="160" fill="url(#thstone${N})" ${SK}/><path d="M-90 -160q10 -150 90 -230q80 80 90 230z" fill="url(#thstone${N})" ${SK}/><path d="M-60 -200h120M-74 -250h148M-50 -300h100" stroke="${INK}" stroke-width="3"/><circle cx="0" cy="-400" r="14" fill="#E2B04A" ${SK3}/><path d="M0 -414v-60" stroke="${INK}" stroke-width="5"/><path d="M0 -474l50 16l-50 16z" fill="#E8742A" ${SK3}/><path d="M-36 0v-90q36 -44 72 0v90z" fill="#3A2A1E" ${SK3}/>${o.ruin ? `<path d="M50 -300l20 40l-14 30" stroke="${INK}" stroke-width="4" fill="none"/>` : ''}</g>`);
}

// round village well with pulley; dry shows cracked bottom
export function well(x, base, s = 1, o = {}) {
  const water = o.dry ? `<ellipse cx="0" cy="-70" rx="96" ry="20" fill="#8A6A40"/><path d="M-50 -72l20 6l10 -8l24 10M20 -66l24 -6" stroke="#4A3020" stroke-width="3" fill="none"/>` : `<ellipse class="wwater" cx="0" cy="-70" rx="96" ry="20" fill="url(#thwater)"/>`;
  return g(o.cls || 'well', `<g transform="translate(${x} ${base}) scale(${s})"><rect x="-120" y="-80" width="240" height="80" fill="url(#thstone)" ${SK}/>${water}<ellipse cx="0" cy="-80" rx="120" ry="26" fill="none" ${SK}/><path d="M-100 -80v-170M100 -80v-170M-120 -250h240" stroke="#6A4A2A" stroke-width="14" stroke-linecap="round"/><circle cx="0" cy="-250" r="20" fill="#8A6A40" ${SK3}/><path d="M0 -250v${o.dry ? 120 : 150}" stroke="#4A3020" stroke-width="4"/><rect x="-16" y="${o.dry ? -134 : -104}" width="32" height="28" rx="4" fill="#B0703A" ${SK3}/></g>`);
}

// devali memorial stone with carved lines
export function devali(x, base, s = 1, cls = 'devali') {
  return g(cls, `<g transform="translate(${x} ${base}) scale(${s})"><path d="M-60 0v-200q60 -60 120 0v200z" fill="#D8B27A" ${SK}/><circle cx="0" cy="-180" r="16" fill="none" stroke="${INK}" stroke-width="3"/><path d="M-20 -156l20 -30l20 30" stroke="${INK}" stroke-width="3" fill="none"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M-40 ${-120 + i * 22}h${60 + (i % 2) * 20}" stroke="#6A4A2A" stroke-width="4"/>`).join('')}</g>`);
}

export function camel(x, y, s = 1, o = {}) {
  const c = o.color || '#C8955A', fl = o.flip ? -1 : 1;
  return g(o.cls || 'camel', `<g transform="translate(${x} ${y}) scale(${s * fl} ${s})"><path d="M-110 -150q10 -70 70 -60q40 -60 90 0q40 -10 60 30q20 -40 10 -110q-4 -30 30 -30q40 0 46 20l-10 14q-26 -6 -30 10q6 80 -40 130q-20 40 -70 40h-110q-50 0 -46 -44z" fill="${c}" ${SK}/><path d="M-90 -110l-10 110M-60 -110l6 110M40 -110l-10 110M70 -110l10 110" stroke="${c}" stroke-width="20" stroke-linecap="round"/><path d="M-90 -110l-10 110M-60 -110l6 110M40 -110l-10 110M70 -110l10 110" stroke="${INK}" stroke-width="26" stroke-linecap="round" opacity="0.25"/><circle cx="148" cy="-292" r="5" fill="${INK}"/><path d="M-110 -140q-20 20 -14 50" stroke="${INK}" stroke-width="5" fill="none"/>${o.load ? `<rect x="-70" y="-240" width="120" height="50" rx="10" fill="#A23B2A" ${SK3}/>` : ''}</g>`);
}

export function khejri(x, base, s = 1, cls = 'tree') {
  return g(cls, `<g transform="translate(${x} ${base}) scale(${s})"><path d="M-10 0q-6 -80 4 -140q-40 -20 -60 -60M0 -140q30 -30 60 -40M-4 -100q-30 -10 -40 -30" stroke="#5E3818" stroke-width="16" fill="none" stroke-linecap="round"/><ellipse cx="-70" cy="-210" rx="70" ry="40" fill="#7A8A4A" ${SK3}/><ellipse cx="60" cy="-190" rx="66" ry="36" fill="#6E7E40" ${SK3}/><ellipse cx="-6" cy="-250" rx="80" ry="44" fill="#86964E" ${SK3}/></g>`);
}

// ornate multi-storey haveli (diwan's mansion) with jharokhas
export function haveli(x, base, s = 1, cls = 'haveli') {
  let j = '';
  for (let i = -2; i <= 2; i++) j += `<path d="M${i * 90 - 30} -330q30 -40 60 0v50h-60z" fill="#3A2A1E" ${SK3}/><path d="M${i * 90 - 40} -280h80l-10 20h-60z" fill="#D8A860" ${SK3}/>`;
  for (let i = -2; i <= 2; i++) j += `<rect x="${i * 90 - 26}" y="-200" width="52" height="64" fill="#3A2A1E" ${SK3}/>`;
  return g(cls, `<g transform="translate(${x} ${base}) scale(${s})"><rect x="-240" y="-420" width="480" height="420" fill="url(#thstone)" ${SK}/><path d="M-280 -420h560l-60 -110h-440z" fill="#D8A860" ${SK}/><path d="M-200 -530q200 -120 400 0" fill="#E4B872" ${SK}/>${[-1, 0, 1].map((i) => `<path d="M${i * 140 - 24} -560q24 -50 48 0z" fill="#E2B04A" ${SK3}/>`).join('')}${j}<path d="M-50 0v-110q50 -50 100 0v110z" fill="#6A3E22" ${SK3}/></g>`);
}

// stack of coins + scroll for taxes
export function taxes(x, y, s = 1, cls = 'taxes') {
  let c = '';
  for (let i = 0; i < 6; i++) c += `<ellipse cx="0" cy="${-i * 16}" rx="44" ry="14" fill="#E2B04A" ${SK3}/>`;
  for (let i = 0; i < 4; i++) c += `<ellipse cx="96" cy="${-i * 16}" rx="44" ry="14" fill="#E2B04A" ${SK3}/>`;
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s})">${c}<g transform="translate(-140 -60)"><rect x="-50" y="-70" width="100" height="140" fill="#F2E2B8" ${SK3}/><path d="M-36 -40h72M-36 -16h60M-36 8h70M-36 32h48" stroke="#8A6A40" stroke-width="4"/><circle cx="20" cy="50" r="14" fill="#C2263A" ${SK3}/></g></g>`);
}

// top-down village plan: 3 long roads, cross lanes, temple at centre, city walls N/S
export function plan(cx, cy, w = 1100, h = 560, cls = 'plan') {
  const L = cx - w / 2, T = cy - h / 2, r = rng(8);
  let blocks = '';
  for (let i = 0; i < 4; i++) for (let j = 0; j < 7; j++) { const bx = L + 40 + j * (w - 80) / 7, by = T + 30 + i * (h - 60) / 4; blocks += `<rect x="${f(bx + 6)}" y="${f(by + 10)}" width="${f((w - 80) / 7 - 30)}" height="${f((h - 60) / 4 - 46)}" fill="#D8B27A" stroke="${INK}" stroke-width="2" opacity="${f(0.75 + r() * 0.25)}"/>`; }
  let roads = '';
  for (let i = 1; i <= 3; i++) roads += `<path class="road" d="M${L} ${f(T + i * (h - 60) / 4 + 14)}H${L + w}" stroke="#F6E6C2" stroke-width="22"/>`;
  let lanes = '';
  for (let j = 1; j < 7; j++) lanes += `<path class="lane" d="M${f(L + 40 + j * (w - 80) / 7 - 12)} ${T}V${T + h}" stroke="#F6E6C2" stroke-width="9"/>`;
  return g(cls, `<rect x="${L}" y="${T}" width="${w}" height="${h}" fill="#C8A26A" ${SK}/>${blocks}${lanes}${roads}<path d="M${L} ${T}H${L + w}M${L} ${T + h}H${L + w}" stroke="#7A5A34" stroke-width="16" class="walls"/><g class="ptemple"><circle cx="${cx}" cy="${cy}" r="46" fill="#C2263A" ${SK3}/><path d="M${cx - 20} ${cy + 16}l20 -40l20 40z" fill="#FFF"/></g>`);
}

// silhouette of a fleeing family walking (simple, dark)
export function walkers(x, y, n = 5, s = 1, cls = 'walkers', color = '#1A1A2E') {
  let out = '';
  for (let i = 0; i < n; i++) {
    const xx = x + i * 90 * s, ss = s * (i % 3 === 2 ? 0.7 : 1);
    out += `<g class="wk wk${i}" transform="translate(${xx} ${y}) scale(${ss})"><circle cx="0" cy="-170" r="22" fill="${color}"/><path d="M-26 -146q26 -10 52 0l8 80h-68z" fill="${color}"/><path d="M-14 -70l-14 70M14 -70l16 70" stroke="${color}" stroke-width="14" stroke-linecap="round"/>${i % 2 === 0 ? `<rect x="-36" y="-226" width="72" height="30" rx="8" fill="${color}"/>` : ''}</g>`;
  }
  return g(cls, out);
}

// ghostly translucent figure
export function ghost(x, y, s = 1, cls = 'ghost') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-160" r="160" fill="url(#thghost)"/><path d="M-60 0q-10 -160 0 -220q60 -90 120 0q10 60 0 220l-20 -24l-20 24l-20 -24l-20 24l-20 -24z" fill="#E8EEFF" opacity="0.55"/><circle cx="-20" cy="-200" r="9" fill="#1A1A2E" opacity="0.6"/><circle cx="20" cy="-200" r="9" fill="#1A1A2E" opacity="0.6"/></g>`);
}

// cracked dry ground patch
export function cracks(x, y, w = 600, seed = 4, cls = 'cracks') {
  const r = rng(seed); let p = '';
  for (let i = 0; i < 14; i++) { let px = x + r() * w - w / 2, py = y + r() * 60 - 30, d = `M${f(px)} ${f(py)}`; for (let k = 0; k < 4; k++) { px += r() * 60 - 30; py += r() * 20 - 10; d += `L${f(px)} ${f(py)}`; } p += `<path d="${d}" stroke="#7A5232" stroke-width="3" fill="none"/>`; }
  return g(cls, p);
}

// heritage gate with a closing door
export function gate(x, base, s = 1, cls = 'gate') {
  return g(cls, `<g transform="translate(${x} ${base}) scale(${s})"><rect x="-220" y="-360" width="90" height="360" fill="url(#thstone)" ${SK}/><rect x="130" y="-360" width="90" height="360" fill="url(#thstone)" ${SK}/><path d="M-240 -360h480v-60h-480z" fill="#D8A860" ${SK}/><g class="gdoorL"><rect x="-130" y="-280" width="130" height="280" fill="#6A3E22" ${SK3}/><path d="M-110 -260v240M-80 -260v240M-50 -260v240M-20 -260v240" stroke="#4A2A12" stroke-width="4"/></g><g class="gdoorR"><rect x="0" y="-280" width="130" height="280" fill="#6A3E22" ${SK3}/><path d="M20 -260v240M50 -260v240M80 -260v240M110 -260v240" stroke="#4A2A12" stroke-width="4"/></g></g>`);
}

// seismograph-like zigzag for the quake
export function quakeLine(x, y, w = 600, cls = 'qline') {
  const r = rng(2); let d = `M${x} ${y}`;
  for (let i = 1; i <= 60; i++) { const a = i > 18 && i < 42 ? 70 : 8; d += `L${f(x + (w * i) / 60)} ${f(y + (i % 2 ? -1 : 1) * a * (0.5 + r() * 0.5))}`; }
  return g(cls, `<path class="trace" d="${d}" stroke="#C2263A" stroke-width="5" fill="none"/>`);
}

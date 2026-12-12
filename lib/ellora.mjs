// Ellora / Kailasa kit: basalt cliff, rock-cut Dravidian temple, Nandi mandapa, victory pillars,
// stone elephants, caves, trench/plan views, copper plate, Ravana relief, tools.
const INK = '#1E1612';
const ST = { base: '#8C7B68', lite: '#B09A80', shade: '#66574A', deep: '#4A3E34', rock: '#4E474A', rock2: '#3A3438', rockL: '#6A6266' };
export const stone = ST;
const S = (w = 4) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"`;
export function elDefs() {
  return `<linearGradient id="elstone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${ST.shade}"/><stop offset="0.35" stop-color="${ST.lite}"/><stop offset="0.7" stop-color="${ST.base}"/><stop offset="1" stop-color="${ST.shade}"/></linearGradient>
<linearGradient id="elrock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${ST.rockL}"/><stop offset="1" stop-color="${ST.rock2}"/></linearGradient>
<linearGradient id="elcopper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E8A060"/><stop offset="1" stop-color="#9A5A2A"/></linearGradient>
<pattern id="elstrata" width="200" height="46" patternUnits="userSpaceOnUse"><path d="M0 44Q50 38 100 44T200 44" stroke="#000" stroke-opacity="0.22" stroke-width="3" fill="none"/><path d="M20 20h30M120 26h40" stroke="#FFF" stroke-opacity="0.08" stroke-width="3"/></pattern>`;
}
// basalt cliff band
export function cliff(x0, x1, top, bottom, o = {}) {
  let edge = `M${x0} ${bottom}L${x0} ${top + 20}`; for (let x = x0; x < x1; x += 80) edge += `Q${x + 40} ${top - 10 + ((x / 80) % 2) * 16} ${x + 80} ${top + ((x / 80) % 3) * 6}`;
  return `<g class="${o.cls || 'cliff'}"><path d="${edge}L${x1} ${bottom}Z" fill="url(#elrock)" ${S(4)}/><path d="${edge}L${x1} ${bottom}Z" fill="url(#elstrata)"/><path d="M${x0} ${top + 6}H${x1}" stroke="#6A8A4A" stroke-width="14" stroke-linecap="round" opacity="${o.grass === false ? 0 : 0.9}"/></g>`;
}
// a cave front: dark opening with pillars
export function cave(x, base, w = 160, h = 130, cls = 'cave') {
  const n = Math.max(2, Math.round(w / 50)); let p = '';
  for (let i = 1; i < n; i++) p += `<rect x="${x - w / 2 + (i * w) / n - 7}" y="${base - h}" width="14" height="${h}" fill="${ST.rockL}" ${S(2.5)}/>`;
  return `<g class="${cls}"><rect x="${x - w / 2}" y="${base - h}" width="${w}" height="${h}" fill="#141012" ${S(3)}/>${p}<rect x="${x - w / 2 - 8}" y="${base - h - 14}" width="${w + 16}" height="16" fill="${ST.rockL}" ${S(2.5)}/></g>`;
}
function kuta(x, y, w) { return `<rect x="${x - w / 2}" y="${y - w * 0.7}" width="${w}" height="${w * 0.7}" fill="${ST.lite}" ${S(2.5)}/><path d="M${x - w / 2 - 3} ${y - w * 0.7}q${w / 2 + 3} -${w * 0.7} ${w + 6} 0z" fill="${ST.base}" ${S(2.5)}/>`; }
function eleHead(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26 -30q26 -18 52 0v34q-10 10 -12 30q-6 14 -14 0q-4 -18 -10 -26q-12 -8 -16 -38z" fill="${ST.base}" ${S(3)}/><path d="M-26 -24q-18 6 -14 30q10 6 16 -4zM26 -24q18 6 14 30q-10 6 -16 -4z" fill="${ST.shade}" ${S(3)}/><circle cx="-10" cy="-12" r="3" fill="${INK}"/><circle cx="10" cy="-12" r="3" fill="${INK}"/></g>`; }
// the Kailasa shrine, front elevation. width ~920*s, height ~640*s above base
export function temple(x, base, s = 1, o = {}) {
  const w = 920; let ele = ''; for (let i = 0; i < 9; i++) ele += eleHead(-380 + i * 95, -18, 0.9);
  let pil = ''; for (let i = 0; i < 9; i++) pil += `<rect x="${-350 + i * 87.5 - 10}" y="-300" width="20" height="160" fill="${ST.lite}" ${S(2.5)}/>`;
  let niches = ''; for (let i = 0; i < 4; i++) niches += `<rect x="${-300 + i * 200 - 30}" y="-270" width="60" height="100" rx="6" fill="${ST.deep}" ${S(2.5)}/><circle cx="${-300 + i * 200}" cy="-236" r="12" fill="${ST.shade}"/><rect x="${-300 + i * 200 - 10}" y="-226" width="20" height="44" rx="6" fill="${ST.shade}"/>`;
  const tiers = [[600, -380], [470, -450], [350, -515]]; let sh = '';
  tiers.forEach(([tw, ty], k) => { sh += `<path class="tier t${k}" d="M${-tw / 2} ${ty + 70}L${-tw / 2 + 20} ${ty}H${tw / 2 - 20}L${tw / 2} ${ty + 70}Z" fill="url(#elstone)" ${S(4)}/>`; const m = Math.round(tw / 90); for (let j = 0; j < m; j++) sh += kuta(-tw / 2 + 45 + (j * (tw - 90)) / Math.max(1, m - 1), ty + 2, 34 - k * 4); });
  const cap = `<g class="cap"><rect x="-120" y="-560" width="240" height="46" fill="${ST.base}" ${S(4)}/><path d="M-150 -560q150 -170 300 0z" fill="url(#elstone)" ${S(4)}/><path d="M-12 -640h24v28h-24z" fill="#C8A050" ${S(3)}/><circle cx="0" cy="-650" r="16" fill="#E2B04A" ${S(3)}/></g>`;
  return `<g class="${o.cls || 'temple'}" transform="translate(${x} ${base}) scale(${s})">
    <rect x="${-w / 2}" y="-130" width="${w}" height="130" fill="url(#elstone)" ${S(5)}/><rect x="${-w / 2}" y="-138" width="${w}" height="14" fill="${ST.lite}" ${S(3)}/>
    <g class="eles">${ele}</g>
    <rect x="-380" y="-310" width="760" height="180" fill="url(#elstone)" ${S(5)}/>${pil}${niches}
    <rect x="-400" y="-326" width="800" height="22" fill="${ST.lite}" ${S(3)}/>
    <g class="shik">${sh}${cap}</g></g>`;
}
// Nandi mandapa: small two-storey pavilion with bull
export function nandiShrine(x, base, s = 1, cls = 'nandi') {
  return `<g class="${cls}" transform="translate(${x} ${base}) scale(${s})"><rect x="-150" y="-120" width="300" height="120" fill="url(#elstone)" ${S(4)}/><rect x="-130" y="-240" width="260" height="120" fill="url(#elstone)" ${S(4)}/>
  <rect x="-80" y="-220" width="160" height="90" fill="${ST.deep}" ${S(3)}/><ellipse cx="0" cy="-160" rx="56" ry="26" fill="${ST.lite}" ${S(3)}/><circle cx="-46" cy="-182" r="18" fill="${ST.lite}" ${S(3)}/><path d="M-58 -198l-8 -12M-36 -198l6 -12" stroke="${INK}" stroke-width="4"/>
  <path d="M-160 -240h320l-40 -60h-240z" fill="${ST.base}" ${S(4)}/><circle cx="0" cy="-312" r="14" fill="#E2B04A" ${S(3)}/></g>`;
}
// dhwaja stambha (victory pillar)
export function pillar(x, base, s = 1, cls = 'pillar') {
  let bands = ''; for (let i = 0; i < 5; i++) bands += `<rect x="-30" y="${-120 - i * 110}" width="60" height="12" fill="${ST.lite}" ${S(2)}/>`;
  return `<g class="${cls}" transform="translate(${x} ${base}) scale(${s})"><rect x="-50" y="-60" width="100" height="60" fill="${ST.base}" ${S(3)}/><rect x="-26" y="-640" width="52" height="580" fill="url(#elstone)" ${S(4)}/>${bands}<path d="M-46 -640h92l-14 -40h-64z" fill="${ST.lite}" ${S(3)}/><path d="M0 -680v-50M-24 -716q24 20 48 0" stroke="${INK}" stroke-width="7" fill="none"/></g>`;
}
// stone elephant, side view (dir 1 faces right)
export function elephant(x, base, s = 1, dir = 1, cls = 'ele') {
  return `<g class="${cls}" transform="translate(${x} ${base}) scale(${s * dir} ${s})"><path d="M-130 -40v-110q0 -70 90 -80h70q90 10 90 90v100z" fill="url(#elstone)" ${S(4)}/>
  <path d="M-120 -40h44v40h-44zM-40 -40h40v40h-40zM40 -40h40v40h-40zM90 -40h40v40h-40z" fill="${ST.base}" ${S(3.5)}/>
  <path d="M110 -180q70 0 70 70v90q0 30 -20 30q-10 -40 -16 -80q-10 -50 -50 -40z" fill="${ST.base}" ${S(4)}/><path d="M60 -200q40 -20 60 30q-10 40 -50 30z" fill="${ST.shade}" ${S(3)}/><circle cx="140" cy="-160" r="6" fill="${INK}"/><path d="M150 -110q40 10 50 -20" stroke="#EDE3CC" stroke-width="10" fill="none" stroke-linecap="round"/></g>`;
}
// copper plate grant: three plates on a ring with seal
export function copperPlate(x, y, s = 1, cls = 'plate') {
  let p = ''; [-1, 0, 1].forEach((k) => { p += `<g transform="rotate(${k * 8} 0 -90)"><rect x="-150" y="-80" width="300" height="190" rx="14" fill="url(#elcopper)" ${S(4)}/>${[0, 1, 2, 3, 4].map((i) => `<path d="M-120 ${-40 + i * 30}h${200 + (i % 2) * 40}" stroke="#5A2A10" stroke-width="5" stroke-dasharray="14 8"/>`).join('')}</g>`; });
  return `<g class="${cls}" transform="translate(${x} ${y}) scale(${s})">${p}<circle cx="0" cy="-90" r="30" fill="none" stroke="#C8803A" stroke-width="10"/><circle cx="0" cy="-130" r="34" fill="#C8803A" ${S(4)}/><path d="M-12 -138q12 -20 24 0q-12 10 -24 0z" fill="#5A2A10"/></g>`;
}
// Ravana lifting Kailasa: stone relief panel
export function ravanaPanel(x, y, s = 1, cls = 'ravana') {
  let arms = ''; for (let i = 0; i < 10; i++) { const a = Math.PI * (1.05 + i * 0.09); arms += `<path d="M0 -20L${Math.cos(a) * 140} ${Math.sin(a) * 130}" stroke="${ST.lite}" stroke-width="18" stroke-linecap="round"/><path d="M0 -20L${Math.cos(a) * 140} ${Math.sin(a) * 130}" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity="0.5"/>`; }
  let heads = ''; for (let i = -2; i <= 2; i++) heads += `<circle cx="${i * 34}" cy="${-130 + Math.abs(i) * 8}" r="${i ? 18 : 24}" fill="${ST.lite}" ${S(3)}/>`;
  const fig = (fx, fy, k) => `<g transform="translate(${fx} ${fy}) scale(${k})"><circle cx="0" cy="-70" r="20" fill="${ST.lite}" ${S(3)}/><path d="M-26 -48h52l10 48h-72z" fill="${ST.lite}" ${S(3)}/></g>`;
  return `<g class="${cls}" transform="translate(${x} ${y}) scale(${s})"><rect x="-300" y="-340" width="600" height="520" rx="10" fill="${ST.deep}" ${S(5)}/>
  <path class="mtn" d="M-260 -40q40 -150 120 -200q60 -60 140 -60q90 10 140 70q70 60 100 190z" fill="${ST.base}" ${S(4)}/>${fig(-40, -200, 1)}${fig(40, -196, 0.85)}
  <g class="rv" transform="translate(0 120)">${arms}<path d="M-60 -20q60 -60 120 0v70h-120z" fill="${ST.base}" ${S(4)}/>${heads}</g></g>`;
}
// plan view (from above): plateau, U-shaped trench on 3 sides, central block
export function planView(cx, cy, s = 1) {
  return `<g class="plan" transform="translate(${cx} ${cy}) scale(${s})"><rect x="-560" y="-330" width="1120" height="660" fill="#7A6A4E" ${S(5)}/><rect x="-560" y="-330" width="1120" height="660" fill="url(#elstrata)" opacity="0.5"/>
  <path class="trench" d="M-420 330V-220H420V330" fill="none" stroke="#1A1416" stroke-width="90" stroke-linejoin="miter"/>
  <rect class="block" x="-330" y="-130" width="660" height="460" fill="#8A7A62" ${S(4)}/><path d="M-560 330H560" stroke="${INK}" stroke-width="6"/></g>`;
}
// side cross-section: hill with two trenches and a cover that shrinks to reveal the temple
export const chisel = (x, y, s = 1, rot = 0, cls = 'chisel') => `<g class="${cls}" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-8" y="-120" width="16" height="110" fill="#9AA0A6" ${S(3)}/><path d="M-8 -10h16l-8 22z" fill="#C8CCD0" ${S(3)}/><rect x="-12" y="-150" width="24" height="34" rx="4" fill="#7A4A26" ${S(3)}/></g>`;
export const hammer = (x, y, s = 1, rot = 0, cls = 'hammer') => `<g class="${cls}" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-7" y="-10" width="14" height="140" rx="5" fill="#8A5A2E" ${S(3)}/><rect x="-44" y="-40" width="88" height="40" rx="8" fill="#6A6E74" ${S(3)}/></g>`;
export const chips = (x, y, cls = 'chips') => `<g class="${cls}">${[[0, 0], [30, -20], [-26, -30], [50, 10], [-40, 6], [14, -44]].map(([dx, dy], i) => `<path d="M${x + dx} ${y + dy}l${8 + i} -6l6 ${8 + i % 3}l-10 4z" fill="${ST.lite}" ${S(2)}/>`).join('')}</g>`;

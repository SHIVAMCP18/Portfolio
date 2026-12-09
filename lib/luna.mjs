// Moon-mission kit (comic style, matches lib/toon.mjs): lunar ground, craters, Vikram lander,
// Pragyan rover, LVM3 rocket, propulsion module, Luna-25, Earth in a black sky, control-room wall.
import { g, rng } from './inkamber.mjs';
const INK = '#1E1612';
const SK = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const SK3 = `stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
const f = (n) => Math.round(n * 10) / 10;

export function lunaDefs() {
  return `
  <linearGradient id="lground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8E8A86"/><stop offset="0.4" stop-color="#A8A39C"/><stop offset="1" stop-color="#6E6A66"/></linearGradient>
  <linearGradient id="lgroundD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A4846"/><stop offset="1" stop-color="#2A2928"/></linearGradient>
  <radialGradient id="lcrater" cx="0.45" cy="0.4" r="0.6"><stop offset="0" stop-color="#5E5A56"/><stop offset="1" stop-color="#8A857F"/></radialGradient>
  <radialGradient id="lshadow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#05060C"/><stop offset="0.8" stop-color="#14161E"/><stop offset="1" stop-color="#3A3A40"/></radialGradient>
  <linearGradient id="lgold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6D57A"/><stop offset="0.5" stop-color="#D9A43A"/><stop offset="1" stop-color="#A8741E"/></linearGradient>
  <linearGradient id="lpanel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3A5A9A"/><stop offset="1" stop-color="#1E3260"/></linearGradient>
  <radialGradient id="lflame" cx="0.5" cy="0.15" r="0.85"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.3" stop-color="#FFE08A"/><stop offset="0.7" stop-color="#F08A3A" stop-opacity="0.7"/><stop offset="1" stop-color="#F08A3A" stop-opacity="0"/></radialGradient>
  <radialGradient id="ldust" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#C8C2B8" stop-opacity="0.9"/><stop offset="1" stop-color="#C8C2B8" stop-opacity="0"/></radialGradient>
  <radialGradient id="learth" cx="0.38" cy="0.35" r="0.75"><stop offset="0" stop-color="#5FA8D3"/><stop offset="0.65" stop-color="#2A6D8E"/><stop offset="1" stop-color="#174A66"/></radialGradient>
  <radialGradient id="lglowB" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#9FE6FF" stop-opacity="0.9"/><stop offset="1" stop-color="#9FE6FF" stop-opacity="0"/></radialGradient>
  <linearGradient id="lscreen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1F3B52"/><stop offset="1" stop-color="#0C1824"/></linearGradient>`;
}

// black sky + stars (class star0..2 for twinkle)
export function blackSky(seed = 3, n = 160, H = 1100) {
  const r = rng(seed); let s = `<rect x="-200" y="-200" width="2320" height="${H + 400}" fill="#06070F"/>`;
  for (let i = 0; i < n; i++) s += `<circle class="star${i % 3}" cx="${f(-200 + r() * 2320)}" cy="${f(-200 + r() * (H + 200))}" r="${f(1 + r() * 2.6)}" fill="#FFF" opacity="${f(0.4 + r() * 0.6)}"/>`;
  return s;
}
export function earth(cx, cy, R, cls = 'earthL') {
  const id = `le${Math.round(cx)}_${Math.round(cy)}`;
  return g(cls, `<circle cx="${cx}" cy="${cy}" r="${R * 1.15}" fill="#9FD0E8" opacity="0.18"/><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#learth)"/>
    <g clip-path="url(#${id})"><path d="M${cx - R * 0.5} ${cy - R * 0.5}q${R * 0.4} ${-R * 0.2} ${R * 0.7} ${R * 0.1}q${R * 0.1} ${R * 0.4} ${-R * 0.1} ${R * 0.7}q${-R * 0.3} ${-R * 0.1} ${-R * 0.35} ${-R * 0.4}z" fill="#7C9A4A"/><path d="M${cx - R} ${cy + R * 0.3}q${R} ${-R * 0.2} ${R * 2} 0" stroke="#FFF" stroke-width="${R * 0.08}" fill="none" opacity="0.7"/><rect x="${cx}" y="${cy - R}" width="${R}" height="${2 * R}" fill="#05030A" opacity="0.45"/></g>
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" ${SK}/>`);
}
export function moonBall(cx, cy, R, cls = 'moonball') {
  const r = rng(Math.round(R)); let c = '';
  for (let i = 0; i < 12; i++) { const a = r() * 6.28, d = r() * R * 0.8, rr = R * (0.05 + r() * 0.12); c += `<circle cx="${f(cx + Math.cos(a) * d)}" cy="${f(cy + Math.sin(a) * d)}" r="${f(rr)}" fill="#9C978F" stroke="#7E7972" stroke-width="2"/>`; }
  const id = `lm${Math.round(cx)}_${Math.round(cy)}`;
  return g(cls, `<circle cx="${cx}" cy="${cy}" r="${R * 1.08}" fill="#F4F2E0" opacity="0.12"/><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><circle cx="${cx}" cy="${cy}" r="${R}" fill="#CFCAC0"/><g clip-path="url(#${id})">${c}<path d="M${cx + R * 0.2} ${cy - R}a${R} ${R} 0 0 1 0 ${2 * R}a${R * 0.7} ${R} 0 0 0 0 ${-2 * R}z" fill="#05030A" opacity="0.4"/></g><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" ${SK}/>`);
}

export function crater(x, y, rx, ry, o = {}) {
  return `<g class="${o.cls || 'crater'}"><ellipse cx="${x}" cy="${y}" rx="${rx * 1.12}" ry="${ry * 1.2}" fill="#B6B0A8" ${SK3}/><ellipse cx="${x}" cy="${y + ry * 0.08}" rx="${rx}" ry="${ry}" fill="${o.dark ? 'url(#lshadow)' : 'url(#lcrater)'}" ${SK3}/>${o.ice ? `<g class="ice">${[[-0.3, 0.1], [0.1, 0.25], [0.35, 0], [-0.05, -0.15]].map(([a, b]) => `<circle cx="${f(x + a * rx)}" cy="${f(y + b * ry)}" r="${f(rx * 0.08)}" fill="url(#lglowB)"/><path d="M${f(x + a * rx - 10)} ${f(y + b * ry)}h20M${f(x + a * rx)} ${f(y + b * ry - 10)}v20" stroke="#DFF8FF" stroke-width="3"/>`).join('')}</g>` : ''}</g>`;
}
export function ground(y = 760, o = {}) {
  const r = rng(o.seed || 5); let c = '';
  const n = o.craters ?? 9;
  for (let i = 0; i < n; i++) { const yy = y + 40 + r() * 320, k = 0.4 + (yy - y) / 360; c += crater(f(r() * 1920), f(yy), f((30 + r() * 70) * k), f((8 + r() * 14) * k)); }
  let rocks = '';
  for (let i = 0; i < (o.rocks ?? 14); i++) { const xx = r() * 1920, yy = y + 20 + r() * 340, s = 6 + r() * 16; rocks += `<path d="M${f(xx - s)} ${f(yy)}q${f(s * 0.3)} ${f(-s)} ${f(s)} ${f(-s * 0.8)}q${f(s)} ${f(s * 0.2)} ${f(s)} ${f(s * 0.8)}z" fill="#7E7972" ${SK3}/>`; }
  const ridge = `M-200 ${y}` + Array.from({ length: 12 }, (_, i) => `L${f(-200 + (i + 1) * 210)} ${f(y - 20 - r() * 70)}`).join('') + `L2120 ${y}V1400H-200z`;
  return `<path d="${ridge}" fill="#6E6A66" ${SK} opacity="0.9"/><rect x="-200" y="${y}" width="2320" height="${1500 - y}" fill="url(#lground)"/><path d="M-200 ${y}H2120" ${SK}/>${c}${rocks}`;
}

// Vikram lander (Chandrayaan-3): gold box, 4 splayed legs with pads, side solar panel, top antenna
export function vikram(x, y, s = 1, o = {}) {
  const leg = (dx, d) => `<path d="M${dx * 70} -40L${dx * 150} 70" stroke="#C9C2B0" stroke-width="12" stroke-linecap="round"/><path d="M${dx * 70} 10L${dx * 140} 70" stroke="#9A9282" stroke-width="7"/><ellipse cx="${dx * 152}" cy="76" rx="${d}" ry="9" fill="#C9C2B0" ${SK3}/>`;
  const flame = o.flame ? `<g class="vflame">${[-40, 0, 40].map((dx) => `<path d="M${dx - 16} 40Q${dx} ${o.flameLen || 220} ${dx + 16} 40z" fill="url(#lflame)"/>`).join('')}</g>` : '';
  return g(o.cls || 'vikram', `<g transform="translate(${x} ${y}) scale(${s})">${flame}${leg(-1, 26)}${leg(1, 26)}
    <path d="M-90 -150h180l14 20v150l-14 20h-180l-14 -20v-150z" fill="url(#lgold)" ${SK}/>
    ${[-110, -80, -50].map((yy) => `<path d="M-90 ${yy}q30 -8 60 0t60 0t60 0" stroke="#A8741E" stroke-width="3" fill="none" opacity="0.7"/>`).join('')}
    <rect x="-40" y="-130" width="80" height="44" rx="6" fill="#E9E2D0" ${SK3}/><text x="0" y="-98" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="28" fill="#2A3A6A">ISRO</text>
    <rect x="104" y="-120" width="110" height="130" fill="url(#lpanel)" ${SK}/><path d="M131 -120v130M159 -120v130M187 -120v130M104 -55h110" stroke="#8FB0D8" stroke-width="2" opacity="0.7"/><path d="M90 -60h14" ${SK}/>
    <path d="M-60 -150v-40" ${SK}/><path d="M-100 -200q40 30 80 0z" fill="#E9E2D0" ${SK3}/><path d="M40 -150v-28" ${SK}/><circle cx="40" cy="-184" r="10" fill="#E9E2D0" ${SK3}/>
    <rect x="-60" y="40" width="120" height="22" fill="#5A5A5A" ${SK3}/>${o.ramp ? `<path class="ramp" d="M-104 0L-230 70h-30L-120 0z" fill="#C9C2B0" ${SK3}/>` : ''}
    ${o.legend ? '' : ''}</g>`);
}
// Pragyan rover: 6 wheels, box body, tilted solar panel, camera mast
export function pragyan(x, y, s = 1, o = {}) {
  const wh = (dx) => `<g class="wh"><circle cx="${dx}" cy="0" r="26" fill="#3A3A3A" ${SK3}/><circle cx="${dx}" cy="0" r="10" fill="#9A9282"/>${o.emblem ? '' : ''}</g>`;
  return g(o.cls || 'pragyan', `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-110 -20h220" stroke="#9A9282" stroke-width="10"/>${[-90, 0, 90].map(wh).join('')}
    <rect x="-100" y="-110" width="200" height="80" rx="8" fill="url(#lgold)" ${SK}/><rect x="-30" y="-96" width="60" height="30" rx="4" fill="#E9E2D0" ${SK3}/>
    <path d="M-110 -112L60 -180L120 -150L-60 -90z" fill="url(#lpanel)" ${SK}/><path d="M-50 -136L80 -166M-80 -124L100 -158" stroke="#8FB0D8" stroke-width="2"/>
    <path d="M70 -110v-70" ${SK}/><rect x="50" y="-206" width="54" height="26" rx="6" fill="#E9E2D0" ${SK3}/><circle cx="64" cy="-193" r="7" fill="#2A3A6A"/><circle cx="90" cy="-193" r="7" fill="#2A3A6A"/></g>`);
}
// wheel tracks with ISRO-logo / Ashoka-emblem stamps
export function tracks(x1, x2, y, cls = 'tracks') {
  let t = '';
  for (let x = x1; x < x2; x += 46) t += `<rect x="${x}" y="${y}" width="30" height="10" rx="3" fill="#6E6A66" opacity="0.8"/>`;
  for (let x = x1 + 60; x < x2 - 40; x += 230) t += `<g opacity="0.75"><circle cx="${x}" cy="${y + 34}" r="16" fill="none" stroke="#5E5A56" stroke-width="4"/><path d="M${x - 10} ${y + 40}q10 -22 20 0" stroke="#5E5A56" stroke-width="4" fill="none"/></g><g opacity="0.75"><path d="M${x + 110} ${y + 46}v-22m-10 22v-16m20 16v-16" stroke="#5E5A56" stroke-width="4"/><circle cx="${x + 110}" cy="${y + 20}" r="6" fill="#5E5A56"/></g>`;
  return `<g class="${cls}">${t}</g>`;
}
// LVM3 "Bahubali": white core, two big strap-on boosters, wide fairing
export function lvm3(x, base, s = 1, o = {}) {
  const k = s;
  const booster = (dx) => `<rect x="${x + dx * k - 34 * k}" y="${base - 420 * k}" width="${68 * k}" height="${420 * k}" fill="#EDEAE2" ${SK}/><path d="M${x + dx * k - 34 * k} ${base - 420 * k}q${34 * k} ${-90 * k} ${68 * k} 0z" fill="#EDEAE2" ${SK}/><rect x="${x + dx * k - 34 * k}" y="${base - 120 * k}" width="${68 * k}" height="${16 * k}" fill="#2A2A2A"/><path d="M${x + dx * k - 26 * k} ${base}l-8 ${24 * k}h${68 * k}l-8 ${-24 * k}z" fill="#3A3A3A" ${SK3}/>`;
  const fire = o.fire ? `<g class="fire">${[-110, 0, 110].map((dx) => `<path d="M${x + dx * k - 40 * k} ${base + 10}Q${x + dx * k} ${base + (dx ? 520 : 380) * k} ${x + dx * k + 40 * k} ${base + 10}z" fill="url(#lflame)"/>`).join('')}</g>` : '';
  return g(o.cls || 'lvm3', `${fire}${booster(-110)}${booster(110)}
    <rect x="${x - 56 * k}" y="${base - 640 * k}" width="${112 * k}" height="${640 * k}" fill="#F4F1EA" ${SK}/><rect x="${x - 56 * k}" y="${base - 330 * k}" width="${112 * k}" height="${60 * k}" fill="#B9893A" ${SK3}/>
    <path d="M${x - 76 * k} ${base - 640 * k}v${-150 * k}q0 ${-90 * k} ${76 * k} ${-140 * k}q${76 * k} ${50 * k} ${76 * k} ${140 * k}v${150 * k}z" fill="#F4F1EA" ${SK}/>
    <rect x="${x - 26 * k}" y="${base - 600 * k}" width="${52 * k}" height="${12 * k}" fill="#FF9933"/><rect x="${x - 26 * k}" y="${base - 588 * k}" width="${52 * k}" height="${12 * k}" fill="#FFF" ${SK3}/><rect x="${x - 26 * k}" y="${base - 576 * k}" width="${52 * k}" height="${12 * k}" fill="#138808"/>
    <text x="${x}" y="${base - 420 * k}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${40 * k}" fill="#2A3A6A" transform="rotate(-90 ${x} ${base - 420 * k})" dy="${14 * k}">ISRO · LVM3</text>`);
}
// propulsion module: box + one big solar wing
export function propModule(x, y, s = 1, cls = 'pm') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-70" y="-70" width="140" height="140" fill="url(#lgold)" ${SK}/><path d="M70 0h40" ${SK}/><rect x="110" y="-60" width="240" height="120" fill="url(#lpanel)" ${SK}/><path d="M170 -60v120M230 -60v120M290 -60v120M110 0h240" stroke="#8FB0D8" stroke-width="2"/><circle cx="0" cy="-90" r="20" fill="#E9E2D0" ${SK3}/></g>`);
}
// generic foreign lander (Luna-25 style): silver tanks, four legs
export function luna25(x, y, s = 1, cls = 'luna25') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s})">${[-1, 1].map((d) => `<path d="M${d * 50} 0L${d * 110} 80" stroke="#BFC6CC" stroke-width="10" stroke-linecap="round"/><ellipse cx="${d * 112}" cy="84" rx="20" ry="7" fill="#BFC6CC" ${SK3}/>`).join('')}
    ${[-50, 0, 50].map((dx) => `<circle cx="${dx}" cy="0" r="34" fill="#D8DDE2" ${SK}/>`).join('')}<rect x="-40" y="-90" width="80" height="60" fill="#E8E2C8" ${SK}/><path d="M0 -90v-40" ${SK}/><circle cx="0" cy="-136" r="10" fill="#D8DDE2" ${SK3}/>
    <rect x="-24" y="-80" width="48" height="16" fill="#FFF" ${SK3}/><rect x="-24" y="-64" width="48" height="8" fill="#1F3A93"/><rect x="-24" y="-56" width="48" height="8" fill="#C2263A"/></g>`);
}
// dust cloud kicked up at touchdown
export function dust(x, y, w = 500, cls = 'dustc') {
  return g(cls, [0, 1, 2, 3, 4, 5].map((i) => `<ellipse cx="${x + (i - 2.5) * w / 6}" cy="${y - (i % 2) * 20}" rx="${w / 4}" ry="${w / 10}" fill="url(#ldust)"/>`).join(''));
}
// big mission-control wall screen with a slot for inner content
export function wallScreen(x, y, w, h, inner = '', cls = 'wall') {
  return g(cls, `<rect x="${x - 10}" y="${y - 10}" width="${w + 20}" height="${h + 20}" rx="10" fill="#1A1A22" ${SK}/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#lscreen)"/>${inner}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#9FD0E8" opacity="0.05"/>`);
}
export function console_(x, y, w = 300, cls = 'cons') {
  return g(cls, `<rect x="${x - w / 2}" y="${y}" width="${w}" height="60" rx="6" fill="#3A3A48" ${SK}/><rect x="${x - w / 2 + 20}" y="${y - 70}" width="110" height="66" rx="4" fill="url(#lscreen)" ${SK3}/><path d="M${x - w / 2 + 28} ${y - 30}l20 -14l20 8l20 -20l20 10" stroke="#7CFF9A" stroke-width="3" fill="none"/><rect x="${x + 10}" y="${y - 70}" width="110" height="66" rx="4" fill="url(#lscreen)" ${SK3}/><circle cx="${x + 65}" cy="${y - 37}" r="20" fill="none" stroke="#9FD0E8" stroke-width="3"/>`);
}

// HD painted look: golden light, haze depth, ground texture, grass, soft shadows, grain + vignette.
// Use hdDefs() in defs, then sky()/hills()/ground() for backdrops and finish() as the LAST layer of a scene.
const W = 1920, H = 1080, INK = '#1E1612';
const rng = (seed) => { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
export function hdDefs() {
  return `<linearGradient id="hdsky_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E6E9E"/><stop offset="0.45" stop-color="#9DB8C8"/><stop offset="0.78" stop-color="#F2C894"/><stop offset="1" stop-color="#F6A868"/></linearGradient>
<linearGradient id="hdsky_day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4E8EC0"/><stop offset="0.6" stop-color="#A8D0E6"/><stop offset="1" stop-color="#F2E4C4"/></linearGradient>
<linearGradient id="hdsky_dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A2E5A"/><stop offset="0.5" stop-color="#9A5A7A"/><stop offset="0.85" stop-color="#F09A5A"/><stop offset="1" stop-color="#F8C87A"/></linearGradient>
<linearGradient id="hdsky_night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070B1C"/><stop offset="0.7" stop-color="#1A2A50"/><stop offset="1" stop-color="#3A4A70"/></linearGradient>
<radialGradient id="hdsun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFF8E0"/><stop offset="0.15" stop-color="#FFE3A0" stop-opacity="0.95"/><stop offset="1" stop-color="#FFB060" stop-opacity="0"/></radialGradient>
<radialGradient id="hdvig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#140A04" stop-opacity="0.55"/></radialGradient>
<linearGradient id="hdlight" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC878" stop-opacity="0.3"/><stop offset="0.6" stop-color="#FFC878" stop-opacity="0"/></linearGradient>
<filter id="hdb2"><feGaussianBlur stdDeviation="2"/></filter><filter id="hdb4"><feGaussianBlur stdDeviation="4"/></filter><filter id="hdb8" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="hdgrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 0.25 0 0 0 0 0.18 0 0 0 0 0.1 0 0 0 0.14 0"/></filter>
<filter id="hdblot" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="4" seed="8"/><feColorMatrix values="0 0 0 0 0.3 0 0 0 0 0.18 0 0 0 0 0.08 0 0 0 0.32 -0.08"/></filter>`;
}
export function sky(mood = 'gold', o = {}) {
  const sx = o.sunX ?? 1480, sy = o.sunY ?? 560, r = rng(o.seed || 3);
  const sun = mood === 'night' ? `<circle cx="${sx}" cy="${sy}" r="46" fill="#F4F2E0"/><circle cx="${sx}" cy="${sy}" r="160" fill="url(#hdsun)" opacity="0.25"/>` : `<circle cx="${sx}" cy="${sy}" r="${o.glow || 420}" fill="url(#hdsun)"/><circle cx="${sx}" cy="${sy}" r="64" fill="#FFF6D8"/>`;
  let stars = ''; if (mood === 'night') for (let i = 0; i < 90; i++) stars += `<circle cx="${r() * W}" cy="${r() * 600}" r="${1 + r() * 2}" fill="#FFF" opacity="${0.3 + r() * 0.6}"/>`;
  const cl = (x, y, s, c) => `<g class="${c}" transform="translate(${x} ${y}) scale(${s})" filter="url(#hdb8)" opacity="${mood === 'night' ? 0.25 : 0.95}"><ellipse cx="0" cy="0" rx="170" ry="55" fill="#FFF1DA"/><ellipse cx="-90" cy="12" rx="110" ry="42" fill="#FBE3C6"/><ellipse cx="90" cy="-24" rx="120" ry="60" fill="#FFF8EC"/><ellipse cx="10" cy="34" rx="210" ry="30" fill="#E8B896"/></g>`;
  return `<rect x="-200" y="-200" width="${W + 400}" height="${H + 400}" fill="url(#hdsky_${mood})"/>${stars}${sun}${o.clouds === false ? '' : cl(320, 170, 1.1, 'c1') + cl(1000, 110, 0.75, 'c2') + cl(1700, 220, 0.95, 'c1') + cl(1300, 330, 0.55, 'c2')}`;
}
// rolling hill silhouette; far ones get blur (depth)
export function hills(y, amp, col, seed, far = false) {
  const r = rng(seed); let d = `M-200 ${H + 200}L-200 ${y}`;
  for (let x = -200; x <= W + 200; x += 140) d += `Q${x + 70} ${y - amp * r()} ${x + 140} ${y - amp * 0.4 * r()}`;
  return `<path d="${d}L${W + 200} ${H + 200}Z" fill="${col}" ${far ? 'filter="url(#hdb2)"' : ''}/>`;
}
export function ground(y, c1 = '#C8955A', c2 = '#8A5A2E') {
  const id = 'hdg' + Math.round(y);
  return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><rect x="-200" y="${y}" width="${W + 400}" height="${H - y + 300}" fill="url(#${id})"/><rect x="-200" y="${y}" width="${W + 400}" height="${H - y + 300}" filter="url(#hdblot)"/>`;
}
export function grass(y0, y1, n = 200, seed = 5, cols = ['#8A7A3A', '#A08A44', '#6E6A32']) {
  const r = rng(seed); let s = '';
  for (let i = 0; i < n; i++) { const x = r() * W, y = y0 + Math.pow(r(), 0.7) * (y1 - y0), k = (y - y0) / (y1 - y0 || 1), h = 8 + k * 30 * (0.6 + r()); s += `<path d="M${x} ${y}l${-4 - r() * 6} ${-h}M${x} ${y}l1 ${-h * 1.2}M${x} ${y}l${5 + r() * 6} ${-h * 0.9}" stroke="${cols[i % cols.length]}" stroke-width="${1.5 + k * 2.5}" stroke-linecap="round"/>`; }
  return `<g class="grass">${s}</g>`;
}
export const shadow = (x, y, rx, op = 0.35) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * 0.16}" fill="#2A1608" opacity="${op}" filter="url(#hdb4)"/>`;
export const dust = (x, y, s = 1, cls = 'dust') => `<g class="${cls}" opacity="0.7" filter="url(#hdb4)">${[0, 1, 2, 3].map((i) => `<circle cx="${x + i * 40 * s}" cy="${y - (i % 2) * 18 * s}" r="${(36 + i * 8) * s}" fill="#D8C0A0"/>`).join('')}</g>`;
// god rays from a point
export function rays(cx, cy, n = 9, col = '#FFE9B0', op = 0.14) {
  let s = ''; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 0.9 + Math.PI * 0.55, b = a + 0.05; s += `<path d="M${cx} ${cy}L${cx + Math.cos(a) * 2400} ${cy + Math.sin(a) * 2400}L${cx + Math.cos(b) * 2400} ${cy + Math.sin(b) * 2400}z" fill="${col}" opacity="${op}"/>`; }
  return `<g class="rays" filter="url(#hdb8)">${s}</g>`;
}
// final overlay: warm light, paper grain, vignette (put last)
export const finish = (light = true) => `<g pointer-events="none">${light ? `<rect x="-200" y="-200" width="${W + 400}" height="${H + 400}" fill="url(#hdlight)" style="mix-blend-mode:screen"/>` : ''}<rect x="-200" y="-200" width="${W + 400}" height="${H + 400}" filter="url(#hdgrain)"/><rect x="-200" y="-200" width="${W + 400}" height="${H + 400}" fill="url(#hdvig)"/></g>`;

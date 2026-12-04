// Jewel-story artwork: faceted diamonds with light, Peacock Throne, crowns, royal portraits, Crystal Palace, Tower of London.
import * as L from './inkamber.mjs';
const { P, g, S, Sthin, shadow } = L;
const f = (n) => Math.round(n * 10) / 10;
export const J = { velvet: '#3A1430', velvet2: '#5A2048', gold: '#E2B04A', gold2: '#B8862A', ice: '#DDF2FF', ice2: '#9CCBE8', ruby: '#C2263A', emerald: '#2E8B57', pearl: '#F4EEE2', sapph: '#2F5DA8', night: '#141826' };

export function jewelDefs() {
  return `<svg width="0" height="0" style="position:absolute"><defs>
  <radialGradient id="velvetg" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stop-color="#6A2A58"/><stop offset="0.6" stop-color="#3A1430"/><stop offset="1" stop-color="#1A0814"/></radialGradient>
  <radialGradient id="raysg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.75"/><stop offset="1" stop-color="#BFE6FF" stop-opacity="0"/></radialGradient>
  <radialGradient id="halo" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFF6D0" stop-opacity="0.9"/><stop offset="0.6" stop-color="#F0C860" stop-opacity="0.35"/><stop offset="1" stop-color="#F0C860" stop-opacity="0"/></radialGradient>
  <linearGradient id="icef" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.5" stop-color="#CFEAFB"/><stop offset="1" stop-color="#8DBFE0"/></linearGradient>
  <linearGradient id="iced" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8F6FF"/><stop offset="1" stop-color="#6FA6CE"/></linearGradient>
  <linearGradient id="shineg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="goldbar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6D57A"/><stop offset="0.5" stop-color="#E2B04A"/><stop offset="1" stop-color="#A9771F"/></linearGradient>
  <linearGradient id="glassg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D8ECF4"/><stop offset="1" stop-color="#9DBFCC"/></linearGradient>
  <pattern id="ermine" width="40" height="30" patternUnits="userSpaceOnUse"><rect width="40" height="30" fill="#FBF8F0"/><path d="M18 8l4 0l-2 9z" fill="#1A1A1A"/><circle cx="20" cy="6" r="2.4" fill="#1A1A1A"/></pattern>
  </defs></svg>`;
}

export const velvet = () => `<rect x="-200" y="-200" width="2320" height="2320" fill="url(#velvetg)"/>`;

// 4-point sparkle star
export const star = (x, y, r = 20, cls = 'spark') => `<path class="${cls}" d="M${x} ${f(y - r)}Q${f(x + r * 0.16)} ${f(y - r * 0.16)} ${f(x + r)} ${y}Q${f(x + r * 0.16)} ${f(y + r * 0.16)} ${x} ${f(y + r)}Q${f(x - r * 0.16)} ${f(y + r * 0.16)} ${f(x - r)} ${y}Q${f(x - r * 0.16)} ${f(y - r * 0.16)} ${x} ${f(y - r)}z" fill="#FFFFFF"/>`;
export function sparkles(x, y, R, n = 8, seed = 2, cls = 'sparks') {
  const r = L.rng(seed); let o = '';
  for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, d = R * (0.5 + r() * 0.6); o += g(`sp sp${i % 4}`, star(f(x + Math.cos(a) * d), f(y + Math.sin(a) * d), f(8 + r() * 22), 'st')); }
  return g(cls, o);
}
// rotating light rays behind a gem
export function rays(x, y, R, n = 16, cls = 'rays') {
  let o = '';
  for (let i = 0; i < n; i++) { const a0 = (i / n) * Math.PI * 2, a1 = a0 + Math.PI / n * 0.55; o += `<path d="M${x} ${y}L${f(x + Math.cos(a0) * R)} ${f(y + Math.sin(a0) * R)}L${f(x + Math.cos(a1) * R)} ${f(y + Math.sin(a1) * R)}z" fill="url(#raysg)" opacity="${i % 2 ? 0.5 : 0.9}"/>`; }
  return g(cls, `<circle cx="${x}" cy="${y}" r="${f(R * 0.55)}" fill="url(#halo)"/>${o}`);
}

// faceted diamond. cut: 'oval' (modern Koh-i-Noor, 105.6 ct) | 'mughal' (old rough, egg-like, 186 ct)
let shineId = 0;
export function diamond(x, y, s = 1, o = {}) {
  const k = s, cut = o.cut || 'oval', id = `dclip${++shineId}`;
  let body = '', outline = '';
  if (cut === 'oval') {
    const rx = 120 * k, ry = 90 * k, N = 16, pts = [];
    for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2; pts.push([x + Math.cos(a) * rx, y + Math.sin(a) * ry]); }
    const tab = pts.map(([px, py]) => [x + (px - x) * 0.45, y + (py - y) * 0.45]);
    outline = `M${pts.map((p) => p.map(f).join(' ')).join('L')}Z`;
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N;
      body += `<path d="M${f(pts[i][0])} ${f(pts[i][1])}L${f(pts[j][0])} ${f(pts[j][1])}L${f(tab[j][0])} ${f(tab[j][1])}L${f(tab[i][0])} ${f(tab[i][1])}z" fill="${i % 2 ? 'url(#icef)' : 'url(#iced)'}" stroke="#5A86A8" stroke-width="${f(1.6 * k)}"/>`;
    }
    body += `<path d="M${tab.map((p) => p.map(f).join(' ')).join('L')}Z" fill="#F4FBFF" stroke="#5A86A8" stroke-width="${f(1.6 * k)}"/>`;
    for (let i = 0; i < N; i += 2) body += `<path d="M${x} ${y}L${f(tab[i][0])} ${f(tab[i][1])}" stroke="#9CC4E0" stroke-width="${f(1.2 * k)}"/>`;
  } else {
    // rough, dome-like old Mughal cut: irregular polygon with large flat facets
    const raw = [[-110, -10], [-80, -78], [-10, -100], [70, -84], [118, -20], [104, 52], [40, 92], [-50, 90], [-104, 46]];
    const pts = raw.map(([a, b]) => [x + a * k, y + b * k]);
    outline = `M${pts.map((p) => p.map(f).join(' ')).join('L')}Z`;
    const c = [x - 8 * k, y - 6 * k];
    for (let i = 0; i < pts.length; i++) { const j = (i + 1) % pts.length; body += `<path d="M${f(pts[i][0])} ${f(pts[i][1])}L${f(pts[j][0])} ${f(pts[j][1])}L${f(c[0])} ${f(c[1])}z" fill="${['#D9E7EE', '#B9CFDA', '#E8F0F3', '#A8C0CC'][i % 4]}" stroke="#6F8A98" stroke-width="${f(2 * k)}"/>`; }
  }
  const shine = o.shine === false ? '' : `<clipPath id="${id}"><path d="${outline}"/></clipPath><g clip-path="url(#${id})"><rect class="shine" x="${f(x - 420 * k)}" y="${f(y - 160 * k)}" width="${f(110 * k)}" height="${f(320 * k)}" fill="url(#shineg)" transform="rotate(20 ${x} ${y})"/></g>`;
  return g(o.cls || 'diamond', `${o.rays === false ? '' : rays(x, y, (o.rayR || 300) * k, 18, 'rays')}<path d="${outline}" fill="none" stroke="${P.ink}" stroke-width="${f(7 * k)}" stroke-linejoin="round"/>${body}${shine}<path d="${outline}" fill="none" stroke="#2E4C66" stroke-width="${f(3 * k)}" stroke-linejoin="round"/>${o.sparks === false ? '' : sparkles(x, y, 150 * k, 7, o.seed || 3)}`);
}

const gem = (x, y, r, c) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}" stroke="${P.ink}" stroke-width="2"/><circle cx="${f(x - r * 0.3)}" cy="${f(y - r * 0.3)}" r="${f(r * 0.3)}" fill="#fff" opacity="0.7"/>`;

// Takht-e-Taus: golden canopy throne, peacock on top holding the diamond (slot at top)
export function peacockThrone(x, base, s = 1, o = {}) {
  const k = s; let pillars = '', tail = '', jewels = '';
  for (const dx of [-300, -110, 110, 300]) pillars += `<rect x="${f(x + dx * k - 16 * k)}" y="${f(base - 560 * k)}" width="${f(32 * k)}" height="${f(420 * k)}" fill="url(#goldbar)" ${S}/>${gem(x + dx * k, base - 470 * k, 10 * k, J.emerald)}${gem(x + dx * k, base - 380 * k, 10 * k, J.ruby)}${gem(x + dx * k, base - 290 * k, 10 * k, J.pearl)}`;
  for (let i = 0; i < 11; i++) {
    const a = Math.PI * (0.1 + 0.8 * i / 10), ex = x + Math.cos(a) * 230 * k, ey = base - 640 * k - Math.sin(a) * 190 * k;
    tail += `<path d="M${x} ${f(base - 620 * k)}L${f(ex)} ${f(ey)}" stroke="#2E7D6B" stroke-width="${f(14 * k)}" stroke-linecap="round"/><ellipse cx="${f(ex)}" cy="${f(ey)}" rx="${f(26 * k)}" ry="${f(32 * k)}" fill="#1E6A8A" ${Sthin}/><circle cx="${f(ex)}" cy="${f(ey)}" r="${f(12 * k)}" fill="${J.gold}" ${Sthin}/><circle cx="${f(ex)}" cy="${f(ey)}" r="${f(5 * k)}" fill="${J.sapph}"/>`;
  }
  for (let i = 0; i < 14; i++) jewels += gem(x - 340 * k + i * 52 * k, base - 120 * k, 9 * k, [J.ruby, J.emerald, J.pearl, J.sapph][i % 4]);
  const peacock = `<g class="peacock"><path d="M${f(x - 30 * k)} ${f(base - 600 * k)}q${f(30 * k)} ${f(-60 * k)} ${f(60 * k)} 0q${f(-10 * k)} ${f(40 * k)} ${f(-30 * k)} ${f(40 * k)}z" fill="#1E6A8A" ${S}/><path d="M${x} ${f(base - 640 * k)}q${f(-6 * k)} ${f(-50 * k)} ${f(16 * k)} ${f(-70 * k)}" stroke="#1E6A8A" stroke-width="${f(18 * k)}" fill="none" stroke-linecap="round"/><circle cx="${f(x + 18 * k)}" cy="${f(base - 714 * k)}" r="${f(18 * k)}" fill="#1E6A8A" ${Sthin}/><path d="M${f(x + 34 * k)} ${f(base - 716 * k)}l${f(18 * k)} ${f(6 * k)}l${f(-18 * k)} ${f(6 * k)}z" fill="${J.gold}"/>${[-12, 0, 12].map((d) => `<path d="M${f(x + 16 * k)} ${f(base - 730 * k)}l${f(d * k)} ${f(-26 * k)}" stroke="${P.ink}" stroke-width="${f(2.5 * k)}"/><circle cx="${f(x + 16 * k + d * k)}" cy="${f(base - 758 * k)}" r="${f(5 * k)}" fill="${J.gold}"/>`).join('')}</g>`;
  return g(o.cls || 'throne', `${tail}<path d="M${f(x - 360 * k)} ${f(base - 560 * k)}h${f(720 * k)}l${f(-40 * k)} ${f(-60 * k)}h${f(-640 * k)}z" fill="url(#goldbar)" ${S}/>${pillars}
    <rect x="${f(x - 300 * k)}" y="${f(base - 300 * k)}" width="${f(600 * k)}" height="${f(150 * k)}" fill="${J.ruby}" ${S}/><path d="M${f(x - 300 * k)} ${f(base - 300 * k)}q${f(300 * k)} ${f(-120 * k)} ${f(600 * k)} 0" fill="${J.ruby}" ${S}/>
    <rect x="${f(x - 380 * k)}" y="${f(base - 160 * k)}" width="${f(760 * k)}" height="${f(90 * k)}" fill="url(#goldbar)" ${S}/>${jewels}<rect x="${f(x - 400 * k)}" y="${f(base - 70 * k)}" width="${f(800 * k)}" height="${f(70 * k)}" fill="${J.gold2}" ${S}/>${peacock}`, shadow);
}

// royal crown; o.koh = show the diamond at the front cross position
export function crown(x, base, s = 1, o = {}) {
  const k = s; let pearls = '', gems = '';
  for (let i = 0; i < 9; i++) gems += gem(x - 200 * k + i * 50 * k, base - 70 * k, (i % 2 ? 9 : 13) * k, i % 2 ? J.sapph : J.ruby);
  for (const side of [-1, 1]) for (let i = 1; i < 9; i++) { const t = i / 9, px = x + side * (220 * k) * (1 - t), py = base - 140 * k - Math.sin(t * Math.PI * 0.95) * 230 * k; pearls += `<circle cx="${f(px)}" cy="${f(py)}" r="${f(9 * k)}" fill="${J.pearl}" stroke="${P.ink}" stroke-width="1.5"/>`; }
  const arch = (side) => `<path d="M${f(x + side * 220 * k)} ${f(base - 140 * k)}Q${f(x + side * 160 * k)} ${f(base - 420 * k)} ${x} ${f(base - 360 * k)}" stroke="url(#goldbar)" stroke-width="${f(26 * k)}" fill="none"/><path d="M${f(x + side * 220 * k)} ${f(base - 140 * k)}Q${f(x + side * 160 * k)} ${f(base - 420 * k)} ${x} ${f(base - 360 * k)}" stroke="${P.ink}" stroke-width="${f(3 * k)}" fill="none"/>`;
  const front = o.koh ? diamond(x, base - 230 * k, 0.42 * k, { rays: o.rays ?? true, rayR: 260, seed: 5, cls: 'diamond kd' }) : `<path d="M${x} ${f(base - 280 * k)}l${f(40 * k)} ${f(50 * k)}l${f(-40 * k)} ${f(50 * k)}l${f(-40 * k)} ${f(-50 * k)}z" fill="url(#goldbar)" ${S}/>`;
  return g(o.cls || 'crown', `<path d="M${f(x - 210 * k)} ${f(base - 140 * k)}Q${x} ${f(base - 480 * k)} ${f(x + 210 * k)} ${f(base - 140 * k)}z" fill="${o.cap || '#6A1A3A'}" ${S}/>${arch(-1)}${arch(1)}${pearls}
    <circle cx="${x}" cy="${f(base - 380 * k)}" r="${f(26 * k)}" fill="url(#goldbar)" ${S}/><path d="M${f(x - 10 * k)} ${f(base - 470 * k)}h${f(20 * k)}v${f(25 * k)}h${f(25 * k)}v${f(20 * k)}h${f(-25 * k)}v${f(30 * k)}h${f(-20 * k)}v${f(-30 * k)}h${f(-25 * k)}v${f(-20 * k)}h${f(25 * k)}z" fill="url(#goldbar)" ${S}/>
    <rect x="${f(x - 230 * k)}" y="${f(base - 140 * k)}" width="${f(460 * k)}" height="${f(110 * k)}" rx="${f(10 * k)}" fill="url(#goldbar)" ${S}/>${gems}<rect x="${f(x - 240 * k)}" y="${f(base - 40 * k)}" width="${f(480 * k)}" height="${f(54 * k)}" rx="${f(26 * k)}" fill="url(#ermine)" ${S}/>${front}`, shadow);
}

// arm band (bazuband) with the diamond and two smaller stones
export function armband(x, y, s = 1, cls = 'armband') {
  const k = s;
  return g(cls, `<path d="M${f(x - 260 * k)} ${f(y + 40 * k)}q${f(260 * k)} ${f(-80 * k)} ${f(520 * k)} 0v${f(50 * k)}q${f(-260 * k)} ${f(-80 * k)} ${f(-520 * k)} 0z" fill="url(#goldbar)" ${S}/>${gem(x - 170 * k, y + 32 * k, 26 * k, J.pearl)}${gem(x + 170 * k, y + 32 * k, 26 * k, J.pearl)}<path d="M${f(x - 260 * k)} ${f(y + 70 * k)}q${f(-40 * k)} ${f(40 * k)} ${f(-10 * k)} ${f(90 * k)}M${f(x + 260 * k)} ${f(y + 70 * k)}q${f(40 * k)} ${f(40 * k)} ${f(10 * k)} ${f(90 * k)}" stroke="${J.ruby}" stroke-width="${f(10 * k)}" fill="none"/><ellipse cx="${x}" cy="${f(y)}" rx="${f(120 * k)}" ry="${f(100 * k)}" fill="url(#goldbar)" ${S}/>${diamond(x, y, 0.78 * k, { cut: 'oval', rays: false, seed: 9 })}`, shadow);
}

// ---------- portraits (bust-style figures, bigger and more detailed than L.person) ----------
function bust(x, y, s, o) {
  const k = s, skin = o.skin || '#C48E62';
  const robe = `<path d="M${f(x - 150 * k)} ${y}q${f(10 * k)} ${f(-170 * k)} ${f(150 * k)} ${f(-190 * k)}q${f(140 * k)} ${f(20 * k)} ${f(150 * k)} ${f(190 * k)}z" fill="${o.robe || J.velvet2}" ${S}/>${o.trim ? `<path d="M${x} ${f(y - 188 * k)}V${y}" stroke="${o.trim}" stroke-width="${f(14 * k)}"/>` : ''}${o.necklace ? Array.from({ length: 9 }, (_, i) => `<circle cx="${f(x - 64 * k + i * 16 * k)}" cy="${f(y - 168 * k + Math.sin(i / 8 * Math.PI) * 50 * k)}" r="${f(6 * k)}" fill="${J.pearl}" stroke="${P.ink}" stroke-width="1.2"/>`).join('') : ''}`;
  const neck = `<rect x="${f(x - 22 * k)}" y="${f(y - 220 * k)}" width="${f(44 * k)}" height="${f(40 * k)}" fill="${skin}" ${Sthin}/>`;
  const head = `<ellipse cx="${x}" cy="${f(y - 270 * k)}" rx="${f(52 * k)}" ry="${f(62 * k)}" fill="${skin}" ${S}/><circle cx="${f(x + 22 * k)}" cy="${f(y - 280 * k)}" r="${f(5 * k)}" fill="${P.ink}"/><path d="M${f(x + 46 * k)} ${f(y - 270 * k)}l${f(12 * k)} ${f(14 * k)}l${f(-12 * k)} ${f(4 * k)}" fill="${skin}" stroke="${P.ink}" stroke-width="${f(2.5 * k)}"/>`;
  const beard = o.beard ? `<path d="M${f(x - 50 * k)} ${f(y - 262 * k)}q${f(4 * k)} ${f(o.longBeard ? 110 : 70) * k} ${f(56 * k)} ${f((o.longBeard ? 110 : 66) * k)}q${f(46 * k)} ${f(-14 * k)} ${f(46 * k)} ${f((o.longBeard ? -96 : -60) * k)}q${f(-20 * k)} ${f(12 * k)} ${f(-50 * k)} ${f(10 * k)}z" fill="${o.beard}" ${Sthin}/>` : '';
  const halo = o.halo ? `<circle class="halo" cx="${x}" cy="${f(y - 280 * k)}" r="${f(110 * k)}" fill="url(#halo)"/><circle cx="${x}" cy="${f(y - 280 * k)}" r="${f(96 * k)}" fill="none" stroke="${J.gold}" stroke-width="${f(4 * k)}"/>` : '';
  return `${halo}${robe}${neck}${head}${beard}${o.hat || ''}`;
}
const turbanHat = (x, y, k, c, kalgi = true) => `<path d="M${f(x - 60 * k)} ${f(y - 300 * k)}q${f(-6 * k)} ${f(-70 * k)} ${f(60 * k)} ${f(-76 * k)}q${f(66 * k)} ${f(6 * k)} ${f(60 * k)} ${f(76 * k)}z" fill="${c}" ${S}/><path d="M${f(x - 54 * k)} ${f(y - 326 * k)}q${f(54 * k)} ${f(-26 * k)} ${f(108 * k)} 0M${f(x - 46 * k)} ${f(y - 350 * k)}q${f(46 * k)} ${f(-20 * k)} ${f(92 * k)} 0" stroke="${P.ink}" stroke-width="${f(2 * k)}" fill="none" opacity="0.5"/>${kalgi ? `<path d="M${f(x + 10 * k)} ${f(y - 360 * k)}q${f(30 * k)} ${f(-60 * k)} ${f(-6 * k)} ${f(-110 * k)}" stroke="${J.pearl}" stroke-width="${f(10 * k)}" fill="none" stroke-linecap="round"/>${gem(x + 10 * k, y - 350 * k, 12 * k, J.ruby)}` : ''}`;
export const shahJahan = (x, y, s = 1, cls = 'pt shahjahan') => g(cls, bust(x, y, s, { halo: true, robe: '#E8D6A8', trim: J.gold, beard: '#2B1D14', necklace: true, skin: '#D9A877', hat: turbanHat(x, y, s, J.pearl) }), shadow);
export const rangila = (x, y, s = 1, cls = 'pt rangila') => g(cls, bust(x, y, s, { robe: '#E79AB0', trim: J.gold, beard: '#2B1D14', necklace: true, skin: '#D9A877', hat: turbanHat(x, y, s, '#F2C14E') }), shadow);
export const nadir = (x, y, s = 1, cls = 'pt nadir') => g(cls, bust(x, y, s, { robe: '#8A2A2A', trim: '#E2B04A', beard: '#1A120C', skin: '#C9946A', hat: `<path d="M${f(x - 56 * s)} ${f(y - 300 * s)}l${f(10 * s)} ${f(-150 * s)}h${f(92 * s)}l${f(10 * s)} ${f(150 * s)}z" fill="#C2263A" ${S}/><rect x="${f(x - 62 * s)}" y="${f(y - 312 * s)}" width="${f(124 * s)}" height="${f(26 * s)}" fill="#F4EEE2" ${Sthin}/>${gem(x, y - 380 * s, 14 * s, J.gold)}<path d="M${x} ${f(y - 450 * s)}q${f(20 * s)} ${f(-40 * s)} ${f(-4 * s)} ${f(-80 * s)}" stroke="#1A120C" stroke-width="${f(8 * s)}" fill="none"/>` }), shadow);
export const afghanKing = (x, y, s = 1, cls = 'pt afghan') => g(cls, bust(x, y, s, { robe: '#3E5A3A', trim: J.gold, beard: '#2B1D14', longBeard: true, skin: '#D2A074', hat: turbanHat(x, y, s, '#D8D0BE', false) }), shadow);
export const ranjit = (x, y, s = 1, cls = 'pt ranjit') => g(cls, bust(x, y, s, { robe: '#F2E6C8', trim: '#E2B04A', beard: '#E9E3D6', longBeard: true, necklace: true, skin: '#C48E62', hat: turbanHat(x, y, s, '#F4EEE2') }), shadow);
export const duleep = (x, y, s = 1, cls = 'pt duleep') => g(cls, bust(x, y, s, { robe: '#2F5DA8', trim: J.gold, necklace: true, skin: '#C48E62', hat: turbanHat(x, y, s, '#F2C14E') }), shadow);
export const victoria = (x, y, s = 1, cls = 'pt victoria') => g(cls, bust(x, y, s, { robe: '#1E1A22', trim: '#4A3E60', necklace: true, skin: '#F0CFB4', hat: `<path d="M${f(x - 56 * s)} ${f(y - 300 * s)}q${f(-10 * s)} ${f(-50 * s)} ${f(56 * s)} ${f(-66 * s)}q${f(66 * s)} ${f(16 * s)} ${f(56 * s)} ${f(66 * s)}" fill="#3A2A1E"/><path d="M${f(x - 30 * s)} ${f(y - 352 * s)}l${f(8 * s)} ${f(-24 * s)}l${f(10 * s)} ${f(14 * s)}l${f(12 * s)} ${f(-22 * s)}l${f(12 * s)} ${f(22 * s)}l${f(10 * s)} ${f(-14 * s)}l${f(8 * s)} ${f(24 * s)}z" fill="${J.gold}" ${Sthin}/>` }), shadow);
export const albert = (x, y, s = 1, cls = 'pt albert') => g(cls, bust(x, y, s, { robe: '#1E2A3A', trim: '#C2263A', beard: null, skin: '#F0CFB4', hat: `<path d="M${f(x - 54 * s)} ${f(y - 300 * s)}q${f(0)} ${f(-50 * s)} ${f(54 * s)} ${f(-50 * s)}q${f(50 * s)} 0 ${f(54 * s)} ${f(40 * s)}" fill="#3A2A1E"/><path d="M${f(x - 30 * s)} ${f(y - 246 * s)}q${f(30 * s)} ${f(12 * s)} ${f(60 * s)} 0" stroke="#3A2A1E" stroke-width="${f(10 * s)}" fill="none"/>` }), shadow);

// ---------- places ----------
export function crystalPalace(x, base, s = 1, cls = 'crystal') {
  const k = s, w = 1200 * k, h = 280 * k, x0 = x - w / 2; let grid = '';
  for (let i = 0; i <= 24; i++) grid += `<line x1="${f(x0 + i * w / 24)}" y1="${f(base - h)}" x2="${f(x0 + i * w / 24)}" y2="${base}" stroke="#5E7C88" stroke-width="2"/>`;
  for (let j = 1; j < 4; j++) grid += `<line x1="${f(x0)}" y1="${f(base - j * h / 4)}" x2="${f(x0 + w)}" y2="${f(base - j * h / 4)}" stroke="#5E7C88" stroke-width="2"/>`;
  let arc = ''; for (let i = 0; i <= 12; i++) { const a = Math.PI * i / 12; arc += `<line x1="${x}" y1="${f(base - h)}" x2="${f(x - Math.cos(a) * 220 * k)}" y2="${f(base - h - Math.sin(a) * 220 * k)}" stroke="#5E7C88" stroke-width="2"/>`; }
  return g(cls, `<rect x="${f(x0)}" y="${f(base - h)}" width="${f(w)}" height="${f(h)}" fill="url(#glassg)" ${S}/>${grid}<path d="M${f(x - 220 * k)} ${f(base - h)}a${f(220 * k)} ${f(220 * k)} 0 0 1 ${f(440 * k)} 0z" fill="url(#glassg)" ${S}/>${arc}<path d="M${f(x - 220 * k)} ${f(base - h)}a${f(220 * k)} ${f(220 * k)} 0 0 1 ${f(440 * k)} 0" fill="none" ${S}/>${[-1, 1].map((d) => `<path d="M${f(x + d * 520 * k)} ${f(base - h)}l0 ${f(-40 * k)}" stroke="${P.ink}" stroke-width="3"/><path d="M${f(x + d * 520 * k)} ${f(base - h - 40 * k)}h${f(40 * k)}v${f(22 * k)}h${f(-40 * k)}z" fill="${J.ruby}"/>`).join('')}`, shadow);
}
export function towerLondon(x, base, s = 1, cls = 'tower') {
  const k = s, w = 420 * k, h = 360 * k, x0 = x - w / 2; let cren = '', win = '';
  for (let i = 0; i < 10; i++) cren += `<rect x="${f(x0 + i * w / 10 + 4)}" y="${f(base - h - 26 * k)}" width="${f(w / 10 - 14)}" height="${f(26 * k)}" fill="#D8CDB6" ${Sthin}/>`;
  for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) win += `<path d="M${f(x0 + 60 * k + i * 90 * k)} ${f(base - 120 * k - r * 120 * k)}v${f(-40 * k)}q${f(14 * k)} ${f(-20 * k)} ${f(28 * k)} 0v${f(40 * k)}z" fill="${P.ink2}"/>`;
  const tur = (cx, round) => `<rect x="${f(cx - 36 * k)}" y="${f(base - h - 90 * k)}" width="${f(72 * k)}" height="${f(90 * k)}" fill="#D8CDB6" ${Sthin}/><path d="M${f(cx - 42 * k)} ${f(base - h - 90 * k)}q${f(42 * k)} ${f(round ? -80 : -60) * k} ${f(84 * k)} 0z" fill="#5E6E74" ${Sthin}/><path d="M${cx} ${f(base - h - 150 * k)}v${f(-40 * k)}" stroke="${P.ink}" stroke-width="3"/><path d="M${cx} ${f(base - h - 190 * k)}h${f(36 * k)}v${f(22 * k)}h${f(-36 * k)}z" fill="${J.ruby}"/>`;
  return g(cls, `<rect x="${f(x0)}" y="${f(base - h)}" width="${f(w)}" height="${f(h)}" fill="#D8CDB6" ${S}/><rect x="${f(x0)}" y="${f(base - h)}" width="${f(w)}" height="${f(h)}" fill="url(#bricks)" opacity="0.35"/>${cren}${win}${tur(x0 + 20 * k, true)}${tur(x0 + w - 20 * k, false)}<path d="M${f(x - 40 * k)} ${base}v${f(-70 * k)}q${f(40 * k)} ${f(-40 * k)} ${f(80 * k)} 0v${f(70 * k)}z" fill="${P.ink2}"/>`, shadow);
}
export function casket(x, base, s = 1, cls = 'casket') {
  const k = s;
  return g(cls, `<rect x="${f(x - 140 * k)}" y="${f(base - 140 * k)}" width="${f(280 * k)}" height="${f(140 * k)}" rx="${f(10 * k)}" fill="#7A3E17" ${S}/><path d="M${f(x - 140 * k)} ${f(base - 140 * k)}q${f(140 * k)} ${f(-90 * k)} ${f(280 * k)} 0z" fill="#8F4A1C" ${S}/><path d="M${f(x - 140 * k)} ${f(base - 90 * k)}h${f(280 * k)}" stroke="url(#goldbar)" stroke-width="${f(10 * k)}"/><rect x="${f(x - 24 * k)}" y="${f(base - 120 * k)}" width="${f(48 * k)}" height="${f(56 * k)}" rx="6" fill="url(#goldbar)" ${Sthin}/><circle cx="${x}" cy="${f(base - 96 * k)}" r="${f(7 * k)}" fill="${P.ink}"/>`, shadow);
}
export function scaleBal(x, base, s = 1, cls = 'balance') {
  const k = s;
  const pan = (px, lbl, cls2) => g(cls2, `<path d="M${f(px)} ${f(base - 420 * k)}l${f(-70 * k)} ${f(150 * k)}M${f(px)} ${f(base - 420 * k)}l${f(70 * k)} ${f(150 * k)}" stroke="${P.ink2}" stroke-width="3"/><path d="M${f(px - 90 * k)} ${f(base - 270 * k)}q${f(90 * k)} ${f(60 * k)} ${f(180 * k)} 0z" fill="url(#goldbar)" ${S}/>${L.label(px, base - 180 * k, lbl, { font: 'Oswald', weight: 700, size: f(48 * k) })}`);
  return g(cls, `<path d="M${x} ${base}v${f(-460 * k)}" stroke="${P.ink}" stroke-width="${f(14 * k)}"/><path d="M${f(x - 120 * k)} ${base}h${f(240 * k)}" stroke="${P.ink}" stroke-width="${f(18 * k)}"/><g class="beam"><path d="M${f(x - 260 * k)} ${f(base - 420 * k)}H${f(x + 260 * k)}" stroke="${J.gold2}" stroke-width="${f(12 * k)}"/>${pan(x - 260 * k, '186 ct', 'pan pl')}${pan(x + 260 * k, '105.6 ct', 'pan pr')}</g><circle cx="${x}" cy="${f(base - 460 * k)}" r="${f(18 * k)}" fill="url(#goldbar)" ${S}/>`, shadow);
}
export function river(y, cls = 'river') {
  let peb = ''; const r = L.rng(4);
  for (let i = 0; i < 70; i++) peb += `<ellipse cx="${f(-100 + r() * 2120)}" cy="${f(y + 120 + r() * 200)}" rx="${f(8 + r() * 18)}" ry="${f(5 + r() * 10)}" fill="${['#B49A78', '#8A7258', '#C9B48E', '#9DB0B5'][i % 4]}" stroke="${P.ink}" stroke-width="1.5"/>`;
  return g(cls, `<rect x="-200" y="${y}" width="2320" height="110" fill="#6F8792"/>${Array.from({ length: 4 }, (_, i) => `<path class="wave w${i % 3}" d="M-200 ${y + 22 + i * 22}${Array.from({ length: 12 }, () => 'q60 -10 120 0t120 0').join('')}" stroke="#C7D8DE" stroke-width="3" fill="none" opacity="0.6"/>`).join('')}<rect x="-200" y="${y + 110}" width="2320" height="400" fill="#C9B48E"/>${peb}`);
}
export function sieve(x, y, s = 1, cls = 'sieve') {
  const k = s; let mesh = '';
  for (let i = -3; i <= 3; i++) mesh += `<line x1="${f(x + i * 18 * k)}" y1="${f(y - 20 * k)}" x2="${f(x + i * 18 * k)}" y2="${f(y + 20 * k)}" stroke="${P.ink2}" stroke-width="1.5"/>`;
  return g(cls, `<ellipse cx="${x}" cy="${y}" rx="${f(80 * k)}" ry="${f(24 * k)}" fill="#A8875A" ${S}/>${mesh}`);
}
export function vajra(x, y, s = 1, cls = 'vajra') {
  const k = s;
  const prong = (d) => `<path d="M${x} ${f(y + d * 40 * k)}q${f(-60 * k)} ${f(d * 60 * k)} 0 ${f(d * 160 * k)}q${f(60 * k)} ${f(-d * 100 * k)} 0 ${f(-d * 160 * k)}z" fill="url(#goldbar)" ${S}/><path d="M${x} ${f(y + d * 40 * k)}V${f(y + d * 200 * k)}" stroke="${P.ink}" stroke-width="${f(4 * k)}"/>`;
  return g(cls, `${prong(-1)}${prong(1)}<rect x="${f(x - 30 * k)}" y="${f(y - 40 * k)}" width="${f(60 * k)}" height="${f(80 * k)}" rx="${f(14 * k)}" fill="url(#goldbar)" ${S}/>`, shadow);
}
export function lightning(x, y, s = 1, cls = 'bolt') {
  const k = s;
  return `<path class="${cls}" d="M${x} ${y}l${f(-60 * k)} ${f(180 * k)}h${f(50 * k)}l${f(-50 * k)} ${f(200 * k)}l${f(130 * k)} ${f(-240 * k)}h${f(-56 * k)}l${f(50 * k)} ${f(-140 * k)}z" fill="#FFF3B0" stroke="${P.ink}" stroke-width="3" opacity="0"/>`;
}
export function rain(cls = 'rainfx') {
  let o = ''; const r = L.rng(5);
  for (let i = 0; i < 120; i++) { const x = -100 + r() * 2200, y = -100 + r() * 1300; o += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x - 18)}" y2="${f(y + 60)}" stroke="#BFD6E2" stroke-width="2" opacity="0.6"/>`; }
  return g(cls, o);
}

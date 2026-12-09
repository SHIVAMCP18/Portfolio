// Outback kit (Great Emu War 1932) — emus, wheat fields, fences, Lewis guns, truck, newspaper.
import { g, rng } from './inkamber.mjs';
const f = (n) => Math.round(n * 10) / 10;
const INK = '#1E1612';
const SK = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const SK3 = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;

export function obDefs() {
  return `
  <linearGradient id="obground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C8844A"/><stop offset="1" stop-color="#9A5A2E"/></linearGradient>
  <linearGradient id="obwheat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2D27A"/><stop offset="1" stop-color="#D8A84A"/></linearGradient>
  <linearGradient id="obsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A9AD8"/><stop offset="0.7" stop-color="#A8D4EE"/><stop offset="1" stop-color="#F6E2C0"/></linearGradient>
  <linearGradient id="obemu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6A5442"/><stop offset="1" stop-color="#4A3A2C"/></linearGradient>`;
}

export function sky(o = {}) {
  return `<rect x="-200" y="-200" width="2320" height="2400" fill="url(#obsky)"/><circle cx="${o.sunX || 1600}" cy="${o.sunY || 180}" r="220" fill="url(#tsun)" opacity="0.8"/><circle cx="${o.sunX || 1600}" cy="${o.sunY || 180}" r="62" fill="#FFF6D0"/>`;
}

// red-dirt ground with scrub bushes
export function ground(y, o = {}) {
  const r = rng(o.seed || 5); let b = '';
  for (let i = 0; i < 10; i++) { const x = r() * 1920, yy = y + 20 + r() * 300; b += `<ellipse cx="${f(x)}" cy="${f(yy)}" rx="${f(40 + r() * 30)}" ry="${f(20 + r() * 10)}" fill="#7A8A4A" ${SK3} opacity="0.9"/>`; }
  return `<path d="M-200 ${y}q500 -40 1000 0t1300 0V1500H-200z" fill="#B87A4A" opacity="0.6"/><rect x="-200" y="${y}" width="2320" height="${1500 - y}" fill="url(#obground)"/>${o.bush === false ? '' : b}`;
}

// field of wheat from y; damaged: flattened gaps
export function wheat(y, o = {}) {
  const r = rng(o.seed || 9); let s = '';
  const x0 = o.x0 ?? -40, x1 = o.x1 ?? 1960;
  for (let x = x0; x < x1; x += 26) {
    const dmg = o.damaged && r() < 0.45, h = dmg ? 20 + r() * 20 : 90 + r() * 40, lean = dmg ? 60 : r() * 10 - 5;
    s += `<g class="wst"><path d="M${f(x)} ${y + 120}l${f(lean)} ${f(-h)}" stroke="#C8962E" stroke-width="5"/>${dmg ? '' : `<ellipse cx="${f(x + lean)}" cy="${f(y + 120 - h)}" rx="7" ry="18" fill="url(#obwheat)" stroke="#8A6A2A" stroke-width="2"/>`}</g>`;
  }
  return g(o.cls || 'wheat', `<rect x="${x0 - 20}" y="${y + 100}" width="${x1 - x0 + 40}" height="${1500 - y}" fill="#B88A3A"/>${s}`);
}

// emu side view, faces right; flip to face left. legs in .legs for run cycle
export function emu(x, y, s = 1, o = {}) {
  const fl = o.flip ? -1 : 1, c = o.color || 'url(#obemu)';
  const eye = o.angry ? `<path d="M150 -372l18 6" stroke="${INK}" stroke-width="4"/>` : '';
  return g(o.cls || 'emu', `<g transform="translate(${x} ${y}) scale(${s * fl} ${s})"><g class="legs"><path class="lg1" d="M-10 -170l-20 80l10 90h-30" stroke="#8A7A5A" stroke-width="12" fill="none" stroke-linecap="round"/><path class="lg2" d="M20 -170l20 80l-10 90h30" stroke="#8A7A5A" stroke-width="12" fill="none" stroke-linecap="round"/></g><path d="M-120 -230q-30 -60 40 -110q80 -40 150 0q50 30 40 90q-20 70 -120 70q-80 0 -110 -50z" fill="${c}" ${SK}/><path d="M-80 -260q20 20 0 40M-40 -270q20 20 0 50M0 -270q20 20 0 50M40 -264q16 18 0 44" stroke="#2A2018" stroke-width="4" fill="none"/><path d="M90 -320q30 -40 40 -100q4 -24 26 -26" stroke="${c === 'url(#obemu)' ? '#5A7A9A' : c}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M90 -320q30 -40 40 -100q4 -24 26 -26" stroke="${INK}" stroke-width="28" fill="none" stroke-linecap="round" opacity="0.25"/><ellipse cx="156" cy="-450" rx="30" ry="22" fill="#4A3A2C" ${SK3}/><path d="M182 -452l36 8l-36 8z" fill="#2A2018" ${SK3}/><circle cx="160" cy="-456" r="7" fill="#E8742A"/><circle cx="161" cy="-457" r="3" fill="${INK}"/>${eye}${o.leader ? `<path d="M130 -480l20 -30l10 26l16 -28l6 30" fill="#1A1410" ${SK3}/>` : ''}</g>`);
}

export function flock(x0, x1, y, n, s = 0.5, o = {}) {
  const r = rng(o.seed || 3); let out = '';
  for (let i = 0; i < n; i++) out += emu(f(x0 + r() * (x1 - x0)), f(y + r() * (o.spread ?? 120)), s * (0.8 + r() * 0.4), { flip: o.flip ?? r() < 0.5, cls: `emu e${i % 4}` });
  return g(o.cls || 'flock', out);
}

// post-and-wire fence; broken leaves a gap
export function fence(y, o = {}) {
  let p = '';
  for (let x = o.x0 ?? -40; x < (o.x1 ?? 1960); x += 160) p += `<rect x="${x - 8}" y="${y - 120}" width="16" height="130" fill="#7A5A3A" ${SK3}/>`;
  const wire = o.broken ? `<path d="M-40 ${y - 100}H800q20 40 0 70M1100 ${y - 60}q-20 -30 10 -40H1960M-40 ${y - 60}H760M1140 ${y - 100}H1960" stroke="#5A5A5A" stroke-width="4" fill="none"/>` : `<path d="M-40 ${y - 100}H1960M-40 ${y - 60}H1960M-40 ${y - 20}H1960" stroke="#5A5A5A" stroke-width="4"/>`;
  return g(o.cls || 'fence', p + wire);
}

// Lewis gun on tripod; .muzzle flash group
export function lewisGun(x, y, s = 1, o = {}) {
  const fl = o.flip ? -1 : 1;
  return g(o.cls || 'lgun', `<g transform="translate(${x} ${y}) scale(${s * fl} ${s})"><path d="M0 -110l-80 110M0 -110l60 110M0 -110l-10 110" stroke="#3A3A3A" stroke-width="10" stroke-linecap="round"/><rect x="-120" y="-150" width="260" height="40" rx="10" fill="#4A4E44" ${SK}/><rect x="140" y="-140" width="90" height="16" fill="#2A2A2A" ${SK3}/><ellipse cx="-10" cy="-176" rx="70" ry="14" fill="#2A2A2A" ${SK3}/><path d="M-120 -130l-60 30v30l70 -30z" fill="#6A4A2A" ${SK3}/><g class="muzzle"><path d="M232 -132l60 -30l-20 30l40 4l-40 10l20 30z" fill="#FFC83A" stroke="#E8742A" stroke-width="3"/></g></g>`);
}

export function truck(x, y, s = 1, o = {}) {
  return g(o.cls || 'truck', `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-260" y="-150" width="320" height="100" fill="#6A7A4A" ${SK}/><path d="M60 -150h90l60 60v40h-150z" fill="#5A6A3A" ${SK}/><rect x="80" y="-136" width="60" height="44" fill="#A8D4EE" ${SK3}/><circle class="wh" cx="-170" cy="-40" r="44" fill="#2A2A2A" ${SK}/><circle class="wh" cx="140" cy="-40" r="44" fill="#2A2A2A" ${SK}/><circle cx="-170" cy="-40" r="14" fill="#8A8A8A"/><circle cx="140" cy="-40" r="14" fill="#8A8A8A"/>${o.gun ? `<g transform="translate(-100 -150) scale(0.6)"><rect x="-120" y="-60" width="260" height="40" rx="10" fill="#4A4E44" ${SK}/><rect x="140" y="-50" width="90" height="16" fill="#2A2A2A" ${SK3}/><path d="M0 -20v20" stroke="#3A3A3A" stroke-width="10"/></g>` : ''}</g>`);
}

export function dust(x, y, w = 300, cls = 'dustb') {
  return g(cls, [0, 1, 2, 3, 4].map((i) => `<circle cx="${x - i * w / 5}" cy="${y - (i % 2) * 20}" r="${40 + i * 10}" fill="#D8B48A" opacity="${0.6 - i * 0.1}"/>`).join(''));
}

// newspaper with headline (Latin text: Oswald)
export function newspaper(x, y, head, s = 1, cls = 'paper') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s}) rotate(-4)"><rect x="-260" y="-180" width="520" height="360" fill="#F2ECDC" ${SK}/><text x="0" y="-130" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="34" fill="${INK}">THE DAILY NEWS · 1932</text><path d="M-240 -112h480" stroke="${INK}" stroke-width="4"/><text x="0" y="-50" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="56" fill="${INK}">${head}</text>${[0, 1, 2, 3, 4].map((i) => `<path d="M-230 ${10 + i * 30}h210M20 ${10 + i * 30}h210" stroke="#8A8070" stroke-width="6"/>`).join('')}</g>`);
}

export function bullet(x, y, s = 1, cls = 'bul') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-12" y="-30" width="24" height="44" fill="#C8963A" ${SK3}/><path d="M-12 -30q12 -30 24 0z" fill="#B0703A" ${SK3}/></g>`);
}

export function rabbit(x, y, s = 1, cls = 'rabbit') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-40" rx="50" ry="36" fill="#A89A8A" ${SK3}/><circle cx="44" cy="-70" r="24" fill="#A89A8A" ${SK3}/><path d="M40 -90q-10 -50 4 -60q10 20 4 60zM54 -90q4 -50 18 -56q4 24 -10 58z" fill="#A89A8A" ${SK3}/><circle cx="52" cy="-74" r="4" fill="${INK}"/></g>`);
}

export function medal(x, y, s = 1, cls = 'medal') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 -140l30 60l30 -60z" fill="#2A6AB0" ${SK3}/><circle cx="0" cy="-40" r="50" fill="#E2B04A" ${SK}/><path d="M0 -70l9 20h21l-17 13l7 21l-20 -12l-20 12l7 -21l-17 -13h21z" fill="#C8963A"/></g>`);
}

// mini map of Australia blob with WA region marker
export function ausMap(cx, cy, s = 1, cls = 'aus') {
  return g(cls, `<g transform="translate(${cx} ${cy}) scale(${s})"><path d="M-300 -40q-10 -120 80 -150q60 -60 140 -40q30 -60 90 -30q40 -60 90 10q60 30 80 100q60 60 40 150q-20 80 -100 110q-60 30 -120 0q-40 50 -80 0q-60 -20 -100 10q-80 10 -110 -50q-40 -60 -10 -110z" fill="#E8C88A" ${SK}/><path d="M-110 -200v380" stroke="${INK}" stroke-width="3" stroke-dasharray="10 8"/><circle class="campion" cx="-210" cy="20" r="16" fill="#C2263A" stroke="#FFF" stroke-width="4"/></g>`);
}

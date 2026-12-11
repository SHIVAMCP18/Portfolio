// "HD painted" look test: same characters, painterly depth, light, texture, crowds.
import * as T from '../../lib/toon.mjs';
import * as O from '../../lib/outback.mjs';
import fs from 'node:fs';
const K = T.T, W = 1920, H = 1080, INK = '#1E1612';
let sd = 11; const r = () => (sd = (sd * 9301 + 49297) % 233280) / 233280;
const sol = (x, y, s, o) => T.guy(x, y, s, { outfit: 'khaki', hair: 'cap', capColor: '#6A6A3A', skin: K.skin[o.sk ?? 0], hairColor: K.hair[1], mustache: o.mus, face: o.face, pose: o.pose, dir: o.dir || 1 });
const shadow = (x, y, rx) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * 0.16}" fill="#3A2210" opacity="0.35" filter="url(#b6)"/>`;
const hill = (y, amp, col, seed) => { sd = seed; let d = `M-50 ${H}L-50 ${y}`; for (let x = -50; x <= W + 100; x += 120) d += `Q${x + 60} ${y - amp * r()} ${x + 120} ${y - amp * 0.4 * r()}`; return `<path d="${d}L${W + 100} ${H}Z" fill="${col}"/>`; };
const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#cloudf)"><ellipse cx="0" cy="0" rx="160" ry="60" fill="#FFF1DA"/><ellipse cx="-90" cy="10" rx="100" ry="45" fill="#FBE3C6"/><ellipse cx="80" cy="-25" rx="110" ry="65" fill="#FFF6E6"/><ellipse cx="10" cy="30" rx="200" ry="35" fill="#F2C9A6"/></g>`;
let grass = ''; sd = 5; for (let i = 0; i < 260; i++) { const x = r() * W, y = 760 + Math.pow(r(), 0.7) * 320, h = 8 + (y - 760) / 10 * (0.6 + r()); grass += `<path d="M${x} ${y}l${-4 - r() * 6} ${-h}M${x} ${y}l1 ${-h * 1.2}M${x} ${y}l${5 + r() * 6} ${-h * 0.9}" stroke="${['#8A7A3A', '#A08A44', '#6E6A32'][i % 3]}" stroke-width="${1.5 + (y - 760) / 120}" stroke-linecap="round"/>`; }
let rocks = ''; sd = 9; for (let i = 0; i < 14; i++) { const x = r() * W, y = 800 + r() * 260, s = 10 + (y - 780) / 9; rocks += `<ellipse cx="${x}" cy="${y}" rx="${s}" ry="${s * 0.55}" fill="#8A6A4A" stroke="${INK}" stroke-width="2.5"/><ellipse cx="${x - s * 0.2}" cy="${y - s * 0.2}" rx="${s * 0.5}" ry="${s * 0.22}" fill="#B89A72"/>`; }
const dust = (x, y, s) => `<g opacity="0.75" filter="url(#b4)">${[0, 1, 2, 3].map((i) => `<circle cx="${x + i * 40 * s}" cy="${y - (i % 2) * 18 * s}" r="${(36 + i * 8) * s}" fill="#D8B88A"/>`).join('')}</g>`;
const svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs>${T.toonDefs()}${O.obDefs()}
<linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E6E9E"/><stop offset="0.45" stop-color="#9DB8C8"/><stop offset="0.75" stop-color="#F2C894"/><stop offset="1" stop-color="#F6A868"/></linearGradient>
<radialGradient id="hsun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFF8E0"/><stop offset="0.15" stop-color="#FFE3A0" stop-opacity="0.95"/><stop offset="1" stop-color="#FFB060" stop-opacity="0"/></radialGradient>
<linearGradient id="hground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C8955A"/><stop offset="1" stop-color="#8A5A2E"/></linearGradient>
<linearGradient id="hwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2C894"/><stop offset="0.3" stop-color="#7AA6C0"/><stop offset="1" stop-color="#3E6E8E"/></linearGradient>
<linearGradient id="hlight" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC878" stop-opacity="0.35"/><stop offset="0.6" stop-color="#FFC878" stop-opacity="0"/></linearGradient>
<radialGradient id="hvig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1A0E06" stop-opacity="0.6"/></radialGradient>
<filter id="b2"><feGaussianBlur stdDeviation="2"/></filter><filter id="b4"><feGaussianBlur stdDeviation="4"/></filter><filter id="b6"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="cloudf" x="-30%" y="-50%" width="160%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
<filter id="paper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 0.25 0 0 0 0 0.18 0 0 0 0 0.1 0 0 0 0.16 0"/></filter>
<filter id="blot" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="4" seed="8"/><feColorMatrix values="0 0 0 0 0.35 0 0 0 0 0.2 0 0 0 0 0.08 0 0 0 0.35 -0.08"/></filter>
<clipPath id="gclip"><rect x="0" y="740" width="${W}" height="340"/></clipPath></defs>
<rect width="${W}" height="${H}" fill="url(#hsky)"/><circle cx="1480" cy="560" r="420" fill="url(#hsun)"/><circle cx="1480" cy="560" r="70" fill="#FFF6D8"/>
${cloud(300, 180, 1.2)}${cloud(900, 120, 0.8)}${cloud(1700, 230, 1)}${cloud(1250, 330, 0.6)}
<g filter="url(#b2)">${hill(700, 120, '#B7A6A8', 21)}</g>${hill(735, 80, '#A88A74', 33)}
<rect x="0" y="740" width="${W}" height="340" fill="url(#hground)"/><rect x="0" y="740" width="${W}" height="340" filter="url(#blot)" clip-path="url(#gclip)"/>
<ellipse cx="1180" cy="790" rx="420" ry="46" fill="url(#hwater)" stroke="${INK}" stroke-width="4"/><path d="M900 790h120M1100 800h160M1300 785h120" stroke="#FFF" stroke-width="3" opacity="0.6"/><ellipse cx="1480" cy="786" rx="60" ry="8" fill="#FFF3C8" opacity="0.8"/>
<g filter="url(#b2)" opacity="0.9">${O.flock(1000, 1900, 760, 18, 0.26, { seed: 7, flip: true, spread: 120 })}</g>
${O.flock(900, 1900, 830, 10, 0.42, { seed: 3, flip: true, spread: 160 })}
${dust(1250, 900, 1.3)}${dust(1600, 940, 1.6)}
${rocks}
${grass}
${shadow(1450, 1060, 140)}${O.emu(1450, 1060, 1.15, { flip: true, angry: true, leader: true })}${shadow(1720, 1040, 110)}${O.emu(1720, 1040, 0.95, { flip: true })}
${shadow(260, 1062, 110)}${sol(260, 1060, 0.62, { face: 'shout', pose: 'point', mus: true })}
${shadow(560, 1070, 150)}<g>${O.lewisGun(560, 1040, 1)}</g>${sol(470, 1075, 0.58, { face: 'scream', pose: 'hold', sk: 1 })}
${shadow(800, 1066, 100)}${sol(800, 1064, 0.56, { face: 'scared', pose: 'head', sk: 2, dir: -1 })}
<rect width="${W}" height="${H}" fill="url(#hlight)" style="mix-blend-mode:screen"/>
<rect width="${W}" height="${H}" filter="url(#paper)"/><rect width="${W}" height="${H}" fill="url(#hvig)"/></svg>`;
fs.writeFileSync(new URL('./hd.html', import.meta.url), `<!doctype html><html><body style="margin:0">${svg}</body></html>`);

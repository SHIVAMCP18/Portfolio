// ClipSter Builder channel art: YouTube banner 2560x1440 (safe area 1546x423 centred), IG profile pic, watermark.
import * as T from '../lib/toon.mjs';
import * as G from '../lib/taiga.mjs';
import * as U from '../lib/luna.mjs';
import * as O from '../lib/outback.mjs';
import fs from 'node:fs';
const INK = '#1E1612', W = 2560, H = 1440;
const A = '../kohinoor/build/assets';
const rays = (cx, cy, n, R) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, b = a + Math.PI / n * 0.6; return `<path d="M${cx} ${cy}L${cx + Math.cos(a) * R} ${cy + Math.sin(a) * R}L${cx + Math.cos(b) * R} ${cy + Math.sin(b) * R}z" fill="#FFE9A8" opacity="0.07"/>`; }).join('');
let stars = ''; let s = 7; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
for (let i = 0; i < 140; i++) stars += `<circle cx="${r() * W}" cy="${r() * H}" r="${1 + r() * 2.5}" fill="#FFF6DA" opacity="${0.2 + r() * 0.5}"/>`;
const pyramid = (x, y, k) => `<path d="M${x - 150 * k} ${y}l${150 * k} ${-170 * k}l${150 * k} ${170 * k}z" fill="#E8B85A" stroke="${INK}" stroke-width="7"/><path d="M${x} ${y - 170 * k}l${150 * k} ${170 * k}h${-90 * k}z" fill="#B8862A" stroke="${INK}" stroke-width="5"/>`;
const crown = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-70 0l-10 -80l45 40l35 -70l35 70l45 -40l-10 80z" fill="#E8C25A" stroke="${INK}" stroke-width="7"/><circle cx="0" cy="-30" r="12" fill="#C2263A" stroke="${INK}" stroke-width="4"/></g>`;
const q = (x, y, sz, rot) => `<text x="${x}" y="${y}" transform="rotate(${rot} ${x} ${y})" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${sz}" fill="#C2263A" stroke="${INK}" stroke-width="6" paint-order="stroke" opacity="0.9">?</text>`;
// decorations live mostly outside the 1546x423 safe band (y 508-931, x 507-2053) so desktop/TV get the full scene
const deco = `${U.moonBall(2330, 230, 120)}${G.asteroid(260, 260, 70)}${pyramid(300, 1330, 1.3)}<g transform="translate(2250 1330) scale(0.9)">${T.caravel(0, 0, 1)}</g>
  ${crown(1280, 330)}<g transform="translate(1900 360) scale(0.55)">${O.emu(0, 0, 1, { flip: true })}</g>${q(720, 380, 150, -12)}${q(2380, 900, 120, 10)}${q(160, 860, 110, -8)}`;
const svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="position:absolute;inset:0"><defs>${T.toonDefs()}${G.taigaDefs()}${U.lunaDefs()}${O.obDefs()}<radialGradient id="bg" cx="0.5" cy="0.5" r="0.7"><stop offset="0" stop-color="#24496E"/><stop offset="1" stop-color="#0A1828"/></radialGradient></defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>${rays(1280, 720, 40, 1600)}${stars}${deco}
<rect x="0" y="560" width="${W}" height="320" fill="#0A1828" opacity="0.55"/><path d="M0 560H${W}M0 880H${W}" stroke="#E8C25A" stroke-width="6"/></svg>`;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Oswald';src:url(${A}/oswald-latin-700-normal.woff2);font-weight:700}
@font-face{font-family:'Oswald';src:url(${A}/oswald-latin-500-normal.woff2);font-weight:500}
html,body{margin:0}#c{position:relative;width:${W}px;height:${H}px;overflow:hidden}
.logo{position:absolute;left:530px;top:530px;width:380px;height:380px;filter:drop-shadow(10px 14px 0 rgba(0,0,0,.45))}
.t{position:absolute;left:950px;top:572px;font:700 128px/1 Oswald;color:#FFF6DA;letter-spacing:3px;text-shadow:-6px -6px 0 #0A0E20,6px -6px 0 #0A0E20,-6px 6px 0 #0A0E20,6px 6px 0 #0A0E20,12px 14px 0 #0A0E20}
.t span{color:#E8C25A}
.tag{position:absolute;left:956px;top:728px;font:500 48px/1 Oswald;color:#FFF6DA;letter-spacing:1px}
.tag b{color:#E8C25A;font-weight:700}
.so{position:absolute;left:956px;top:806px;display:flex;gap:30px;font:500 40px/1 Oswald;color:#FFF6DA}
.so div{display:flex;align-items:center;gap:12px}
.ic{width:46px;height:46px;border-radius:12px;display:grid;place-items:center}
.pill{position:absolute;right:540px;top:600px;transform:rotate(4deg);background:#C2263A;color:#fff;font:700 44px/1.1 Oswald;padding:14px 28px;border:6px solid #0A0E20;box-shadow:8px 10px 0 rgba(0,0,0,.45);text-align:center}
</style></head><body><div id="c">${svg}<img class="logo" src="logo-A.png">
<div class="t">CLIPSTER <span>BUILDER</span></div>
<div class="tag">History · Mysteries · Science — <b>animated, in Hindi</b></div>
<div class="so"><div><span class="ic" style="background:#FF0000"><svg width="28" height="28" viewBox="0 0 28 28"><path d="M10 7l12 7-12 7z" fill="#fff"/></svg></span>@ClipSter_Builder</div>
<div><span class="ic" style="background:linear-gradient(45deg,#F9CE34,#EE2A7B,#6228D7)"><svg width="30" height="30" viewBox="0 0 30 30"><rect x="4" y="4" width="22" height="22" rx="7" fill="none" stroke="#fff" stroke-width="3"/><circle cx="15" cy="15" r="5.5" fill="none" stroke="#fff" stroke-width="3"/><circle cx="22" cy="8" r="1.8" fill="#fff"/></svg></span>@clipster_builder</div></div>

</div></body></html>`;
fs.writeFileSync(new URL('./banner.html', import.meta.url), html);

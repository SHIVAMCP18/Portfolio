import * as L from '../../lib/inkamber.mjs';
import * as G from '../../lib/taiga.mjs';
import fs from 'node:fs';
const vertical = process.argv[2] === 'v';
const [W, H0] = vertical ? [1080, 1920] : [1920, 1080];
const sky = `<linearGradient id="thsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A1630"/><stop offset="0.55" stop-color="#B8402A"/><stop offset="1" stop-color="#FFB050"/></linearGradient>`;
const art = vertical
  ? `<rect width="1080" height="1920" fill="url(#thsky)"/>${G.flash(560, 1140, 760)}${G.fireball(700, 1060, 52, -42, 1100)}<g transform="translate(-420 520)">${G.flattened(720, 980, { seed: 3, n: 80 })}${G.pole(900, 760, 260)}${G.pole(980, 760, 240)}${G.pole(1060, 770, 270)}</g>`
  : `<rect width="1920" height="1080" fill="url(#thsky)"/>${G.flash(1400, 560, 760)}${G.fireball(1440, 470, 58, -32, 1100)}${G.flattened(760, 1400, { seed: 3, n: 80 })}${G.pole(1340, 800, 260)}${G.pole(1430, 800, 240)}${G.pole(1520, 810, 270)}`;
const svg = `${L.defs()}<svg viewBox="0 0 ${W} ${H0}" width="${W}" height="${H0}" style="position:absolute;inset:0"><defs>${G.taigaDefs()}${sky}</defs>${art}</svg>`;
const A = '../../kohinoor/build/assets';
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Oswald';src:url(${A}/oswald-latin-700-normal.woff2);font-weight:700}
html,body{margin:0}#c{position:relative;width:${W}px;height:${H0}px;overflow:hidden;background:#000}
.o{text-shadow:-6px -6px 0 #120A10,6px -6px 0 #120A10,-6px 6px 0 #120A10,6px 6px 0 #120A10,0 7px 0 #120A10,7px 0 0 #120A10,16px 18px 0 #120A10}
.t{position:absolute;${vertical ? 'left:0;right:0;text-align:center;top:340px;font:700 118px/1' : 'left:60px;top:50px;font:700 180px/0.95'} 'Oswald';letter-spacing:2px;color:#FFF6DA}
.t span{color:#FFB43A}
.b{position:absolute;${vertical ? 'left:50%;top:820px;transform:translateX(-50%) rotate(-3deg)' : 'left:70px;top:510px;transform:rotate(-3deg)'};white-space:nowrap;background:#C8202A;color:#FFF;font:700 ${vertical ? 62 : 88}px 'Oswald';padding:6px 40px;border:8px solid #120A10;box-shadow:12px 14px 0 rgba(0,0,0,.5)}
.s{position:absolute;left:74px;top:690px;font:700 58px 'Oswald';color:#FFF6DA;background:rgba(18,10,16,.85);padding:4px 26px;border-radius:10px;border:4px solid #F0D27A}
.v{position:absolute;inset:0;background:url(${A}/vignette.png) 0 0/100% 100%}
</style></head><body><div id="c">${svg}<div class="v"></div><div class="t o">TUNGUSKA<br><span>WHAT EXPLODED?</span></div><div class="b">80 MILLION TREES FLATTENED</div>${vertical ? '' : '<div class="s">SIBERIA · 30 JUNE 1908</div>'}</div></body></html>`;
fs.writeFileSync(new URL(vertical ? '../../tunguska-short/thumbnail/thumb.html' : './thumb.html', import.meta.url), html);

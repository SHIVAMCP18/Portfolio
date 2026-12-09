import * as L from '../../lib/inkamber.mjs';
import * as T from '../../lib/toon.mjs';
import * as D from '../../lib/thar.mjs';
import fs from 'node:fs';
const vertical = process.argv[2] === 'v';
const [W, H0] = vertical ? [1080, 1920] : [1920, 1080];
const art = vertical
  ? `${D.sky('night', { seed: 4, moonX: 780, moonY: 1000 })}<g transform="translate(-420 620)">${D.dunes(760, { seed: 3, night: true })}${D.village(800, { seed: 5, ruin: true, night: true, x0: 300, x1: 1700 })}${D.temple(960, 780, 0.9, { ruin: true, night: true })}</g>${D.ghost(300, 1500, 1.3)}`
  : `${D.sky('night', { seed: 4, moonX: 1500, moonY: 260 })}${D.dunes(760, { seed: 3, night: true })}${D.village(800, { seed: 5, ruin: true, night: true, x0: 900 })}${D.temple(1400, 780, 0.9, { ruin: true, night: true })}${D.ghost(1700, 820, 1.3)}`;
const svg = `${L.defs()}<svg viewBox="0 0 ${W} ${H0}" width="${W}" height="${H0}" style="position:absolute;inset:0"><defs>${T.toonDefs()}${D.tharDefs()}</defs>${art}</svg>`;
const A = '../../kohinoor/build/assets';
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Oswald';src:url(${A}/oswald-latin-700-normal.woff2);font-weight:700}
html,body{margin:0}#c{position:relative;width:${W}px;height:${H0}px;overflow:hidden;background:#000}
.o{text-shadow:-6px -6px 0 #0A0E20,6px -6px 0 #0A0E20,-6px 6px 0 #0A0E20,6px 6px 0 #0A0E20,0 7px 0 #0A0E20,7px 0 0 #0A0E20,16px 18px 0 #0A0E20}
.t{position:absolute;${vertical ? 'left:0;right:0;text-align:center;top:330px;font:700 132px/1' : 'left:60px;top:50px;font:700 180px/0.95'} 'Oswald';letter-spacing:2px;color:#FFF6DA}
.t span{color:#F0B040}
.b{position:absolute;${vertical ? 'left:50%;top:680px;transform:translateX(-50%) rotate(-3deg)' : 'left:70px;top:510px;transform:rotate(-3deg)'};white-space:nowrap;background:#C2263A;color:#FFF;font:700 ${vertical ? 60 : 88}px 'Oswald';padding:6px 40px;border:8px solid #0A0E20;box-shadow:12px 14px 0 rgba(0,0,0,.5)}
.s{position:absolute;left:74px;top:690px;font:700 58px 'Oswald';color:#FFF6DA;background:rgba(10,14,32,.85);padding:4px 26px;border-radius:10px;border:4px solid #F0D27A}
.v{position:absolute;inset:0;background:url(${A}/vignette.png) 0 0/100% 100%}
</style></head><body><div id="c">${svg}<div class="v"></div><div class="t o">KULDHARA<br><span>GHOST VILLAGE</span></div><div class="b">EMPTY FOR 200 YEARS. WHY?</div>${vertical ? '' : '<div class="s">RAJASTHAN · THE REAL STORY</div>'}</div></body></html>`;
fs.writeFileSync(new URL(vertical ? '../../kuldhara-short/thumbnail/thumb.html' : './thumb.html', import.meta.url), html);

import * as L from '../../lib/inkamber.mjs';
import * as T from '../../lib/toon.mjs';
import fs from 'node:fs';
const vertical = process.argv[2] === 'v';
const [W, H] = vertical ? [1080, 1920] : [1920, 1080];
const art = vertical
  ? `${T.sky('storm')}${T.lightningBolt(820, -40, 1.3).replace('opacity="0"', '')}${T.sea(980, 'storm', { bottom: 1900 })}${T.portal(540, 1200, 300)}<g transform="rotate(-18 540 1170)">${T.tanker(540, 1170, 0.55)}</g>${T.guy(250, 1900, 1.05, { outfit: 'pilot', hair: 'pilot', face: 'scream', pose: 'cheeks' })}${T.rainfall('r', 200, 5, 2300)}`
  : `${T.sky('storm')}${T.lightningBolt(1180, -40, 1.3).replace('opacity="0"', '')}${T.sea(560, 'storm')}${T.portal(1320, 700, 330)}<g transform="rotate(-18 1320 660)">${T.tanker(1320, 660, 0.65)}</g>${T.avenger(1560, 200, 0.6).replace('class="plane"', 'class="plane" transform="rotate(20 1560 200)"')}${T.guy(1720, 1260, 1.15, { outfit: 'pilot', hair: 'pilot', face: 'scream', pose: 'cheeks' })}${T.rainfall()}`;
const svg = `${L.defs()}<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="position:absolute;inset:0"><defs>${T.toonDefs()}</defs>${art}</svg>`;
const A = '../../kohinoor/build/assets';
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Oswald';src:url(${A}/oswald-latin-700-normal.woff2);font-weight:700}
html,body{margin:0}#c{position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#000}
.o{text-shadow:-6px -6px 0 #0A101C,6px -6px 0 #0A101C,-6px 6px 0 #0A101C,6px 6px 0 #0A101C,0 7px 0 #0A101C,7px 0 0 #0A101C,16px 18px 0 #0A101C}
.t{position:absolute;${vertical ? 'left:0;right:0;text-align:center;top:320px;font:700 185px/0.95' : 'left:60px;top:50px;font:700 190px/0.95'} 'Oswald';letter-spacing:2px;color:#FFF6DA}
.t span{color:#F0D27A}
.b{position:absolute;${vertical ? 'left:50%;top:740px;transform:translateX(-50%) rotate(-3deg)' : 'left:70px;top:510px;transform:rotate(-3deg)'};white-space:nowrap;background:#C2263A;color:#FFF;font:700 ${vertical ? 110 : 104}px 'Oswald';padding:6px 44px;border:8px solid #0A101C;box-shadow:12px 14px 0 rgba(0,0,0,.5)}
.v{position:absolute;inset:0;background:url(${A}/vignette.png) 0 0/100% 100%}
</style></head><body><div id="c">${svg}<div class="v"></div><div class="t o">BERMUDA<br><span>TRIANGLE</span></div><div class="b">REAL OR MYTH?</div></div></body></html>`;
fs.writeFileSync(new URL(vertical ? '../../bermuda-short/thumbnail/thumb.html' : './thumb.html', import.meta.url), html);

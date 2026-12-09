import * as L from '../../lib/inkamber.mjs';
import * as T from '../../lib/toon.mjs';
import * as U from '../../lib/luna.mjs';
import fs from 'node:fs';
const vertical = process.argv[2] === 'v';
const [W, H0] = vertical ? [1080, 1920] : [1920, 1080];
const art = vertical
  ? `${U.blackSky(4, 260, 1900)}${U.earth(860, 200, 110)}<g transform="translate(-420 360)">${U.ground(760, { seed: 7, craters: 7 })}</g><circle cx="460" cy="1060" r="330" fill="url(#lglowB)" opacity="0.35"/>${U.vikram(500, 1330, 1.55, { flame: true, flameLen: 120 })}${U.pragyan(870, 1480, 0.65)}${U.dust(500, 1420, 700)}`
  : `${U.blackSky(4, 220)}${U.earth(1720, 170, 100)}${U.ground(760, { seed: 7, craters: 7 })}<circle cx="1380" cy="560" r="360" fill="url(#lglowB)" opacity="0.35"/>${U.vikram(1380, 830, 1.5, { flame: true, flameLen: 120 })}${U.pragyan(1790, 980, 0.7)}${U.dust(1380, 920, 700)}`;
const svg = `${L.defs()}<svg viewBox="0 0 ${W} ${H0}" width="${W}" height="${H0}" style="position:absolute;inset:0"><defs>${T.toonDefs()}${U.lunaDefs()}</defs>${art}</svg>`;
const A = '../../kohinoor/build/assets';
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Oswald';src:url(${A}/oswald-latin-700-normal.woff2);font-weight:700}
html,body{margin:0}#c{position:relative;width:${W}px;height:${H0}px;overflow:hidden;background:#000}
.o{text-shadow:-6px -6px 0 #0A101C,6px -6px 0 #0A101C,-6px 6px 0 #0A101C,6px 6px 0 #0A101C,0 7px 0 #0A101C,7px 0 0 #0A101C,16px 18px 0 #0A101C}
.t{position:absolute;${vertical ? 'left:0;right:0;text-align:center;top:330px;font:700 170px/0.95' : 'left:60px;top:50px;font:700 180px/0.95'} 'Oswald';letter-spacing:2px;color:#FFF6DA}
.t span{color:#FF9933}
.b{position:absolute;${vertical ? 'left:50%;top:700px;transform:translateX(-50%) rotate(-3deg)' : 'left:70px;top:510px;transform:rotate(-3deg)'};white-space:nowrap;background:#138808;color:#FFF;font:700 ${vertical ? 84 : 92}px 'Oswald';padding:6px 40px;border:8px solid #0A101C;box-shadow:12px 14px 0 rgba(0,0,0,.5)}
.s{position:absolute;left:74px;top:690px;font:700 58px 'Oswald';color:#FFF6DA;background:rgba(10,16,28,.85);padding:4px 26px;border-radius:10px;border:4px solid #F0D27A}
.v{position:absolute;inset:0;background:url(${A}/vignette.png) 0 0/100% 100%}
</style></head><body><div id="c">${svg}<div class="v"></div><div class="t o">INDIA ON<br><span>THE MOON</span></div><div class="b">FIRST AT THE SOUTH POLE</div>${vertical ? '' : '<div class="s">CHANDRAYAAN-3 · FULL STORY</div>'}</div></body></html>`;
fs.writeFileSync(new URL(vertical ? '../../chandrayaan-short/thumbnail/thumb.html' : './thumb.html', import.meta.url), html);

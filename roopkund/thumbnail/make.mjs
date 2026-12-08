import * as L from '../../lib/inkamber.mjs';
import * as T from '../../lib/toon.mjs';
import * as H from '../../lib/himalaya.mjs';
import fs from 'node:fs';
const vertical = process.argv[2] === 'v';
const [W, H0] = vertical ? [1080, 1920] : [1920, 1080];
const art = vertical
  ? `<rect width="1080" height="1920" fill="#3A2E5C"/><g transform="translate(-420 380)">${T.sky('dusk', { seed: 1, horizon: 600 })}${H.range(620, 'dusk', { seed: 5, trishul: [1300, 0.8] })}</g><rect x="0" y="1100" width="1080" height="900" fill="url(#hsnow)"/>${H.ground(1100, 'snow', { seed: 2 }).replace(/<g/, '<g transform="translate(-420 0)"')}${H.lake(540, 1330, 440, 130, { bones: 26, seed: 8 })}<circle cx="540" cy="1050" r="260" fill="url(#hglow)"/>${H.skull(540, 1150, 1.8, { crack: true })}${T.guy(870, 1500, 0.8, { outfit: 'parka', hair: 'beanie', face: 'scream', pose: 'cheeks', skin: T.T.skin[2] })}${H.snowfall()}`
  : `${T.sky('dusk', { seed: 1, horizon: 600 })}${H.range(620, 'dusk', { seed: 5, trishul: [1500, 0.8] })}${H.ground(720, 'snow', { seed: 2 })}${H.lake(1250, 900, 560, 150, { bones: 30, seed: 8 })}<circle cx="1300" cy="470" r="330" fill="url(#hglow)"/>${H.skull(1300, 620, 2.6, { crack: true })}${T.guy(1730, 1250, 1.1, { outfit: 'parka', hair: 'beanie', face: 'scream', pose: 'cheeks', skin: T.T.skin[2] })}${H.snowfall()}`;
const svg = `${L.defs()}<svg viewBox="0 0 ${W} ${H0}" width="${W}" height="${H0}" style="position:absolute;inset:0"><defs>${T.toonDefs()}${H.himDefs()}</defs>${art}</svg>`;
const A = '../../kohinoor/build/assets';
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Oswald';src:url(${A}/oswald-latin-700-normal.woff2);font-weight:700}
html,body{margin:0}#c{position:relative;width:${W}px;height:${H0}px;overflow:hidden;background:#000}
.o{text-shadow:-6px -6px 0 #0A101C,6px -6px 0 #0A101C,-6px 6px 0 #0A101C,6px 6px 0 #0A101C,0 7px 0 #0A101C,7px 0 0 #0A101C,16px 18px 0 #0A101C}
.t{position:absolute;${vertical ? 'left:0;right:0;text-align:center;top:320px;font:700 175px/0.95' : 'left:60px;top:50px;font:700 190px/0.95'} 'Oswald';letter-spacing:2px;color:#FFF6DA}
.t span{color:#F0D27A}
.b{position:absolute;${vertical ? 'left:50%;top:700px;transform:translateX(-50%) rotate(-3deg)' : 'left:70px;top:510px;transform:rotate(-3deg)'};white-space:nowrap;background:#C2263A;color:#FFF;font:700 ${vertical ? 96 : 104}px 'Oswald';padding:6px 44px;border:8px solid #0A101C;box-shadow:12px 14px 0 rgba(0,0,0,.5)}
.s{position:absolute;${vertical ? 'left:0;right:0;text-align:center;top:1420px;font:700 64px' : 'left:74px;top:690px;font:700 62px'} 'Oswald';color:#FFF6DA;${vertical ? '' : 'display:inline-block;background:rgba(10,16,28,.85);padding:4px 26px;border-radius:10px;border:4px solid #F0D27A'}}
.v{position:absolute;inset:0;background:url(${A}/vignette.png) 0 0/100% 100%}
</style></head><body><div id="c">${svg}<div class="v"></div><div class="t o">SKELETON<br><span>LAKE</span></div><div class="b">WHO WERE THEY?</div>${vertical ? '' : '<div class="s">HUNDREDS OF SKELETONS · 5,000 M UP</div>'}</div></body></html>`;
fs.writeFileSync(new URL(vertical ? '../../roopkund-short/thumbnail/thumb.html' : './thumb.html', import.meta.url), html);

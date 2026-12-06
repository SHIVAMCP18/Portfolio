import * as L from '../../lib/inkamber.mjs';
import * as J from '../../lib/jewels.mjs';
import fs from 'node:fs';
const svg = `${L.defs()}<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0"><defs>${J.jewelDefs()}</defs>${J.velvet()}
<rect x="-10" y="-10" width="1100" height="1940" fill="#7A0F1E" opacity="0.35"/>${J.diamond(540, 960, 2.0, { seed: 3, rayR: 900 })}
${J.lightning(170, 560, 1.3).replace('opacity="0"', 'opacity="0.95"')}${J.lightning(940, 520, 1.1).replace('opacity="0"', 'opacity="0.95"')}</svg>`;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Baloo 2';src:url(../../kohinoor/build/assets/baloo-2-devanagari-800-normal.woff2);font-weight:800}@font-face{font-family:'Oswald';src:url(../../kohinoor/build/assets/oswald-latin-700-normal.woff2);font-weight:700}
html,body{margin:0}#c{position:relative;width:1080px;height:1920px;overflow:hidden;background:#000}
.o{text-shadow:-6px -6px 0 #120D0A,6px -6px 0 #120D0A,-6px 6px 0 #120D0A,6px 6px 0 #120D0A,0 7px 0 #120D0A,7px 0 0 #120D0A,16px 18px 0 #120D0A}
.t{position:absolute;left:0;right:0;top:300px;text-align:center;font:700 200px/1.1 'Oswald';color:#FFF6DA}
.b{position:absolute;left:50%;top:1330px;transform:translateX(-50%) rotate(-3deg);white-space:nowrap;background:#A23B2A;color:#F7F1E3;font:700 120px 'Oswald';padding:0 46px;border:8px solid #120D0A;box-shadow:12px 14px 0 rgba(0,0,0,.5)}
.v{position:absolute;inset:0;background:url(../../kohinoor/build/assets/vignette.png) 0 0/100% 100%}
</style></head><body><div id="c">${svg}<div class="v"></div><div class="t o">KOH-I-NOOR</div><div class="b">CURSED DIAMOND?</div></div></body></html>`;
fs.writeFileSync(new URL('./thumb.html', import.meta.url), html);

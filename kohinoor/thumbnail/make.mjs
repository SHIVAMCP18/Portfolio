import * as L from '../../lib/inkamber.mjs';
import * as J from '../../lib/jewels.mjs';
import fs from 'node:fs';
const svg = `${L.defs()}<svg viewBox="0 0 1920 1080" width="1920" height="1080" style="position:absolute;inset:0"><defs>${J.jewelDefs()}</defs>${J.velvet()}
<rect x="-10" y="-10" width="1940" height="1100" fill="#7A0F1E" opacity="0.35"/>${J.diamond(1380, 520, 2.3, { seed: 3, rayR: 900 })}${J.lightning(1830, 40, 1.4).replace('opacity="0"', 'opacity="0.95"')}</svg>`;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Baloo 2';src:url(../build/assets/baloo-2-devanagari-800-normal.woff2);font-weight:800}@font-face{font-family:'Oswald';src:url(../build/assets/oswald-latin-700-normal.woff2);font-weight:700}
html,body{margin:0}#c{position:relative;width:1920px;height:1080px;overflow:hidden;background:#000}
.o{text-shadow:-6px -6px 0 #120D0A,6px -6px 0 #120D0A,-6px 6px 0 #120D0A,6px 6px 0 #120D0A,0 7px 0 #120D0A,7px 0 0 #120D0A,16px 18px 0 #120D0A}
.t{position:absolute;left:60px;top:70px;font:800 250px/1.1 'Baloo 2';color:#FFF6DA}
.b{position:absolute;left:80px;top:470px;background:#A23B2A;color:#F7F1E3;font:800 100px 'Baloo 2';padding:0 40px;border:7px solid #120D0A;box-shadow:12px 14px 0 rgba(0,0,0,.5);transform:rotate(-3deg)}
.s{position:absolute;left:80px;bottom:90px;font:800 96px/1.05 'Baloo 2';color:#F0C860}
.v{position:absolute;inset:0;background:url(../build/assets/vignette.png) 0 0/100% 100%}
</style></head><body><div id="c">${svg}<div class="v"></div><div class="t o">कोहिनूर</div><div class="b">शापित हीरा?</div><div class="s o"><span style="font-family:Oswald">400</span> साल की पूरी कहानी</div></div></body></html>`;
fs.writeFileSync(new URL('./thumb.html', import.meta.url), html);

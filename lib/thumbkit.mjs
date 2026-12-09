// shared thumbnail wrapper: art svg + big English title + badge
import fs from 'node:fs';
export function write(file, { W, H, vertical, defs, art, t1, t2, badge, sub, accent = '#F0B040', badgeBg = '#C2263A' }) {
  const A = new URL('../kohinoor/build/assets', import.meta.url).pathname;
  const svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="position:absolute;inset:0"><defs>${defs}</defs>${art}</svg>`;
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Oswald';src:url(${A}/oswald-latin-700-normal.woff2);font-weight:700}
html,body{margin:0}#c{position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#000}
.o{text-shadow:-6px -6px 0 #0A0E20,6px -6px 0 #0A0E20,-6px 6px 0 #0A0E20,6px 6px 0 #0A0E20,0 7px 0 #0A0E20,7px 0 0 #0A0E20,16px 18px 0 #0A0E20}
.t{position:absolute;${vertical ? 'left:0;right:0;text-align:center;top:330px;font:700 128px/1' : 'left:60px;top:50px;font:700 170px/0.95'} 'Oswald';letter-spacing:2px;color:#FFF6DA}
.t span{color:${accent}}
.b{position:absolute;${vertical ? 'left:50%;top:640px;transform:translateX(-50%) rotate(-3deg)' : 'left:70px;top:500px;transform:rotate(-3deg)'};white-space:nowrap;background:${badgeBg};color:#FFF;font:700 ${vertical ? 58 : 84}px 'Oswald';padding:6px 40px;border:8px solid #0A0E20;box-shadow:12px 14px 0 rgba(0,0,0,.5)}
.s{position:absolute;left:74px;top:680px;font:700 56px 'Oswald';color:#FFF6DA;background:rgba(10,14,32,.85);padding:4px 26px;border-radius:10px;border:4px solid #F0D27A}
.v{position:absolute;inset:0;background:url(${A}/vignette.png) 0 0/100% 100%}
</style></head><body><div id="c">${svg}<div class="v"></div><div class="t o">${t1}<br><span>${t2}</span></div><div class="b">${badge}</div>${vertical || !sub ? '' : `<div class="s">${sub}</div>`}</div></body></html>`;
  fs.writeFileSync(file, html);
}

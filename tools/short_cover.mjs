// Vertical Short cover (1080x1920) from a 16:9 English thumbnail. Text stays in the phone safe zone
// and the middle third (Instagram grid crop).  node tools/short_cover.mjs <thumb.png> "<TOP>" "<BADGE>" <out.jpg>
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module'; const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const [img, top, badge, out] = process.argv.slice(2);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'); const A = path.join(root, 'kohinoor/build/assets');
const html = `<!doctype html><html><head><meta charset="utf-8"><style>@font-face{font-family:'Oswald';src:url(file://${A}/oswald-latin-700-normal.woff2);font-weight:700}
html,body{margin:0}#c{position:relative;width:1080px;height:1920px;overflow:hidden;background:#0A101C}
.bg{position:absolute;inset:-60px;background:url(file://${path.resolve(img)}) center/cover;filter:blur(26px) brightness(.55)}
.im{position:absolute;left:0;top:640px;width:1080px;height:608px;background:url(file://${path.resolve(img)}) center/cover;border-top:8px solid #F0D27A;border-bottom:8px solid #F0D27A;box-shadow:0 0 50px rgba(0,0,0,.7)}
.o{text-shadow:-6px -6px 0 #0A101C,6px -6px 0 #0A101C,-6px 6px 0 #0A101C,6px 6px 0 #0A101C,0 8px 0 #0A101C,12px 16px 0 #0A101C}
.t{position:absolute;left:70px;right:70px;top:330px;height:290px;display:flex;align-items:center;justify-content:center;text-align:center;font:700 128px/1.0 'Oswald';color:#FFF6DA}
.b{position:absolute;left:0;right:0;top:1300px;text-align:center}.b span{display:inline-block;background:#C2263A;color:#fff;font:700 76px/1.3 'Oswald';padding:4px 40px;border:8px solid #0A101C;box-shadow:12px 14px 0 rgba(0,0,0,.5);transform:rotate(-3deg)}
</style></head><body><div id="c"><div class="bg"></div><div class="im"></div><div class="t o">${top}</div><div class="b"><span>${badge}</span></div></div></body></html>`;
const tmp = out + '.html'; fs.writeFileSync(tmp, html);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto('file://' + path.resolve(tmp)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
await p.screenshot({ path: out + '.png' }); await b.close();
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', out + '.png', '-q:v', '2', out]); fs.rmSync(tmp); fs.rmSync(out + '.png');

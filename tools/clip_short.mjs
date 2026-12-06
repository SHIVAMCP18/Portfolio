// Cut a vertical Short (1080x1920) from a finished 16:9 video.
// Usage: node tools/clip_short.mjs <short-dir>   (reads <short-dir>/short.json)
// short.json: { src, srt, lang: "hi"|"en", segments: [[start,end],...], title: "line1|line2", cta, out }
// Layout keeps every text/key element inside the phone safe zone (x 90-990, y 300-1480).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const dir = path.resolve(process.argv[2]);
const cfg = JSON.parse(fs.readFileSync(path.join(dir, 'short.json'), 'utf8'));
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const ov = path.join(dir, 'overlay'); fs.rmSync(ov, { recursive: true, force: true }); fs.mkdirSync(ov, { recursive: true });
const A = path.join(root, 'kohinoor/build/assets');
const HI = cfg.lang === 'hi';
const FONT = HI ? `'Baloo 2','Oswald'` : `'Oswald'`;
const TAIL = 1.6, XF = 0.25; // held last frame for the CTA, crossfade between segments

// --- captions: srt -> chunks of <=4 words, remapped onto the Short's timeline
const ts = (s) => { const [h, m, r] = s.split(':'); return +h * 3600 + +m * 60 + parseFloat(r.replace(',', '.')); };
const srt = fs.readFileSync(path.resolve(root, cfg.srt), 'utf8').trim().split(/\n\s*\n/).map((b) => {
  const l = b.split('\n'); const [a, z] = l[1].split(' --> '); return { s: ts(a), e: ts(z), t: l.slice(2).join(' ') };
});
const chunks = []; let off = 0;
cfg.segments.forEach(([s0, s1], i) => {
  for (const c of srt) {
    if (c.e <= s0 || c.s >= s1) continue;
    const words = c.t.split(/\s+/); const groups = [];
    for (let k = 0; k < words.length; k += 4) groups.push(words.slice(k, k + 4).join(' '));
    if (groups.length > 1 && groups.at(-1).split(' ').length === 1) { const last = groups.pop(); groups[groups.length - 1] += ' ' + last; }
    const tot = groups.reduce((a, g) => a + g.length, 0); let t = Math.max(c.s, s0);
    const span = Math.min(c.e, s1) - t;
    for (const g of groups) { const d = span * g.length / tot; chunks.push({ s: off + t - s0, e: off + t - s0 + d, t: g }); t += d; }
  }
  off += s1 - s0 - (i < cfg.segments.length - 1 ? XF : 0);
});
const total = off + TAIL;

// --- overlay PNGs via Chromium (proper Devanagari shaping)
const css = `@font-face{font-family:'Baloo 2';src:url(file://${A}/baloo-2-devanagari-800-normal.woff2);font-weight:800}
@font-face{font-family:'Oswald';src:url(file://${A}/oswald-latin-700-normal.woff2);font-weight:700}
html,body{margin:0;background:transparent}#c{position:relative;width:1080px;height:1920px}
.o{text-shadow:-5px -5px 0 #0A101C,5px -5px 0 #0A101C,-5px 5px 0 #0A101C,5px 5px 0 #0A101C,0 6px 0 #0A101C,0 10px 28px rgba(0,0,0,.75)}`;
const page = (body) => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div id="c">${body}</div></body></html>`;
const [l1, l2] = cfg.title.split('|');
const frame = page(`<div style="position:absolute;left:0;right:0;top:${HI ? 318 : 322}px;text-align:center">
  <div class="o" style="font:${HI ? 800 : 700} ${HI ? 74 : 78}px/1.12 ${FONT};color:#FFF6DA">${l1}</div>
  ${l2 ? `<div style="display:inline-block;margin-top:6px;background:#C2263A;border:6px solid #0A101C;box-shadow:8px 10px 0 rgba(0,0,0,.45);padding:0 30px;font:${HI ? 800 : 700} ${HI ? 56 : 58}px/1.3 ${FONT};color:#fff;transform:rotate(-2deg)">${l2}</div>` : ''}</div>
  <div style="position:absolute;left:-6px;right:-6px;top:${520 - 6}px;height:${748 + 12}px;border-top:6px solid #F0D27A;border-bottom:6px solid #F0D27A;box-shadow:0 0 40px rgba(0,0,0,.6)"></div>`);
const cap = (t) => page(`<div class="o" style="position:absolute;left:120px;right:120px;top:1290px;height:190px;display:flex;align-items:center;justify-content:center;text-align:center;font:${HI ? 800 : 700} ${HI ? 70 : 74}px/1.22 ${FONT};color:#FFF6DA">${t}</div>`);
const cta = page(`<div style="position:absolute;left:0;right:0;top:1300px;text-align:center"><div style="display:inline-block;background:#F0D27A;border:7px solid #0A101C;box-shadow:10px 12px 0 rgba(0,0,0,.5);padding:8px 40px;font:${HI ? 800 : 700} ${HI ? 62 : 64}px/1.25 ${FONT};color:#0A101C">${cfg.cta}</div></div>`);

const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
async function shot(html, file) { fs.writeFileSync(`${ov}/_t.html`, html); await p.goto('file://' + `${ov}/_t.html`, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(80); await p.screenshot({ path: file, omitBackground: true }); }
await shot(frame, `${ov}/frame.png`); await shot(cta, `${ov}/cta.png`); await shot(page(''), `${ov}/blank.png`);
// caption track as a concat list (blank between chunks)
let list = '', t = 0, n = 0;
const ctaAt = total - TAIL - 0.2;
for (const c of chunks) {
  if (c.s >= ctaAt) break;
  if (c.s > t + 0.02) { list += `file 'blank.png'\nduration ${(c.s - t).toFixed(3)}\n`; t = c.s; }
  const f = `c${String(n++).padStart(3, '0')}.png`; await shot(cap(c.t), `${ov}/${f}`);
  const e = Math.min(c.e, ctaAt); list += `file '${f}'\nduration ${(e - t).toFixed(3)}\n`; t = e;
}
list += `file 'blank.png'\nduration ${(total - t).toFixed(3)}\nfile 'blank.png'\n`;
fs.writeFileSync(`${ov}/caps.txt`, list);
await b.close();

// --- ffmpeg
const src = path.resolve(root, cfg.src);
const args = ['-y', '-loglevel', 'error'];
cfg.segments.forEach(([s0, s1]) => args.push('-ss', String(s0), '-t', String(s1 - s0), '-i', src));
const N = cfg.segments.length;
args.push('-f', 'concat', '-safe', '0', '-i', `${ov}/caps.txt`, '-loop', '1', '-i', `${ov}/frame.png`, '-loop', '1', '-i', `${ov}/cta.png`);
let fc = '', v = '[0:v]', a = '[0:a]', acc = cfg.segments[0][1] - cfg.segments[0][0];
for (let i = 1; i < N; i++) {
  const d = cfg.segments[i][1] - cfg.segments[i][0];
  fc += `${v}[${i}:v]xfade=transition=fade:duration=${XF}:offset=${(acc - XF).toFixed(3)}[vx${i}];${a}[${i}:a]acrossfade=d=${XF}[ax${i}];`;
  v = `[vx${i}]`; a = `[ax${i}]`; acc += d - XF;
}
fc += `${v}fps=30,tpad=stop_mode=clone:stop_duration=${TAIL},split[s1][s2];`;
fc += `[s1]scale=-2:1920,crop=1080:1920,gblur=sigma=28,eq=brightness=-0.18:saturation=0.85[bg];`;
fc += `[s2]crop=1560:1080:180:0,scale=1080:748:flags=lanczos[fg];`;
fc += `[bg][fg]overlay=0:520[b1];[b1][${N + 1}:v]overlay=0:0:shortest=1[b2];[b2][${N}:v]overlay=0:0:eof_action=pass[b3];`;
fc += `[b3][${N + 2}:v]overlay=0:0:enable='gte(t,${ctaAt.toFixed(2)})':shortest=1,format=yuv420p[vout];`;
fc += `${a}apad=pad_dur=${TAIL},afade=t=in:d=0.15,afade=t=out:st=${(total - 1.2).toFixed(2)}:d=1.2,loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000[aout]`;
const out = path.join(dir, 'output', cfg.out); fs.mkdirSync(path.dirname(out), { recursive: true });
args.push('-filter_complex', fc, '-map', '[vout]', '-map', '[aout]', '-t', total.toFixed(3), '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-r', '30', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out);
execFileSync('ffmpeg', args, { stdio: 'inherit' });
// captions file for upload
const f2 = (x) => { const h = Math.floor(x / 3600), m = Math.floor(x / 60) % 60, s = x % 60; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${s.toFixed(3).padStart(6, '0').replace('.', ',')}`; };
fs.writeFileSync(path.join(dir, cfg.captions), chunks.map((c, i) => `${i + 1}\n${f2(c.s)} --> ${f2(c.e)}\n${c.t}\n`).join('\n'));
console.log('done', out, total.toFixed(1) + 's', chunks.length, 'captions');

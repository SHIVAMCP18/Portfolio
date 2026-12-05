// बरमूडा ट्रायंगल — vertical Short (1080x1920) with burned-in captions. Uses lib/toon.mjs.
import * as L from '../lib/inkamber.mjs';
import * as T from '../lib/toon.mjs';
import { fonts, css as baseCss, HF, tag, big, txt, C, B } from '../lib/hindi-film.mjs';
const { g } = L;
const K = T.T;
export { fonts };
export const size = [1080, 1920];
export const captions = { words: 4 };
export const title = 'बरमूडा ट्रायंगल — सच या मिथ? (Short)';
export const css = baseCss + `
.cap{position:absolute;left:50px;right:50px;top:1360px;text-align:center;font:800 78px/1.25 ${HF};color:#FFF6DA;opacity:0;z-index:45;
  text-shadow:-5px -5px 0 #0A101C,5px -5px 0 #0A101C,-5px 5px 0 #0A101C,5px 5px 0 #0A101C,0 8px 24px rgba(0,0,0,.7)}
.pill{position:absolute;left:50%;top:70px;transform:translateX(-50%);z-index:44;padding:10px 34px;border-radius:40px;background:rgba(10,16,28,.82);
  border:3px solid #E8C25A;color:#F0D27A;font:800 40px ${HF};white-space:nowrap}`;
export const defs = () => `<svg width="0" height="0" style="position:absolute"><defs>${T.toonDefs()}</defs></svg>`;
const pill = (t) => `<div class="pill">${t}</div>`;
const SEA = (h, mood) => T.sea(h, mood, { bottom: 1900 });
function life(A) { A.loop('.wv0', { x: 0 }, { x: -90 }, 3.2); A.loop('.wv1', { x: 0 }, { x: 110 }, 3.8); A.loop('.wv2', { x: 0 }, { x: -140 }, 4.4); A.loop('.wv3', { x: 0 }, { x: 160 }, 5); A.drift('.clouds', 0, A.dur, { x: 0 }, { x: -160 }); }
function flashes(A, times) { for (const t of times) { A.tween('.flash', t, 0.06, { opacity: 0 }, { opacity: 0.8 }, 'none'); A.tween('.flash', t + 0.06, 0.4, { opacity: 0.8 }, { opacity: 0 }, 'power2.out'); A.tween('.bolt', t, 0.05, { opacity: 0 }, { opacity: 1 }, 'none'); A.tween('.bolt', t + 0.3, 0.2, { opacity: 1 }, { opacity: 0 }, 'none'); } }

export const scenes = {
  s01(A) {
    life(A);
    A.loop('.sinkme', { y: 0, rotation: -2, ...B }, { y: 10, rotation: 2, ...B }, 2);
    const tg = A.cue('ग़ायब');
    A.tween('.vortex', tg - 0.4, 1, { opacity: 0, scale: 0.2, ...C }, { opacity: 1, scale: 1, ...C }, 'power2.out');
    A.loop('.vortex .swirl', { rotation: 0, ...C }, { rotation: 360, ...C }, 2.5, tg - 0.4, 'none');
    A.tween('.sinker', tg, 2, { y: 0, opacity: 1, scale: 1, ...B }, { y: 120, opacity: 0, scale: 0.3, ...B }, 'power2.in');
    A.tween('.ttl', A.cue('बरमूडा'), 0.8, { opacity: 0, scale: 1.8, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    flashes(A, [0.4, tg, A.cue('बरमूडा')]);
    A.camera({ scale: 1.0 }, { scale: 1.12 });
    return { svg: `${T.sky('storm')}${T.lightningBolt(780, -40, 1.1)}${SEA(820, 'storm')}${T.portal(540, 1000, 260, 'portal vortex')}<g class="sinker"><g class="sinkme">${T.tanker(540, 990, 0.55)}</g></g>${T.rainfall('rainT', 200, 5, 2300)}
      ${big(540, 420, 'बरमूडा', { size: 170, color: '#FFFFFF', cls: 'ttl' })}${big(540, 590, 'ट्रायंगल', { size: 170, color: '#F0D27A', cls: 'ttl' })}${T.flashRect()}` };
  },
  s02(A) {
    life(A);
    for (let i = 0; i < 5; i++) { A.tween(`.av${i}`, 0.2 + i * 0.25, 2.5, { x: -800 }, { x: 0 }, 'power2.out'); A.loop(`.av${i} .prop`, { scaleY: 1, ...C }, { scaleY: 0.3, ...C }, 0.08, 0, 'none'); }
    A.pop('.yr', 0.3);
    const tp = A.cue('पायलट');
    A.tween('.tay', tp - 0.3, 0.8, { opacity: 0, y: 200 }, { opacity: 1, y: 0 }, 'back.out(1.3)');
    A.pop('.bub', A.cue('मेरे'));
    A.loop('.tay .eyes', { scaleY: 1, ...C }, { scaleY: 1.1, ...C }, 0.3, tp);
    const pos = [[380, 520], [700, 560], [520, 680], [260, 720], [820, 740]];
    return { svg: `${T.sky('dusk')}${SEA(1000, 'dusk')}${pos.map(([x, y], i) => T.avenger(x, y, 0.45, `av av${i}`)).join('')}${tag(540, 250, '1945 · फ़्लाइट 19', { size: 54, fill: '#F0D27A', cls: 'tag yr' })}
      ${T.guy(540, 1330, 1.0, { outfit: 'pilot', hair: 'pilot', face: 'scared', pose: 'wheel', cls: 'tay' })}${T.bubble(540, 400, '"मेरे कम्पास काम नहीं कर रहे!"', { size: 44, tail: 1 }, 'bubble bub')}`, over: '' };
  },
  s03(A) {
    life(A);
    A.tween('.bk', 0.1, 0.9, { opacity: 0, scale: 0.3, rotation: 12, ...C }, { opacity: 1, scale: 1, rotation: 0, ...C }, 'back.out(1.5)');
    A.pop('.cin', A.cue('फ़िल्में'));
    A.tween('.atl', A.cue('अटलांटिस'), 0.9, { opacity: 0, y: 200 }, { opacity: 1, y: 0 }, 'power3.out');
    A.tween('.ufo', A.cue('एलियन'), 0.9, { opacity: 0, y: -300 }, { opacity: 1, y: 0 }, 'power3.out');
    A.pop('.portal', A.cue('पोर्टल')); A.loop('.portal .swirl', { rotation: 0, ...C }, { rotation: 360, ...C }, 2.2, A.cue('पोर्टल'), 'none');
    A.tween('.crowd', A.cue('डर'), 0.8, { opacity: 0, y: 200 }, { opacity: 1, y: 0 }, 'back.out(1.3)');
    return { svg: `${T.sky('night', { seed: 31 })}${SEA(1050, 'night')}${T.bookCover(330, 520, 0.75, {}, 'bookc bk')}
      ${g('cin', `<rect x="600" y="380" width="380" height="260" rx="12" fill="#1A1A1A" stroke="#1E1612" stroke-width="6"/><rect x="620" y="400" width="340" height="220" fill="#C2263A"/>${txt(790, 515, 'BERMUDA!', { size: 54, color: '#FFF' })}${txt(790, 570, 'IN CINEMAS', { size: 28, color: '#FFE27A' })}`)}
      ${T.ufo(820, 230, 0.6)}${T.portal(560, 900, 150)}<g class="atl">${T.atlantis(830, 1130, 0.5)}</g>${T.crowd(130, 1330, 4, 0.5, { seed: 6, gap: 270 })}`, over: pill('मिथ की फ़ैक्ट्री') };
  },
  s04(A) {
    life(A);
    A.pop('.hd', 0.2);
    A.slideIn('.r1', A.cue('व्यस्त'), 0.7, -600); A.slideIn('.r2', A.cue('गल्फ़'), 0.7, 600); A.slideIn('.r3', A.cue('तूफ़ान'), 0.7, -600); A.slideIn('.r4', A.cue('आठ'), 0.7, 600);
    const row = (y, cls, icon, t, c) => g(cls, `<rect x="70" y="${y}" width="940" height="200" rx="26" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/><circle cx="190" cy="${y + 100}" r="76" fill="${c}" stroke="#1E1612" stroke-width="5"/>${icon(190, y + 100)}${txt(620, y + 118, t, { size: 52, color: '#1E1612', font: HF })}`);
    const ship = (x, y) => `<path d="M${x - 40} ${y}h80l-14 20h-52z" fill="#FFF" stroke="#1E1612" stroke-width="4"/><rect x="${x - 10}" y="${y - 24}" width="22" height="24" fill="#FFF" stroke="#1E1612" stroke-width="4"/>`;
    const arrow = (x, y) => `<path d="M${x - 44} ${y + 30}q20 -60 70 -60" stroke="#FFF" stroke-width="12" fill="none"/><path d="M${x + 26} ${y - 52}l24 22l-30 14z" fill="#FFF"/>`;
    const storm = (x, y) => `<path d="M${x - 50} ${y}q0 -40 40 -40q10 -30 50 -20q30 0 30 40q20 10 10 30h-120z" fill="#E8F0F4" stroke="#1E1612" stroke-width="3"/><path d="M${x} ${y + 6}l-14 30h14l-8 24l26 -36h-14l8 -18z" fill="#FFE27A"/>`;
    const depth = (x, y) => `<path d="M${x} ${y - 50}v90M${x - 22} ${y + 18}l22 26l22 -26" stroke="#FFF" stroke-width="12" fill="none" stroke-linecap="round"/>`;
    return { svg: `${T.sky('day', { sunX: 900 })}${SEA(900, 'day')}${big(540, 250, 'सच क्या है?', { size: 110, color: '#FFFFFF', cls: 'hd' })}
      ${row(340, 'r1', ship, 'सबसे व्यस्त रास्ता', '#2A6D8E')}${row(580, 'r2', arrow, 'तेज़ गल्फ़ स्ट्रीम', '#E8742A')}${row(820, 'r3', storm, 'अचानक तूफ़ान', '#3C4A57')}${row(1060, 'r4', depth, '8 किमी गहरा समंदर', '#0F2E42')}`, over: '' };
  },
  s05(A) {
    life(A);
    A.tween('.sci', 0.1, 0.8, { opacity: 0, y: 200 }, { opacity: 1, y: 0 }, 'back.out(1.3)');
    A.pop('.noaa', 0.5);
    A.tween('.st', A.cue('ज़्यादा'), 0.6, { opacity: 0, scale: 2, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    A.pop('.q1', A.cue('रहस्य')); A.pop('.q2', A.cue('कहानी', 1));
    const c = A.cue('पूरी');
    A.tween('.cta', c, 0.6, { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, 'back.out(1.6)');
    A.loop('.cta', { scale: 1, ...C }, { scale: 1.06, ...C }, 0.6, c + 0.6);
    return { svg: `${T.sky('day', { sunX: 200, seed: 35 })}${SEA(980, 'day')}${T.cruise(700, 1080, 0.5)}
      ${T.guy(300, 1330, 0.95, { outfit: 'labcoat', hair: 'curly', face: 'smile', pose: 'hold', glasses: true, prop: T.props.paper, cls: 'sci', skin: K.skin[3] })}${tag(300, 700, 'NOAA', { size: 52, fill: '#F0D27A', cls: 'tag noaa' })}
      ${T.verdict(720, 760, 'ज़्यादा हादसे नहीं', '#1F7A4A', 'stamp st', 60)}
      ${tag(300, 250, 'रहस्य?', { size: 64, fill: '#C2263A', color: '#FFF', cls: 'tag q1' })}${tag(780, 250, 'कहानी?', { size: 64, fill: '#F0D27A', cls: 'tag q2' })}
      ${g('cta', tag(540, 420, 'पूरी कहानी → चैनल पर', { size: 58, fill: '#FFF6DA' }))}`, over: '' };
  },
};

export function sfx(clips) {
  const by = Object.fromEntries(clips.filter((c) => c.kind === 'scene').map((c) => [c.id, c]));
  const total = clips.at(-1).start + clips.at(-1).dur;
  const at = (id, w) => by[id].start + (by[id].sc.words.find((x) => x.w.includes(w))?.s ?? 0);
  return [
    { id: 'm_bed', file: 'music.wav', start: 0, dur: Math.min(70, total), vol: 0.2, fadeIn: 0.5, fadeOut: 2 },
    { id: 'rain', file: 'rain.wav', start: 0, dur: by.s01.dur, vol: 0.35, fadeOut: 1 },
    { id: 'th1', file: 'thunder.wav', start: 0.4, dur: 4, vol: 0.5 }, { id: 'th2', file: 'thunder.wav', start: at('s01', 'बरमूडा'), dur: 4, vol: 0.5 },
    ...['s02', 's03', 's04', 's05'].map((s) => ({ id: `wh_${s}`, file: 'whoosh.wav', start: by[s].start, dur: 1.4, vol: 0.45 })),
    { id: 'hb', file: 'heartbeat.wav', start: at('s02', 'पायलट'), dur: by.s02.start + by.s02.dur - at('s02', 'पायलट'), vol: 0.45 },
    { id: 'sh', file: 'shimmer.wav', start: by.s03.start + 0.1, dur: 3, vol: 0.4 },
    { id: 'boom', file: 'boom.wav', start: at('s05', 'ज़्यादा'), dur: 3, vol: 0.4 },
    { id: 'bell', file: 'bell.wav', start: at('s05', 'रहस्य'), dur: 5, vol: 0.35 },
  ];
}

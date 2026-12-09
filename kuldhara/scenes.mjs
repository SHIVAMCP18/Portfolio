// कुलधरा — राजस्थान का वीरान गाँव. Comic style (lib/toon.mjs + lib/thar.mjs).
import * as L from '../lib/inkamber.mjs';
import * as M from '../lib/maps.mjs';
import * as T from '../lib/toon.mjs';
import * as D from '../lib/thar.mjs';
import { fonts, css as baseCss, HF, HT, tag, big, txt, C, B } from '../lib/hindi-film.mjs';
const { g } = L;
const K = T.T;
export { fonts };
export const title = 'कुलधरा — राजस्थान का वीरान गाँव';
export const css = baseCss;
export const defs = () => `<svg width="0" height="0" style="position:absolute"><defs>${T.toonDefs()}${D.tharDefs()}</defs></svg>`;

export const chapters = { s04: [1, 'पालीवालों का गाँव'], s09: [2, 'लोककथा'], s15: [3, 'इतिहास क्या कहता है'], s21: [4, 'आज का कुलधरा'] };
export const chapterSvg = (n, t) => `${D.sky('night', { seed: n + 3 })}${D.dunes(820, { seed: n + 4, night: true })}${D.village(840, { seed: n + 7, ruin: true, night: true })}${L.label(960, 400, `अध्याय ${n}`, { font: HT, weight: 700, size: 52, color: '#F0D27A', cls: 'chap-num' })}<line class="chap-rule" x1="660" y1="440" x2="1260" y2="440" stroke="#F0D27A" stroke-width="4"/>${L.label(960, 570, t, { font: HF, weight: 800, size: 116, color: '#FFFFFF', cls: 'chap-title', extra: 'paint-order="stroke" stroke="#0A101C" stroke-width="12"' })}`;

// ---------- helpers ----------
const OUT = 'paint-order="stroke" stroke="#0A101C" stroke-width="8"';
const JSM = [70.91, 26.92], KUL = [70.785, 26.87];
const mc = {}; const mp = (v) => mc[JSON.stringify(v)] ||= M.makeMap(v, { sea: '#2E6E8E', land: '#E8D0A0' });
function blink(A, sel, times) { for (const t of times) { A.tween(`${sel} .eyes`, t, 0.07, { scaleY: 1, ...C }, { scaleY: 0.1, ...C }, 'none'); A.tween(`${sel} .eyes`, t + 0.07, 0.09, { scaleY: 0.1, ...C }, { scaleY: 1, ...C }, 'none'); } }
const rise = (A, sel, t, d = 0.8) => A.tween(sel, t, d, { opacity: 0, y: 80 }, { opacity: 1, y: 0 }, 'back.out(1.4)');
const shake = (A, t, n = 12, amp = 12) => A.tween('.cam', t, 0.05, { x: 0 }, { x: amp }, 'none', { repeat: n, yoyo: true });
const xMark = (x, y, s = 1, cls = 'xm') => `<path class="${cls}" d="M${x - 50 * s} ${y - 50 * s}l${100 * s} ${100 * s}M${x + 50 * s} ${y - 50 * s}l${-100 * s} ${100 * s}" stroke="#C2263A" stroke-width="${18 * s}" stroke-linecap="round"/>`;
const card = (x, y, w, h, inner, label, cls) => g(cls, `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="20" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/>${inner}${txt(x, y + h / 2 - 34, label, { size: 40, color: '#1E1612', font: HF })}`);
const villager = (x, y, s, o = {}) => T.guy(x, y, s, { outfit: 'kurta', hair: 'turban', capColor: o.cap || '#E8742A', beard: o.beard, face: o.face || 'neutral', pose: o.pose || 'down', skin: K.skin[o.sk ?? 2], hairColor: K.hair[0], dir: o.dir || 1, cls: o.cls || 'vl' });
const woman = (x, y, s, o = {}) => T.guy(x, y, s, { outfit: 'lehenga', hair: 'long', face: o.face || 'neutral', pose: o.pose || 'down', skin: K.skin[o.sk ?? 2], hairColor: K.hair[0], dir: o.dir || 1, cls: o.cls || 'wm' });
const diwan = (x, y, s, o = {}) => T.guy(x, y, s, { outfit: 'royal', hair: 'turban', capColor: '#C2263A', beard: true, face: o.face || 'sly', pose: o.pose || 'hips', skin: K.skin[1], hairColor: K.hair[0], dir: o.dir || 1, cls: o.cls || 'dw' });
const guide = (x, y, s, o = {}) => T.guy(x, y, s, { outfit: 'khaki', hair: 'short', glasses: true, face: o.face || 'talk', pose: o.pose || 'point', skin: K.skin[3], cls: o.cls || 'gd' });

export const scenes = {
  s01(A) {
    A.tween('.vlg', 0.2, 2.2, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, 'power2.out');
    A.pop('.km', A.cue('अठारह'));
    A.pop('.l1', A.cue('घर')); A.pop('.l2', A.cue('गलियाँ')); A.pop('.l3', A.cue('मंदिर')); A.pop('.l4', A.cue('कुएँ'));
    A.tween('.zero', A.cue('इंसान'), 0.9, { opacity: 0, scale: 1.8, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    A.drift('.tumble', 0, A.dur, { x: -200, rotation: 0 }, { x: 2200, rotation: 1440 });
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.08, x: -30 }, 'sine.inOut');
    return { svg: `${D.sky('heat', { sunX: 1500, sunY: 200 })}${D.dunes(760, { seed: 3 })}<g class="vlg">${D.village(800, { seed: 5, ruin: true })}${D.temple(960, 760, 0.8, { ruin: true, cls: 'tmp' })}</g>
      <g class="tumble"><circle cx="0" cy="900" r="34" fill="none" stroke="#8A6A40" stroke-width="5" stroke-dasharray="10 6"/></g>
      ${tag(420, 110, 'जैसलमेर से ~18 किमी', { size: 42, fill: '#FFF', cls: 'tag km' })}
      ${tag(300, 1000, 'सैकड़ों घर', { size: 38, fill: '#F0D27A', cls: 'tag l1' })}${tag(720, 1000, 'गलियाँ', { size: 38, fill: '#F0D27A', cls: 'tag l2' })}${tag(1100, 1000, 'मंदिर', { size: 38, fill: '#F0D27A', cls: 'tag l3' })}${tag(1480, 1000, 'कुएँ', { size: 38, fill: '#F0D27A', cls: 'tag l4' })}
      ${big(960, 330, 'आबादी: 0', { size: 120, color: '#F0D27A', cls: 'zero' })}` };
  },

  s02(A) {
    A.fadeIn('.ago', A.cue('दो'), 0.6);
    A.tween('.walkers', A.cue('रात'), 9, { x: 0 }, { x: 1400 }, 'none');
    A.loop('.wk', { y: 0 }, { y: -8 }, 0.4, A.cue('रात'));
    A.tween('.wins .win', A.cue('रात') + 1, 3, { fill: '#FFC85A' }, { fill: '#3A2A1E' }, 'none', { stagger: 0.3 });
    A.tween('.curse', A.cue('श्राप'), 1, { opacity: 0, scale: 0.6, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.6)');
    A.loop('.curse', { opacity: 1 }, { opacity: 0.7 }, 0.9, A.cue('श्राप') + 1);
    return { svg: `${D.sky('night', { seed: 6 })}${D.dunes(780, { seed: 4, night: true })}<g class="wins">${D.village(820, { seed: 9, night: true, lit: true })}</g>${D.walkers(-500, 1010, 7, 0.9)}
      ${tag(420, 110, '~200 साल पहले', { size: 44, fill: '#F0D27A', cls: 'tag ago' })}
      <g class="curse"><circle cx="1400" cy="360" r="170" fill="url(#thghost)"/>${big(1400, 380, '"फिर कभी नहीं बसेगा"', { size: 72, color: '#E8EEFF' })}</g>` };
  },

  s03(A) {
    A.pop('.q1', A.cue('श्राप')); A.pop('.q2', A.cue('डर')); A.pop('.q3', A.cue('कुछ और'));
    rise(A, '.gd', A.cue('सच')); blink(A, '.gd', [A.cue('सच') + 1.5, A.cue('सच') + 4]);
    A.tween('.ttl', A.cue('खोलेंगे'), 0.9, { opacity: 0, scale: 1.8, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.05, x: 0 });
    return { svg: `${D.sky('dusk', { horizon: 700 })}${D.dunes(760, { seed: 8 })}${D.village(800, { seed: 13, ruin: true })}
      ${card(520, 300, 340, 260, D.ghost(520, 330, 0.7, 'gh1'), 'श्राप?', 'q1')}${card(960, 300, 340, 260, `<text x="960" y="330" font-size="150" text-anchor="middle" font-family="Oswald" font-weight="700" fill="#C2263A">!</text>`, 'डर?', 'q2')}${card(1400, 300, 340, 260, `<text x="1400" y="330" font-size="150" text-anchor="middle" font-family="Oswald" font-weight="700" fill="#2E6E8E">?</text>`, 'कुछ और?', 'q3')}
      ${guide(260, 1080, 0.8, { face: 'think', pose: 'chin' })}
      ${big(1100, 930, 'कुलधरा का रहस्य', { size: 120, color: '#F0D27A', cls: 'ttl' })}` };
  },

  s04(A) {
    const m = mp({ center: [72.2, 26.4], scale: 9000 });
    const [px, py] = m.xy(73.32, 25.77), [jx, jy] = m.xy(...JSM);
    A.pop('.raj', 0.3);
    A.pop('.pali', A.cue('पाली'));
    A.draw('.mig .shaft', A.cue('आकर'), 1.6); A.pop('.mig .head', A.cue('आकर') + 1.5);
    A.pop('.jsm', A.cue('जैसलमेर'));
    A.pop('.pw', A.cue('पालीवाल', 2));
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.08, x: 40 });
    return { svg: `${m.base()}${txt(1500, 220, 'राजस्थान', { size: 70, color: '#5A4330', font: HF, cls: 'raj' })}
      <g class="pali"><circle cx="${px}" cy="${py}" r="16" fill="#2E6E8E" stroke="#FFF" stroke-width="5"/>${txt(px, py + 70, 'पाली', { size: 52, color: '#2E6E8E', font: HF, extra: OUT.replace('#0A101C', '#FFF') })}</g>
      <g class="mig"><path class="shaft" d="M${px - 20} ${py - 20}Q${(px + jx) / 2} ${Math.min(py, jy) - 220} ${jx + 30} ${jy + 10}" stroke="#C2263A" stroke-width="10" fill="none" stroke-dasharray="1 0"/><circle class="head" cx="${jx + 30}" cy="${jy + 10}" r="14" fill="#C2263A"/></g>
      <g class="jsm"><circle cx="${jx}" cy="${jy}" r="16" fill="#C2263A" stroke="#FFF" stroke-width="5"/>${txt(jx, jy - 44, 'जैसलमेर', { size: 52, color: '#C2263A', font: HF, extra: OUT.replace('#0A101C', '#FFF') })}</g>
      ${tag(960, 960, 'पाली से आए → पालीवाल ब्राह्मण', { size: 46, fill: '#F0D27A', cls: 'tag pw' })}` };
  },

  s05(A) {
    rise(A, '.dv', A.cue('शिलालेख'));
    A.pop('.c13', A.cue('तेरहवीं'));
    A.pop('.y700', A.cue('सात'));
    A.tween('.dv .devali', A.cue('शिलालेख') + 1, 1.2, { scale: 1, ...B }, { scale: 1.04, ...B }, 'sine.inOut', { repeat: 3, yoyo: true });
    return { svg: `${D.sky('day', { sunX: 300 })}${D.dunes(760, { seed: 2 })}${D.khejri(1650, 820, 1.1)}<g class="dv">${D.devali(700, 900, 1.5)}${D.devali(1000, 910, 1.2, 'devali d2')}</g>
      ${tag(960, 140, 'पत्थर के शिलालेख · 1235 और 1238 ई.', { size: 44, fill: '#FFF', cls: 'tag c13' })}
      ${big(1400, 460, '~700 साल पुराना', { size: 96, color: '#F0D27A', cls: 'y700' })}` };
  },

  s06(A) {
    A.drift('.clouds', 0, A.dur, { x: 0 }, { x: -80 });
    rise(A, '.far', A.cue('किसान'));
    A.tween('.rain line', A.cue('बारिश'), 1.2, { y: -200, opacity: 0 }, { y: 0, opacity: 1 }, 'none', { stagger: 0.03 });
    A.tween('.pond', A.cue('जमा'), 1.4, { scaleY: 0.1, ...B }, { scaleY: 1, ...B }, 'power2.out');
    A.tween('.crop', A.cue('खेती'), 1, { scaleY: 0, ...B }, { scaleY: 1, ...B }, 'back.out(1.6)', { stagger: 0.08 });
    A.pop('.w', A.cue('कुएँ')); A.pop('.t', A.cue('तालाब')); A.pop('.b', A.cue('बाँध'));
    blink(A, '.far', [A.cue('किसान') + 2, A.cue('बारिश') + 2]);
    let rain = ''; for (let i = 0; i < 40; i++) rain += `<line x1="${100 + i * 46}" y1="${120 + (i % 5) * 30}" x2="${88 + i * 46}" y2="${170 + (i % 5) * 30}" stroke="#6FA0C8" stroke-width="4"/>`;
    let crop = ''; for (let i = 0; i < 12; i++) crop += `<path class="crop" d="M${1040 + i * 60} 960v-60m0 20l-16 -20m16 10l16 -20" stroke="#5E8A3A" stroke-width="6" fill="none"/>`;
    return { svg: `${T.sky('day', { seed: 3 })}${D.dunes(740, { seed: 6 })}<g class="rain">${rain}</g>
      <ellipse class="pond" cx="600" cy="900" rx="260" ry="60" fill="url(#thwater)" stroke="#1E1612" stroke-width="5"/>${crop}
      ${villager(250, 1080, 0.78, { cls: 'far', face: 'smile', pose: 'point', beard: true })}
      ${tag(560, 1010, 'कुएँ', { size: 40, fill: '#F0D27A', cls: 'tag w' })}${tag(860, 1010, 'तालाब', { size: 40, fill: '#F0D27A', cls: 'tag t' })}${tag(1340, 1010, 'बाँध', { size: 40, fill: '#F0D27A', cls: 'tag b' })}
      ${tag(1340, 420, 'रेगिस्तान में भी खेती', { size: 46, fill: '#FFF', cls: 'tag hd' })}` };
  },

  s07(A) {
    A.tween('.plan > rect', 0.2, 1, { opacity: 0 }, { opacity: 1 }, 'none');
    A.pop('.ptemple', A.cue('मंदिर'));
    A.draw('.road', A.cue('सड़कें'), 1.2);
    A.draw('.lane', A.cue('गलियाँ'), 1);
    A.pop('.n410', A.cue('चार'));
    A.pop('.lt', A.cue('मंदिर') + 0.3); A.pop('.lr', A.cue('सड़कें') + 0.3);
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.06, x: 0 });
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#E8D4A8"/>${D.plan(860, 560, 1200, 600)}
      ${tag(860, 160, 'बीच में देवी का मंदिर', { size: 40, fill: '#C2263A', color: '#FFF', cls: 'tag lt' })}${tag(860, 960, '3 लंबी सड़कें + पतली गलियाँ', { size: 40, fill: '#FFF', cls: 'tag lr' })}
      <g class="n410">${big(1700, 520, '410', { size: 150, color: '#F0D27A' })}${txt(1700, 600, 'घरों के खंडहर', { size: 44, color: '#1E1612', font: HF })}</g>` };
  },

  s08(A) {
    A.tween('.crowd', A.cue('अच्छे'), 1.2, { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, 'power2.out');
    A.pop('.n1500', A.cue('डेढ़'));
    A.pop('.vlist', A.cue('आसपास'));
    A.tween('.vlist .vd', A.cue('आसपास') + 0.2, 0.5, { scale: 0, ...C }, { scale: 1, ...C }, 'back.out(2)', { stagger: 0.08 });
    A.drift('.camel', 0, A.dur, { x: 0 }, { x: 260 });
    const dots = Array.from({ length: 12 }, (_, i) => `<g class="vd"><circle cx="${1300 + (i % 4) * 130}" cy="${290 + Math.floor(i / 4) * 90}" r="26" fill="#E8742A" stroke="#1E1612" stroke-width="4"/></g>`).join('');
    return { svg: `${D.sky('day', { sunX: 1700 })}${D.dunes(720, { seed: 12 })}${D.village(760, { seed: 21, x0: -60, x1: 1100 })}${D.camel(1300, 1000, 0.8, { load: true })}
      ${T.crowd(80, 1080, 6, 0.62, { outfits: ['kurta', 'lehenga', 'kurta', 'kurta', 'lehenga', 'kurta'], faces: ['smile', 'happy', 'talk', 'smile', 'happy', 'talk'], poses: ['down', 'wave', 'down', 'hold', 'down', 'wave'], gap: 150 })}
      ${big(560, 320, '~1,500 लोग', { size: 110, color: '#F0D27A', cls: 'n1500' })}
      <g class="vlist"><rect x="1220" y="220" width="560" height="380" rx="20" fill="#F7F1E3" stroke="#1E1612" stroke-width="6"/>${dots}${txt(1500, 570, 'आसपास भी पालीवाल गाँव', { size: 36, color: '#1E1612', font: HF })}</g>` };
  },

  s09(A) {
    A.fadeIn('.story', 0.3, 0.6);
    A.tween('.hv', A.cue('रियासत'), 1.2, { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, 'power2.out');
    rise(A, '.dw', A.cue('सालिम'));
    A.pop('.nm', A.cue('दीवान'));
    A.pop('.zalim', A.cue('ज़ालिम'));
    blink(A, '.dw', [A.cue('सालिम') + 2, A.cue('ज़ालिम') + 1]);
    return { svg: `${D.sky('dusk', { horizon: 720 })}${D.dunes(780, { seed: 14 })}<g class="hv">${D.haveli(1350, 860, 1.05)}</g>
      ${diwan(560, 1080, 0.86, { face: 'sly', pose: 'hips' })}
      ${tag(960, 110, 'लोककथा', { size: 46, fill: '#FFF', cls: 'tag story' })}
      ${tag(560, 260, 'दीवान सालिम सिंह', { size: 50, fill: '#F0D27A', cls: 'tag nm' })}${tag(560, 360, 'उर्फ़ "ज़ालिम सिंह"', { size: 44, fill: '#C2263A', color: '#FFF', cls: 'tag zalim' })}` };
  },

  s10(A) {
    A.tween('.taxes', A.cue('टैक्स'), 1, { opacity: 0, y: -200 }, { opacity: 1, y: 0 }, 'bounce.out');
    A.tween('.tax .coin', A.cue('भारी'), 0.5, { y: -60, opacity: 0 }, { y: 0, opacity: 1 }, 'power2.in', { stagger: 0.1 });
    rise(A, '.dw', 0.3);
    rise(A, '.vl', 0.6);
    A.pop('.pun', A.cue('सज़ा'));
    return { svg: `${D.sky('heat', { sunX: 1700, sunY: 160 })}${D.dunes(780, { seed: 15 })}${D.village(820, { seed: 23, x0: 900, x1: 1980 })}
      ${diwan(380, 1080, 0.82, { face: 'angry', pose: 'point' })}${villager(1180, 1080, 0.78, { face: 'scared', pose: 'cheeks', beard: true, dir: -1 })}
      <g class="tax">${D.taxes(800, 820, 1.2)}</g>
      ${big(800, 380, 'भारी टैक्स', { size: 110, color: '#F0D27A', cls: 'taxes' })}${tag(1500, 260, 'न दे पाए तो सज़ा', { size: 46, fill: '#C2263A', color: '#FFF', cls: 'tag pun' })}` };
  },

  s11(A) {
    A.pop('.lk', 0.3);
    rise(A, '.dw', A.cue('सालिम'));
    rise(A, '.wm', A.cue('बेटी'));
    rise(A, '.vl', A.cue('मुखिया'));
    A.pop('.thr', A.cue('धमकी'));
    A.loop('.thr', { scale: 1, ...C }, { scale: 1.04, ...C }, 0.5, A.cue('धमकी') + 0.5);
    blink(A, '.wm', [A.cue('बेटी') + 1.5, A.cue('धमकी') + 1]);
    return { svg: `${D.sky('dusk', { horizon: 700 })}${D.dunes(760, { seed: 16 })}${D.village(800, { seed: 27 })}
      ${diwan(380, 1080, 0.86, { face: 'sly', pose: 'point' })}${villager(1380, 1080, 0.8, { face: 'worried', pose: 'down', beard: true, dir: -1, cap: '#E2B04A' })}${woman(1580, 1080, 0.74, { face: 'scared', pose: 'cheeks', dir: -1 })}
      ${tag(960, 110, 'लोककथा के मुताबिक़', { size: 42, fill: '#FFF', cls: 'tag lk' })}
      ${T.bubble(760, 300, '"लड़की सौंप दो, वरना…"', { w: 560, size: 40 }, 'thr')}` };
  },

  s12(A) {
    A.tween('.fire', 0.2, 1.4, { opacity: 0, scale: 0.4, ...B }, { opacity: 1, scale: 1, ...B }, 'power2.out');
    A.loop('.fire .fl', { scaleY: 1, ...B }, { scaleY: 1.18, ...B }, 0.3, 0.5);
    A.tween('.crowd', A.cue('बैठक'), 1.2, { opacity: 0 }, { opacity: 1 }, 'none');
    A.pop('.dec', A.cue('इज़्ज़त'));
    A.pop('.all', A.cue('सब'));
    return { svg: `${D.sky('night', { seed: 9, moonX: 1650 })}${D.dunes(760, { seed: 17, night: true })}${D.village(800, { seed: 31, night: true })}
      <g class="fire"><circle cx="960" cy="980" r="260" fill="url(#thglow)" opacity="0.6"/><path d="M900 1000h120l-20 20h-80z" fill="#5E3818"/><path class="fl" d="M920 1000q-20 -80 40 -150q60 70 40 150z" fill="#F0A030" stroke="#1E1612" stroke-width="4"/></g>
      ${T.crowd(280, 1100, 3, 0.62, { outfits: ['kurta', 'kurta', 'lehenga'], faces: ['worried', 'angry', 'sad'], poses: ['down', 'hold', 'down'], gap: 170 })}${T.crowd(1180, 1100, 3, 0.62, { outfits: ['kurta', 'lehenga', 'kurta'], faces: ['sad', 'worried', 'proud'], poses: ['down', 'down', 'hold'], gap: 170, seed: 8 })}
      ${tag(960, 140, 'रात की बैठक', { size: 46, fill: '#F0D27A', cls: 'tag dec' })}${big(960, 360, 'इज़्ज़त के लिए सब कुछ छोड़ेंगे', { size: 74, color: '#FFF', cls: 'all' })}` };
  },

  s13(A) {
    A.tween('.wins .win', 0.3, 4, { fill: '#FFC85A' }, { fill: '#2A2030' }, 'none', { stagger: 0.25 });
    A.tween('.walkers', A.cue('हज़ारों'), 12, { x: -1200 }, { x: 1700 }, 'none');
    A.loop('.wk', { y: 0 }, { y: -8 }, 0.4, A.cue('हज़ारों'));
    A.pop('.th', A.cue('हज़ारों'));
    A.pop('.ns', A.cue('देखा'));
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.06, x: 0 });
    return { svg: `${D.sky('night', { seed: 12, moonX: 960, moonY: 150 })}${D.dunes(760, { seed: 19, night: true })}<g class="wins">${D.village(800, { seed: 33, night: true, lit: true })}</g>
      ${D.walkers(0, 1000, 10, 0.95)}${D.camel(-620, 1000, 0.6, { color: '#1A1A2E', cls: 'camel cm2' })}
      ${tag(480, 160, 'एक ही रात में?', { size: 48, fill: '#F0D27A', cls: 'tag th' })}${tag(1440, 160, 'किसी ने जाते नहीं देखा', { size: 42, fill: '#FFF', cls: 'tag ns' })}` };
  },

  s14(A) {
    A.tween('.ghost', A.cue('श्राप'), 1.4, { opacity: 0, y: 40 }, { opacity: 0.9, y: 0 }, 'power2.out');
    A.loop('.ghost', { y: 0 }, { y: -20 }, 1.4, A.cue('श्राप') + 1.4);
    A.tween('.curse', A.cue('बर्बाद'), 0.8, { opacity: 0, scale: 1.6, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    A.pop('.n84', A.cue('चौरासी'));
    shake(A, A.cue('बर्बाद'), 8, 8);
    return { svg: `${D.sky('night', { seed: 14, moonX: 1500 })}${D.dunes(760, { seed: 22, night: true })}${D.village(800, { seed: 35, ruin: true, night: true })}${D.ghost(960, 760, 1.4)}
      ${T.verdict(960, 260, 'श्राप', '#C2263A', 'curse', 120)}
      <g class="n84">${big(1560, 520, '84 गाँव?', { size: 100, color: '#F0D27A' })}</g>` };
  },

  s15(A) {
    rise(A, '.gd', 0.3);
    A.tween('.book', A.cue('रिकॉर्ड'), 0.9, { opacity: 0, y: 60, rotation: -6 }, { opacity: 1, y: 0, rotation: 0 }, 'back.out(1.4)');
    A.pop('.alt', A.cue('अलग'));
    blink(A, '.gd', [1.8, 4]);
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#E8D4A8"/>${T.bookshelf(1280, 980, 760, 760, 6)}
      ${guide(420, 1080, 0.86, { face: 'talk', pose: 'point' })}
      <g class="book"><rect x="700" y="380" width="460" height="320" rx="10" fill="#7A4A26" stroke="#1E1612" stroke-width="6"/><rect x="720" y="400" width="420" height="280" fill="#F2E2B8"/><path d="M930 400v280" stroke="#1E1612" stroke-width="4"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M740 ${440 + i * 44}h170M950 ${440 + i * 44}h170" stroke="#8A6A40" stroke-width="5"/>`).join('')}</g>
      ${tag(930, 260, 'इतिहास के रिकॉर्ड', { size: 50, fill: '#F0D27A', cls: 'tag alt' })}` };
  },

  s16(A) {
    const base = 860, bar = (x, h, label, val, cls, col) => `<g class="${cls}"><rect class="bar" x="${x - 110}" y="${base - h}" width="220" height="${h}" fill="${col}" stroke="#1E1612" stroke-width="6"/>${txt(x, base - h - 30, val, { size: 64, color: '#1E1612', font: 'Oswald', weight: 700 })}${txt(x, base + 70, label, { size: 44, color: '#1E1612', font: HF })}</g>`;
    A.tween('.b1 .bar', A.cue('सत्रहवीं'), 1, { scaleY: 0, ...B }, { scaleY: 1, ...B }, 'power2.out'); A.fadeIn('.b1', A.cue('सत्रहवीं'), 0.4);
    A.tween('.b2 .bar', A.cue('पंद्रह', 2), 1, { scaleY: 0, ...B }, { scaleY: 1, ...B }, 'power2.out'); A.fadeIn('.b2', A.cue('पंद्रह', 2), 0.4);
    A.tween('.b3 .bar', A.cue('नब्बे'), 1, { scaleY: 0, ...B }, { scaleY: 1, ...B }, 'power2.out'); A.fadeIn('.b3', A.cue('नब्बे'), 0.4);
    A.draw('.trend', A.cue('सैंतीस'), 1.2);
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#F2E6C8"/><path d="M200 ${base}H1720" stroke="#1E1612" stroke-width="6"/>
      ${bar(460, 560, '1600-1700s', '~1,588', 'b1', '#E8742A')}${bar(960, 282, '1815', '~800', 'b2', '#E2B04A')}${bar(1460, 14, '1890', '37', 'b3', '#C2263A')}
      <path class="trend" d="M460 240L960 520L1460 780" stroke="#C2263A" stroke-width="8" stroke-dasharray="20 14" fill="none"/>
      ${tag(960, 110, 'कुलधरा की आबादी', { size: 48, fill: '#FFF' })}` };
  },

  s17(A) {
    A.pop('.no1', A.cue('रात'));
    A.pop('.xm', A.cue('नहीं'));
    A.tween('.yrs', A.cue('धीरे'), 1.2, { opacity: 0, x: -200 }, { opacity: 1, x: 0 }, 'power3.out');
    A.tween('.fade .hs', A.cue('दशकों'), 2.4, { opacity: 1 }, { opacity: 0.25 }, 'none', { stagger: 0.12 });
    return { svg: `${D.sky('day', { sunX: 1600 })}${D.dunes(760, { seed: 25 })}<g class="fade">${D.village(800, { seed: 37 })}</g>
      <g class="no1">${tag(560, 220, 'एक रात में', { size: 56, fill: '#FFF' })}</g>${xMark(560, 220, 1.1, 'xm')}
      <g class="yrs">${tag(1300, 220, 'धीरे-धीरे · कई दशकों में', { size: 56, fill: '#F0D27A' })}</g>` };
  },

  s18(A) {
    A.tween('.well .wwater', 0.4, 0.1, { opacity: 1 }, { opacity: 1 }, 'none');
    A.pop('.y15', A.cue('अठारह'));
    A.tween('.wet', A.cue('सूख'), 1.6, { opacity: 1 }, { opacity: 0 }, 'power1.in');
    A.tween('.dry', A.cue('सूख'), 1.6, { opacity: 0 }, { opacity: 1 }, 'power1.in');
    A.pop('.kakni', A.cue('काकनी'));
    A.tween('.river', A.cue('काकनी') + 0.5, 1.6, { opacity: 1 }, { opacity: 0 }, 'none');
    A.draw('.cracks path', A.cue('काकनी') + 0.8, 1.2);
    A.pop('.hard', A.cue('मुश्किल'));
    return { svg: `${D.sky('heat', { sunX: 1500, sunY: 180 })}${D.dunes(720, { seed: 26 })}
      <path d="M1000 1100q200 -120 420 -180t500 -60v80q-280 0 -460 60t-380 160z" fill="#C8A26A"/><path class="river" d="M1020 1100q200 -120 420 -180t480 -50v50q-260 0 -440 50t-400 140z" fill="url(#thwater)"/>${D.cracks(1500, 960, 600, 4)}
      <g class="wet">${D.well(560, 980, 1.2)}</g><g class="dry">${D.well(560, 980, 1.2, { dry: true, cls: 'well dw2' })}</g>
      ${tag(560, 260, '1815 तक ज़्यादातर कुएँ सूखे', { size: 46, fill: '#FFF', cls: 'tag y15' })}${tag(1500, 760, 'काकनी नदी — सूखी', { size: 42, fill: '#F0D27A', cls: 'tag kakni' })}
      ${tag(960, 1020, 'पानी नहीं = खेती नहीं', { size: 46, fill: '#C2263A', color: '#FFF', cls: 'tag hard' })}` };
  },

  s19(A) {
    A.pop('.st', A.cue('स्टडी'));
    A.tween('.quake', A.cue('भूकंप'), 0.6, { opacity: 0, scale: 1.6, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    shake(A, A.cue('भूकंप'), 18, 14);
    A.draw('.qline .trace', A.cue('भूकंप'), 1.6);
    A.tween('.roof', A.cue('छतें'), 0.7, { rotation: 0, y: 0, ...C }, { rotation: 18, y: 120, ...C }, 'bounce.out');
    A.pop('.e1', A.cue('छतें')); A.pop('.e2', A.cue('खंभे')); A.pop('.e3', A.cue('बीमें'));
    return { svg: `${D.sky('day', { sunX: 300 })}${D.dunes(760, { seed: 28 })}${D.house(1400, 860, 420, 300, { ruin: true, seed: 4, cls: 'rh' })}
      <g class="roof"><rect x="1210" y="520" width="380" height="30" fill="#8A5A2A" stroke="#1E1612" stroke-width="5"/></g><rect x="1260" y="620" width="34" height="240" fill="#C8964E" stroke="#1E1612" stroke-width="5" transform="rotate(-14 1277 860)"/>
      ${tag(560, 140, '2017 की वैज्ञानिक स्टडी', { size: 46, fill: '#FFF', cls: 'tag st' })}${big(560, 340, 'भूकंप?', { size: 130, color: '#F0D27A', cls: 'quake' })}${D.quakeLine(260, 520, 600)}
      ${tag(420, 900, 'गिरी छतें', { size: 40, fill: '#F0D27A', cls: 'tag e1' })}${tag(760, 900, 'टूटे खंभे', { size: 40, fill: '#F0D27A', cls: 'tag e2' })}${tag(600, 1000, 'गिरी बीमें', { size: 40, fill: '#F0D27A', cls: 'tag e3' })}` };
  },

  s20(A) {
    A.pop('.f1', A.cue('सूखा')); A.pop('.f2', A.cue('टैक्स')); A.pop('.f3', A.cue('भूकंप'));
    A.tween('.merge', A.cue('धीरे'), 0.9, { opacity: 0, scale: 0.6, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.6)');
    A.tween('.walkers', A.cue('तलाश'), 6, { x: 0 }, { x: 900 }, 'none');
    A.loop('.wk', { y: 0 }, { y: -8 }, 0.4, A.cue('तलाश'));
    return { svg: `${D.sky('dusk', { horizon: 720 })}${D.dunes(760, { seed: 29 })}${D.walkers(200, 1020, 5, 0.85, 'walkers', '#3A2A1E')}
      ${card(420, 330, 340, 300, D.cracks(420, 300, 240, 6, 'ck'), 'सूखा', 'f1')}${card(960, 330, 340, 300, D.taxes(980, 330, 0.7, 'tx'), 'भारी टैक्स', 'f2')}${card(1500, 330, 340, 300, D.quakeLine(1370, 290, 260, 'ql'), 'भूकंप', 'f3')}
      <g class="merge">${tag(960, 640, 'शायद — इन सबका मिला-जुला असर', { size: 50, fill: '#F0D27A' })}</g>` };
  },

  s21(A) {
    A.tween('.ghost', A.cue('भूतों'), 1.2, { opacity: 0 }, { opacity: 0.85 }, 'power2.out');
    A.loop('.ghost', { x: -20 }, { x: 20 }, 1.6, A.cue('भूतों') + 1.2);
    A.pop('.tor', A.cue('रात'));
    A.pop('.cl', A.cue('दावे'));
    A.pop('.nop', A.cue('सबूत'));
    rise(A, '.gd', A.cue('भूतों'));
    return { svg: `${D.sky('night', { seed: 18, moonX: 1650 })}${D.dunes(760, { seed: 31, night: true })}${D.village(800, { seed: 39, ruin: true, night: true })}${D.ghost(1200, 820, 1.1)}
      <g class="tor"><circle cx="560" cy="880" r="160" fill="url(#thglow)" opacity="0.5"/>${T.guy(560, 1080, 0.74, { outfit: 'parka', hair: 'beanie', face: 'scared', pose: 'cheeks', skin: K.skin[2], cls: 'gh' })}</g>
      ${tag(560, 160, 'परछाइयाँ · आवाज़ें', { size: 44, fill: '#FFF', cls: 'tag cl' })}${T.verdict(1300, 300, 'सबूत नहीं', '#2FA35A', 'nop', 90)}` };
  },

  s22(A) {
    A.pop('.hs1', A.cue('हेरिटेज'));
    A.pop('.film', A.cue('फ़िल्मों'));
    A.tween('.crowd', A.cue('पर्यटक'), 1, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, 'power2.out');
    A.tween('.sunset', A.cue('सूरज'), 2.4, { y: 0 }, { y: 360 }, 'power1.in');
    A.tween('.dark', A.cue('सूरज'), 2.4, { opacity: 0 }, { opacity: 0.55 }, 'none');
    A.tween('.gdoorL, .gdoorR', A.cue('गेट'), 1.2, { opacity: 0 }, { opacity: 1 }, 'power2.inOut');
    A.pop('.closed', A.cue('बंद'));
    return { svg: `${D.sky('dusk', { horizon: 700 })}<g class="sunset"><circle cx="1500" cy="520" r="90" fill="#FFD27A"/></g>${D.dunes(760, { seed: 33 })}${D.village(800, { seed: 41, ruin: true, x0: 1100 })}${D.gate(560, 960, 1.1)}
      ${T.crowd(1060, 1100, 4, 0.56, { outfits: ['tourist', 'dress', 'sweater', 'tourist'], faces: ['smile', 'happy', 'talk', 'shock'], poses: ['point2', 'wave', 'down', 'cheeks'], gap: 150 })}
      <rect class="dark" x="-200" y="-200" width="2320" height="1480" fill="#0A0E20" opacity="0"/>
      ${tag(560, 160, 'हेरिटेज साइट', { size: 46, fill: '#F0D27A', cls: 'tag hs1' })}<g class="film"><rect x="1240" y="120" width="200" height="140" rx="10" fill="#1E1612"/><path d="M1240 120l30 -40h200l-30 40z" fill="#F7F1E3" stroke="#1E1612" stroke-width="5"/><path d="M1290 80l-20 40M1350 80l-20 40M1410 80l-20 40" stroke="#1E1612" stroke-width="10"/></g>
      ${tag(1300, 330, 'सूरज ढलते ही गेट बंद', { size: 44, fill: '#C2263A', color: '#FFF', cls: 'tag closed' })}` };
  },

  s23(A) {
    A.drift('.dunes', 0, A.dur, { x: 0 }, { x: -60 });
    A.pop('.y700', A.cue('सात'));
    A.pop('.w1', A.cue('पानी')); A.pop('.w2', A.cue('इंसाफ़'));
    A.pop('.q1', A.cue('क्या')); A.pop('.q2', A.cue('क्यों'));
    A.pop('.cmt', A.cue('कमेंट'));
    rise(A, '.kid', A.cue('आपको'));
    A.tween('.sub', A.cue('कमेंट') + 0.8, 0.6, { scale: 0, ...C }, { scale: 1, ...C }, 'back.out(2)');
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.06, x: 0 });
    return { svg: `${D.sky('dusk', { horizon: 720 })}${D.dunes(760, { seed: 35 })}${D.village(800, { seed: 43, ruin: true })}${D.temple(1500, 790, 0.7, { ruin: true })}
      ${tag(960, 110, '~700 साल पुराना गाँव', { size: 44, fill: '#F0D27A', cls: 'tag y700' })}
      ${tag(640, 240, 'पानी', { size: 48, fill: '#FFF', cls: 'tag w1' })}${tag(1280, 240, 'इंसाफ़', { size: 48, fill: '#FFF', cls: 'tag w2' })}
      <g class="q1">${tag(700, 420, 'श्राप?', { size: 46, fill: '#F7F1E3' })}</g><g class="q2">${tag(1220, 420, 'या सूखा?', { size: 46, fill: '#F7F1E3' })}</g>
      ${T.guy(1640, 1080, 0.8, { outfit: 'kurta', hair: 'short', face: 'think', pose: 'chin', skin: K.skin[2], cls: 'kid' })}
      ${tag(480, 960, 'कमेंट में बताइए', { size: 46, fill: '#F0D27A', cls: 'tag cmt' })}<g class="sub"><rect x="900" y="910" width="340" height="96" rx="18" fill="#E02020" stroke="#1E1612" stroke-width="6"/>${txt(1070, 972, 'SUBSCRIBE', { size: 46, color: '#FFF', font: 'Oswald', weight: 700 })}</g>` };
  },
};

export function sfx(clips) {
  const by = Object.fromEntries(clips.filter((c) => c.kind === 'scene').map((c) => [c.id, c]));
  const total = clips.at(-1).start + clips.at(-1).dur;
  const at = (id, w, off = 0) => by[id].start + (by[id].sc.words.find((x) => x.w.includes(w))?.s ?? 0) + off;
  const amb = (id, file, vol) => ({ id: `amb_${id}`, file, start: by[id].start, dur: by[id].dur, vol, fadeIn: 0.8, fadeOut: 1 });
  return [
    { id: 'm_bed', file: 'music.wav', start: 0, dur: Math.min(900, total), vol: 0.14, fadeIn: 2, fadeOut: 5 },
    amb('s01', 'wind.wav', 0.3), { id: 'st1', file: 'sting.wav', start: at('s01', 'इंसान'), dur: 3, vol: 0.4 },
    amb('s02', 'wind.wav', 0.2), { id: 'hb2', file: 'heartbeat.wav', start: at('s02', 'श्राप'), dur: 4, vol: 0.3, fadeOut: 1 },
    { id: 'wh3', file: 'whoosh.wav', start: at('s03', 'खोलेंगे'), dur: 1.4, vol: 0.4 },
    { id: 'wh4', file: 'whoosh.wav', start: at('s04', 'आकर'), dur: 1.4, vol: 0.35 }, { id: 'cl5', file: 'clink.wav', start: at('s05', 'शिलालेख'), dur: 2, vol: 0.3 },
    { id: 'bl7', file: 'bell.wav', start: at('s07', 'मंदिर'), dur: 4, vol: 0.3 }, amb('s08', 'wind.wav', 0.15),
    { id: 'st9', file: 'sting.wav', start: at('s09', 'सालिम'), dur: 3, vol: 0.35 }, { id: 'cl10', file: 'clink.wav', start: at('s10', 'टैक्स'), dur: 2, vol: 0.4 },
    { id: 'bm10', file: 'boom.wav', start: at('s10', 'सज़ा'), dur: 3, vol: 0.35 }, { id: 'st11', file: 'sting.wav', start: at('s11', 'धमकी'), dur: 3, vol: 0.4 },
    amb('s12', 'wind.wav', 0.2), amb('s13', 'wind.wav', 0.3), { id: 'hb13', file: 'heartbeat.wav', start: by.s13.start + 1, dur: 6, vol: 0.3, fadeOut: 1 },
    { id: 'th14', file: 'thunder.wav', start: at('s14', 'बर्बाद'), dur: 5, vol: 0.45 }, { id: 'wh15', file: 'whoosh.wav', start: at('s15', 'रिकॉर्ड'), dur: 1.4, vol: 0.35 },
    { id: 'cl16', file: 'clink.wav', start: at('s16', 'सैंतीस'), dur: 2, vol: 0.35 }, amb('s18', 'wind.wav', 0.3),
    { id: 'bm19', file: 'boom.wav', start: at('s19', 'भूकंप'), dur: 3, vol: 0.6 }, { id: 'rm19', file: 'thunder.wav', start: at('s19', 'भूकंप'), dur: 4, vol: 0.35 },
    { id: 'sh20', file: 'shimmer.wav', start: at('s20', 'मिला'), dur: 3, vol: 0.3 }, amb('s21', 'wind.wav', 0.3), { id: 'hb21', file: 'heartbeat.wav', start: at('s21', 'परछाइयाँ'), dur: 4, vol: 0.3 },
    { id: 'cl22', file: 'clink.wav', start: at('s22', 'बंद'), dur: 2, vol: 0.45 }, amb('s23', 'wind.wav', 0.2), { id: 'bl23', file: 'bell.wav', start: by.s23.start + 0.5, dur: 6, vol: 0.3 },
  ];
}

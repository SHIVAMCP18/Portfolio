// डांसिंग प्लेग 1518 — स्ट्रासबर्ग. Comic style (lib/toon.mjs + lib/medieval.mjs).
import * as L from '../lib/inkamber.mjs';
import * as M from '../lib/maps.mjs';
import * as T from '../lib/toon.mjs';
import * as V from '../lib/medieval.mjs';
import { fonts, css as baseCss, HF, HT, tag, big, txt, C, B } from '../lib/hindi-film.mjs';
const { g } = L;
const K = T.T;
export { fonts };
export const title = 'डांसिंग प्लेग 1518 — जब पूरा शहर नाचने लगा';
export const css = baseCss;
export const defs = () => `<svg width="0" height="0" style="position:absolute"><defs>${T.toonDefs()}${V.medDefs()}</defs></svg>`;

export const chapters = { s04: [1, 'मुश्किल दौर'], s07: [2, 'पहला नाच'], s11: [3, 'शहर का इलाज'], s18: [4, 'असली वजह?'] };
export const chapterSvg = (n, t) => `${T.sky('night', { seed: n + 3 })}${V.street(860, { seed: n })}${V.row(880, { seed: n + 5, lit: true })}${L.label(960, 400, `अध्याय ${n}`, { font: HT, weight: 700, size: 52, color: '#F0D27A', cls: 'chap-num' })}<line class="chap-rule" x1="660" y1="440" x2="1260" y2="440" stroke="#F0D27A" stroke-width="4"/>${L.label(960, 570, t, { font: HF, weight: 800, size: 116, color: '#FFFFFF', cls: 'chap-title', extra: 'paint-order="stroke" stroke="#0A101C" stroke-width="12"' })}`;

// ---------- helpers ----------
const OUT = 'paint-order="stroke" stroke="#0A101C" stroke-width="8"';
const mc = {}; const mp = (v) => mc[JSON.stringify(v)] ||= M.makeMap(v, { sea: '#2E6E8E', land: '#E8D8A8' });
function blink(A, sel, times) { for (const t of times) { A.tween(`${sel} .eyes`, t, 0.07, { scaleY: 1, ...C }, { scaleY: 0.1, ...C }, 'none'); A.tween(`${sel} .eyes`, t + 0.07, 0.09, { scaleY: 0.1, ...C }, { scaleY: 1, ...C }, 'none'); } }
const rise = (A, sel, t, d = 0.8) => A.tween(sel, t, d, { opacity: 0, y: 80 }, { opacity: 1, y: 0 }, 'back.out(1.4)');
const xMark = (x, y, s = 1, cls = 'xm') => `<path class="${cls}" d="M${x - 50 * s} ${y - 50 * s}l${100 * s} ${100 * s}M${x + 50 * s} ${y - 50 * s}l${-100 * s} ${100 * s}" stroke="#C2263A" stroke-width="${18 * s}" stroke-linecap="round"/>`;
const card = (x, y, w, h, inner, label, cls) => g(cls, `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="20" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/>${inner}${txt(x, y + h / 2 - 34, label, { size: 40, color: '#1E1612', font: HF })}`);
const OUTS = ['peasantF', 'peasant', 'peasantR', 'peasant', 'peasantF', 'doublet'];
const HAIRS = ['bun', 'cap', 'long', 'short', 'bun', 'curly'];
// a dancer: alternating up/wave poses
const dancer = (x, y, s, i, o = {}) => T.guy(x, y, s, { outfit: o.outfit || OUTS[i % 6], hair: o.hair || HAIRS[i % 6], capColor: '#6A4E32', skin: K.skin[[0, 4, 1, 0, 4, 1][i % 6]], hairColor: K.hair[i % 5], face: o.face || ['scared', 'worried', 'sad', 'scream', 'worried', 'scared'][i % 6], pose: o.pose || (i % 2 ? 'up' : 'wave'), dir: i % 3 ? 1 : -1, cls: `dn d${i} ${o.cls || ''}` });
const dancers = (x0, y, n, s = 0.7, gap = 200, o = {}) => g(o.cls || 'dancers', Array.from({ length: n }, (_, i) => dancer(x0 + i * gap + (i % 2) * 30, y + (i % 2) * 20, s, i + (o.off || 0), o)).join(''));
// sway + bounce every dancer
const dance = (A, t, sel = '.dn', per = 0.45) => { A.loop(sel, { rotation: -7, y: 0, ...B }, { rotation: 7, y: -18, ...B }, per, t); };
const troffea = (x, y, s, o = {}) => T.guy(x, y, s, { outfit: 'peasantR', hair: 'bun', skin: K.skin[0], hairColor: K.hair[2], face: o.face || 'worried', pose: o.pose || 'up', cls: o.cls || 'trf' });
const doc = (x, y, s, o = {}) => T.guy(x, y, s, { outfit: 'physician', hair: 'cap', capColor: '#1A1A22', beard: true, glasses: true, skin: K.skin[0], hairColor: K.hair[3], face: o.face || 'proud', pose: o.pose || 'point', dir: o.dir || 1, cls: o.cls || 'doc' });
const day = (s = 3) => T.sky('day', { seed: s });

export const scenes = {
  s01(A) {
    A.pop('.date', A.cue('जुलाई'));
    A.pop('.city', A.cue('स्ट्रासबर्ग'));
    rise(A, '.trf', A.cue('निकली'));
    dance(A, A.cue('नाचने'), '.trf');
    A.pop('.nm', A.cue('संगीत')); A.pop('.xm', A.cue('संगीत') + 0.3);
    A.tween('.just', A.cue('बस'), 0.8, { opacity: 0, scale: 1.8, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.08, x: 0 }, 'sine.inOut');
    return { svg: `${day(2)}${V.cathedral(1650, 860, 0.7)}${V.row(860, { seed: 3, x1: 1300 })}${V.street(860)}
      ${troffea(960, 1060, 0.86, { face: 'worried' })}
      ${tag(420, 110, 'जुलाई 1518', { size: 46, fill: '#FFF', cls: 'tag date' })}${tag(420, 200, 'स्ट्रासबर्ग', { size: 44, fill: '#F0D27A', cls: 'tag city' })}
      <g class="nm">${V.notes(1300, 300, 'nn')}</g>${xMark(1360, 280, 1.1, 'xm')}
      ${big(960, 520, 'बस नाच…', { size: 110, color: '#F0D27A', cls: 'just' })}` };
  },

  s02(A) {
    dance(A, 0.2);
    A.tween('.g1', A.cue('दर्जनों'), 0.8, { opacity: 0 }, { opacity: 1 }, 'none');
    A.tween('.g2', A.cue('सैकड़ों'), 0.8, { opacity: 0 }, { opacity: 1 }, 'none');
    A.pop('.c1', A.cue('दर्जनों')); A.pop('.c2', A.cue('सैकड़ों'));
    A.pop('.stop', A.cue('रुक'));
    return { svg: `${day(4)}${V.row(820, { seed: 5 })}${V.street(820)}
      <g class="g2">${dancers(-40, 940, 10, 0.5, 200, { off: 3 })}</g><g class="g1">${dancers(200, 1080, 7, 0.68, 240)}</g>
      ${tag(480, 110, 'दर्जनों…', { size: 50, fill: '#F0D27A', cls: 'tag c1' })}${tag(1440, 110, 'फिर सैकड़ों', { size: 50, fill: '#C2263A', color: '#FFF', cls: 'tag c2' })}
      ${big(960, 300, 'रुक नहीं पा रहे थे', { size: 90, color: '#FFF', cls: 'stop' })}` };
  },

  s03(A) {
    A.pop('.dead', A.cue('मर'));
    A.pop('.q', A.cue('आख़िर'));
    A.tween('.ttl', A.cue('खोलेंगे'), 0.9, { opacity: 0, scale: 1.8, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    dance(A, 0.2);
    return { svg: `${T.sky('dusk', { seed: 4 })}${V.row(820, { seed: 9 })}${V.street(820)}<g opacity="0.6">${dancers(100, 1040, 9, 0.6, 210)}</g>
      ${T.verdict(560, 240, 'नाचते-नाचते मौत?', '#C2263A', 'dead', 64)}${tag(1400, 240, '500 साल पहले क्या हुआ?', { size: 44, fill: '#FFF', cls: 'tag q' })}
      ${big(960, 560, 'डांसिंग प्लेग का रहस्य', { size: 116, color: '#F0D27A', cls: 'ttl' })}` };
  },

  s04(A) {
    const m = mp({ center: [9, 49], scale: 2400 });
    const [x, y] = m.xy(7.75, 48.58);
    A.pop('.pin', A.cue('स्ट्रासबर्ग'));
    A.loop('.pin .pulse', { scale: 0.6, opacity: 0.9, ...C }, { scale: 2.2, opacity: 0 }, 1.2, A.cue('स्ट्रासबर्ग'));
    A.pop('.hre', A.cue('साम्राज्य'));
    A.tween('.inset', A.cue('गिरजाघर'), 0.9, { opacity: 0, x: 300 }, { opacity: 1, x: 0 }, 'power3.out');
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.08, x: -40 });
    return { svg: `${m.base()}<g class="pin"><circle class="pulse" cx="${x}" cy="${y}" r="30" fill="#C2263A" opacity="0.6"/><circle cx="${x}" cy="${y}" r="16" fill="#C2263A" stroke="#FFF" stroke-width="5"/>${txt(x, y - 50, 'स्ट्रासबर्ग', { size: 52, color: '#C2263A', font: HF, extra: OUT.replace('#0A101C', '#FFF') })}</g>
      ${tag(480, 960, 'पवित्र रोमन साम्राज्य (आज फ़्रांस)', { size: 40, fill: '#F0D27A', cls: 'tag hre' })}
      <g class="inset"><rect x="1240" y="300" width="600" height="560" rx="22" fill="#0E1A2A" stroke="#F0D27A" stroke-width="6"/><clipPath id="ins"><rect x="1246" y="306" width="588" height="460" rx="16"/></clipPath><g clip-path="url(#ins)"><rect x="1246" y="306" width="588" height="460" fill="#9FD0E6"/><g transform="translate(1246 306) scale(0.306 0.43)">${V.cathedral(1300, 1060, 0.85)}${V.row(1060, { seed: 2, x1: 1000 })}${V.street(1060)}</g></g>${txt(1540, 820, 'गिरजाघर · पत्थर की गलियाँ', { size: 36, color: '#FFF', font: HF })}</g>` };
  },

  s05(A) {
    A.tween('.crop', A.cue('फ़सलें'), 1.4, { rotation: 0, ...B }, { rotation: 70, ...B }, 'power2.in', { stagger: 0.05 });
    A.pop('.bread', A.cue('रोटी'));
    A.pop('.price', A.cue('महँगी'));
    rise(A, '.hg', A.cue('भूख'));
    blink(A, '.hg', [A.cue('भूख') + 1.4]);
    let crop = ''; for (let i = 0; i < 16; i++) crop += `<path class="crop" d="M${120 + i * 50} 900v-110" stroke="#9A8A4A" stroke-width="6"/>`;
    return { svg: `${T.sky('storm', { seed: 6 })}<rect x="-200" y="860" width="2320" height="700" fill="#7A6A4A"/>${crop}
      ${V.bread(1300, 520, 1.6, { cls: 'bread' })}${tag(1300, 650, 'रोटी महँगी', { size: 46, fill: '#C2263A', color: '#FFF', cls: 'tag price' })}
      ${T.guy(1640, 1080, 0.8, { outfit: 'peasant', hair: 'short', face: 'sad', pose: 'down', skin: K.skin[0], cls: 'hg' })}
      ${tag(480, 140, 'कई साल ख़राब फ़सल', { size: 46, fill: '#FFF' })}` };
  },

  s06(A) {
    A.pop('.k1', A.cue('चेचक')); A.pop('.k2', A.cue('सिफ़लिस')); A.pop('.k3', A.cue('कोढ़'));
    rise(A, '.cw', A.cue('डरे'));
    A.tween('.punish', A.cue('सज़ा'), 0.9, { opacity: 0, scale: 1.6, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    A.tween('.bolt', A.cue('भगवान'), 0.2, { opacity: 0 }, { opacity: 1 }, 'none');
    return { svg: `${T.sky('storm', { seed: 8 })}${T.lightningBolt(1600, 80, 1, 'bolt')}${V.row(800, { seed: 12 })}${V.street(800)}
      ${card(380, 260, 300, 200, `<circle cx="380" cy="230" r="50" fill="#C25A5A" opacity="0.7"/>`, 'चेचक', 'k1')}${card(760, 260, 300, 200, `<circle cx="760" cy="230" r="50" fill="#8A5AA8" opacity="0.7"/>`, 'सिफ़लिस', 'k2')}${card(1140, 260, 300, 200, `<circle cx="1140" cy="230" r="50" fill="#7A8A5A" opacity="0.7"/>`, 'कोढ़', 'k3')}
      ${T.crowd(200, 1100, 6, 0.62, { outfits: ['peasant', 'peasantF', 'monk', 'peasant', 'peasantR', 'peasant'], faces: ['scared', 'worried', 'sad', 'scared', 'worried', 'sad'], poses: ['cheeks', 'down', 'hold', 'cheeks', 'down', 'head'], gap: 170 })}
      ${big(1500, 560, '"भगवान की सज़ा"', { size: 76, color: '#F0D27A', cls: 'punish' })}` };
  },

  s07(A) {
    A.pop('.d14', A.cue('चौदह'));
    rise(A, '.trf', A.cue('फ़्राउ'));
    dance(A, A.cue('नाचना'), '.trf');
    A.pop('.wk', A.cue('हफ़्ते'));
    A.tween('.moon', A.cue('सोती'), 0.6, { opacity: 0 }, { opacity: 1 }, 'none');
    A.tween('.zz', A.cue('सोती'), 0.6, { opacity: 0 }, { opacity: 1 }, 'none');
    A.tween('.zz', A.cue('उठकर'), 0.3, { opacity: 1 }, { opacity: 0 }, 'none');
    return { svg: `${day(9)}<g class="moon"><rect x="-200" y="-200" width="2320" height="1480" fill="#1A2448" opacity="0.5"/></g>${V.row(860, { seed: 14 })}${V.street(860)}
      ${troffea(960, 1060, 0.9, { face: 'worried' })}<g class="zz">${big(1100, 520, 'Z z z', { size: 70, color: '#FFF', font: 'Oswald' })}</g>
      ${tag(480, 120, '~14 जुलाई', { size: 46, fill: '#FFF', cls: 'tag d14' })}${tag(960, 260, 'फ़्राउ ट्रोफ़िया', { size: 50, fill: '#F0D27A', cls: 'tag nmT' })}
      ${tag(1480, 120, '~1 हफ़्ते तक', { size: 46, fill: '#C2263A', color: '#FFF', cls: 'tag wk' })}` };
  },

  s08(A) {
    rise(A, '.watch', A.cue('देखने'));
    A.tween('.join', A.cue('ख़ुद'), 1, { opacity: 0 }, { opacity: 1 }, 'none');
    dance(A, A.cue('ख़ुद'), '.join .dn');
    dance(A, 0.2, '.trf');
    A.pop('.n30', A.cue('तीस'));
    return { svg: `${day(11)}${V.row(840, { seed: 16 })}${V.street(840)}
      ${T.crowd(1180, 1100, 4, 0.6, { outfits: ['peasant', 'monk', 'peasantF', 'peasant'], faces: ['shock', 'talk', 'shock', 'smile'], poses: ['point2', 'hold', 'cheeks', 'point2'], gap: 170, cls: 'watch' })}
      ${troffea(360, 1060, 0.78)}<g class="join">${dancers(560, 1080, 3, 0.66, 190)}</g>
      ${big(960, 300, '30+ लोग', { size: 120, color: '#F0D27A', cls: 'n30' })}` };
  },

  s09(A) {
    dance(A, 0.2);
    A.pop('.aug', A.cue('अगस्त'));
    A.tween('.cnt', A.cue('पचास'), 1.2, { opacity: 0, scale: 0.5, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.6)');
    A.tween('.sun', A.cue('रात'), 2, { opacity: 1 }, { opacity: 0 }, 'none');
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.06, x: 0 });
    return { svg: `${T.sky('night', { seed: 13 })}<g class="sun"><rect x="-200" y="-200" width="2320" height="1480" fill="url(#tsky_day)"/></g>${V.row(820, { seed: 18, lit: true })}${V.street(820)}
      ${dancers(-40, 940, 10, 0.48, 200, { off: 2 })}${dancers(120, 1080, 8, 0.64, 230)}
      ${tag(480, 120, 'अगस्त 1518', { size: 46, fill: '#FFF', cls: 'tag aug' })}${big(1300, 300, '50 – 400 लोग', { size: 110, color: '#F0D27A', cls: 'cnt' })}` };
  },

  s10(A) {
    A.tween('.feet', A.cue('पैर'), 0.8, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, 'power2.out');
    A.loop('.feet .ft', { y: 0 }, { y: -14 }, 0.3, A.cue('पैर'));
    A.tween('.blood', A.cue('खून'), 1.4, { opacity: 0, scaleY: 0.2, ...B }, { opacity: 1, scaleY: 1, ...B }, 'power2.out');
    A.tween('.face', A.cue('चेहरे'), 0.8, { opacity: 0, x: 200 }, { opacity: 1, x: 0 }, 'power3.out');
    dance(A, A.cue('चेहरे'), '.face .dn');
    A.pop('.help', A.cue('चिल्ला'));
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#3A2A2A"/>${V.street(700)}
      <g class="feet"><g class="ft">${V.redShoes(500, 900, 2).replace('#C2263A', '#6A4A3A').replace('#C2263A', '#6A4A3A')}</g><path class="blood" d="M300 920q100 -30 200 0t200 0" stroke="#8E1A2A" stroke-width="20" fill="none" opacity="0.8"/></g>
      <g class="face">${dancer(1400, 1080, 0.86, 3, { face: 'scream', pose: 'up' })}</g>
      ${tag(500, 240, 'सूजे पैर · जूतों में खून', { size: 46, fill: '#C2263A', color: '#FFF' })}${T.bubble(1100, 300, '"बचाओ!"', { w: 280, size: 46 }, 'help')}` };
  },

  s11(A) {
    rise(A, '.cn', A.cue('परिषद'));
    rise(A, '.doc', A.cue('डॉक्टरों'));
    A.pop('.blood', A.cue('गर्म'));
    A.tween('.cure', A.cue('इलाज'), 0.9, { opacity: 0, scale: 1.6, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    blink(A, '.doc', [A.cue('डॉक्टरों') + 1.2, A.cue('इलाज') + 1]);
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#E8D8B8"/><rect x="-200" y="820" width="2320" height="700" fill="#8A6A4A"/><rect x="200" y="760" width="900" height="60" fill="#6A4A2A" stroke="#1E1612" stroke-width="5"/>
      ${T.crowd(260, 1080, 3, 0.66, { outfits: ['royal', 'doublet', 'royal'], faces: ['worried', 'scared', 'worried'], poses: ['head', 'cheeks', 'hold'], gap: 240, cls: 'cn' })}
      ${doc(1460, 1080, 0.86, { dir: -1 })}
      ${tag(560, 140, 'शहर की परिषद', { size: 46, fill: '#FFF' })}${tag(1460, 300, '"गर्म खून की बीमारी"', { size: 44, fill: '#C2263A', color: '#FFF', cls: 'tag blood' })}
      ${big(1100, 520, 'इलाज: और नाचो!', { size: 100, color: '#F0D27A', cls: 'cure' })}` };
  },

  s12(A) {
    A.tween('.stage', A.cue('मंच'), 0.9, { scaleY: 0, ...B }, { scaleY: 1, ...B }, 'back.out(1.4)');
    A.pop('.hall', A.cue('हॉल'));
    A.tween('.band', A.cue('ढोल'), 0.8, { opacity: 0, x: -200 }, { opacity: 1, x: 0 }, 'power3.out');
    A.loop('.drum .stick', { rotation: 0, ...B }, { rotation: -30, ...B }, 0.25, A.cue('ढोल'));
    A.loop('.nn', { y: 0, opacity: 1 }, { y: -40, opacity: 0.3 }, 0.8, A.cue('ढोल'));
    dance(A, A.cue('ढोल'), '.st .dn');
    A.tween('.strong', A.cue('ताक़तवर'), 0.8, { opacity: 0, x: 200 }, { opacity: 1, x: 0 }, 'power3.out');
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#C8A878"/><rect x="-200" y="-200" width="2320" height="200" fill="#6A4A2A"/><path d="M100 0v900M1820 0v900" stroke="#6A4A2A" stroke-width="40"/><rect x="-200" y="900" width="2320" height="600" fill="#8A6A4A"/>
      ${tag(960, 110, 'नाचने के लिए हॉल', { size: 46, fill: '#FFF', cls: 'tag hall' })}${V.stage(960, 980, 1100)}<g class="st">${dancers(560, 920, 4, 0.6, 260)}</g>
      <g class="band">${V.drum(220, 1000, 1.2)}${T.guy(330, 1080, 0.6, { outfit: 'doublet', hair: 'cap', capColor: '#A23B2A', face: 'happy', pose: 'hold', cls: 'mus' })}${V.notes(260, 520, 'nn')}</g>
      <g class="strong">${T.guy(1700, 1080, 0.82, { outfit: 'peasant', hair: 'bald', beard: true, face: 'proud', pose: 'hips', skin: K.skin[1], cls: 'big1' })}</g>` };
  },

  s13(A) {
    dance(A, 0.2);
    A.tween('.more', A.cue('और'), 1.2, { opacity: 0 }, { opacity: 1 }, 'none');
    A.tween('.ulta', A.cue('उल्टी'), 0.8, { opacity: 0, rotation: 180, ...C }, { opacity: 1, rotation: 0, ...C }, 'back.out(1.4)');
    A.loop('.nn', { y: 0, opacity: 1 }, { y: -40, opacity: 0.3 }, 0.8, 0.2);
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#C8A878"/><rect x="-200" y="900" width="2320" height="600" fill="#8A6A4A"/>${V.stage(960, 980, 1400)}${dancers(380, 920, 6, 0.56, 230)}
      <g class="more">${dancers(-40, 1080, 10, 0.64, 200, { off: 3 })}</g>${V.notes(1500, 300, 'nn')}${V.notes(300, 260, 'nn n2')}
      ${T.verdict(960, 260, 'तरकीब उल्टी पड़ी', '#C2263A', 'ulta', 84)}` };
  },

  s14(A) {
    A.tween('.book', A.cue('कहानियों'), 0.8, { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, 'power2.out');
    A.pop('.n15', A.cue('पंद्रह'));
    A.tween('.rec', A.cue('रिकॉर्ड'), 0.8, { opacity: 0, x: 200 }, { opacity: 1, x: 0 }, 'power2.out');
    A.pop('.none', A.cue('कोई ज़िक्र'));
    A.tween('.unk', A.cue('असली'), 0.9, { opacity: 0, scale: 1.6, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#2A2230"/><circle cx="960" cy="400" r="600" fill="url(#mdcandle)" opacity="0.35"/>
      <g class="book">${card(520, 420, 560, 380, big(520, 420, '15 / दिन ?', { size: 96, color: '#C2263A', cls: 'n15' }), 'बाद की कहानियाँ', 'bk1')}</g>
      <g class="rec">${card(1400, 420, 560, 380, `<path d="M1200 330h400M1200 380h360M1200 430h400M1200 480h300" stroke="#8A7258" stroke-width="10"/>`, 'उस वक़्त के रिकॉर्ड', 'bk2')}</g>${T.verdict(1400, 420, 'मौतों का ज़िक्र नहीं', '#2FA35A', 'none', 56)}
      ${big(960, 860, 'असली गिनती: अज्ञात', { size: 96, color: '#F0D27A', cls: 'unk' })}` };
  },

  s15(A) {
    rise(A, '.cn', A.cue('परिषद'));
    A.pop('.nomus', A.cue('संगीत')); A.pop('.xm', A.cue('संगीत') + 0.3);
    A.tween('.ban', A.cue('रोक'), 0.8, { opacity: 0, scale: 1.6, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    return { svg: `${day(15)}${V.row(840, { seed: 20 })}${V.street(840)}
      ${T.guy(400, 1080, 0.86, { outfit: 'royal', hair: 'cap', capColor: '#2A2A34', beard: true, face: 'angry', pose: 'point', skin: K.skin[0], cls: 'cn' })}
      <g class="nomus">${V.drum(1200, 640, 1.4)}${V.notes(1300, 380, 'nn')}</g>${xMark(1260, 520, 1.6, 'xm')}
      ${T.verdict(960, 220, 'सार्वजनिक नाच पर रोक', '#C2263A', 'ban', 72)}` };
  },

  s16(A) {
    A.pop('.vit', A.cue('वाइटस'));
    A.tween('.walk', A.cue('पहाड़'), 6, { x: 0 }, { x: 500 }, 'none');
    A.loop('.walk .dn', { y: 0 }, { y: -8 }, 0.4, A.cue('पहाड़'));
    A.tween('.shoes', A.cue('लाल'), 0.8, { opacity: 0, scale: 0.4, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.8)');
    A.pop('.crs', A.cue('क्रॉस'));
    return { svg: `${T.sky('dusk', { seed: 16 })}${V.chapelHill(1400, 1100, 1.1)}<rect x="-200" y="1000" width="2320" height="500" fill="#5A7A3A"/>
      <g class="walk">${dancers(80, 1080, 4, 0.56, 150, { face: 'sad', pose: 'hold' })}</g>
      ${tag(560, 120, 'संत वाइटस का श्राप?', { size: 50, fill: '#F0D27A', cls: 'tag vit' })}
      <g class="shoes">${V.redShoes(560, 440, 1.6)}${txt(560, 520, 'लाल जूते', { size: 44, color: '#FFF', font: HF, extra: OUT })}</g>${V.cross(900, 460, 1.2, 'crs')}` };
  },

  s17(A) {
    A.tween('.dn', 0.3, 3, { rotation: 0, opacity: 1 }, { rotation: 0, opacity: 0.2 }, 'power1.in', { stagger: 0.2 });
    A.pop('.sep', A.cue('सितंबर'));
    A.tween('.end', A.cue('थम'), 0.9, { opacity: 0, scale: 1.6, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    return { svg: `${T.sky('dusk', { seed: 17, horizon: 700 })}${V.row(840, { seed: 22 })}${V.street(840)}${dancers(300, 1060, 6, 0.62, 230, { face: 'sad', pose: 'down' })}
      ${tag(480, 120, 'सितंबर 1518', { size: 46, fill: '#FFF', cls: 'tag sep' })}${big(960, 420, 'महामारी थम गई', { size: 104, color: '#F0D27A', cls: 'end' })}` };
  },

  s18(A) {
    A.pop('.q', A.cue('असल'));
    A.tween('.bread', A.cue('रोटी'), 0.8, { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, 'back.out(1.4)');
    A.tween('.rye', A.cue('अरगट'), 0.8, { opacity: 0, x: 200 }, { opacity: 1, x: 0 }, 'power3.out');
    A.pop('.erg', A.cue('अरगट') + 0.5);
    A.tween('.brain', A.cue('दिमाग़'), 0.8, { opacity: 0, scale: 0.4, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.6)');
    A.loop('.brain .spiral', { rotation: 0, ...C }, { rotation: 360, ...C }, 2, A.cue('दिमाग़'));
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#EADBC0"/><rect x="-200" y="860" width="2320" height="700" fill="#8A6A4A"/>
      ${tag(960, 110, 'थ्योरी 1: फफूंद वाली रोटी', { size: 50, fill: '#F0D27A', cls: 'tag q' })}
      ${V.bread(520, 800, 2.2, { ergot: true })}${V.ergotStalk(1000, 860, 1.4)}${tag(1000, 940, 'अरगट (Ergot)', { size: 44, fill: '#FFF', cls: 'tag erg' })}
      <g class="brain">${V.trance(1500, 460, 150, 'tr')}${txt(1500, 720, 'दिमाग़ पर असर', { size: 44, color: '#1E1612', font: HF })}</g>` };
  },

  s19(A) {
    rise(A, '.wl', A.cue('वॉलर'));
    A.pop('.nm', A.cue('वॉलर'));
    A.pop('.r1', A.cue('दिनों')); A.pop('.x1', A.cue('दिनों') + 0.4);
    A.pop('.r2', A.cue('एक जैसा')); A.pop('.x2', A.cue('एक जैसा') + 0.4);
    blink(A, '.wl', [A.cue('वॉलर') + 2, A.cue('एक जैसा') + 1]);
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#E8D4A8"/>${T.bookshelf(1400, 1000, 900, 760, 4)}
      ${T.guy(360, 1080, 0.86, { outfit: 'suit', hair: 'side', glasses: true, face: 'talk', pose: 'point', skin: K.skin[0], hairColor: K.hair[1], cls: 'wl' })}
      ${tag(360, 300, 'इतिहासकार जॉन वॉलर', { size: 44, fill: '#F0D27A', cls: 'tag nm' })}
      ${card(980, 360, 440, 220, `<text x="980" y="350" text-anchor="middle" font-family="Oswald" font-size="80" font-weight="700" fill="#1E1612">DAYS?</text>`, 'कई दिन नाचना?', 'r1')}${xMark(980, 330, 1, 'x1')}
      ${card(1500, 360, 440, 220, `<text x="1500" y="350" text-anchor="middle" font-family="Oswald" font-size="80" font-weight="700" fill="#1E1612">= = =</text>`, 'सब पर एक जैसा असर?', 'r2')}${xMark(1500, 330, 1, 'x2')}` };
  },

  s20(A) {
    A.pop('.q', A.cue('मास'));
    A.pop('.f1', A.cue('भूख')); A.pop('.f2', A.cue('बीमारी')); A.pop('.f3', A.cue('डर'));
    A.tween('.tr', A.cue('ट्रान्स'), 0.9, { opacity: 0, scale: 0.4, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.4)');
    A.loop('.tr .spiral', { rotation: 0, ...C }, { rotation: 360, ...C }, 2, A.cue('ट्रान्स'));
    A.tween('.spread .dn', A.cue('फैलती'), 0.5, { opacity: 0 }, { opacity: 1 }, 'none', { stagger: 0.35 });
    dance(A, A.cue('फैलती'), '.spread .dn');
    return { svg: `${T.sky('storm', { seed: 20 })}${V.street(860)}
      ${tag(960, 110, 'थ्योरी 2: मास हिस्टीरिया', { size: 52, fill: '#F0D27A', cls: 'tag q' })}
      ${tag(360, 240, 'भूख', { size: 46, fill: '#FFF', cls: 'tag f1' })}${tag(360, 340, 'बीमारी', { size: 46, fill: '#FFF', cls: 'tag f2' })}${tag(360, 440, 'डर', { size: 46, fill: '#C2263A', color: '#FFF', cls: 'tag f3' })}
      ${V.trance(1200, 380, 160, 'tr')}<g class="spread">${dancers(240, 1080, 7, 0.6, 230)}</g>` };
  },

  s21(A) {
    const m = mp({ center: [8, 50], scale: 2600 });
    const pts = [[7.75, 48.58], [6.96, 50.94], [7.6, 47.56], [8.27, 50.0], [6.64, 49.75], [7.1, 50.73]];
    A.draw('.rhine', A.cue('राइन'), 1.6);
    A.pop('.rh', A.cue('राइन'));
    A.tween('.ev', A.cue('कई'), 0.5, { scale: 0, ...C }, { scale: 1, ...C }, 'back.out(2)', { stagger: 0.2 });
    A.pop('.mid', A.cue('मध्य'));
    const r = [[4.5, 51.9], [6.1, 51.8], [6.96, 50.94], [7.6, 50.35], [8.27, 50.0], [8.4, 49.0], [7.75, 48.58], [7.6, 47.56]].map((p) => m.xy(...p));
    return { svg: `${m.base()}<path class="rhine" d="M${r.map((p) => p.join(' ')).join('L')}" stroke="#2E6E8E" stroke-width="10" fill="none"/>
      ${pts.map((p) => { const [x, y] = m.xy(...p); return `<g class="ev"><circle cx="${x}" cy="${y}" r="20" fill="#C2263A" stroke="#FFF" stroke-width="5"/></g>`; }).join('')}
      ${tag(560, 140, 'मध्य युग: कई नाच-महामारियाँ', { size: 44, fill: '#F0D27A', cls: 'tag mid' })}${tag(1400, 960, 'राइन नदी के आसपास', { size: 44, fill: '#FFF', cls: 'tag rh' })}` };
  },

  s22(A) {
    A.pop('.today', A.cue('आज'));
    A.tween('.ppl .cw', A.cue('फैल'), 0.5, { opacity: 0.2 }, { opacity: 1 }, 'none', { stagger: 0.25 });
    A.tween('.wave', A.cue('तनाव'), 2.4, { scale: 0.2, opacity: 0.9, ...C }, { scale: 3, opacity: 0, ...C }, 'power1.out', { repeat: 2 });
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#DDE6EE"/><rect x="-200" y="880" width="2320" height="700" fill="#9AA4AE"/>
      <circle class="wave" cx="400" cy="700" r="200" fill="none" stroke="#7A4AB0" stroke-width="10"/>
      <g class="ppl">${T.crowd(240, 1100, 8, 0.6, { outfits: ['suit', 'dress', 'sweater', 'tourist', 'suit', 'dress', 'sweater', 'labcoat'], faces: ['worried', 'scared', 'worried', 'scared', 'shock', 'worried', 'scared', 'worried'], gap: 200 })}</g>
      ${tag(960, 140, 'आज भी: मास हिस्टीरिया', { size: 50, fill: '#F0D27A', cls: 'tag today' })}${tag(960, 260, 'डर एक से दूसरे में फैलता है', { size: 42, fill: '#FFF' })}` };
  },

  s23(A) {
    dance(A, 0.2);
    A.pop('.y500', A.cue('पाँच'));
    A.pop('.q1', A.cue('फफूंद')); A.pop('.q2', A.cue('डर'));
    A.pop('.cmt', A.cue('कमेंट'));
    rise(A, '.kid', A.cue('आपको'));
    A.tween('.sub', A.cue('कमेंट') + 0.8, 0.6, { scale: 0, ...C }, { scale: 1, ...C }, 'back.out(2)');
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.06, x: 0 });
    return { svg: `${T.sky('dusk', { seed: 23, horizon: 700 })}${V.cathedral(300, 840, 0.6)}${V.row(840, { seed: 24, x0: 560 })}${V.street(840)}<g opacity="0.7">${dancers(600, 1000, 4, 0.5, 220)}</g>
      ${tag(960, 110, '500 साल बाद भी रहस्य', { size: 46, fill: '#F0D27A', cls: 'tag y500' })}
      <g class="q1">${tag(700, 300, 'फफूंद?', { size: 50, fill: '#F7F1E3' })}</g><g class="q2">${tag(1220, 300, 'या डर?', { size: 50, fill: '#F7F1E3' })}</g>
      ${T.guy(1640, 1080, 0.8, { outfit: 'sweater', hair: 'curly', face: 'think', pose: 'chin', skin: K.skin[2], cls: 'kid' })}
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
    { id: 'st1', file: 'sting.wav', start: at('s01', 'बस'), dur: 3, vol: 0.4 }, { id: 'hb2', file: 'heartbeat.wav', start: at('s02', 'रुक'), dur: 4, vol: 0.3, fadeOut: 1 },
    { id: 'wh3', file: 'whoosh.wav', start: at('s03', 'खोलेंगे'), dur: 1.4, vol: 0.4 }, { id: 'bl4', file: 'bell.wav', start: at('s04', 'गिरजाघर'), dur: 5, vol: 0.35 },
    { id: 'th6', file: 'thunder.wav', start: at('s06', 'भगवान'), dur: 5, vol: 0.4 }, { id: 'st7', file: 'sting.wav', start: at('s07', 'नाचना'), dur: 3, vol: 0.35 },
    { id: 'hb9', file: 'heartbeat.wav', start: by.s09.start + 1, dur: 6, vol: 0.3, fadeOut: 1 }, { id: 'hb10', file: 'heartbeat.wav', start: at('s10', 'खून'), dur: 5, vol: 0.35, fadeOut: 1 },
    { id: 'cl11', file: 'clink.wav', start: at('s11', 'इलाज'), dur: 2, vol: 0.35 }, { id: 'dr12', file: 'drums.wav', start: at('s12', 'ढोल'), dur: by.s12.dur - (at('s12', 'ढोल') - by.s12.start), vol: 0.35, fadeOut: 1 },
    { id: 'dr13', file: 'drums.wav', start: by.s13.start, dur: by.s13.dur, vol: 0.4, fadeOut: 1 }, { id: 'st13', file: 'sting.wav', start: at('s13', 'उल्टी'), dur: 3, vol: 0.4 },
    { id: 'bm14', file: 'boom.wav', start: at('s14', 'असली'), dur: 3, vol: 0.35 }, { id: 'cl15', file: 'clink.wav', start: at('s15', 'रोक'), dur: 2, vol: 0.4 },
    { id: 'bl16', file: 'bell.wav', start: at('s16', 'पहाड़'), dur: 5, vol: 0.35 }, { id: 'sh17', file: 'shimmer.wav', start: at('s17', 'थम'), dur: 3, vol: 0.3 },
    { id: 'wh18', file: 'whoosh.wav', start: at('s18', 'अरगट'), dur: 1.4, vol: 0.35 }, { id: 'sh20', file: 'shimmer.wav', start: at('s20', 'ट्रान्स'), dur: 3, vol: 0.35 },
    { id: 'wh21', file: 'whoosh.wav', start: at('s21', 'राइन'), dur: 1.4, vol: 0.3 }, { id: 'hb22', file: 'heartbeat.wav', start: at('s22', 'तनाव'), dur: 4, vol: 0.3 },
    { id: 'bl23', file: 'bell.wav', start: by.s23.start + 0.5, dur: 6, vol: 0.3 },
  ];
}

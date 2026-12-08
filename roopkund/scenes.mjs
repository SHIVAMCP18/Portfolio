// रूपकुंड — कंकालों की झील. Comic style (lib/toon.mjs + lib/himalaya.mjs). Maps: coastlines only.
import * as L from '../lib/inkamber.mjs';
import * as M from '../lib/maps.mjs';
import * as T from '../lib/toon.mjs';
import * as H from '../lib/himalaya.mjs';
import { fonts, css as baseCss, HF, HT, tag, big, txt, yr, C, B } from '../lib/hindi-film.mjs';
const { g } = L;
const K = T.T;
export { fonts };
export const title = 'रूपकुंड — कंकालों की झील';
export const css = baseCss + `
.clue{position:absolute;right:40px;top:30px;z-index:42;padding:8px 26px;border-radius:12px;background:rgba(10,16,28,.82);border:3px solid #E8C25A;color:#F0D27A;font:800 36px ${HF};box-shadow:0 6px 20px rgba(0,0,0,.4)}
.clue b{color:#FFF;margin-left:8px}`;
export const defs = () => `<svg width="0" height="0" style="position:absolute"><defs>${T.toonDefs()}${H.himDefs()}</defs></svg>`;
const clue = (n, t) => `<div class="clue">सुराग #${n}<b>${t}</b></div>`;

export const chapters = {
  s04: [1, 'खोज'], s07: [2, 'देवी का श्राप'], s10: [3, 'पहली जाँच'], s14: [4, 'डीएनए का झटका'], s20: [5, 'तो सच क्या है?'], s23: [6, 'फ़ैसला'],
};
export const chapterSvg = (n, t) => `${T.sky('night', { seed: n + 3 })}${H.range(700, 'night', { seed: n + 20 })}${H.ground(820, 'snow', { seed: n })}${H.lake(960, 900, 260, 60, { night: true, bones: 0 })}${L.label(960, 400, `अध्याय ${n}`, { font: HT, weight: 700, size: 52, color: '#F0D27A', cls: 'chap-num' })}<line class="chap-rule" x1="660" y1="440" x2="1260" y2="440" stroke="#F0D27A" stroke-width="4"/>${L.label(960, 570, t, { font: HF, weight: 800, size: 116, color: '#FFFFFF', cls: 'chap-title', extra: 'paint-order="stroke" stroke="#0A101C" stroke-width="12"' })}`;

// ---------- helpers ----------
const RK = [79.73, 30.26];
const mc = {}; const mp = (v) => mc[JSON.stringify(v)] ||= M.makeMap(v, { sea: '#2E6E8E', land: '#E8D8A8' });
const snow = (A, sel = '.snowT', per = 9) => A.loop(sel, { y: 0, x: 0 }, { y: 1300, x: -120 }, per, 0, 'none');
const hailFall = (A, t, sel = '.hail', per = 1.1) => { A.fadeIn(sel, t, 0.3, 0); A.loop(sel, { y: 0 }, { y: 1300 }, per, t, 'none'); };
const bob = (A, sel, amp = 8, per = 2.4, rot = 1.2) => A.loop(sel, { y: 0, rotation: -rot, ...B }, { y: amp, rotation: rot, ...B }, per);
function blink(A, sel, times) { for (const t of times) { A.tween(`${sel} .eyes`, t, 0.07, { scaleY: 1, ...C }, { scaleY: 0.1, ...C }, 'none'); A.tween(`${sel} .eyes`, t + 0.07, 0.09, { scaleY: 0.1, ...C }, { scaleY: 1, ...C }, 'none'); } }
const talk = (A, sel, t0, t1) => { for (let t = t0; t < t1; t += 0.36) { A.tween(`${sel} .mo`, t, 0.18, { scaleY: 1, ...C }, { scaleY: 0.35, ...C }, 'sine.inOut'); A.tween(`${sel} .mo`, t + 0.18, 0.18, { scaleY: 0.35, ...C }, { scaleY: 1, ...C }, 'sine.inOut'); } };
function flashes(A, times) { for (const t of times) { A.tween('.flash', t, 0.06, { opacity: 0 }, { opacity: 0.8 }, 'none'); A.tween('.flash', t + 0.06, 0.4, { opacity: 0.8 }, { opacity: 0 }, 'power2.out'); A.tween('.bolt', t, 0.05, { opacity: 0 }, { opacity: 1 }, 'none'); A.tween('.bolt', t + 0.3, 0.2, { opacity: 1 }, { opacity: 0 }, 'none'); } }
const swapFace = (A, a, b, t) => { A.set(b, 0, { opacity: 0 }); A.set(a, t, { opacity: 0 }); A.set(b, t, { opacity: 1 }); };
const rise = (A, sel, t, d = 0.8) => A.tween(sel, t, d, { opacity: 0, y: 80 }, { opacity: 1, y: 0 }, 'back.out(1.4)');
const walk = (A, sel, t0, d, dx) => { A.tween(sel, t0, d, { x: -dx }, { x: 0 }, 'power1.out'); A.loop(`${sel} .guy, ${sel} .w`, { y: 0, ...B }, { y: -10, ...B }, 0.35, t0); };
const DARK = `<rect class="dark" x="-200" y="-200" width="2320" height="1500" fill="#05070F" opacity="0"/>`;
const scene = (mood = 'day', o = {}) => `${T.sky(mood, { seed: o.seed || 7, sunX: o.sunX })}${H.range(o.hz || 620, mood, { seed: o.seed || 11, trishul: o.tri })}${H.ground((o.hz || 620) + 80, o.ground || 'scree', { seed: o.seed || 4 })}`;
const sci = (x, y, s, o = {}) => T.guy(x, y, s, { outfit: 'labcoat', hair: 'curly', face: 'think', pose: 'hold', glasses: true, prop: T.props.paper, ...o });
const icon = (x, y, inner, label, cls) => g(cls, `<circle cx="${x}" cy="${y}" r="110" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/>${inner}${txt(x, y + 170, label, { size: 38, color: '#FFFFFF', font: HF, extra: 'paint-order="stroke" stroke="#0A101C" stroke-width="8"' })}`);
const xMark = (x, y, cls = 'xm') => `<path class="${cls}" d="M${x - 70} ${y - 70}l140 140M${x + 70} ${y - 70}l-140 140" stroke="#C2263A" stroke-width="22" stroke-linecap="round"/>`;
const head = (x, y, c, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><circle cx="0" cy="-34" r="20" fill="${c}" stroke="#1E1612" stroke-width="4"/><path d="M-26 4q0 -34 26 -34q26 0 26 34z" fill="${c}" stroke="#1E1612" stroke-width="4"/></g>`;

export const scenes = {
  s01(A) {
    snow(A);
    const tp = A.cue('पिघलती');
    A.tween('.icesheet', tp, 3, { opacity: 1 }, { opacity: 0 }, 'power1.inOut');
    A.tween('.dawn', tp - 1, 4, { opacity: 0 }, { opacity: 1 }, 'none');
    A.loop('.ripple', { scale: 0.6, opacity: 0.6, ...C }, { scale: 1.4, opacity: 0, ...C }, 2, tp + 1);
    const tk = A.cue('कंकाल');
    A.tween('.bigsk', tk - 0.2, 0.9, { opacity: 0, scale: 0.3, y: 120, ...C }, { opacity: 1, scale: 1, y: 0, ...C }, 'back.out(1.6)');
    A.pop('.hund', A.cue('सैकड़ों'));
    A.tween('.red', A.cue('सैकड़ों'), 0.6, { opacity: 0 }, { opacity: 0.35 }, 'power2.out');
    A.pop('.alt', A.cue('ऊँचाई'));
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.1, x: 0 }, 'sine.inOut');
    return { svg: `${T.sky('night', { seed: 1 })}<g class="dawn">${T.sky('dusk', { seed: 1, horizon: 600 })}</g>${H.range(620, 'night', { seed: 5, trishul: [1500, 0.8] })}${H.ground(720, 'snow', { seed: 2 })}${H.lake(960, 850, 420, 130, { night: true, bones: 20, seed: 8, frozen: true })}${H.snowfall()}
      ${tag(380, 160, '~5,000 मीटर ऊँचाई', { size: 40, fill: '#F0D27A', cls: 'tag alt' })}<rect class="red" x="-200" y="-200" width="2320" height="1500" fill="#5A0A14" opacity="0"/>
      ${H.skull(960, 560, 2.6, { cls: 'skull bigsk' })}${big(960, 950, 'सैकड़ों कंकाल', { size: 110, color: '#FFFFFF', cls: 'hund' })}`, over: '' };
  },

  s02(A) {
    const m = mp({ center: [80, 26], scale: 1500 });
    const [x, y] = m.xy(...RK);
    A.pop('.pin', A.cue('रूपकुंड') - 0.2);
    A.loop('.pin .pulse', { scale: 0.6, opacity: 0.9, ...C }, { scale: 2.2, opacity: 0, ...C }, 1.2, A.cue('रूपकुंड'));
    A.pop('.ttl', A.cue('रूपकुंड'));
    A.pop('.uk', A.cue('उत्तराखंड')); A.pop('.tri', A.cue('त्रिशूल'));
    A.tween('.card', A.cue('स्केलेटन'), 0.9, { opacity: 0, x: 400 }, { opacity: 1, x: 0 }, 'power3.out');
    A.pop('.num', A.cue('तीन'));
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.1, x: -60 });
    return { svg: `${m.base()}<g class="pin"><circle class="pulse" cx="${x}" cy="${y}" r="30" fill="#C2263A" opacity="0.6"/><circle cx="${x}" cy="${y}" r="16" fill="#C2263A" stroke="#FFF" stroke-width="5"/></g>
      ${big(x, y - 70, 'रूपकुंड', { size: 90, color: '#FFFFFF', cls: 'ttl' })}${tag(x - 40, y + 70, 'उत्तराखंड · चमोली', { size: 36, fill: '#F0D27A', cls: 'tag uk' })}${tag(x - 40, y + 150, 'त्रिशूल पर्वत के पास', { size: 34, fill: '#FFF', cls: 'tag tri' })}
      <g class="card"><rect x="1300" y="200" width="520" height="620" rx="22" fill="#0E1A2A" stroke="#F0D27A" stroke-width="6" filter="url(#tdrop)"/><clipPath id="rkcard"><rect x="1306" y="206" width="508" height="400" rx="16"/></clipPath><g clip-path="url(#rkcard)"><g transform="translate(1306 206) scale(0.2646 0.27)">${T.sky('day', { seed: 2 })}${H.range(620, 'day', { seed: 3, trishul: [960, 0.9] })}${H.ground(700, 'scree', { seed: 3 })}${H.lake(960, 1000, 560, 190, { bones: 18, seed: 4 })}</g></g>
        ${txt(1560, 680, 'स्केलेटन लेक', { size: 52, color: '#FFFFFF', font: HF })}${txt(1560, 740, 'कंकालों की झील', { size: 36, color: '#F0D27A', font: HF })}</g>
      ${tag(1560, 900, '300–800 लोगों के कंकाल', { size: 40, fill: '#C2263A', color: '#FFF', cls: 'tag num' })}` };
  },

  s03(A) {
    snow(A, '.snowT', 12);
    A.pop('.q1', A.cue('कौन')); A.pop('.q2', A.cue('वीरान')); A.pop('.q3', A.cue('साथ', 1));
    A.pop('.q4', A.cue('सच'));
    rise(A, '.det', A.cue('खोलेंगे') - 0.3); blink(A, '.det', [3, 9]);
    A.pop('.ic1', A.cue('लोककथा')); A.pop('.ic2', A.cue('डीएनए'));
    A.loop('.ic2 .dna', { scaleX: 1, ...C }, { scaleX: -1, ...C }, 1.6, A.cue('डीएनए'), 'sine.inOut');
    const qc = (x, y, t, cls, rot) => g(cls, `<g transform="rotate(${rot} ${x} ${y})"><rect x="${x - 220}" y="${y - 70}" width="440" height="140" rx="18" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/>${txt(x, y + 16, t, { size: 50, color: '#1E1612', font: HF })}</g>`);
    return { svg: `${scene('dusk', { seed: 9, hz: 640 })}${H.lake(960, 900, 380, 100, { bones: 16, seed: 2 })}${H.snowfall('snowT', 80, 3)}
      ${qc(380, 200, 'कौन थे?', 'q1', -4)}${qc(960, 160, 'यहाँ क्या कर रहे थे?', 'q2', 2)}${qc(1540, 220, 'एक साथ मौत?', 'q3', -3)}${T.verdict(1540, 400, 'या नहीं?', '#C2263A', 'stamp q4', 70)}
      ${T.guy(250, 1080, 0.85, { outfit: 'suit', hair: 'side', face: 'think', pose: 'chin', cls: 'det', prop: T.props.magnifier })}
      ${icon(1380, 640, `<g transform="translate(1380 700) scale(0.5) translate(-1380 -640)">${H.trident(1380, 760, 1)}</g>`, 'लोककथा', 'ic1')}${icon(1700, 640, H.dna(1700, 640, 170, 0.6), 'डीएनए', 'ic2')}` };
  },

  s04(A) {
    snow(A, '.snowT', 14);
    walk(A, '.rng', 0.4, 3.5, 700);
    const th = A.cue('हड्डियाँ');
    swapFace(A, '.rng .f1', '.rng .f2', A.cue('देखा'));
    A.pop('.bp1', th, 0.5, 0.08); A.pop('.nm', 1.2);
    A.tween('.zoomb', th, 1.4, { scale: 1, ...C }, { scale: 1.06, ...C }, 'power1.inOut');
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.08, x: 60 });
    return { svg: `${scene('day', { seed: 12, hz: 600, tri: [1450, 0.7] })}<g class="zoomb">${H.lake(1180, 880, 440, 130, { bones: 22, seed: 6 })}</g>
      ${g('bp1', [[820, 930], [900, 980], [1560, 940], [1640, 900], [1500, 1010]].map(([x, y], i) => i % 2 ? H.skull(x, y, 0.6, { rot: i * 12 }) : `<g>${H.bone(x, y, 90, i * 40)}</g>`).join(''))}
      <g class="rng">${g('f1', T.guy(560, 1070, 0.8, { outfit: 'khaki', hair: 'cap', capColor: '#8C7A52', face: 'neutral', pose: 'down', mustache: true, skin: K.skin[2] }))}${g('f2', T.guy(560, 1070, 0.8, { outfit: 'khaki', hair: 'cap', capColor: '#8C7A52', face: 'shock', pose: 'cheeks', mustache: true, skin: K.skin[2] }))}</g>
      ${tag(560, 320, 'एच. के. माधवाल — फ़ॉरेस्ट रेंजर', { size: 36, fill: '#F0D27A', cls: 'tag nm' })}${H.snowfall('snowT', 60, 7)}`, over: `${clue(1, 'खोज')}${yr('1942', 'दूसरा विश्व युद्ध')}` };
  },

  s05(A) {
    A.pop('.hair', A.cue('बाल'));
    const tj = A.cue('जापानी');
    A.tween('.sold', tj, 1, { opacity: 0, x: -300 }, { opacity: 0.9, x: 0 }, 'power2.out');
    A.pop('.qm', tj + 0.6);
    const tp = A.cue('पुरानी');
    A.tween('.sold, .qm', tp - 0.4, 0.6, { opacity: 0.9 }, { opacity: 0 }, 'power1.in');
    A.pop('.old', tp);
    blink(A, '.off', [2, 6]);
    return { svg: `${scene('storm', { seed: 15, hz: 600 })}<rect x="-200" y="-200" width="2320" height="1500" fill="#0A101C" opacity="0.25"/>
      ${g('closeb', `${H.skull(520, 620, 2.2, {})}${H.bone(420, 760, 220, 10)}${H.bone(640, 800, 180, -30)}`)}${tag(520, 300, 'ठंड ने बाल और मांस तक बचा रखे थे', { size: 36, fill: '#F0D27A', cls: 'tag hair' })}
      <g class="sold" opacity="0">${[0, 1, 2].map((i) => T.guy(1150 + i * 170, 1060, 0.62, { outfit: 'khaki', hair: 'cap', capColor: '#4E5A40', face: 'neutral', pose: 'down', skin: K.skin[4] })).join('')}</g>
      ${T.bubble(1320, 260, 'जापानी सैनिक?', { size: 46, tail: 1 }, 'bubble qm')}${T.guy(1760, 1070, 0.75, { outfit: 'officer', hair: 'officer', face: 'worried', pose: 'chin', mustache: true, cls: 'off' })}
      ${T.verdict(1300, 540, 'कहीं ज़्यादा पुरानी!', '#C2263A', 'stamp old', 72)}`, over: clue(1, 'खोज') };
  },

  s06(A) {
    snow(A, '.snowT', 12);
    A.pop('.p1', A.cue('सेना')); A.pop('.p2', A.cue('व्यापारी')); A.pop('.p3', A.cue('बलिदान'));
    A.loop('.pan .veh', { y: 0 }, { y: 8 }, 1.6);
    A.pop('.pan .qs', A.cue('बलिदान') + 0.8, 0.5, 0.2);
    const panel = (x, cls, inner, l1) => g(`pan ${cls}`, `<rect x="${x - 290}" y="150" width="580" height="740" rx="20" fill="#0E1A2A" stroke="#F0D27A" stroke-width="6"/><clipPath id="pc${x}"><rect x="${x - 284}" y="156" width="568" height="540" rx="14"/></clipPath><g clip-path="url(#pc${x})"><g transform="translate(${x - 284} 156)"><rect width="568" height="540" fill="#9FD0E6"/>${H.range(330, 'day', { seed: x, peaks: [[100, 300, 220], [380, 360, 260]] }).replace(/class="rfar"/, 'class="rfar0"')}<rect y="420" width="568" height="120" fill="#8E8676"/><g class="veh">${inner}</g></g></g>${txt(x, 780, l1, { size: 46, color: '#FFFFFF', font: HF })}${T.verdict(x, 860, '?', '#C2263A', 'stamp qs', 60)}`);
    return { svg: `${T.sky('night', { seed: 6 })}${H.range(760, 'night', { seed: 9 })}${H.snowfall('snowT', 60, 4)}
      ${panel(340, 'p1', [0, 1, 2].map((i) => T.guy(150 + i * 130, 520, 0.42, { outfit: 'khaki', hair: 'turban', capColor: '#C2263A', face: 'angry', pose: i === 1 ? 'point' : 'down', skin: K.skin[i + 1] })).join('') + H.flag(470, 520, 260, '#C2263A'), 'तिब्बत जाती सेना?')}
      ${panel(960, 'p2', [0, 1].map((i) => T.guy(180 + i * 200, 520, 0.42, { outfit: 'porter', hair: 'topi', face: 'worried', pose: 'hold', skin: K.skin[i + 2], prop: T.props.book('#7A4A26') })).join('') + H.skull(470, 470, 0.7), 'महामारी में व्यापारी?')}
      ${panel(1580, 'p3', T.guy(284, 520, 0.5, { outfit: 'pilgrim', hair: 'bald', face: 'think', pose: 'up', skin: K.skin[1], beard: true, hairColor: K.hair[3] }), 'धार्मिक बलिदान?')}` };
  },

  s07(A) {
    A.drift('.clouds', 0, A.dur, { x: 0 }, { x: -140 });
    A.tween('.trident', A.cue('नंदा'), 1.2, { opacity: 0, scale: 0.4, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.5)');
    A.loop('.trident', { scale: 1, ...C }, { scale: 1.05, ...C }, 1.4, A.cue('नंदा') + 1.2);
    A.pop('.nd', A.cue('नंदा') + 0.3);
    A.pop('.vil', 0.3);
    walk(A, '.proc', A.cue('यात्रा'), 5, 900);
    A.loop('.proc .flg', { scaleX: 1, transformOrigin: '0% 50%' }, { scaleX: 0.75, transformOrigin: '0% 50%' }, 0.5, A.cue('यात्रा'));
    A.pop('.n12', A.cue('बारह')); A.pop('.rj', A.cue('जात'));
    A.draw('.route', A.cue('रूपकुंड') - 0.3, 2);
    A.pop('.rk', A.cue('रूपकुंड') + 1.4);
    const house = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-90" y="-120" width="180" height="120" fill="#D8C8A8" stroke="#1E1612" stroke-width="5"/><path d="M-110 -120l110 -80l110 80z" fill="#6A6E78" stroke="#1E1612" stroke-width="5"/><rect x="-20" y="-70" width="40" height="70" fill="#5E3818" stroke="#1E1612" stroke-width="4"/><rect x="-70" y="-96" width="30" height="30" fill="#FFE27A" stroke="#1E1612" stroke-width="3"/></g>`;
    return { svg: `${T.sky('day', { seed: 17, sunX: 300 })}${H.range(560, 'day', { seed: 21, trishul: [1350, 0.85] })}${H.ground(650, 'meadow', { seed: 7 })}${H.trident(1350, 430, 0.7)}
      ${g('vil', `${house(260, 760, 0.9)}${house(470, 720, 0.7)}${house(120, 700, 0.6)}`)}
      <path class="route" d="M700 980Q1000 860 1150 760T1500 640" pathLength="1" stroke-dasharray="0.03 0.02" fill="none" stroke="#C2263A" stroke-width="10" stroke-linecap="round"/>${H.lake(1560, 640, 90, 26, { bones: 0 })}${tag(1560, 590, 'रूपकुंड', { size: 32, fill: '#FFF', cls: 'tag rk' })}
      <g class="proc">${[0, 1, 2, 3, 4].map((i) => `<g class="w">${T.guy(300 + i * 130, 1070, 0.5, { outfit: i === 2 ? 'kurta' : 'pilgrim', hair: i % 2 ? 'topi' : 'turban', capColor: i % 2 ? '#2A3A2A' : '#E2B04A', face: 'happy', pose: i === 0 ? 'wave' : 'down', skin: K.skin[(i + 1) % 4] })}</g>`).join('')}${H.flag(820, 1060, 330)}</g>
      ${tag(1350, 120, 'नंदा देवी — पहाड़ों की बेटी', { size: 40, fill: '#F0D27A', cls: 'tag nd' })}${tag(560, 160, 'हर 12 साल', { size: 44, fill: '#C2263A', color: '#FFF', cls: 'tag n12' })}${tag(560, 250, 'नंदा देवी राज जात', { size: 40, fill: '#FFF', cls: 'tag rj' })}` };
  },

  s08(A) {
    A.drift('.clouds', 0, A.dur, { x: 0 }, { x: -120 });
    A.tween('.parade', 0.2, A.dur - 0.2, { x: -500 }, { x: 260 }, 'none');
    A.loop('.parade .w', { y: 0, ...B }, { y: -10, ...B }, 0.4, 0);
    A.pop('.kg', A.cue('जसधवल')); A.pop('.qn', A.cue('बलम्पा'));
    A.pop('.srv', A.cue('नौकर')); A.pop('.dh', A.cue('ढोल'));
    A.loop('.dhol', { rotation: -6, ...C }, { rotation: 6, ...C }, 0.25, A.cue('ढोल'));
    A.pop('.dn', A.cue('नर्तकियाँ'));
    A.loop('.dancer', { rotation: -8, ...B }, { rotation: 8, ...B }, 0.4, A.cue('नर्तकियाँ'));
    A.pop('.kn', A.cue('कन्नौज'));
    A.pop('.notes', A.cue('ढोल'), 0.4, 0.1);
    return { svg: `${T.sky('day', { seed: 19 })}${H.range(560, 'day', { seed: 23 })}${H.ground(640, 'meadow', { seed: 9 })}
      <g class="parade">${[
        `<g class="w">${T.guy(200, 1060, 0.62, { outfit: 'porter', hair: 'topi', face: 'neutral', pose: 'hold', skin: K.skin[3], prop: T.props.book('#7A4A26') })}</g>`,
        `<g class="w">${T.guy(380, 1060, 0.62, { outfit: 'kurta', hair: 'turban', capColor: '#C2263A', face: 'happy', pose: 'hold', skin: K.skin[2] })}${g('dhol', H.dhol(380, 920, 0.9))}</g>`,
        `<g class="w dancer">${T.guy(560, 1060, 0.6, { outfit: 'lehenga', hair: 'bun', face: 'happy', pose: 'up', skin: K.skin[1] })}</g>`,
        `<g class="w dancer">${T.guy(720, 1060, 0.6, { outfit: 'lehenga', hair: 'long', hairColor: K.hair[0], face: 'happy', pose: 'up', skin: K.skin[0] })}</g>`,
        `<g class="w">${T.guy(940, 1060, 0.78, { outfit: 'royal', hair: 'crown', face: 'proud', pose: 'hips', mustache: true, skin: K.skin[1] })}</g>`,
        `<g class="w">${T.guy(1130, 1060, 0.7, { outfit: 'lehenga', hair: 'long', face: 'smile', pose: 'down', skin: K.skin[4] })}</g>`,
        `<g class="w">${T.guy(1310, 1060, 0.62, { outfit: 'porter', hair: 'topi', face: 'worried', pose: 'hold', skin: K.skin[2], prop: T.props.book('#5E3818') })}</g>`,
      ].join('')}</g>
      ${g('notes', ['♪', '♫', '♪'].map((n, i) => txt(300 + i * 140, 600 - (i % 2) * 60, n, { size: 70, color: '#C2263A' })).join(''))}
      ${tag(960, 150, 'कन्नौज के राजा जसधवल', { size: 44, fill: '#F0D27A', cls: 'tag kg' })}${tag(960, 240, 'रानी बलम्पा', { size: 38, fill: '#FFF', cls: 'tag qn' })}
      ${tag(1650, 330, 'नौकर', { size: 36, fill: '#FFF', cls: 'tag srv' })}${tag(1650, 410, 'ढोल-नगाड़े', { size: 36, fill: '#FFF', cls: 'tag dh' })}${tag(1650, 490, 'नर्तकियाँ', { size: 36, fill: '#C2263A', color: '#FFF', cls: 'tag dn' })}${tag(300, 150, 'लोककथा', { size: 34, fill: '#2A3A5E', color: '#FFF', cls: 'tag kn' })}` };
  },

  s09(A) {
    const ta = A.cue('क्रोध');
    A.tween('.stormy', ta - 1, 2, { opacity: 0 }, { opacity: 1 }, 'power1.inOut');
    A.tween('.trident', ta, 0.6, { opacity: 0, scale: 0.6, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(2)');
    A.loop('.trident', { opacity: 1 }, { opacity: 0.6 }, 0.3, ta + 0.6);
    const th = A.cue('ओले');
    hailFall(A, th);
    swapFace(A, '.calm', '.panic', th + 0.4);
    A.loop('.panic .guy', { x: -6 }, { x: 6 }, 0.12, th + 0.4);
    flashes(A, [ta + 0.3, th + 0.8, th + 2.6]);
    const te = A.cue('ख़त्म');
    A.tween('.dark', te, 1.2, { opacity: 0 }, { opacity: 0.85 }, 'power1.in');
    A.tween('.after', te + 1, 1.2, { opacity: 0 }, { opacity: 1 }, 'power1.out');
    A.pop('.song', A.cue('लोकगीतों'));
    A.loop('.song .nt', { y: 0, opacity: 1 }, { y: -40, opacity: 0.3 }, 1.2, A.cue('लोकगीतों'));
    const party = (face, pose, cls) => g(cls, [0, 1, 2, 3, 4].map((i) => T.guy(360 + i * 170, 1060, 0.55, { outfit: ['royal', 'lehenga', 'porter', 'pilgrim', 'lehenga'][i], hair: ['crown', 'bun', 'topi', 'turban', 'long'][i], face, pose, skin: K.skin[i % 5], mustache: i === 0 })).join(''));
    return { svg: `${T.sky('dusk', { seed: 9 })}<g class="stormy">${T.sky('storm', { seed: 9 })}</g>${T.lightningBolt(1500, -40, 1.2)}${H.range(600, 'storm', { seed: 29, trishul: [1400, 0.8] })}${H.ground(680, 'snow', { seed: 5 })}${H.trident(1400, 330, 0.8)}
      ${party('smile', 'down', 'calm')}${party('scream', 'head', 'panic')}${H.hail('hail', 70, 4, 13)}${DARK}
      <g class="after" opacity="0">${H.lake(960, 860, 400, 110, { night: true, bones: 26, seed: 13 })}</g>
      ${g('song', `${tag(960, 200, 'पहाड़ के लोकगीतों में आज भी', { size: 42, fill: '#F0D27A' })}${['♪', '♫', '♪', '♫'].map((n, i) => `<g class="nt">${txt(700 + i * 170, 330, n, { size: 64, color: '#F0D27A' })}</g>`).join('')}`)}${T.flashRect()}` };
  },

  s10(A) {
    snow(A, '.snowT', 14);
    walk(A, '.team', 0.3, 3, 600);
    A.pop('.tent', 1.4);
    A.pop('.y04', 0.5);
    A.pop('.mag', A.cue('बारीकी'));
    blink(A, '.team', [3.5, 8]);
    return { svg: `${scene('day', { seed: 31, hz: 600, tri: [1500, 0.7] })}${H.lake(1380, 880, 380, 120, { bones: 22, seed: 9 })}${H.tent(1780, 760, 0.6, '#E8742A')}
      <g class="team">${sci(500, 1070, 0.75, { face: 'smile', skin: K.skin[2], pose: 'point' })}${T.guy(700, 1070, 0.72, { outfit: 'parka', hair: 'beanie', face: 'happy', pose: 'wave', skin: K.skin[1] })}${sci(890, 1070, 0.72, { hair: 'bun', hairColor: K.hair[0], skin: K.skin[3], face: 'think', glasses: false, prop: T.props.magnifier, pose: 'chin', cls: 'mag2' })}</g>
      ${g('mag', `<circle cx="1320" cy="880" r="110" fill="#DFF2F8" fill-opacity="0.3" stroke="#1E1612" stroke-width="12"/><path d="M1400 960l90 90" stroke="#5E3818" stroke-width="26" stroke-linecap="round"/>`)}${H.snowfall('snowT', 50, 8)}`, over: `${clue(2, 'जाँच')}${yr('2004', 'वैज्ञानिकों की टीम')}` };
  },

  s11(A) {
    A.tween('.bigsk', 0.2, 1, { opacity: 0, scale: 0.5, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.5)');
    A.pop('.sw', A.cue('तलवार')); A.pop('.sp', A.cue('भाले'));
    A.pop('.xm1', A.cue('नहीं') + 0.1); A.pop('.xm2', A.cue('नहीं') + 0.3);
    const tu = A.cue('ऊपर');
    A.tween('.ball', A.cue('गोल'), 1.2, { y: -500, opacity: 1 }, { y: 0, opacity: 1 }, 'power2.in');
    A.tween('.ball', A.cue('गोल') + 1.2, 0.4, { opacity: 1 }, { opacity: 0 }, 'none');
    A.tween('.flash', A.cue('गोल') + 1.2, 0.1, { opacity: 0 }, { opacity: 0.5 }, 'none'); A.tween('.flash', A.cue('गोल') + 1.3, 0.5, { opacity: 0.5 }, { opacity: 0 }, 'none');
    A.pop('.dentm', A.cue('गोल') + 1.2);
    A.pop('.up', tu);
    A.pop('.hd', A.cue('सिर')); A.pop('.sh', A.cue('कंधों'));
    return { svg: `<rect x="-200" y="-200" width="2320" height="1500" fill="url(#hlab)"/><circle cx="960" cy="520" r="520" fill="url(#tspot)"/>
      ${H.skull(960, 760, 4.2, { cls: 'skull bigsk' })}${g('dentm', `<ellipse cx="900" cy="430" rx="80" ry="36" fill="#C9BC9A" stroke="#1E1612" stroke-width="6"/><path d="M820 410l-50 -40M980 410l50 -40M900 390v-60" stroke="#C2263A" stroke-width="10" stroke-linecap="round"/>`)}
      <g class="ball"><circle cx="900" cy="380" r="56" fill="#F4FAFF" stroke="#9EC0D4" stroke-width="6"/></g>
      ${g('sw', `<path d="M260 760l220 -300" stroke="#9AA7B0" stroke-width="26" stroke-linecap="round"/><path d="M250 780l40 -60M220 740l80 40" stroke="#5E3818" stroke-width="18" stroke-linecap="round"/>${txt(360, 860, 'तलवार', { size: 40, color: '#1E1612', font: HF })}`)}${xMark(370, 610, 'xm1')}
      ${g('sp', `<path d="M1520 820l200 -380" stroke="#8A5A2E" stroke-width="16" stroke-linecap="round"/><path d="M1720 440l-10 -70l50 50z" fill="#9AA7B0" stroke="#1E1612" stroke-width="4"/>${txt(1620, 880, 'भाला', { size: 40, color: '#1E1612', font: HF })}`)}${xMark(1620, 630, 'xm2')}
      ${tag(960, 120, 'गोल, भारी चीज़ — ऊपर से', { size: 46, fill: '#C2263A', color: '#FFF', cls: 'tag up' })}${tag(560, 1000, 'सिर', { size: 40, fill: '#F0D27A', cls: 'tag hd' })}${tag(1360, 1000, 'कंधे', { size: 40, fill: '#F0D27A', cls: 'tag sh' })}${T.flashRect()}`, over: clue(2, 'चोटें') };
  },

  s12(A) {
    const th = A.cue('ओले');
    hailFall(A, 0.4, '.hail', 1.0);
    A.pop('.hb', th);
    A.tween('.cmp', A.cue('क्रिकेट'), 0.8, { opacity: 0, scale: 0.4, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.8)');
    A.pop('.nohide', A.cue('छिपने'));
    A.loop('.pil .guy', { x: -5 }, { x: 5 }, 0.14, 0.5);
    flashes(A, [1, 4.5, A.cue('छिपने')]);
    A.pop('.truth', A.cue('टुकड़ा'));
    return { svg: `${T.sky('storm', { seed: 33 })}${T.lightningBolt(400, -40, 1)}${H.range(600, 'storm', { seed: 34 })}${H.ground(680, 'snow', { seed: 6 })}
      <g class="pil">${[0, 1, 2, 3].map((i) => T.guy(220 + i * 170, 1060, 0.55, { outfit: i % 2 ? 'porter' : 'pilgrim', hair: i % 2 ? 'topi' : 'turban', face: 'scream', pose: 'head', skin: K.skin[(i + 1) % 5] })).join('')}</g>${H.hail('hail', 80, 12, 14)}
      ${g('cmp', `<rect x="1060" y="250" width="680" height="440" rx="24" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/><circle cx="1250" cy="460" r="110" fill="#F4FAFF" stroke="#9EC0D4" stroke-width="8"/>${txt(1250, 640, 'ओला', { size: 44, color: '#1E1612', font: HF })}${txt(1400, 480, '≈', { size: 90, color: '#1E1612' })}<circle cx="1560" cy="460" r="110" fill="#B0202A" stroke="#1E1612" stroke-width="6"/><path d="M1470 400q90 60 180 0M1470 520q90 -60 180 0" stroke="#F4F1EA" stroke-width="6" fill="none" stroke-dasharray="12 10"/>${txt(1560, 640, 'क्रिकेट गेंद', { size: 44, color: '#1E1612', font: HF })}`)}
      ${tag(1400, 160, 'विशाल ओले?', { size: 46, fill: '#F0D27A', cls: 'tag hb' })}${tag(1400, 780, 'छिपने की कोई जगह नहीं', { size: 40, fill: '#C2263A', color: '#FFF', cls: 'tag nohide' })}${T.verdict(1400, 920, 'लोककथा में सच?', '#1F9A5A', 'stamp truth', 66)}${T.flashRect()}`, over: clue(3, 'ओले') };
  },

  s13(A) {
    snow(A, '.snowT', 14);
    A.pop('.nofight', A.cue('लड़ाई'));
    A.pop('.cw0', A.cue('आदमी')); A.pop('.cw1', A.cue('औरतें')); A.pop('.cw2', A.cue('उम्र')); A.pop('.cw3', A.cue('उम्र') + 0.3);
    A.pop('.pil', A.cue('तीर्थयात्री'));
    A.pop('.c9', A.cue('नौवीं'));
    A.tween('.closed', A.cue('बंद'), 0.6, { opacity: 0, scale: 2.4, rotation: -20, ...C }, { opacity: 1, scale: 1, rotation: -8, ...C }, 'power4.in');
    A.tween('.cam', A.cue('बंद') + 0.55, 0.06, { x: 0 }, { x: 10 }, 'none', { repeat: 5, yoyo: true });
    return { svg: `${scene('day', { seed: 37, hz: 620 })}${H.snowfall('snowT', 50, 9)}
      ${g('nofight', `<path d="M260 300l160 160M420 300l-160 160" stroke="#9AA7B0" stroke-width="20" stroke-linecap="round"/>${xMark(340, 380)}${txt(340, 560, 'लड़ाई का सबूत नहीं', { size: 40, color: '#FFFFFF', font: HF, extra: 'paint-order="stroke" stroke="#0A101C" stroke-width="8"' })}`)}
      ${T.guy(760, 1070, 0.7, { outfit: 'pilgrim', hair: 'turban', face: 'smile', cls: 'cw cw0', skin: K.skin[2], mustache: true })}${T.guy(950, 1070, 0.68, { outfit: 'lehenga', hair: 'bun', face: 'smile', cls: 'cw cw1', skin: K.skin[1] })}${T.guy(1130, 1070, 0.66, { outfit: 'kurta', hair: 'bald', hairColor: K.hair[3], beard: true, face: 'smile', cls: 'cw cw2', skin: K.skin[3] })}${T.guy(1290, 1070, 0.45, { outfit: 'pilgrim', hair: 'short', face: 'happy', cls: 'cw cw3', skin: K.skin[0] })}
      ${tag(1030, 300, 'तीर्थयात्री', { size: 56, fill: '#F0D27A', cls: 'tag pil' })}${tag(1030, 400, '~नौवीं सदी · एक ही तूफ़ान', { size: 40, fill: '#FFF', cls: 'tag c9' })}${T.verdict(1580, 560, 'केस बंद', '#C2263A', 'stamp closed', 110)}`, over: clue(3, 'ओले') };
  },

  s14(A) {
    A.loop('.dna', { scaleX: 1, ...C }, { scaleX: -1, ...C }, 1.8, 0, 'sine.inOut');
    A.pop('.y19', A.cue('उन्नीस'));
    A.pop('.n16', A.cue('सोलह')); A.pop('.n38', A.cue('अड़तीस'));
    A.tween('.journal', A.cue('नेचर'), 0.9, { opacity: 0, y: 200, rotation: 8, ...C }, { opacity: 1, y: 0, rotation: -4, ...C }, 'back.out(1.5)');
    swapFace(A, '.s1a', '.s1b', A.cue('चौंका')); swapFace(A, '.s2a', '.s2b', A.cue('चौंका'));
    A.loop('.tube rect:last-child', { opacity: 1 }, { opacity: 0.5 }, 0.6, 0);
    blink(A, '.s1a', [2, 6]);
    return { svg: `<rect x="-200" y="-200" width="2320" height="1500" fill="url(#hlab)"/><rect x="-200" y="780" width="2320" height="600" fill="#9AAAB2"/>${H.labBench(560, 760, 900)}${H.dna(1180, 440, 640, 1)}
      ${sci(380, 1070, 0.7, { cls: 's1a', face: 'think', skin: K.skin[3] })}${sci(380, 1070, 0.7, { cls: 's1b', face: 'shock', pose: 'cheeks', skin: K.skin[3], prop: '' })}
      ${T.guy(760, 1070, 0.7, { outfit: 'labcoat', hair: 'bun', hairColor: K.hair[1], face: 'smile', pose: 'point', cls: 's2a', skin: K.skin[0] })}${T.guy(760, 1070, 0.7, { outfit: 'labcoat', hair: 'bun', hairColor: K.hair[1], face: 'scream', pose: 'cheeks', cls: 's2b', skin: K.skin[0] })}
      ${tag(1560, 260, '16 प्रयोगशालाएँ', { size: 44, fill: '#F0D27A', cls: 'tag n16' })}${tag(1560, 350, '38 कंकालों का डीएनए', { size: 40, fill: '#FFF', cls: 'tag n38' })}
      <g class="journal"><rect x="1420" y="460" width="300" height="400" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/><rect x="1420" y="460" width="300" height="90" fill="#C2263A"/>${txt(1570, 520, 'nature', { size: 50, color: '#FFF' })}${txt(1570, 600, 'COMMUNICATIONS', { size: 26, color: '#1E1612' })}${txt(1570, 680, 'ROOPKUND', { size: 34, color: '#1E1612' })}${txt(1570, 730, 'ANCIENT DNA', { size: 28, color: '#5A4330' })}${txt(1570, 820, '2019', { size: 30, color: '#5A4330' })}</g>`, over: `${clue(4, 'डीएनए')}${yr('2019')}` };
  },

  s15(A) {
    A.pop('.s1', A.cue('झटका'));
    A.pop('.nt', A.cue('नहीं'));
    A.draw('.axis', 0.4, 1.2);
    A.pop('.m1', A.cue('फ़ासला') - 0.6); A.pop('.m2', A.cue('फ़ासला') - 0.3);
    A.draw('.gap', A.cue('फ़ासला'), 1.2);
    A.pop('.k1', A.cue('फ़ासला') + 1);
    A.tween('.many', A.cue('कई'), 0.8, { opacity: 0, scale: 1.8, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    const X = (yr) => 240 + (yr - 600) / 1300 * 1440;
    return { svg: `${T.sky('night', { seed: 41 })}${H.range(820, 'night', { seed: 42 })}
      ${big(960, 150, 'पहला झटका', { size: 100, color: '#F0D27A', cls: 's1' })}${tag(960, 250, 'सब एक साथ नहीं मरे', { size: 46, fill: '#C2263A', color: '#FFF', cls: 'tag nt' })}
      <path class="axis" d="M${X(600)} 620H${X(1900)}" pathLength="1" stroke-dasharray="1" stroke="#F7F1E3" stroke-width="10" stroke-linecap="round"/>${[700, 900, 1100, 1300, 1500, 1700, 1900].map((y) => `<path d="M${X(y)} 600v40" stroke="#F7F1E3" stroke-width="5"/>${txt(X(y), 690, `${y}`, { size: 30, color: '#F7F1E3' })}`).join('')}
      <g class="m1"><rect x="${X(650)}" y="560" width="${X(1000) - X(650)}" height="60" rx="12" fill="#E8862A" stroke="#1E1612" stroke-width="5"/></g><g class="m2"><circle cx="${X(1800)}" cy="590" r="34" fill="#2EB0E0" stroke="#1E1612" stroke-width="5"/></g>
      <path class="gap" d="M${X(1000)} 520Q${X(1400)} 400 ${X(1800)} 530" pathLength="1" stroke-dasharray="1" fill="none" stroke="#F0D27A" stroke-width="8"/>${tag(X(1400), 400, '~1000 साल का फ़ासला', { size: 40, fill: '#F0D27A', cls: 'tag k1' })}
      ${big(960, 900, 'एक नहीं, कई हादसे', { size: 96, color: '#FFFFFF', cls: 'many' })}`, over: clue(4, 'डीएनए') };
  },

  s16(A) {
    A.pop('.ga', A.cue('समूह'));
    for (let i = 0; i < 23; i++) A.pop(`.hA${i}`, A.cue('तेईस') + i * 0.05);
    A.pop('.sa', A.cue('दक्षिण'));
    A.pop('.cent', A.cue('सातवीं'));
    A.pop('.ev', A.cue('अलग'), 0.5, 0.2);
    const X = (y) => 1100 + (y - 600) / 500 * 700;
    return { svg: `<rect x="-200" y="-200" width="2320" height="1500" fill="#14213A"/>${H.range(980, 'night', { seed: 44 })}
      ${tag(560, 140, 'समूह A · 23 लोग', { size: 52, fill: '#E8862A', color: '#FFF', cls: 'tag ga' })}
      ${Array.from({ length: 23 }, (_, i) => `<g class="hA${i}">${head(200 + (i % 6) * 125, 330 + Math.floor(i / 6) * 140, '#E8862A', 1.3)}</g>`).join('')}
      ${tag(560, 930, 'दक्षिण एशिया — आज के भारतीयों जैसे', { size: 40, fill: '#FFF', cls: 'tag sa' })}
      <g class="cent"><path d="M${X(600)} 520H${X(1100)}" stroke="#F7F1E3" stroke-width="8"/>${[600, 700, 800, 900, 1000, 1100].map((y) => `<path d="M${X(y)} 505v30" stroke="#F7F1E3" stroke-width="5"/>${txt(X(y), 580, `${y}`, { size: 28, color: '#F7F1E3' })}`).join('')}${txt(X(850), 420, '7वीं – 10वीं सदी', { size: 50, color: '#E8862A', font: HF })}</g>
      <g class="ev">${[650, 760, 830, 920, 990].map((y, i) => `<g>${H.skull(X(y), 500 - (i % 2) * 20, 0.45, {})}</g>`).join('')}</g>${tag(X(850), 700, 'अलग-अलग मौकों पर', { size: 38, fill: '#F0D27A', cls: 'tag evt' })}`, over: clue(5, 'समूह A') };
  },

  s17(A) {
    const m = mp({ center: [52, 31], scale: 900 });
    const cr = [24.9, 35.2];
    A.pop('.s2', A.cue('झटका'));
    A.pop('.rk', 0.3);
    for (let i = 0; i < 14; i++) A.pop(`.hB${i}`, A.cue('चौदह') + i * 0.05);
    A.pop('.crete', A.cue('ग्रीस'));
    A.draw('.arc .shaft', A.cue('ग्रीस') + 0.5, 2); A.pop('.arc .head', A.cue('ग्रीस') + 2.4);
    A.pop('.yr18', A.cue('अठारह'));
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.06, x: 0 });
    return { svg: `${m.base()}${M.place(m, 'रूपकुंड', ...RK, { cls: 'rk', size: 40, color: '#C2263A', dy: 50 })}${M.place(m, 'ग्रीस / क्रीट', ...cr, { cls: 'crete', size: 40, color: '#2EB0E0', anchor: 'end', dx: -18, dy: -24 })}
      ${M.arrow(m, cr, [RK[0] - 1.2, RK[1] + 0.4], { cls: 'arc', color: '#2EB0E0', bend: -0.18 })}
      ${big(960, 120, 'दूसरा झटका', { size: 90, color: '#FFFFFF', cls: 's2' })}
      <g><rect x="1240" y="640" width="600" height="380" rx="22" fill="#0E1A2A" stroke="#2EB0E0" stroke-width="6" class="hB0"/>${Array.from({ length: 14 }, (_, i) => `<g class="hB${i}">${head(1310 + (i % 7) * 76, 760 + Math.floor(i / 7) * 110, '#2EB0E0', 1)}</g>`).join('')}${txt(1540, 990, 'समूह B · 14 लोग', { size: 44, color: '#FFFFFF', font: HF })}</g>
      ${tag(600, 960, 'सिर्फ़ ~200 साल पहले · ~1800', { size: 42, fill: '#F0D27A', cls: 'tag yr18' })}`, over: clue(6, 'समूह B') };
  },

  s18(A) {
    const m = mp({ center: [70, 27], scale: 760 });
    const sea = [102, 14], cr = [24.9, 35.2];
    A.pop('.sea', A.cue('दक्षिण'));
    A.draw('.arc2 .shaft', A.cue('दक्षिण') + 0.3, 1.6); A.pop('.arc2 .head', A.cue('दक्षिण') + 1.8);
    A.pop('.one', A.cue('इंसान'));
    A.tween('.qq', A.cue('यूरोप'), 1, { opacity: 0, scale: 0.3, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(2)');
    A.loop('.qq', { rotation: -6, ...C }, { rotation: 6, ...C }, 0.8, A.cue('यूरोप') + 1);
    rise(A, '.det', A.cue('जवाब')); blink(A, '.det', [A.cue('जवाब') + 1.5]);
    return { svg: `${m.base()}${M.place(m, 'रूपकुंड', ...RK, { size: 36, color: '#C2263A', dy: 46 })}${M.place(m, 'ग्रीस / क्रीट', ...cr, { size: 32, color: '#2EB0E0', anchor: 'end', dx: -18 })}${M.place(m, 'दक्षिण-पूर्व एशिया', ...sea, { cls: 'sea', size: 36, color: '#7AC26A' })}
      ${M.arrow(m, sea, [RK[0] + 1, RK[1] - 0.6], { cls: 'arc2', color: '#7AC26A', bend: 0.2 })}
      ${tag(560, 200, 'समूह C · सिर्फ़ 1 इंसान', { size: 44, fill: '#7AC26A', color: '#FFF', cls: 'tag one' })}
      ${big(960, 640, '?', { size: 320, color: '#F0D27A', cls: 'qq' })}${T.guy(300, 1080, 0.8, { outfit: 'suit', hair: 'side', face: 'worried', pose: 'shrug', cls: 'det' })}`, over: clue(7, 'समूह C') };
  },

  s19(A) {
    A.tween('.labs', 0.2, 0.8, { opacity: 0 }, { opacity: 1 }, 'power1.out');
    A.pop('.bA', A.cue('खान')); A.pop('.bB', A.cue('खान') + 0.4);
    A.pop('.neq', A.cue('बिल्कुल'));
    A.pop('.con1', A.cue('जगह')); A.pop('.con2', A.cue('दल'));
    return { svg: `<rect x="-200" y="-200" width="2320" height="1500" fill="url(#hlab)"/><g class="labs">${H.labBench(960, 860, 1500)}</g>
      ${g('bA', `${H.bowl(560, 520, 1.6, '#E8C860')}${txt(560, 700, 'समूह A', { size: 48, color: '#E8862A', font: HF })}`)}${g('bB', `${H.bowl(1360, 520, 1.6, '#C9D0A0')}${txt(1360, 700, 'समूह B', { size: 48, color: '#2EB0E0', font: HF })}`)}
      ${big(960, 560, '≠', { size: 200, color: '#C2263A', cls: 'neq' })}${tag(960, 140, 'हड्डियों की केमिकल जाँच: अलग खान-पान', { size: 42, fill: '#F0D27A', cls: 'tag bA' })}
      ${tag(560, 860, 'एक जगह के लोग नहीं', { size: 40, fill: '#C2263A', color: '#FFF', cls: 'tag con1' })}${tag(1360, 860, 'एक दल नहीं', { size: 40, fill: '#C2263A', color: '#FFF', cls: 'tag con2' })}`, over: clue(8, 'खान-पान') };
  },

  s20(A) {
    A.pop('.qh', 0.3);
    A.pop('.part', A.cue('पूरी'));
    A.tween('.beam', A.cue('छह'), 1.2, { rotation: 0, svgOrigin: '960 420' }, { rotation: -14, svgOrigin: '960 420' }, 'back.out(1.6)');
    A.pop('.n67', A.cue('छह'));
    rise(A, '.sc', A.cue('वैज्ञानिक')); talk(A, '.sc', A.cue('कहती'), A.cue('बाक़ी'));
    A.pop('.qt', A.cue('कहती'));
    A.pop('.many', A.cue('सैकड़ों'));
    return { svg: `<rect x="-200" y="-200" width="2320" height="1500" fill="#14213A"/>${H.range(980, 'night', { seed: 51 })}
      ${tag(960, 110, 'तो क्या ओलों वाली थ्योरी ग़लत थी?', { size: 46, fill: '#F0D27A', cls: 'tag qh' })}${tag(960, 200, 'पूरी तरह नहीं', { size: 40, fill: '#1F7A4A', color: '#FFF', cls: 'tag part' })}
      <path d="M960 420v420" stroke="#C9A24A" stroke-width="20"/><path d="M860 860h200" stroke="#C9A24A" stroke-width="24" stroke-linecap="round"/>
      <g class="beam"><path d="M560 420h800" stroke="#E2B04A" stroke-width="18" stroke-linecap="round"/><path d="M560 420l-90 200h180z M1360 420l-90 200h180z" fill="none" stroke="#E2B04A" stroke-width="5"/><path d="M470 620h180q-90 50 -180 0zM1270 620h180q-90 50 -180 0z" fill="#E2B04A" stroke="#1E1612" stroke-width="4"/>
        <g class="n67">${H.skull(530, 600, 0.55, { dent: true })}${H.skull(590, 600, 0.55, { dent: true })}${txt(560, 700, '6–7 खोपड़ियाँ: ओले', { size: 34, color: '#FFFFFF', font: HF })}</g>
        <g class="many">${[0, 1, 2, 3, 4].map((i) => H.skull(1290 + i * 32, 600 - (i % 2) * 16, 0.42, {})).join('')}${txt(1360, 700, 'सैकड़ों: वजह अज्ञात', { size: 34, color: '#FFFFFF', font: HF })}</g></g>
      ${T.guy(1700, 1080, 0.7, { outfit: 'labcoat', hair: 'long', hairColor: K.hair[0], face: 'talk', pose: 'hold', prop: T.props.paper, skin: K.skin[2], glasses: true, cls: 'sc' })}${T.bubble(1460, 330, '"रहस्य बिल्कुल नहीं सुलझा"', { size: 34, tail: 1 }, 'bubble qt')}` };
  },

  s21(A) {
    snow(A, '.snowT', 4);
    A.pop('.jn', A.cue('जुनारगली'));
    A.tween('.climb', 0.3, A.dur - 0.5, { x: 0, y: 0 }, { x: 240, y: -150 }, 'none');
    A.loop('.climb .guy', { rotation: -4, ...B }, { rotation: 4, ...B }, 0.6, 0);
    const ic = ['ठंड', 'तूफ़ान', 'बीमारी', 'फिसलकर'];
    ic.forEach((w, i) => A.pop(`.ri${i}`, A.cue(w)));
    A.tween('.slip', A.cue('फिसलकर'), 0.6, { rotation: 0, ...B }, { rotation: -30, ...B }, 'back.out(2)');
    A.pop('.groups', A.cue('दल'));
    const ri = (i, x, inner, t) => g(`ri${i}`, `<rect x="${x - 120}" y="70" width="240" height="190" rx="18" fill="#F7F1E3" stroke="#1E1612" stroke-width="5" filter="url(#tdrop)"/>${inner}${txt(x, 240, t, { size: 32, color: '#1E1612', font: HF })}`);
    return { svg: `${T.sky('storm', { seed: 53 })}<path d="M-200 1100L300 1000L1500 300L1640 260L1800 330L2120 420V1300H-200z" fill="url(#hrockD)" stroke="#1E1612" stroke-width="6"/><path d="M1380 380L1500 300L1640 260L1760 320L1600 340L1500 380z" fill="url(#hsnow)" stroke="#1E1612" stroke-width="4"/>
      <path d="M300 1000L1500 300" stroke="#F7F1E3" stroke-width="6" stroke-dasharray="20 16" opacity="0.6"/>${tag(1640, 420, 'जुनारगली धार', { size: 40, fill: '#F0D27A', cls: 'tag jn' })}
      <g class="climb">${T.guy(600, 830, 0.45, { outfit: 'parka', hair: 'beanie', face: 'scared', pose: 'up', skin: K.skin[1] })}<g class="slip">${T.guy(760, 740, 0.45, { outfit: 'porter', hair: 'topi', face: 'scream', pose: 'up', skin: K.skin[3] })}</g></g>
      ${ri(0, 260, `<rect x="245" y="100" width="30" height="90" rx="15" fill="#FFF" stroke="#1E1612" stroke-width="4"/><circle cx="260" cy="190" r="24" fill="#2EB0E0" stroke="#1E1612" stroke-width="4"/>`, 'कड़ाके की ठंड')}
      ${ri(1, 560, `<path d="M500 170q-10 -60 50 -60q20 -40 70 -10q50 0 40 60z" fill="#5D6A78" stroke="#1E1612" stroke-width="4"/><path d="M540 180l-10 20M580 180l-10 20M620 180l-10 20" stroke="#9FD0E6" stroke-width="6"/>`, 'बर्फ़ीला तूफ़ान')}
      ${ri(2, 860, `<path d="M800 200l40 -80l30 50l20 -30l30 60z" fill="#7A7E8C" stroke="#1E1612" stroke-width="4"/><circle cx="900" cy="120" r="14" fill="#C2263A"/>`, 'ऊँचाई की बीमारी')}
      ${ri(3, 1160, `<path d="M1100 200h120" stroke="#1E1612" stroke-width="6"/><circle cx="1150" cy="130" r="16" fill="#1E1612"/><path d="M1150 146l-20 40M1150 146l40 20l20 -30" stroke="#1E1612" stroke-width="8" stroke-linecap="round" fill="none"/>`, 'फिसलकर गिरना')}
      ${tag(560, 1000, 'हज़ार सालों में, कई अलग दल?', { size: 42, fill: '#F0D27A', cls: 'tag groups' })}${H.snowfall('snowT', 220, 5)}` };
  },

  s22(A) {
    A.drift('.clouds', 0, A.dur, { x: 0 }, { x: -120 });
    rise(A, '.tk', A.cue('लोगों'));
    A.tween('.tk .carry', A.cue('इधर'), 1.6, { x: 0, y: 0 }, { x: 180, y: -60 }, 'power1.inOut');
    A.pop('.home', A.cue('घर'));
    const tr = A.cue('रोक');
    A.tween('.part1', A.cue('घास') - 0.4, 0.6, { opacity: 1 }, { opacity: 0 }, 'none'); A.fadeIn('.part2', A.cue('घास') - 0.2, 0.6, 0);
    A.tween('.nocamp', tr, 0.8, { opacity: 0, scale: 0.3, ...B }, { opacity: 1, scale: 1, ...B }, 'back.out(1.8)');
    A.pop('.ban', tr + 0.4);
    return { svg: `<g class="part1">${scene('day', { seed: 57, hz: 600 })}${H.lake(1300, 860, 380, 110, { bones: 10, seed: 17 })}
        <g class="tk">${T.guy(520, 1070, 0.75, { outfit: 'parka', hair: 'beanie', face: 'sly', pose: 'up', skin: K.skin[0] })}<g class="carry">${H.skull(520, 700, 0.8, {})}</g>${T.guy(760, 1070, 0.72, { outfit: 'sweater', hair: 'cap', capColor: '#2A6AB0', face: 'happy', pose: 'wave', skin: K.skin[2] })}</g>
        ${tag(700, 200, 'हड्डियाँ इधर-उधर… कुछ घर तक!', { size: 42, fill: '#C2263A', color: '#FFF', cls: 'tag home' })}</g>
      <g class="part2" opacity="0">${T.sky('day', { seed: 58, sunX: 400 })}${H.range(560, 'day', { seed: 59 })}${H.ground(640, 'meadow', { seed: 12 })}${H.tent(600, 880, 0.9, '#E8742A', 'tent t1')}${H.tent(860, 920, 0.7, '#2A6AB0', 'tent t2')}${H.noCamp(1400, 1000, 1.1)}${tag(1400, 160, 'बुग्यालों में कैंपिंग पर रोक', { size: 44, fill: '#F0D27A', cls: 'tag ban' })}</g>` };
  },

  s23(A) {
    A.pop('.q', 0.2);
    A.pop('.c1', A.cue('श्राप')); A.pop('.a1', A.cue('लोककथा'));
    A.pop('.c2', A.cue('तूफ़ान')); A.pop('.a2', A.cue('नहीं'));
    A.pop('.c3', A.cue('भूमध्य')); A.pop('.a3', A.cue('रहस्य'));
    A.loop('.a3', { scale: 1, ...C }, { scale: 1.08, ...C }, 0.6, A.cue('रहस्य') + 0.6);
    const card = (x, cls, inner, q) => g(cls, `<rect x="${x - 280}" y="200" width="560" height="640" rx="22" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/>${inner}${txt(x, 300, q, { size: 44, color: '#1E1612', font: HF })}`);
    return { svg: `${T.sky('dusk', { seed: 61 })}${H.range(780, 'dusk', { seed: 62 })}${tag(960, 110, 'फ़ैसला क्या है?', { size: 52, fill: '#F0D27A', cls: 'tag q' })}
      ${card(340, 'c1', `<g transform="translate(340 560) scale(0.8) translate(-340 -520)">${H.trident(340, 620, 0.9)}</g>`, 'देवी का श्राप?')}${T.verdict(340, 780, 'लोककथा + सच', '#1F9A5A', 'stamp a1', 52)}
      ${card(960, 'c2', `<g>${[[860, 520], [930, 600], [1010, 540], [1080, 620], [960, 680]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="#F4FAFF" stroke="#9EC0D4" stroke-width="4"/>`).join('')}<path d="M820 420q-10 -60 60 -60q30 -50 90 -10q70 0 50 70z" fill="#5D6A78" stroke="#1E1612" stroke-width="5"/></g>`, 'एक ही तूफ़ान?')}${T.verdict(960, 780, 'नहीं — कई दल', '#C2263A', 'stamp a2', 52)}
      ${card(1580, 'c3', `${head(1530, 600, '#2EB0E0', 2)}${head(1640, 600, '#2EB0E0', 2)}${txt(1580, 470, '?', { size: 120, color: '#2EB0E0' })}`, 'भूमध्य सागर वाले?')}${T.verdict(1580, 780, 'आज भी रहस्य', '#E8862A', 'stamp a3', 52)}` };
  },

  s24(A) {
    A.tween('.dawn', 0, 4, { opacity: 0 }, { opacity: 1 }, 'none');
    A.loop('.ripple', { scale: 0.6, opacity: 0.6, ...C }, { scale: 1.4, opacity: 0, ...C }, 2.4, 0);
    rise(A, '.tr', A.cue('हिसाब')); blink(A, '.tr', [4, 9]);
    A.pop('.ask', A.cue('कैसे'));
    A.pop('.cmt', A.cue('कमेंट'));
    A.tween('.sub', A.cue('सब्सक्राइब'), 0.7, { opacity: 0, scale: 0.3, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(2)');
    A.loop('.sub', { scale: 1, ...C }, { scale: 1.08, ...C }, 0.5, A.cue('सब्सक्राइब') + 0.8);
    A.pop('.deep', A.cue('गहरा'));
    A.camera({ scale: 1.12, x: 0 }, { scale: 1.0, x: 0 });
    return { svg: `${T.sky('night', { seed: 71 })}<g class="dawn">${T.sky('dusk', { seed: 71, horizon: 560 })}</g>${H.range(600, 'dusk', { seed: 72, trishul: [1450, 0.8] })}${H.ground(690, 'snow', { seed: 14 })}${H.lake(900, 860, 420, 120, { bones: 14, seed: 21 })}
      ${T.guy(1500, 1070, 0.8, { outfit: 'parka', hair: 'beanie', face: 'think', pose: 'chin', skin: K.skin[1], cls: 'tr' })}
      ${big(700, 220, 'विज्ञान ने रहस्य और गहरा किया', { size: 64, color: '#FFFFFF', cls: 'deep' })}${T.bubble(1200, 400, 'वो यहाँ तक कैसे पहुँचे?', { size: 44, tail: 1 }, 'bubble ask')}
      ${tag(560, 960, 'कमेंट में बताइए', { size: 46, fill: '#F0D27A', cls: 'tag cmt' })}<g class="sub"><rect x="1360" y="940" width="340" height="96" rx="18" fill="#E02020" stroke="#1E1612" stroke-width="5"/>${txt(1530, 1004, 'SUBSCRIBE', { size: 46, color: '#FFF' })}</g>` };
  },
};

export function sfx(clips) {
  const by = Object.fromEntries(clips.filter((c) => c.kind === 'scene').map((c) => [c.id, c]));
  const total = clips.at(-1).start + clips.at(-1).dur;
  const at = (id, w, off = 0) => by[id].start + (by[id].sc.words.find((x) => x.w.includes(w))?.s ?? 0) + off;
  const amb = (id, file, vol) => ({ id: `amb_${id}`, file, start: by[id].start, dur: by[id].dur, vol, fadeIn: 0.8, fadeOut: 1 });
  return [
    { id: 'm_bed', file: 'music.wav', start: 0, dur: Math.min(900, total), vol: 0.14, fadeIn: 2, fadeOut: 5 },
    amb('s01', 'wind.wav', 0.35), { id: 'hb1', file: 'heartbeat.wav', start: at('s01', 'कंकाल', -1), dur: 6, vol: 0.45, fadeOut: 1 }, { id: 'bm1', file: 'boom.wav', start: at('s01', 'सैकड़ों'), dur: 3, vol: 0.45 },
    { id: 'wh2', file: 'whoosh.wav', start: at('s02', 'रूपकुंड'), dur: 1.4, vol: 0.45 }, amb('s03', 'wind.wav', 0.22),
    amb('s04', 'wind.wav', 0.25), { id: 'st4', file: 'sting.wav', start: at('s04', 'हड्डियाँ'), dur: 3, vol: 0.4 },
    amb('s05', 'wind.wav', 0.25), amb('s06', 'wind.wav', 0.2),
    { id: 'bell7', file: 'bell.wav', start: at('s07', 'नंदा'), dur: 6, vol: 0.35 }, { id: 'dr8', file: 'drums.wav', start: at('s08', 'ढोल'), dur: 6, vol: 0.4, fadeOut: 1.5 },
    { id: 'th9', file: 'thunder.wav', start: at('s09', 'क्रोध', 0.3), dur: 5, vol: 0.55 }, { id: 'rn9', file: 'rain.wav', start: at('s09', 'ओले'), dur: 7, vol: 0.45, fadeOut: 1.5 }, { id: 'th9b', file: 'thunder.wav', start: at('s09', 'ओले', 2.6), dur: 5, vol: 0.45 },
    amb('s10', 'wind.wav', 0.22), { id: 'bm11', file: 'boom.wav', start: at('s11', 'गोल', 1.2), dur: 3, vol: 0.4 },
    amb('s12', 'rain.wav', 0.4), { id: 'th12', file: 'thunder.wav', start: by.s12.start + 1, dur: 5, vol: 0.45 },
    { id: 'bm13', file: 'boom.wav', start: at('s13', 'बंद', 0.5), dur: 3, vol: 0.5 },
    { id: 'sh14', file: 'shimmer.wav', start: by.s14.start + 0.3, dur: 3, vol: 0.4 }, { id: 'st14', file: 'sting.wav', start: at('s14', 'चौंका'), dur: 3, vol: 0.45 },
    { id: 'wh15', file: 'whoosh.wav', start: at('s15', 'कई'), dur: 1.4, vol: 0.45 }, { id: 'st17', file: 'sting.wav', start: at('s17', 'झटका'), dur: 3, vol: 0.45 },
    { id: 'hb18', file: 'heartbeat.wav', start: at('s18', 'यूरोप'), dur: 5, vol: 0.4, fadeOut: 1 },
    amb('s21', 'wind.wav', 0.4), { id: 'cl22', file: 'clink.wav', start: at('s22', 'रोक'), dur: 2, vol: 0.35 },
    { id: 'bell24', file: 'bell.wav', start: by.s24.start + 0.5, dur: 6, vol: 0.3 }, amb('s24', 'wind.wav', 0.2),
  ];
}

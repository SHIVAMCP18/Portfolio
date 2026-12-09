// चंद्रयान-3 — चाँद पर भारत. Comic style (lib/toon.mjs + lib/luna.mjs).
import * as L from '../lib/inkamber.mjs';
import * as T from '../lib/toon.mjs';
import * as U from '../lib/luna.mjs';
import { fonts, css as baseCss, HF, HT, tag, big, txt, yr, C, B } from '../lib/hindi-film.mjs';
const { g } = L;
const K = T.T;
export { fonts };
export const title = 'चंद्रयान-3 — चाँद पर भारत';
export const css = baseCss;
export const defs = () => `<svg width="0" height="0" style="position:absolute"><defs>${T.toonDefs()}${U.lunaDefs()}</defs></svg>`;

export const chapters = {
  s04: [1, 'पहली कोशिशें'], s07: [2, 'हार से सीख'], s10: [3, 'सफ़र'], s13: [4, 'आख़िरी 20 मिनट'], s17: [5, 'चाँद पर भारत'], s22: [6, 'आगे क्या?'],
};
export const chapterSvg = (n, t) => `${U.blackSky(n + 3)}${U.earth(1640, 220, 80)}${U.ground(820, { seed: n, craters: 5, rocks: 6 })}${L.label(960, 400, `अध्याय ${n}`, { font: HT, weight: 700, size: 52, color: '#F0D27A', cls: 'chap-num' })}<line class="chap-rule" x1="660" y1="440" x2="1260" y2="440" stroke="#F0D27A" stroke-width="4"/>${L.label(960, 570, t, { font: HF, weight: 800, size: 116, color: '#FFFFFF', cls: 'chap-title', extra: 'paint-order="stroke" stroke="#0A101C" stroke-width="12"' })}`;

// ---------- helpers ----------
const OUT = 'paint-order="stroke" stroke="#0A101C" stroke-width="8"';
function blink(A, sel, times) { for (const t of times) { A.tween(`${sel} .eyes`, t, 0.07, { scaleY: 1, ...C }, { scaleY: 0.1, ...C }, 'none'); A.tween(`${sel} .eyes`, t + 0.07, 0.09, { scaleY: 0.1, ...C }, { scaleY: 1, ...C }, 'none'); } }
const swapFace = (A, a, b, t) => { A.set(b, 0, { opacity: 0 }); A.set(a, t, { opacity: 0 }); A.set(b, t, { opacity: 1 }); };
const rise = (A, sel, t, d = 0.8) => A.tween(sel, t, d, { opacity: 0, y: 80 }, { opacity: 1, y: 0 }, 'back.out(1.4)');
const twinkle = (A) => { A.loop('.star0', { opacity: 1 }, { opacity: 0.3 }, 1.3); A.loop('.star1', { opacity: 0.4 }, { opacity: 1 }, 1.9); };
const flick = (A, sel = '.vflame', t = 0) => A.loop(sel, { scaleY: 1, ...TOP }, { scaleY: 0.8, ...TOP }, 0.12, t);
const TOP = { transformOrigin: '50% 0%' };
const space = (seed = 3, o = {}) => `${U.blackSky(seed)}${o.earth === false ? '' : U.earth(o.ex ?? 1680, o.ey ?? 200, o.er ?? 80)}`;
const moonScene = (seed = 3, hz = 740, o = {}) => `${space(seed, o)}${U.ground(hz, { seed, ...o })}`;
const room = () => `<rect x="-200" y="-200" width="2320" height="1500" fill="#1C2030"/><rect x="-200" y="760" width="2320" height="600" fill="#2A2E40"/>`;
const crew = (faces, cls = 'crew', y = 1080, xs = [260, 620, 980, 1340, 1700]) => xs.map((x, i) => `${T.guy(x, y, 0.62, { outfit: i % 2 ? 'labcoat' : 'suit', hair: 'headset', face: faces[i % faces.length], pose: 'down', skin: K.skin[(i + 1) % 5], cls: `${cls} m${i}`, glasses: i === 3 })}${U.console_(x, 900, 320)}`).join('');
const speed = (cls = 'spd', y0 = 200) => g(cls, Array.from({ length: 9 }, (_, i) => `<path d="M${200 + (i * 197) % 1500} ${y0 + i * 70}h${160 + (i % 3) * 80}" stroke="#FFF" stroke-width="5" stroke-linecap="round" opacity="0.5"/>`).join(''));
const card = (x, y, w, h, inner, cls) => g(cls, `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="20" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/>${inner}`);
const xMark = (x, y, s = 1, cls = 'xm') => `<path class="${cls}" d="M${x - 40 * s} ${y - 40 * s}l${80 * s} ${80 * s}M${x + 40 * s} ${y - 40 * s}l${-80 * s} ${80 * s}" stroke="#C2263A" stroke-width="${16 * s}" stroke-linecap="round"/>`;
const tick = (x, y, s = 1, cls = 'tk') => `<path class="${cls}" d="M${x - 40 * s} ${y}l${28 * s} ${30 * s}l${52 * s} ${-60 * s}" stroke="#1F9A5A" stroke-width="${16 * s}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
// an orbit group whose bounding box is centred on (cx,cy) so it can spin with transformOrigin 50% 50%
const orbiter = (cx, cy, r, inner, cls) => `<g class="${cls}"><circle cx="${cx}" cy="${cy}" r="${r + 60}" fill="none"/><g transform="translate(${cx} ${cy - r})">${inner}</g></g>`;
const spin = (A, sel, per, t0 = 0, dir = 1) => A.tween(sel, t0, A.dur - t0, { rotation: 0, ...C }, { rotation: dir * 360 * (A.dur - t0) / per, ...C }, 'none');

export const scenes = {
  s01(A) {
    twinkle(A);
    A.pop('.date', A.cue('तेईस'));
    rise(A, '.watch', A.cue('देश'));
    const tv = A.cue('चाँद');
    A.tween('.vk', tv, 3.2, { y: -700, opacity: 1 }, { y: 0, opacity: 1 }, 'power2.out');
    flick(A, '.vk .vflame', tv);
    A.pop('.alt', A.cue('तीस'));
    A.tween('.spd', A.cue('रफ़्तार'), 0.5, { opacity: 0 }, { opacity: 1 }, 'none');
    A.loop('.spd', { y: 0 }, { y: -120 }, 0.4, A.cue('रफ़्तार'), 'none');
    const tb = A.cue('टूट');
    A.tween('.red', tb - 0.4, 0.6, { opacity: 0 }, { opacity: 0.45 }, 'power2.out');
    A.tween('.crack', tb - 0.4, 0.4, { opacity: 0 }, { opacity: 1 }, 'none');
    A.tween('.broke', tb - 0.3, 0.5, { opacity: 0, scale: 2.4, rotation: -20, ...C }, { opacity: 1, scale: 1, rotation: -6, ...C }, 'power4.in');
    swapFace(A, '.w1', '.w2', tb - 0.4);
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.08, x: 0 }, 'sine.inOut');
    return { svg: `${moonScene(1, 940, { craters: 6 })}${speed('spd', 120)}<g class="vk" opacity="0">${U.vikram(1200, 460, 0.9, { flame: true })}</g>
      ${tag(1200, 120, 'चाँद से ~30 किमी ऊपर', { size: 40, fill: '#F0D27A', cls: 'tag alt' })}${tag(420, 110, '23 अगस्त 2023 · शाम 6 बजे', { size: 42, fill: '#FFF', cls: 'tag date' })}
      <g class="watch">${g('w1', T.crowd(120, 1180, 7, 0.62, { faces: ['worried', 'scared', 'think', 'worried', 'scared'], seed: 4 }))}${g('w2', T.crowd(120, 1180, 7, 0.62, { faces: ['sad', 'shock', 'sad', 'scared', 'shock'], seed: 4 }))}</g>
      <rect class="red" x="-200" y="-200" width="2320" height="1500" fill="#5A0A14" opacity="0"/><path class="crack" d="M300 -40l120 220l-60 90l150 200l-40 140l120 160M1500 -40l-90 180l80 120l-130 160" stroke="#F7F1E3" stroke-width="10" fill="none" opacity="0"/>
      ${T.verdict(760, 420, '2019 — सपना टूटा', '#C2263A', 'stamp broke', 92)}` };
  },

  s02(A) {
    twinkle(A);
    A.tween('.vk', 0.2, 1, { opacity: 0, scale: 0.4, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.5)');
    A.loop('.vk', { y: 0 }, { y: 14 }, 1.8, 1.2);
    A.pop('.vn', A.cue('विक्रम'));
    A.tween('.ttl', A.cue('मिशन'), 0.8, { opacity: 0, y: -60 }, { opacity: 1, y: 0 }, 'back.out(1.6)');
    A.pop('.mb', A.cue('लक्ष्य'));
    A.pop('.sp', A.cue('ध्रुव'));
    A.loop('.sp .pulse', { scale: 0.6, opacity: 0.9, ...C }, { scale: 2.2, opacity: 0, ...C }, 1.2, A.cue('ध्रुव'));
    A.pop('.n1', A.cue('अमेरिका')); A.pop('.n2', A.cue('रूस')); A.pop('.n3', A.cue('चीन'));
    const nb = (y, t, cls) => g(cls, `${tag(1560, y, t, { size: 44, fill: '#FFF' })}${xMark(1760, y - 14, 0.5)}`);
    return { svg: `${space(5, { ex: 300, ey: 180, er: 70 })}${U.vikram(560, 700, 1.3, { cls: 'vikram vk' })}${tag(560, 960, 'लैंडर विक्रम', { size: 46, fill: '#F0D27A', cls: 'tag vn' })}
      ${big(1320, 170, 'चंद्रयान-3', { size: 130, color: '#FFFFFF', cls: 'ttl' })}${U.moonBall(1320, 560, 200, 'moonball mb')}
      <g class="sp"><circle class="pulse" cx="1320" cy="742" r="26" fill="#C2263A" opacity="0.6"/><circle cx="1320" cy="742" r="14" fill="#C2263A" stroke="#FFF" stroke-width="4"/>${tag(1320, 830, 'दक्षिणी ध्रुव', { size: 40, fill: '#C2263A', color: '#FFF' })}</g>
      ${nb(330, 'अमेरिका', 'n1')}${nb(430, 'रूस', 'n2')}${nb(530, 'चीन', 'n3')}`.replace(/(<g class="n[123]">)/g, '$1') };
  },

  s03(A) {
    twinkle(A);
    A.pop('.q1', A.cue('कैसे')); A.pop('.q2', A.cue('सफ़र')); A.pop('.q3', A.cue('मिला'));
    rise(A, '.kid', 0.3); blink(A, '.kid', [2, 7]);
    A.tween('.big3', A.cue('पूरी'), 0.8, { opacity: 0, scale: 1.8, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    const qc = (x, y, t, cls, rot) => g(cls, `<g transform="rotate(${rot} ${x} ${y})"><rect x="${x - 250}" y="${y - 70}" width="500" height="140" rx="18" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/>${txt(x, y + 16, t, { size: 48, color: '#1E1612', font: HF })}</g>`);
    return { svg: `${moonScene(9, 800, { er: 70 })}${qc(420, 220, 'कैसे किया?', 'q1', -4)}${qc(960, 180, 'हार से जीत तक?', 'q2', 2)}${qc(1500, 240, 'चाँद पर क्या मिला?', 'q3', -3)}
      ${T.guy(320, 1080, 0.85, { outfit: 'sweater', hair: 'short', face: 'think', pose: 'chin', skin: K.skin[2], cls: 'kid' })}${U.vikram(1350, 860, 0.8)}${U.pragyan(1700, 930, 0.6)}
      ${big(1000, 560, 'चंद्रयान-3 की पूरी कहानी', { size: 80, color: '#F0D27A', cls: 'big3' })}` };
  },

  s04(A) {
    twinkle(A);
    spin(A, '.orb', 9);
    A.pop('.ch1', A.cue('चंद्रयान'));
    A.pop('.notland', A.cue('उतरा'));
    const tw = A.cue('पानी');
    A.pop('.water', tw, 0.6, 0.15);
    A.loop('.water circle', { scale: 1, opacity: 1, ...C }, { scale: 1.4, opacity: 0.6, ...C }, 0.8, tw + 0.6);
    A.pop('.wt', tw);
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.06, x: 40 });
    return { svg: `${space(11, { ex: 1720, ey: 900, er: 110 })}${U.moonBall(1100, 560, 260)}
      ${orbiter(1100, 560, 360, U.propModule(0, 0, 0.45, 'pm'), 'orb')}<ellipse cx="1100" cy="560" rx="360" ry="360" fill="none" stroke="#9FD0E8" stroke-width="3" stroke-dasharray="10 12" opacity="0.6"/>
      ${tag(420, 160, 'चंद्रयान-1 · ऑर्बिटर', { size: 44, fill: '#F0D27A', cls: 'tag ch1' })}${tag(420, 250, 'उतरा नहीं — चक्कर लगाए', { size: 38, fill: '#FFF', cls: 'tag notland' })}
      <g class="water">${[[1000, 470], [1180, 520], [1080, 640], [1220, 660], [960, 600]].map(([x, y]) => `<g><circle cx="${x}" cy="${y}" r="22" fill="url(#lglowB)"/><path d="M${x} ${y - 14}q10 14 0 22q-10 -8 0 -22z" fill="#BFE6F6" stroke="#1E1612" stroke-width="3"/></g>`).join('')}</g>
      ${tag(1100, 940, 'पानी के अणुओं के सबूत!', { size: 48, fill: '#2EB0E0', color: '#FFF', cls: 'tag wt' })}`, over: yr('2008', 'चंद्रयान-1') };
  },

  s05(A) {
    twinkle(A);
    A.pop('.vk2', A.cue('विक्रम'));
    A.pop('.pr2', A.cue('प्रज्ञान'));
    A.pop('.lb1', A.cue('विक्रम') + 0.3); A.pop('.lb2', A.cue('प्रज्ञान') + 0.3);
    A.tween('.night', A.cue('सात'), 1.5, { opacity: 0 }, { opacity: 1 }, 'none');
    rise(A, '.fam', A.cue('जाग'));
    A.loop('.vk2', { y: 0 }, { y: 10 }, 2, 0);
    return { svg: `${space(13, { ex: 1700, ey: 180, er: 70 })}${U.moonBall(1300, 1250, 700)}
      ${U.propModule(420, 330, 0.7, 'pm')}${g('vk2', U.vikram(780, 420, 0.8))}${g('pr2', `<circle cx="1180" cy="470" r="150" fill="#F7F1E3" stroke="#1E1612" stroke-width="6"/>${U.pragyan(1180, 540, 0.75)}`)}
      <path class="lb2" d="M920 400L1040 440" stroke="#F0D27A" stroke-width="5" stroke-dasharray="10 8"/>
      ${tag(780, 640, 'लैंडर विक्रम', { size: 42, fill: '#F0D27A', cls: 'tag lb1' })}${tag(1180, 670, 'अंदर: रोवर प्रज्ञान', { size: 40, fill: '#FFF', cls: 'tag lb2' })}
      <g class="night" opacity="0">${tag(420, 140, '7 सितंबर की रात', { size: 44, fill: '#C2263A', color: '#FFF' })}</g>
      <g class="fam">${T.crowd(200, 1200, 7, 0.6, { faces: ['think', 'worried', 'smile', 'think', 'worried'], seed: 7 })}</g>`, over: yr('2019', 'चंद्रयान-2') };
  },

  s06(A) {
    const tc = A.cue('संपर्क');
    A.draw('.traj', 0.4, tc - 0.4);
    A.tween('.dot', 0.4, tc - 0.4, { x: -760, y: -280 }, { x: 0, y: 0 }, 'none');
    A.pop('.lost', tc); A.tween('.trajR', tc, 0.8, { opacity: 0 }, { opacity: 1 }, 'none');
    A.loop('.lost', { opacity: 1 }, { opacity: 0.4 }, 0.5, tc + 0.6);
    swapFace(A, '.ca', '.cb', tc);
    A.pop('.km2', A.cue('दो'));
    A.pop('.crash', A.cue('टकरा'));
    A.tween('.sad', A.cue('आँसू') - 0.6, 0.8, { opacity: 0, x: 200 }, { opacity: 1, x: 0 }, 'power2.out');
    A.loop('.tear', { y: 0, opacity: 1 }, { y: 50, opacity: 0 }, 0.9, A.cue('आँसू'));
    A.pop('.hug', A.cue('गले'));
    const wall = U.wallScreen(360, 70, 1200, 420, `<path d="M400 440H1520M420 100V460" stroke="#3A5A7A" stroke-width="3"/><path class="traj" d="M440 140Q900 220 1180 400" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" fill="none" stroke="#7CFF9A" stroke-width="6"/><path class="trajR" d="M1180 400Q1240 430 1290 470" fill="none" stroke="#E8454A" stroke-width="6" stroke-dasharray="10 8" opacity="0"/><g class="dot"><circle cx="1200" cy="420" r="12" fill="#F0D27A"/></g>${txt(1200, 300, 'SIGNAL LOST', { size: 60, color: '#E8454A', cls: 'lost' })}${txt(1200, 360, '~2.1 किमी ऊपर', { size: 36, color: '#F0D27A', cls: 'km2' })}`);
    return { svg: `${room()}${wall}${g('ca', crew(['think', 'worried', 'think', 'smile'], 'crew', 1080, [200, 540, 880, 1220]))}${g('cb', crew(['shock', 'sad', 'scared', 'sad'], 'crew2', 1080, [200, 540, 880, 1220]))}
      ${T.verdict(560, 600, 'विक्रम टकरा गया', '#C2263A', 'stamp crash', 70)}
      <g class="sad">${T.guy(1620, 1080, 0.8, { outfit: 'suit', hair: 'bald', hairColor: K.hair[3], face: 'sad', pose: 'down', skin: K.skin[2], glasses: true })}<path class="tear" d="M1600 640q8 14 0 20q-8 -6 0 -20z" fill="#BFE6F6" stroke="#1E1612" stroke-width="2"/>${tag(1620, 560, 'इसरो चेयरमैन के. सिवन', { size: 34, fill: '#F0D27A' })}</g>
      ${tag(1560, 980, 'प्रधानमंत्री ने गले लगाया', { size: 36, fill: '#FFF', cls: 'tag hug' })}` };
  },

  s07(A) {
    A.pop('.nogive', A.cue('हार'));
    A.tween('.board', A.cue('डेटा'), 0.8, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, 'power2.out');
    A.pop('.r1', A.cue('इंजनों')); A.pop('.r2', A.cue('गलतियाँ')); A.pop('.r3', A.cue('बहुत'));
    A.loop('.r1 .fl', { scaleY: 1, ...TOP }, { scaleY: 1.3, ...TOP }, 0.2, A.cue('इंजनों'));
    blink(A, '.s1', [2, 8, 13]); blink(A, '.s2', [4, 11]);
    const reason = (y, inner, t, cls) => g(cls, `<rect x="980" y="${y - 70}" width="820" height="140" rx="18" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/>${inner}${txt(1430, y + 14, t, { size: 42, color: '#1E1612', font: HF })}`);
    return { svg: `<rect x="-200" y="-200" width="2320" height="1500" fill="#E8E4D8"/><rect x="-200" y="800" width="2320" height="600" fill="#B8B2A2"/>
      <g class="board"><rect x="120" y="120" width="760" height="520" rx="10" fill="#FFF" stroke="#1E1612" stroke-width="6"/><path d="M180 560L320 420L440 470L560 300L700 360L820 200" stroke="#2A6D8E" stroke-width="6" fill="none"/><circle cx="820" cy="200" r="22" fill="none" stroke="#C2263A" stroke-width="6"/>${txt(500, 190, 'डेटा · हर सेकंड', { size: 40, color: '#1E1612', font: HF })}</g>
      ${T.guy(320, 1080, 0.72, { outfit: 'labcoat', hair: 'curly', face: 'think', pose: 'chin', glasses: true, skin: K.skin[2], cls: 's1' })}${T.guy(620, 1080, 0.72, { outfit: 'labcoat', hair: 'bun', hairColor: K.hair[0], face: 'think', pose: 'point', skin: K.skin[1], cls: 's2' })}
      ${reason(240, `<g transform="translate(1060 240)"><rect x="-26" y="-30" width="52" height="40" fill="#5A5A5A" stroke="#1E1612" stroke-width="4"/><g class="fl"><path d="M-16 10Q0 70 16 10z" fill="url(#lflame)"/></g></g>`, 'इंजन — उम्मीद से ज़्यादा ज़ोर', 'r1')}
      ${reason(440, `<text x="1060" y="462" text-anchor="middle" font-size="60" fill="#C2263A" font-family="Mukta" font-weight="700">+ +</text>`, 'छोटी गलतियाँ जुड़ती गईं', 'r2')}
      ${reason(640, `<rect x="1036" y="616" width="48" height="48" fill="none" stroke="#C2263A" stroke-width="5"/>`, 'उतरने की जगह बहुत छोटी', 'r3')}
      ${T.verdict(1430, 900, 'हार नहीं मानी', '#1F9A5A', 'stamp nogive', 70)}` };
  },

  s08(A) {
    A.pop('.newt', A.cue('नई'));
    A.pop('.c1', A.cue('टांगें')); A.pop('.c2', A.cue('ईंधन')); A.pop('.c3', A.cue('सोलर'));
    A.pop('.z1', A.cue('आधे'));
    A.tween('.z2', A.cue('चार'), 1, { opacity: 0, scale: 0.12, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    A.loop('.vkb', { y: 0 }, { y: 10 }, 2.2);
    const grid = Array.from({ length: 30 }, (_, i) => `<path d="M${i * 70} -200V1300M-200 ${i * 70}H2200" stroke="#5A8AC0" stroke-width="1.5" opacity="0.35"/>`).join('');
    const call = (x1, y1, x2, y2, t, cls) => g(cls, `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#F0D27A" stroke-width="5"/><circle cx="${x1}" cy="${y1}" r="10" fill="#F0D27A"/>${tag(x2, y2, t, { size: 38, fill: '#F0D27A' })}`);
    return { svg: `<rect x="-200" y="-200" width="2320" height="1500" fill="#1E3A66"/>${grid}${tag(560, 110, 'नई सोच: हर ग़लती की तैयारी', { size: 46, fill: '#FFF', cls: 'tag newt' })}
      ${g('vkb', U.vikram(560, 640, 1.5))}
      ${call(360, 760, 300, 920, 'मज़बूत टांगें', 'c1')}${call(560, 520, 560, 960, 'ज़्यादा ईंधन', 'c2')}${call(780, 470, 900, 280, 'बड़े सोलर पैनल', 'c3')}
      <g class="z1"><rect x="1180" y="640" width="60" height="60" fill="#C2263A" fill-opacity="0.4" stroke="#C2263A" stroke-width="5"/>${txt(1210, 740, '500 मी × 500 मी', { size: 30, color: '#FFF' })}${txt(1210, 790, 'चंद्रयान-2', { size: 30, color: '#F0D27A' })}</g>
      <g class="z2"><rect x="1300" y="420" width="560" height="340" fill="#1F9A5A" fill-opacity="0.35" stroke="#7CFF9A" stroke-width="6"/>${txt(1580, 580, '4 किमी × 2.4 किमी', { size: 46, color: '#FFF', font: HF })}${txt(1580, 640, 'चंद्रयान-3', { size: 36, color: '#F0D27A' })}</g>` };
  },

  s09(A) {
    A.tween('.amt', A.cue('छह'), 0.8, { opacity: 0, scale: 0.4, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.8)');
    A.tween('.b1', A.cue('हॉलीवुड'), 1, { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, transformOrigin: '50% 100%' }, 'power2.out');
    A.tween('.b0', A.cue('छह') + 0.5, 1, { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, transformOrigin: '50% 100%' }, 'power2.out');
    A.pop('.cl', A.cue('हॉलीवुड') + 0.4);
    A.pop('.less', A.cue('कम'));
    rise(A, '.gy', 0.4);
    return { svg: `${T.sky('day', { seed: 5 })}<rect x="-200" y="900" width="2320" height="400" fill="#C9B88E"/>
      ${big(560, 260, '₹ 615 करोड़', { size: 130, color: '#F0D27A', cls: 'amt' })}${txt(560, 350, '(करीब)', { size: 40, color: '#FFF', extra: OUT })}
      <rect class="b0" x="1100" y="640" width="200" height="260" fill="#E8862A" stroke="#1E1612" stroke-width="6"/>${txt(1200, 960, 'चंद्रयान-3', { size: 38, color: '#1E1612', font: HF })}
      <rect class="b1" x="1420" y="300" width="200" height="600" fill="#5A5E66" stroke="#1E1612" stroke-width="6"/>${txt(1520, 960, 'कई हॉलीवुड फ़िल्में', { size: 36, color: '#1E1612', font: HF })}
      <g class="cl"><rect x="1470" y="220" width="100" height="64" fill="#1E1612"/><path d="M1470 220l6 -30h100l-6 30z" fill="#F7F1E3" stroke="#1E1612" stroke-width="4"/></g>${T.verdict(1300, 180, 'कम बजट!', '#1F9A5A', 'stamp less', 70)}
      ${T.guy(420, 1080, 0.8, { outfit: 'kurta', hair: 'side', face: 'happy', pose: 'up', skin: K.skin[2], cls: 'gy' })}` };
  },

  s10(A) {
    const tl = A.cue('उठा');
    A.tween('.rk', tl - 0.2, A.dur - tl + 0.2, { y: 0 }, { y: -1600 }, 'power2.in');
    A.tween('.rk .fire', tl - 1.4, 1, { opacity: 0 }, { opacity: 1 }, 'none');
    A.loop('.rk .fire', { scaleY: 1, ...TOP }, { scaleY: 0.85, ...TOP }, 0.1, tl - 1.4);
    A.tween('.plume', tl - 1.2, 2.5, { opacity: 0, scale: 0.4, ...B }, { opacity: 1, scale: 1.3, ...B }, 'power2.out');
    A.pop('.srh', A.cue('श्रीहरिकोटा'));
    A.pop('.lv', A.cue('एलवीएम'));
    A.pop('.bb', A.cue('बाहुबली'));
    A.tween('.cam', tl, 0.06, { x: 0 }, { x: 8 }, 'none', { repeat: 15, yoyo: true });
    A.drift('.clouds', 0, A.dur, { x: 0 }, { x: -100 });
    const smoke = Array.from({ length: 9 }, (_, i) => `<circle cx="${640 + i * 80}" cy="${1000 - (i % 3) * 30}" r="${90 + (i % 3) * 30}" fill="#EDE6D6" stroke="#9A9282" stroke-width="3"/>`).join('');
    return { svg: `${T.sky('day', { seed: 21, sunX: 1600 })}<rect x="-200" y="900" width="2320" height="400" fill="url(#tsea_day)"/><rect x="-200" y="960" width="2320" height="400" fill="#D8C8A0"/>
      <g class="tower"><rect x="1100" y="160" width="90" height="830" fill="none" stroke="#B5462E" stroke-width="10"/>${Array.from({ length: 10 }, (_, i) => `<path d="M1100 ${990 - i * 83}l90 -83M1190 ${990 - i * 83}l-90 -83" stroke="#B5462E" stroke-width="4"/>`).join('')}</g>
      <g class="plume">${smoke}</g>${U.lvm3(960, 960, 1.05, { fire: true, cls: 'lvm3 rk' })}
      ${tag(420, 160, 'श्रीहरिकोटा', { size: 44, fill: '#F0D27A', cls: 'tag srh' })}${tag(1560, 360, 'LVM3', { size: 52, fill: '#FFF', cls: 'tag lv' })}${tag(1560, 460, '"बाहुबली"', { size: 52, fill: '#C2263A', color: '#FFF', cls: 'tag bb' })}`, over: yr('14 जुलाई 2023', 'दोपहर 2:35') };
  },

  s11(A) {
    twinkle(A);
    const t0 = A.cue('चक्कर'), t1 = A.cue('पाँच');
    for (let i = 0; i < 5; i++) A.draw(`.o${i}`, t0 + i * 1.6, 1.4);
    A.tween('.craft', t0, t1 - t0, { x: 0, y: 0 }, { x: 1240, y: -60 }, 'power1.in');
    A.pop('.sling', A.cue('गुलेल'));
    A.pop('.fuel', A.cue('ईंधन'));
    A.pop('.loi', t1);
    A.tween('.rng', t1, 1.2, { opacity: 0, scale: 0.5, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.6)');
    return { svg: `${U.blackSky(17)}${U.earth(420, 560, 120)}${[0, 1, 2, 3, 4].map((i) => `<ellipse class="o${i}" cx="${470 + i * 50}" cy="560" rx="${200 + i * 100}" ry="${170 + i * 40}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" fill="none" stroke="#9FD0E8" stroke-width="4" opacity="0.8"/>`).join('')}
      ${U.moonBall(1660, 500, 90)}<g class="rng"><circle cx="1660" cy="500" r="150" fill="none" stroke="#F0D27A" stroke-width="4" stroke-dasharray="10 8"/></g>
      <g class="craft"><circle cx="420" cy="560" r="14" fill="#F0D27A" stroke="#1E1612" stroke-width="3"/></g>
      ${g('sling', `<path d="M240 160l60 90l60 -90" stroke="#8A5A2E" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M300 250v80" stroke="#8A5A2E" stroke-width="14"/><path d="M240 160q60 80 120 0" stroke="#C2263A" stroke-width="5" fill="none"/>${txt(300, 380, 'गुलेल जैसा', { size: 36, color: '#FFF', font: HF })}`)}
      ${tag(960, 980, 'ईंधन की भारी बचत', { size: 44, fill: '#1F9A5A', color: '#FFF', cls: 'tag fuel' })}${tag(1660, 330, '5 अगस्त: चाँद की कक्षा', { size: 38, fill: '#F0D27A', cls: 'tag loi' })}` };
  },

  s12(A) {
    twinkle(A);
    const ts = A.cue('अलग');
    A.tween('.pmv', ts, 2, { x: 0, y: 0 }, { x: -260, y: -120 }, 'power2.out');
    A.tween('.vkv', ts, 2, { x: 0, y: 0 }, { x: 200, y: 160 }, 'power2.out');
    A.pop('.d17', A.cue('सत्रह'));
    const tr = A.cue('रूस');
    A.tween('.panel', tr - 0.3, 0.8, { opacity: 0, x: 300 }, { opacity: 1, x: 0 }, 'power3.out');
    const tt = A.cue('टकराकर');
    A.tween('.ln', tt - 1.2, 1.2, { x: 0, y: 0, rotation: 0, ...C }, { x: 120, y: 300, rotation: 40, ...C }, 'power2.in');
    A.tween('.boomx', tt, 0.5, { opacity: 0, scale: 0.2, ...C }, { opacity: 1, scale: 1.2, ...C }, 'back.out(2)');
    A.pop('.l25x', tt + 0.4);
    A.tween('.eyes2', A.cue('नज़रें'), 0.8, { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, 'back.out(1.4)');
    return { svg: `${space(19, { ex: 260, ey: 900, er: 90 })}${U.moonBall(700, 1300, 620)}
      <g class="pmv">${U.propModule(560, 330, 0.6)}</g><g class="vkv">${U.vikram(820, 360, 0.6)}</g>${tag(700, 120, '17 अगस्त: अलग हुए', { size: 40, fill: '#F0D27A', cls: 'tag d17' })}
      <g class="panel"><rect x="1220" y="140" width="620" height="620" rx="22" fill="#0E1A2A" stroke="#C2263A" stroke-width="6"/><clipPath id="lpc"><rect x="1226" y="146" width="608" height="608" rx="18"/></clipPath><g clip-path="url(#lpc)"><rect x="1226" y="146" width="608" height="608" fill="#06070F"/><rect x="1226" y="620" width="608" height="140" fill="#8E8A86"/>
        <g class="ln">${U.luna25(1500, 360, 0.9)}</g><g class="boomx" opacity="0"><path d="M1640 650l40 -90l20 80l70 -60l-20 90l80 10l-80 40l40 70l-90 -30l-30 80l-30 -80l-90 30l40 -70l-80 -40l80 -10l-20 -90z" fill="#F0B35A" stroke="#C2263A" stroke-width="6"/></g></g>
        ${txt(1530, 210, 'रूस — लूना-25', { size: 44, color: '#FFF', font: HF })}${T.verdict(1530, 700, 'तबाह', '#C2263A', 'stamp l25x', 60)}</g>
      ${big(700, 980, 'सबकी नज़रें भारत पर', { size: 80, color: '#F0D27A', cls: 'eyes2' })}` };
  },

  s13(A) {
    twinkle(A);
    A.pop('.tm', A.cue('पाँच'));
    const te = A.cue('इंजन');
    A.tween('.vk .vflame', te, 0.5, { opacity: 0 }, { opacity: 1 }, 'none');
    A.loop('.vk .vflame', { scaleY: 1, ...TOP }, { scaleY: 0.8, ...TOP }, 0.12, te);
    A.tween('.vkm', 0, A.dur, { x: -300 }, { x: 300 }, 'none');
    A.loop('.spd', { x: 0 }, { x: -400 }, 0.35, 0, 'none');
    A.pop('.v6', A.cue('छह'));
    A.pop('.m20', A.cue('बीस'));
    A.pop('.zero', A.cue('शून्य'));
    A.pop('.auto', A.cue('अपने'));
    A.pop('.noctl', A.cue('धरती'));
    A.draw('.sigx', A.cue('धरती') + 0.3, 0.6);
    return { svg: `${space(23, { ex: 1700, ey: 160, er: 70 })}${U.moonBall(960, 1700, 1000)}${speed('spd', 160)}
      <g class="vkm">${U.vikram(860, 470, 0.85, { flame: true, cls: 'vikram vk' }).replace('<g transform="translate(860 470) scale(0.85)">', '<g transform="translate(860 470) scale(0.85) rotate(-70)">')}</g>
      ${tag(420, 110, 'शाम 5:44 · इंजन चालू', { size: 40, fill: '#FFF', cls: 'tag tm' })}${tag(420, 210, '~6,000 किमी/घंटा', { size: 46, fill: '#C2263A', color: '#FFF', cls: 'tag v6' })}
      ${tag(420, 310, '~20 मिनट में', { size: 42, fill: '#F0D27A', cls: 'tag m20' })}${tag(420, 400, '→ लगभग 0', { size: 42, fill: '#F0D27A', cls: 'tag zero' })}
      ${tag(1460, 380, 'सब अपने आप (ऑटोमैटिक)', { size: 40, fill: '#1F9A5A', color: '#FFF', cls: 'tag auto' })}
      <g class="noctl"><path d="M1640 220L1420 540" stroke="#9FD0E8" stroke-width="4" stroke-dasharray="10 8"/>${tag(1460, 620, 'धरती से कंट्रोल नहीं', { size: 38, fill: '#FFF' })}</g><path class="sigx" d="M1490 380l80 80M1570 380l-80 80" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" stroke="#C2263A" stroke-width="14" stroke-linecap="round"/>` };
  },

  s14(A) {
    const tz = A.cue('झुका'), ts = A.cue('सीधा');
    A.tween('.wv', 0, tz, { rotation: -70, ...C }, { rotation: -70, ...C }, 'none');
    A.tween('.wv', tz, ts - tz + 1.2, { rotation: -70, ...C }, { rotation: 0, ...C }, 'sine.inOut');
    A.tween('.scan', A.cue('कैमरों'), 0.4, { opacity: 0 }, { opacity: 1 }, 'none');
    A.tween('.scanbox', A.cue('कैमरों'), 2.4, { x: -300 }, { x: 300 }, 'sine.inOut', { repeat: 2, yoyo: true });
    A.pop('.safe', A.cue('सुरक्षित'));
    A.pop('.blr', A.cue('बेंगलुरु'));
    blink(A, '.crew', [2, 6, 10, 14]);
    A.loop('.crew .sweat', { y: 0 }, { y: 10 }, 0.8);
    const wall = U.wallScreen(360, 70, 1200, 440, `<rect x="360" y="420" width="1200" height="90" fill="#6E6A66"/><g class="wv">${U.vikram(760, 300, 0.55, { flame: true })}</g>
      <g class="scan" opacity="0"><path d="M860 360L1260 470M760 380L1060 480" stroke="#7CFF9A" stroke-width="3" stroke-dasharray="8 8"/><g class="scanbox"><rect x="1080" y="430" width="160" height="70" fill="none" stroke="#7CFF9A" stroke-width="5"/></g></g>${txt(1300, 140, 'कहाँ उतरूँ?', { size: 40, color: '#F0D27A', font: HF, cls: 'safe' })}`);
    return { svg: `${room()}${wall}${crew(['worried', 'scared', 'think', 'worried', 'scared'])}${tag(240, 620, 'बेंगलुरु · कंट्रोल रूम', { size: 36, fill: '#F0D27A', cls: 'tag blr' })}` };
  },

  s15(A) {
    twinkle(A);
    const t1 = A.cue('डेढ़'), t2 = A.cue('पचास'), t3 = A.cue('तीस'), t4 = A.cue('दस');
    A.tween('.vh', 0, t1, { y: -120 }, { y: 0 }, 'power2.out');
    A.loop('.vh .vflame', { scaleY: 1, ...TOP }, { scaleY: 0.8, ...TOP }, 0.12);
    A.pop('.haz', A.cue('पत्थरों'), 0.5, 0.15);
    A.pop('.ok', A.cue('चुनी'));
    A.tween('.vh2', t2 - 1.5, A.dur - t2 + 1.5, { y: 0 }, { y: 340 }, 'power1.inOut');
    for (const [c, t, tn] of [['.a1', t1, t2], ['.a2', t2, t3], ['.a3', t3, t4], ['.a4', t4, A.dur + 1]]) { A.pop(c, t, 0.35); if (tn < A.dur) A.fadeOut(c, tn - 0.1, 0.2); }
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.12, x: 60, y: 60 });
    return { svg: `${moonScene(25, 820, { craters: 0, rocks: 0, er: 60 })}
      ${U.crater(380, 960, 200, 50)}${U.crater(1600, 920, 160, 40)}${[[700, 940], [1150, 1010], [1380, 960], [520, 1060]].map(([x, y]) => `<path d="M${x - 30} ${y}q10 -40 30 -36q24 4 30 36z" fill="#7E7972" stroke="#1E1612" stroke-width="3.5"/>`).join('')}
      <g class="haz">${[[380, 960, 420, 120], [1600, 920, 340, 100], [700, 930, 110, 70], [1150, 1000, 110, 70], [1380, 950, 110, 70]].map(([x, y, w, h]) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" fill="none" stroke="#E8454A" stroke-width="5" stroke-dasharray="12 8"/>`).join('')}</g>
      <g class="ok"><rect x="880" y="900" width="200" height="90" fill="#1F9A5A" fill-opacity="0.25" stroke="#7CFF9A" stroke-width="6"/>${txt(980, 880, '✓ सुरक्षित', { size: 36, color: '#7CFF9A', font: HF })}</g>
      <g class="vh2"><g class="vh">${U.vikram(980, 500, 0.75, { flame: true, flameLen: 160 })}</g></g>
      ${[['a1', '150 मी'], ['a2', '50 मी'], ['a3', '30 मी'], ['a4', '10 मी']].map(([c, t]) => big(420, 300, t, { size: 120, color: '#F0D27A', cls: c })).join('')}` };
  },

  s16(A) {
    twinkle(A);
    const tt = A.cue('टचडाउन');
    A.tween('.vl', 0, tt, { y: -200 }, { y: 0 }, 'power1.out');
    A.loop('.vl .vflame', { scaleY: 1, ...TOP }, { scaleY: 0.8, ...TOP }, 0.12, 0, 'none', );
    A.tween('.vl .vflame', tt, 0.3, { opacity: 1 }, { opacity: 0 }, 'none');
    A.tween('.dustc', tt - 0.3, 2.5, { opacity: 0, scale: 0.4, ...B }, { opacity: 1, scale: 1.4, ...B }, 'power2.out');
    A.tween('.dustc', tt + 2.3, 1.5, { opacity: 1 }, { opacity: 0 }, 'none');
    A.pop('.td', tt);
    A.pop('.t604', A.cue('छह'));
    rise(A, '.cheer', A.cue('तालियों'));
    A.loop('.cheer .guy', { y: 0, ...B }, { y: -16, ...B }, 0.3, A.cue('तालियों'));
    A.tween('.msg', A.cue('संदेश'), 0.9, { opacity: 0, scale: 0.5, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.6)');
    A.tween('.flash', tt, 0.08, { opacity: 0 }, { opacity: 0.6 }, 'none'); A.tween('.flash', tt + 0.08, 0.6, { opacity: 0.6 }, { opacity: 0 }, 'none');
    return { svg: `${moonScene(27, 780, { craters: 6, er: 70 })}<g class="vl">${U.vikram(960, 860, 1, { flame: true, flameLen: 140 })}</g>${U.dust(960, 940, 700)}
      ${big(960, 220, 'टचडाउन!', { size: 140, color: '#7CFF9A', cls: 'td' })}${tag(960, 330, 'शाम 6:04 बजे', { size: 44, fill: '#FFF', cls: 'tag t604' })}
      <g class="cheer">${[160, 360, 1560, 1760].map((x, i) => T.guy(x, 1090, 0.6, { outfit: i % 2 ? 'labcoat' : 'suit', hair: i === 1 ? 'bun' : 'headset', face: 'happy', pose: 'up', skin: K.skin[i + 1] })).join('')}</g>
      <g class="msg"><rect x="560" y="420" width="800" height="200" rx="26" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/>${txt(960, 500, '"भारत, मैं अपनी मंज़िल पर पहुँच गया,', { size: 42, color: '#1E1612', font: HF })}${txt(960, 570, 'और आप भी!"', { size: 46, color: '#C2263A', font: HF })}</g>${T.flashRect()}` };
  },

  s17(A) {
    twinkle(A);
    const cs = [A.cue('अमेरिका'), A.cue('सोवियत'), A.cue('चीन'), A.cue('चौथा')];
    ['.f1', '.f2', '.f3', '.f4'].forEach((c, i) => A.pop(c, cs[i]));
    A.loop('.f4', { scale: 1, ...C }, { scale: 1.06, ...C }, 0.6, cs[3] + 0.6);
    A.tween('.first', A.cue('पहला'), 0.9, { opacity: 0, scale: 2, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    A.pop('.spm', A.cue('दक्षिणी'));
    const badge = (x, n, name, col, cls) => g(cls, `<circle cx="${x}" cy="420" r="120" fill="${col}" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/>${big(x, 450, `${n}`, { size: 110, color: '#FFF' })}${txt(x, 600, name, { size: 44, color: '#FFF', font: HF, extra: OUT })}`);
    return { svg: `${space(29, { earth: false })}${badge(300, 1, 'सोवियत संघ', '#B0202A', 'f2')}${badge(700, 2, 'अमेरिका', '#2A3A6A', 'f1')}${badge(1100, 3, 'चीन', '#C2263A', 'f3')}
      <g class="f4"><circle cx="1560" cy="420" r="150" fill="#FF9933" stroke="#1E1612" stroke-width="7" filter="url(#tdrop)"/><path d="M1410 420h300" stroke="#FFF" stroke-width="60"/><path d="M1426 470h268" stroke="#138808" stroke-width="40" opacity="0.9"/><circle cx="1560" cy="420" r="26" fill="none" stroke="#1F3A93" stroke-width="5"/>${txt(1560, 650, 'चौथा: भारत', { size: 56, color: '#F0D27A', font: HF, extra: OUT })}</g>
      <g class="spm">${U.moonBall(560, 1200, 340)}<circle cx="560" cy="870" r="16" fill="#C2263A" stroke="#FFF" stroke-width="4"/></g>
      ${big(1300, 900, 'दक्षिणी ध्रुव के पास पहला!', { size: 76, color: '#7CFF9A', cls: 'first' })}` };
  },

  s18(A) {
    twinkle(A);
    A.pop('.why', A.cue('क्यों'));
    A.pop('.nosun', A.cue('रोशनी'));
    A.pop('.cr .ice', A.cue('बर्फ़'), 0.5, 0.1);
    A.loop('.cr .ice', { opacity: 1 }, { opacity: 0.4 }, 0.7, A.cue('बर्फ़') + 0.6);
    A.pop('.u1', A.cue('पीने')); A.pop('.u2', A.cue('ऑक्सीजन')); A.pop('.u3', A.cue('रॉकेट'));
    const use = (x, inner, t, cls) => g(cls, `<circle cx="${x}" cy="270" r="90" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/>${inner}${txt(x, 410, t, { size: 38, color: '#FFF', font: HF, extra: OUT })}`);
    return { svg: `${U.blackSky(31)}<circle cx="-40" cy="760" r="140" fill="url(#tsun)"/><circle cx="-40" cy="760" r="40" fill="#FFF6D0"/>${U.ground(760, { seed: 31, craters: 3, rocks: 8 })}
      <g class="cr">${U.crater(1060, 930, 520, 110, { dark: true, ice: true })}</g>
      ${tag(420, 110, 'दक्षिणी ध्रुव ख़ास क्यों?', { size: 46, fill: '#F0D27A', cls: 'tag why' })}${tag(1060, 700, 'करोड़ों सालों से अँधेरा — सूरज नहीं पहुँचा', { size: 36, fill: '#FFF', cls: 'tag nosun' })}
      ${use(1060, `<path d="M1030 230h60l-8 90h-44z" fill="#BFE6F6" stroke="#1E1612" stroke-width="5"/>`, 'पीने का पानी', 'u1')}${use(1340, `<text x="1340" y="292" text-anchor="middle" font-family="Mukta" font-weight="700" font-size="64" fill="#2EB0E0">O₂</text>`, 'ऑक्सीजन', 'u2')}${use(1620, `<g transform="translate(1620 330) scale(0.16)">${U.lvm3(0, 0, 1)}</g>`, 'रॉकेट ईंधन', 'u3')}` };
  },

  s19(A) {
    twinkle(A);
    A.tween('.vkr .ramp', A.cue('दरवाज़ा'), 1, { opacity: 0 }, { opacity: 1 }, 'none');
    const tp = A.cue('प्रज्ञान');
    A.tween('.pg', tp, 4, { x: -520, y: -60 }, { x: 0, y: 0 }, 'power1.inOut');
    A.loop('.pg .wh', { rotation: 0, ...C }, { rotation: 360, ...C }, 1.2, tp, 'none');
    A.tween('.tracks', tp + 2, A.dur - tp - 2, { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, transformOrigin: '0% 50%' }, 'none');
    A.pop('.six', A.cue('छह'));
    A.pop('.emb', A.cue('अशोक'));
    A.pop('.mark', A.cue('छाप'));
    return { svg: `${moonScene(33, 760, { craters: 5, er: 70 })}${U.vikram(560, 860, 1, { ramp: true, cls: 'vikram vkr' })}${U.tracks(820, 1560, 990)}<g class="pg">${U.pragyan(1460, 960, 0.85)}</g>
      ${tag(1460, 640, 'छह पहियों वाला रोवर प्रज्ञान', { size: 38, fill: '#F0D27A', cls: 'tag six' })}
      <g class="emb"><rect x="1240" y="120" width="600" height="300" rx="22" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/><circle cx="1400" cy="250" r="70" fill="none" stroke="#2A3A6A" stroke-width="8"/><path d="M1360 280q40 -80 80 0" stroke="#2A3A6A" stroke-width="8" fill="none"/><path d="M1680 300v-70m-24 70v-50m48 50v-50M1650 300h60" stroke="#8A5A2E" stroke-width="8"/><circle cx="1680" cy="212" r="16" fill="#8A5A2E"/>${txt(1400, 380, 'इसरो लोगो', { size: 30, color: '#1E1612', font: HF })}${txt(1680, 380, 'अशोक स्तंभ', { size: 30, color: '#1E1612', font: HF })}</g>
      ${tag(1200, 1050, 'चाँद पर भारत की छाप', { size: 42, fill: '#FF9933', color: '#FFF', cls: 'tag mark' })}` };
  },

  s20(A) {
    twinkle(A);
    A.tween('.pg', 0, 3, { x: -200 }, { x: 0 }, 'power1.inOut');
    A.loop('.pg .wh', { rotation: 0, ...C }, { rotation: 360, ...C }, 1.2, 0, 'none');
    A.pop('.m100', A.cue('सौ'));
    const ts = A.cue('सल्फ़र');
    A.tween('.laser', ts - 1, 0.4, { opacity: 0 }, { opacity: 1 }, 'none');
    A.loop('.laser', { opacity: 1 }, { opacity: 0.5 }, 0.15, ts - 0.6);
    A.tween('.sTile', ts, 0.8, { opacity: 0, scale: 0.3, rotation: -30, ...C }, { opacity: 1, scale: 1, rotation: 0, ...C }, 'back.out(1.8)');
    A.pop('.first', A.cue('पुष्टि'));
    A.tween('.soil', A.cue('तापमान'), 0.9, { opacity: 0, x: 300 }, { opacity: 1, x: 0 }, 'power3.out');
    A.pop('.t70', A.cue('सत्तर')); A.pop('.tm10', A.cue('शून्य'));
    A.draw('.probe', A.cue('आठ') - 0.3, 1);
    return { svg: `${moonScene(35, 760, { craters: 5, ex: 260, ey: 180, er: 60 })}<g class="pg">${U.pragyan(520, 960, 0.9)}</g>
      <path class="laser" d="M584 778L700 1000" stroke="#FF3A3A" stroke-width="6" opacity="0"/><circle class="laser" cx="700" cy="1000" r="16" fill="#FF8A8A" opacity="0"/>
      ${tag(520, 640, '~100 मीटर का सफ़र', { size: 40, fill: '#FFF', cls: 'tag m100' })}
      <g class="sTile"><rect x="200" y="150" width="200" height="220" rx="16" fill="#F0D27A" stroke="#1E1612" stroke-width="7" filter="url(#tdrop)"/>${txt(245, 195, '16', { size: 32, color: '#1E1612' })}${big(300, 320, 'S', { size: 130, color: '#1E1612', extra: '' })}${txt(300, 410, 'सल्फ़र', { size: 40, color: '#FFF', font: HF, extra: OUT })}</g>
      ${tag(780, 200, 'सतह पर सीधे — पहली बार', { size: 36, fill: '#1F9A5A', color: '#FFF', cls: 'tag first' })}
      <g class="soil"><rect x="1240" y="300" width="560" height="620" rx="20" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/><rect x="1280" y="420" width="480" height="460" fill="#8E8A86" stroke="#1E1612" stroke-width="4"/><path d="M1280 420h480" stroke="#1E1612" stroke-width="6"/>${txt(1520, 380, 'मिट्टी का तापमान', { size: 40, color: '#1E1612', font: HF })}
        <path class="probe" d="M1420 360V820" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" stroke="#3A3A3A" stroke-width="12"/>
        <g class="t70">${tag(1620, 470, 'सतह: ~70°C', { size: 38, fill: '#E8454A', color: '#FFF' })}</g><g class="tm10">${tag(1620, 790, '8 सेमी नीचे: 0°C से कम', { size: 30, fill: '#2EB0E0', color: '#FFF' })}</g></g>` };
  },

  s21(A) {
    twinkle(A);
    const tu = A.cue('उछला');
    A.tween('.hp .vflame', tu - 0.8, 0.2, { opacity: 0 }, { opacity: 1 }, 'none');
    A.loop('.hp .vflame', { scaleY: 1, ...TOP }, { scaleY: 0.8, ...TOP }, 0.12, tu - 0.8);
    A.tween('.hp', tu - 0.6, 1, { x: 0, y: 0 }, { x: 140, y: -110 }, 'power2.out');
    A.tween('.hp', tu + 0.4, 1, { x: 140, y: -110 }, { x: 280, y: 0 }, 'power2.in');
    A.tween('.hp .vflame', tu + 1.4, 0.3, { opacity: 1 }, { opacity: 0 }, 'none');
    A.pop('.h40', tu);
    const tn = A.cue('रात');
    A.tween('.dark', tn, 2, { opacity: 0 }, { opacity: 0.78 }, 'power1.inOut');
    A.fadeOut('.h40', tn - 0.2, 0.5);
    A.pop('.d14', A.cue('चौदह'));
    A.pop('.zz', A.cue('स्लीप'), 0.5, 0.3);
    A.loop('.zz text', { y: 0, opacity: 1 }, { y: -30, opacity: 0.3 }, 1.4, A.cue('स्लीप') + 1);
    A.pop('.never', A.cue('जागे'));
    A.tween('.done', A.cue('पूरा'), 0.6, { opacity: 0, scale: 2.4, rotation: -20, ...C }, { opacity: 1, scale: 1, rotation: -8, ...C }, 'power4.in');
    return { svg: `${moonScene(37, 760, { craters: 5, er: 70 })}<g class="hp">${U.vikram(760, 860, 0.9, { flame: true, flameLen: 140 })}</g>${U.pragyan(1500, 960, 0.7)}
      ${tag(900, 520, '~40 सेमी की छलांग!', { size: 40, fill: '#F0D27A', cls: 'tag h40' })}
      <rect class="dark" x="-200" y="-200" width="2320" height="1500" fill="#05060C" opacity="0"/>${tag(420, 110, 'चाँद की रात ≈ धरती के 14 दिन', { size: 40, fill: '#FFF', cls: 'tag d14' })}
      <g class="zz">${['Z', 'z', 'Z'].map((z, i) => `<text x="${1020 + i * 50}" y="${600 - i * 50}" font-family="Mukta" font-weight="700" font-size="${70 - i * 12}" fill="#9FD0E8">${z}</text>`).join('')}</g>
      ${tag(1500, 720, 'फिर कभी नहीं जागे', { size: 38, fill: '#5A5E66', color: '#FFF', cls: 'tag never' })}${T.verdict(1000, 300, 'मिशन पूरा', '#1F9A5A', 'stamp done', 96)}` };
  },

  s22(A) {
    twinkle(A);
    A.tween('.pin', A.cue('नाम'), 0.8, { opacity: 0, y: -200 }, { opacity: 1, y: 0 }, 'bounce.out');
    A.pop('.ssp', A.cue('शिव'));
    A.tween('.calnd', A.cue('तेईस'), 0.9, { opacity: 0, rotation: 10, y: 100, ...C }, { opacity: 1, rotation: -3, y: 0, ...C }, 'back.out(1.5)');
    A.pop('.nsd', A.cue('राष्ट्रीय'));
    return { svg: `${moonScene(39, 760, { craters: 6, er: 70 })}${U.vikram(620, 880, 0.9)}${U.pragyan(940, 960, 0.55)}
      <g class="pin"><path d="M620 520v-160" stroke="#1E1612" stroke-width="8"/><path d="M620 360q-60 -90 0 -150q60 60 0 150z" fill="#C2263A" stroke="#1E1612" stroke-width="5"/></g>${tag(620, 170, 'शिव शक्ति पॉइंट', { size: 50, fill: '#F0D27A', cls: 'tag ssp' })}
      <g class="calnd"><rect x="1240" y="220" width="460" height="520" rx="20" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/><rect x="1240" y="220" width="460" height="120" rx="20" fill="#C2263A"/>${txt(1470, 300, 'अगस्त', { size: 54, color: '#FFF', font: HF })}${big(1470, 560, '23', { size: 220, color: '#1E1612', extra: '' })}</g>
      ${tag(1470, 830, 'राष्ट्रीय अंतरिक्ष दिवस', { size: 46, fill: '#FF9933', color: '#FFF', cls: 'tag nsd' })}` };
  },

  s23(A) {
    twinkle(A);
    A.pop('.ggy', A.cue('गगनयान'));
    A.tween('.cap', A.cue('गगनयान'), 1.2, { opacity: 0, y: 200 }, { opacity: 1, y: 0 }, 'power3.out');
    A.loop('.cap', { y: 0 }, { y: 12 }, 2, A.cue('गगनयान') + 1.2);
    A.pop('.astro', A.cue('अंतरिक्ष'));
    A.pop('.smp', A.cue('मिट्टी'));
    A.draw('.ret', A.cue('वापस'), 1.6);
    return { svg: `${U.blackSky(41)}${U.earth(560, 1220, 520)}${U.moonBall(1600, 260, 130)}
      <g class="cap"><path d="M440 560l-90 220h340l-90 -220z" fill="#E9E2D0" stroke="#1E1612" stroke-width="6"/><rect x="500" y="520" width="80" height="40" rx="10" fill="#9A9282" stroke="#1E1612" stroke-width="5"/><circle cx="520" cy="680" r="34" fill="#2A3A6A" stroke="#1E1612" stroke-width="5"/><rect x="420" y="740" width="200" height="12" fill="#FF9933"/><rect x="420" y="752" width="200" height="12" fill="#FFF"/><rect x="420" y="764" width="200" height="12" fill="#138808"/></g>
      ${tag(520, 420, 'गगनयान', { size: 56, fill: '#F0D27A', cls: 'tag ggy' })}${tag(520, 900, 'भारतीय अंतरिक्ष यात्री, भारत का रॉकेट', { size: 36, fill: '#FFF', cls: 'tag astro' })}
      <path class="ret" d="M1520 360Q1300 700 820 820" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" fill="none" stroke="#F0D27A" stroke-width="7"/>
      <g class="smp"><rect x="1300" y="470" width="120" height="90" rx="10" fill="#B9893A" stroke="#1E1612" stroke-width="5"/>${tag(1400, 640, 'चाँद की मिट्टी वापस', { size: 38, fill: '#F0D27A' })}</g>` };
  },

  s24(A) {
    twinkle(A);
    A.tween('.erise', 0, A.dur, { y: 120 }, { y: 0 }, 'sine.out');
    A.tween('.lesson', A.cue('गिरना'), 1, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, 'power2.out');
    A.pop('.ask', A.cue('कौन'));
    rise(A, '.kid', A.cue('कौन')); blink(A, '.kid', [10, 15]);
    A.pop('.cmt', A.cue('कमेंट'));
    A.tween('.sub', A.cue('सब्सक्राइब'), 0.7, { opacity: 0, scale: 0.3, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(2)');
    A.loop('.sub', { scale: 1, ...C }, { scale: 1.08, ...C }, 0.5, A.cue('सब्सक्राइब') + 0.8);
    A.camera({ scale: 1.1, x: 0 }, { scale: 1.0, x: 0 });
    return { svg: `${U.blackSky(43)}<g class="erise">${U.earth(1500, 420, 150)}</g>${U.ground(760, { seed: 43, craters: 5 })}${U.vikram(560, 880, 0.9)}${U.pragyan(860, 960, 0.55)}
      ${big(960, 180, 'गिरना हार नहीं, गिरकर ना उठना हार है', { size: 66, color: '#F0D27A', cls: 'lesson' })}
      ${T.guy(1560, 1080, 0.8, { outfit: 'sweater', hair: 'short', face: 'happy', pose: 'chin', skin: K.skin[2], cls: 'kid' })}${T.bubble(1180, 420, 'सबसे अच्छा पल कौन सा?', { size: 42, tail: 1 }, 'bubble ask')}
      ${tag(560, 600, 'कमेंट में बताइए', { size: 46, fill: '#F0D27A', cls: 'tag cmt' })}<g class="sub"><rect x="1100" y="940" width="340" height="96" rx="18" fill="#E02020" stroke="#1E1612" stroke-width="5"/>${txt(1270, 1004, 'SUBSCRIBE', { size: 46, color: '#FFF' })}</g>` };
  },
};

export function sfx(clips) {
  const by = Object.fromEntries(clips.filter((c) => c.kind === 'scene').map((c) => [c.id, c]));
  const total = clips.at(-1).start + clips.at(-1).dur;
  const at = (id, w, off = 0) => by[id].start + (by[id].sc.words.find((x) => x.w.includes(w))?.s ?? 0) + off;
  return [
    { id: 'm_bed', file: 'music.wav', start: 0, dur: Math.min(900, total), vol: 0.14, fadeIn: 2, fadeOut: 5 },
    { id: 'hb1', file: 'heartbeat.wav', start: at('s01', 'चाँद', 0.5), dur: 7, vol: 0.4, fadeOut: 1 }, { id: 'rm1', file: 'rumble.wav', start: at('s01', 'चाँद'), dur: 6, vol: 0.3 },
    { id: 'bm1', file: 'boom.wav', start: at('s01', 'टूट', -0.4), dur: 3, vol: 0.5 },
    { id: 'wh2', file: 'whoosh.wav', start: at('s02', 'मिशन'), dur: 1.4, vol: 0.45 }, { id: 'sh2', file: 'shimmer.wav', start: at('s02', 'ध्रुव'), dur: 3, vol: 0.35 },
    { id: 'sh4', file: 'shimmer.wav', start: at('s04', 'पानी'), dur: 3, vol: 0.4 },
    { id: 'bp6', file: 'beep.wav', start: by.s06.start + 0.5, dur: 3, vol: 0.3 }, { id: 'st6', file: 'sting.wav', start: at('s06', 'संपर्क'), dur: 3, vol: 0.45 }, { id: 'bm6', file: 'boom.wav', start: at('s06', 'टकरा'), dur: 3, vol: 0.4 },
    { id: 'wh8', file: 'whoosh.wav', start: at('s08', 'चार'), dur: 1.4, vol: 0.4 }, { id: 'cl9', file: 'clink.wav', start: at('s09', 'छह'), dur: 2, vol: 0.35 },
    { id: 'rs10', file: 'rush.wav', start: at('s10', 'उठा', -1.4), dur: 8, vol: 0.55, fadeOut: 2 }, { id: 'rm10', file: 'rumble.wav', start: at('s10', 'उठा', -1.2), dur: 8, vol: 0.5 },
    { id: 'wh11', file: 'whoosh.wav', start: at('s11', 'पाँच'), dur: 1.4, vol: 0.4 },
    { id: 'st12', file: 'sting.wav', start: at('s12', 'रूस'), dur: 3, vol: 0.4 }, { id: 'bm12', file: 'boom.wav', start: at('s12', 'टकराकर'), dur: 3, vol: 0.45 },
    { id: 'rm13', file: 'rumble.wav', start: at('s13', 'इंजन'), dur: 8, vol: 0.4 }, { id: 'hb14', file: 'heartbeat.wav', start: by.s14.start, dur: by.s14.dur, vol: 0.35, fadeOut: 1 }, { id: 'bp14', file: 'beep.wav', start: by.s14.start + 2, dur: 3, vol: 0.25 },
    { id: 'rm15', file: 'rumble.wav', start: by.s15.start, dur: by.s15.dur, vol: 0.3, fadeOut: 1 }, { id: 'hb15', file: 'heartbeat.wav', start: at('s15', 'पचास'), dur: 6, vol: 0.45, fadeOut: 0.5 },
    { id: 'bm16', file: 'boom.wav', start: at('s16', 'टचडाउन'), dur: 3, vol: 0.35 }, { id: 'ap16', file: 'applause.wav', start: at('s16', 'तालियों', -0.3), dur: 7, vol: 0.55, fadeOut: 2 }, { id: 'sh16', file: 'shimmer.wav', start: at('s16', 'संदेश'), dur: 3, vol: 0.4 },
    { id: 'bl17', file: 'bell.wav', start: at('s17', 'पहला'), dur: 5, vol: 0.35 }, { id: 'sh18', file: 'shimmer.wav', start: at('s18', 'बर्फ़'), dur: 3, vol: 0.4 },
    { id: 'bp20', file: 'beep.wav', start: at('s20', 'सल्फ़र', -1), dur: 2, vol: 0.3 }, { id: 'rm21', file: 'rumble.wav', start: at('s21', 'उछला', -0.8), dur: 3, vol: 0.4 },
    { id: 'bl22', file: 'bell.wav', start: at('s22', 'शिव'), dur: 5, vol: 0.3 }, { id: 'bl24', file: 'bell.wav', start: by.s24.start + 0.5, dur: 6, vol: 0.3 },
  ];
}

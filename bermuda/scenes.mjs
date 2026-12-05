// बरमूडा ट्रायंगल — सच या मिथ? Comic style (lib/toon.mjs). Maps: coastlines only.
import * as L from '../lib/inkamber.mjs';
import * as M from '../lib/maps.mjs';
import * as T from '../lib/toon.mjs';
import { fonts, css as baseCss, HF, HT, tag, big, txt, yr, C, B } from '../lib/hindi-film.mjs';
const { g } = L;
const K = T.T;
export { fonts };
export const title = 'बरमूडा ट्रायंगल — सच या मिथ?';
export const css = baseCss + `
.case{position:absolute;right:40px;top:30px;z-index:42;padding:8px 26px;border-radius:12px;background:rgba(10,16,28,.82);border:3px solid #E8C25A;color:#F0D27A;font:800 36px ${HF};box-shadow:0 6px 20px rgba(0,0,0,.4)}
.case b{color:#FFF;margin-left:8px}
.fact{position:absolute;left:40px;top:30px;z-index:42;padding:8px 26px;border-radius:12px;background:#1F7A4A;border:3px solid #0E3A22;color:#FFF;font:800 38px ${HF};box-shadow:0 6px 20px rgba(0,0,0,.4)}`;
export const defs = () => `<svg width="0" height="0" style="position:absolute"><defs>${T.toonDefs()}</defs></svg>`;

const caseTag = (n, t) => `<div class="case">केस #${n}<b>${t}</b></div>`;
const factTag = (n, t) => `<div class="fact">सच #${n}: ${t}</div>`;

// map views
const VT = { center: [-72.5, 25.6], scale: 3000 };
const VF = { center: [-78.5, 25.6], scale: 6200 };
const VW = { center: [-66, 29], scale: 1400 };
const mc = {}; const mp = (v) => mc[JSON.stringify(v)] ||= M.makeMap(v, { sea: '#2E6E8E', land: '#E8D8A8' });
const PL = { miami: [-80.19, 25.76], bermuda: [-64.75, 32.3], sanjuan: [-66.1, 18.47], ftl: [-80.14, 26.12], keys: [-81.2, 24.7], bahamas: [-77.4, 25.1], barbados: [-59.6, 13.1], baltimore: [-76.6, 39.3], trench: [-66, 19.8] };
const TRI = [PL.miami, PL.bermuda, PL.sanjuan];
const pl = (m, n, k, o = {}) => M.place(m, n, ...PL[k], { size: 34, ...o });

export const chapters = {
  s04: [1, 'कोलंबस का कम्पास'], s06: [2, 'फ़्लाइट 19'], s12: [3, 'ग़ायब जहाज़'], s16: [4, 'एक नाम का जन्म'],
  s19: [5, 'लाइब्रेरियन जासूस'], s22: [6, 'विज्ञान क्या कहता है'], s27: [7, 'सच या मिथ?'],
};
export const chapterSvg = (n, t) => `${T.sky('night', { seed: n })}${T.sea(700, 'night')}${T.portal(960, 260, 150, 'portal chap-vortex')}${L.label(960, 520, `अध्याय ${n}`, { font: HT, weight: 700, size: 52, color: '#F0D27A', cls: 'chap-num' })}<line class="chap-rule" x1="660" y1="560" x2="1260" y2="560" stroke="#F0D27A" stroke-width="4"/>${L.label(960, 690, t, { font: HF, weight: 800, size: 116, color: '#FFFFFF', cls: 'chap-title' })}`;

// ---------- motion helpers ----------
function oceanLife(A, o = {}) {
  A.loop('.wv0', { x: 0 }, { x: -90 }, 3.2); A.loop('.wv1', { x: 0 }, { x: 110 }, 3.8); A.loop('.wv2', { x: 0 }, { x: -140 }, 4.4); A.loop('.wv3', { x: 0 }, { x: 160 }, 5);
  A.drift('.clouds', 0, A.dur, { x: 0 }, { x: o.cloudX ?? -160 });
}
const bob = (A, sel, amp = 8, per = 2.4, rot = 1.2) => A.loop(sel, { y: 0, rotation: -rot, ...B }, { y: amp, rotation: rot, ...B }, per);
function blink(A, sel, times) { for (const t of times) { A.tween(`${sel} .eyes`, t, 0.07, { scaleY: 1, ...C }, { scaleY: 0.1, ...C }, 'none'); A.tween(`${sel} .eyes`, t + 0.07, 0.09, { scaleY: 0.1, ...C }, { scaleY: 1, ...C }, 'none'); } }
const talk = (A, sel, t0, t1) => { for (let t = t0; t < t1; t += 0.36) { A.tween(`${sel} .mo`, t, 0.18, { scaleY: 1, ...C }, { scaleY: 0.35, ...C }, 'sine.inOut'); A.tween(`${sel} .mo`, t + 0.18, 0.18, { scaleY: 0.35, ...C }, { scaleY: 1, ...C }, 'sine.inOut'); } };
function flashes(A, times) { for (const t of times) { A.tween('.flash', t, 0.06, { opacity: 0 }, { opacity: 0.8 }, 'none'); A.tween('.flash', t + 0.06, 0.4, { opacity: 0.8 }, { opacity: 0 }, 'power2.out'); A.tween('.bolt', t, 0.05, { opacity: 0 }, { opacity: 1 }, 'none'); A.tween('.bolt', t + 0.3, 0.2, { opacity: 1 }, { opacity: 0 }, 'none'); } }
const swapFace = (A, a, b, t) => { A.set(b, 0, { opacity: 0 }); A.set(a, t, { opacity: 0 }); A.set(b, t, { opacity: 1 }); };
const rise = (A, sel, t, d = 0.8) => A.tween(sel, t, d, { opacity: 0, y: 80 }, { opacity: 1, y: 0 }, 'back.out(1.4)');
const spinNeedle = (A, sel, t0 = 0) => { A.loop(`${sel} .needle`, { rotation: -70, ...C }, { rotation: 110, ...C }, 0.9, t0, 'sine.inOut'); };
const hdr = (t, o = {}) => tag(960, 90, t, { size: 46, fill: '#F0D27A', cls: 'tag hdr', ...o });
// little map icons
const shipIco = (x, y, cls = 'si', c = '#F4F1EA') => `<g class="${cls}"><path d="M${x - 26} ${y}h52l-10 12h-32z" fill="${c}" stroke="#1E1612" stroke-width="3"/><rect x="${x - 6}" y="${y - 14}" width="14" height="14" fill="${c}" stroke="#1E1612" stroke-width="3"/></g>`;
const planeIco = (x, y, cls = 'pi', c = '#F4F1EA', rot = 0) => `<g class="${cls}"><path transform="rotate(${rot} ${x} ${y})" d="M${x - 26} ${y}h52M${x + 4} ${y - 22}l-8 22l8 22M${x - 22} ${y - 10}v20" stroke="${c}" stroke-width="9" stroke-linecap="round" fill="none"/></g>`;

export const scenes = {
  s01(A) {
    oceanLife(A);
    bob(A, '.tanker', 10, 2.2, 1.5);
    const tj = A.cue('जहाज़');
    A.tween('.vortex', tj, 1.2, { opacity: 0, scale: 0.2, rotation: 0, ...C }, { opacity: 1, scale: 1, rotation: 180, ...C }, 'power2.out');
    A.loop('.vortex .swirl', { rotation: 0, ...C }, { rotation: 360, ...C }, 3, tj, 'none');
    A.tween('.sinkme', tj + 0.8, 2.2, { y: 0, opacity: 1, scale: 1, ...B }, { y: 120, opacity: 0, scale: 0.4, ...B }, 'power2.in');
    const tr = A.cue('रडार');
    A.pop('.radar', tr - 0.4);
    A.loop('.radar .sweep', { rotation: 0, svgOrigin: '330 330' }, { rotation: 360, svgOrigin: '330 330' }, 2, tr - 0.4, 'none');
    A.tween('.radar .blip', tr + 0.6, 0.8, { opacity: 1, scale: 1, ...C }, { opacity: 0, scale: 2.5, ...C }, 'power2.out');
    A.pop('.gone', tr + 1.2);
    const tc = A.cue('कम्पास');
    A.pop('.compass', tc - 0.3); spinNeedle(A, '.compass', tc);
    flashes(A, [1.2, 6.5, tc + 0.4]);
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.12, x: 0 });
    return { svg: `${T.sky('storm')}${T.lightningBolt(1350, -40, 1.2)}${T.sea(620, 'storm')}${T.portal(1050, 700, 230, 'portal vortex')}<g class="sinkme">${T.tanker(1050, 690, 0.6)}</g>${T.rainfall()}
      ${g('radar', `<circle cx="330" cy="330" r="170" fill="#06240F" stroke="#1E1612" stroke-width="8"/><circle cx="330" cy="330" r="110" fill="none" stroke="#2EE06A" stroke-width="2" opacity="0.5"/><circle cx="330" cy="330" r="55" fill="none" stroke="#2EE06A" stroke-width="2" opacity="0.5"/><path d="M160 330h340M330 160v340" stroke="#2EE06A" stroke-width="2" opacity="0.4"/><path class="sweep" d="M330 330L330 165A165 165 0 0 1 470 245z" fill="#2EE06A" opacity="0.35"/><circle class="blip" cx="400" cy="270" r="12" fill="#7CFF9A"/>`)}
      ${tag(330, 560, 'रडार से ग़ायब!', { size: 40, fill: '#C2263A', color: '#FFF', cls: 'tag gone' })}${T.compass(1640, 300, 150)}${T.flashRect()}`, over: '' };
  },

  s02(A) {
    const m = mp(VT);
    A.draw('.tri', A.cue('बरमूडा', 1) - 0.2, 1.6);
    A.tween('.trifill', A.cue('बरमूडा', 1) + 1, 1, { opacity: 0 }, { opacity: 1 }, 'power1.inOut');
    A.pop('.title', A.cue('ट्रायंगल'));
    A.pop('.devil', A.cue('शैतान'));
    A.pop('.place.mi', A.cue('मियामी')); A.pop('.place.be', A.cue('बरमूडा', 2)); A.pop('.place.pr', A.cue('प्यूर्टो'));
    A.pop('.area', A.cue('तेरह'));
    A.loop('.trifill', { opacity: 1 }, { opacity: 0.55 }, 1.2, A.cue('शैतान'));
    A.camera({ scale: 1.15, x: 0 }, { scale: 1.0, x: 0 });
    const tri = TRI.map((p) => m.xy(...p).join(' ')).join('L');
    return { svg: `${m.base()}<path class="trifill" d="M${tri}Z" fill="#C2263A" fill-opacity="0.28"/>${T.triangleMap(m, TRI)}${pl(m, 'मियामी', 'miami', { cls: 'place mi', anchor: 'end', dx: -18 })}${pl(m, 'बरमूडा', 'bermuda', { cls: 'place be' })}${pl(m, 'प्यूर्टो रिको', 'sanjuan', { cls: 'place pr', dy: 50 })}
      ${big(1500, 640, 'बरमूडा ट्रायंगल', { size: 96, color: '#FFFFFF', cls: 'title' })}${tag(1500, 740, '"शैतान का त्रिकोण"', { size: 42, fill: '#C2263A', color: '#FFF', cls: 'tag devil' })}${tag(1500, 840, '~13 लाख वर्ग किमी समंदर', { size: 40, fill: '#F0D27A', cls: 'tag area' })}` };
  },

  s03(A) {
    oceanLife(A);
    A.pop('.ic1', A.cue('किताबों')); A.pop('.ic2', A.cue('फ़िल्मों')); A.pop('.ic3', A.cue('अख़बारों'));
    rise(A, '.det', A.cue('आज') - 0.2);
    A.pop('.files', A.cue('केस'));
    A.pop('.q1', A.cue('सच', 2)); A.pop('.q2', A.cue('मिथ'));
    blink(A, '.det', [2, 7, 12]);
    blink(A, '.crowd', [3, 9]);
    return { svg: `${T.sky('dusk')}${T.sea(700, 'dusk')}${T.crowd(60, 1080, 5, 0.62, { seed: 4 })}
      ${g('ic1', T.bookCover(380, 300, 0.55))}${g('ic2', `<rect x="560" y="200" width="300" height="200" rx="12" fill="#1A1A1A" stroke="#1E1612" stroke-width="5"/><rect x="580" y="220" width="260" height="160" fill="#2E6E8E"/>${T.seaMonster(660, 380, 0.3)}<path d="M600 420l40 -20M820 420l-40 -20" stroke="#1A1A1A" stroke-width="8"/>`)}${g('ic3', `<g transform="rotate(6 1040 300)"><rect x="920" y="200" width="240" height="200" fill="#F4F1EA" stroke="#1E1612" stroke-width="5"/><text x="1040" y="250" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="34" fill="#1E1612">SHIP VANISHES!</text><path d="M940 280h200M940 310h200M940 340h160M940 370h180" stroke="#8A7258" stroke-width="6"/></g>`)}
      ${T.guy(1560, 1060, 1.05, { outfit: 'suit', hair: 'side', face: 'think', pose: 'chin', cls: 'det', prop: T.props.magnifier })}
      ${g('files', [0, 1, 2].map((i) => `<rect x="${1240 + i * 18}" y="${520 - i * 18}" width="200" height="150" rx="8" fill="#D8B46A" stroke="#1E1612" stroke-width="4"/>`).join('') + txt(1376, 450, 'CASE FILES', { size: 30, color: '#1E1612' }))}
      ${T.verdict(1250, 230, 'सच?', '#1F9A5A', 'stamp q1', 80)}${T.verdict(1640, 230, 'मिथ?', '#C2263A', 'stamp q2', 80)}` };
  },

  s04(A) {
    oceanLife(A, { cloudX: -80 });
    bob(A, '.caravel', 10, 2.6, 2);
    A.pop('.cl', A.cue('डायरी')); blink(A, '.col', [1.5, 6]);
    const tc = A.cue('कम्पास');
    A.pop('.compass', tc - 0.2);
    A.loop('.compass .needle', { rotation: -25, ...C }, { rotation: 25, ...C }, 0.7, tc);
    A.fadeOut('.compass', A.cue('रात') - 0.4, 0.4);
    const tf = A.cue('आग');
    A.tween('.fireball', tf - 0.3, 1.6, { x: 0, y: 0, opacity: 1 }, { x: 900, y: 560, opacity: 1 }, 'power1.in');
    A.tween('.fireball', tf + 1.3, 0.3, { opacity: 1 }, { opacity: 0 }, 'none');
    A.tween('.flash', tf + 1.3, 0.1, { opacity: 0 }, { opacity: 0.55 }, 'none'); A.tween('.flash', tf + 1.4, 0.6, { opacity: 0.7 }, { opacity: 0 }, 'power2.out');
    swapFace(A, '.sail1', '.sail2', tf);
    return { svg: `${T.sky('night', { seed: 3 })}${T.sea(640, 'night')}${T.caravel(1250, 760, 0.75)}
      <g class="fireball"><path d="M300 80l-200 -90" stroke="#FFB040" stroke-width="26" stroke-linecap="round" opacity="0.6" filter="url(#tsoft)"/><circle cx="300" cy="80" r="40" fill="url(#tfire)"/><circle cx="300" cy="80" r="18" fill="#FFF3B0"/></g>
      ${T.guy(560, 1060, 1.0, { outfit: 'doublet', hair: 'columbus', hairColor: K.hair[2], face: 'think', pose: 'hold', prop: T.props.logbook, cls: 'col' })}
      ${T.guy(840, 1060, 0.85, { outfit: 'sailor', hair: 'curly', face: 'worried', pose: 'down', skin: K.skin[2], cls: 'sail1', dir: -1 })}${T.guy(840, 1060, 0.85, { outfit: 'sailor', hair: 'curly', face: 'scream', pose: 'point2', skin: K.skin[2], cls: 'sail2' })}
      ${T.compass(1000, 300, 130)}${tag(560, 420, 'क्रिस्टोफ़र कोलंबस', { size: 38, fill: '#F0D27A', cls: 'tag cl' })}${T.flashRect()}`, over: `${caseTag(1, 'कोलंबस')}${yr('1492', 'पहली यात्रा')}` };
  },

  s05(A) {
    oceanLife(A, { cloudX: -60 });
    A.pop('.ev', A.cue('सबूत'));
    A.pop('.met', A.cue('उल्का'));
    A.pop('.compass', A.cue('कम्पास') - 0.2);
    A.pop('.nm', A.cue('चुंबकीय')); A.pop('.tn', A.cue('असली'));
    A.tween('.arr2', A.cue('असली'), 0.8, { rotation: 0, svgOrigin: '1300 560' }, { rotation: 14, svgOrigin: '1300 560' }, 'back.out(2)');
    A.pop('.myth', A.cue('नाविक'));
    rise(A, '.sl', A.cue('नाविक'));
    return { svg: `${T.sky('night', { seed: 5 })}${T.sea(760, 'night')}
      ${g('ev', `${T.bookCover(330, 390, 0.6, { bg: '#4A1A2A', l1: 'PROOF?', l2: '1492', author: 'LEGEND' })}`)}
      ${g('met', `<path d="M520 120l140 70" stroke="#FFB040" stroke-width="18" stroke-linecap="round" opacity="0.6"/><circle cx="680" cy="200" r="34" fill="url(#tfire)"/>${tag(700, 300, 'उल्का पिंड (Meteor)', { size: 36, fill: '#F0D27A' })}`)}
      ${T.compass(1300, 560, 170)}<g class="arr1"><path d="M1300 560V300" stroke="#C2263A" stroke-width="10"/><path d="M1300 280l-20 34h40z" fill="#C2263A"/></g><g class="arr2"><path d="M1300 560V300" stroke="#2EB0E0" stroke-width="10"/><path d="M1300 280l-20 34h40z" fill="#2EB0E0"/></g>
      ${tag(1580, 300, 'चुंबकीय उत्तर', { size: 34, fill: '#C2263A', color: '#FFF', cls: 'tag nm' })}${tag(1580, 380, 'असली उत्तर', { size: 34, fill: '#2EB0E0', color: '#FFF', cls: 'tag tn' })}
      ${T.guy(1700, 1070, 0.75, { outfit: 'sailor', hair: 'sailor', face: 'happy', pose: 'hold', skin: K.skin[1], cls: 'sl', prop: T.props.binoc })}
      ${T.verdict(560, 860, 'मिथ', '#C2263A', 'stamp myth', 110)}`, over: caseTag(1, 'कोलंबस') };
  },

  s06(A) {
    A.drift('.clouds', 0, A.dur, { x: 0 }, { x: -200 });
    for (let i = 0; i < 5; i++) A.tween(`.av${i}`, 0.6 + i * 0.5, 4.2, { x: -900, y: 120 }, { x: 0, y: 0 }, 'power2.out');
    for (let i = 0; i < 5; i++) A.loop(`.av${i} .prop`, { scaleY: 1, ...C }, { scaleY: 0.3, ...C }, 0.08, 0, 'none');
    for (let i = 0; i < 5; i++) A.loop(`.av${i}`, { y: 0 }, { y: 10 + i * 2 }, 2 + i * 0.3, 5);
    A.pop('.ttl', A.cue('नाइंटीन'));
    A.pop('.n14', A.cue('चौदह'));
    A.pop('.ftl', A.cue('लॉडरडेल'));
    A.pop('.ww', A.cue('युद्ध'));
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.08, x: -40 });
    const pos = [[640, 260], [980, 330], [1300, 240], [800, 470], [1180, 520]];
    return { svg: `${T.sky('day', { sunX: 300, sunY: 160 })}<rect x="-200" y="820" width="2320" height="500" fill="#7FA86A"/><rect x="-200" y="900" width="2320" height="120" fill="#5A5E66"/><path d="M-200 960H2120" stroke="#F4F1EA" stroke-width="8" stroke-dasharray="60 40"/>
      <path d="M1500 820v-160h300v160z" fill="#B8A47A" stroke="#1E1612" stroke-width="5"/><path d="M1480 670q170 -110 340 0z" fill="#8A7A5A" stroke="#1E1612" stroke-width="5"/><text x="1650" y="760" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="34" fill="#1E1612">NAS FT. LAUDERDALE</text>
      ${pos.map(([x, y], i) => T.avenger(x, y, 0.55, `av av${i}`)).join('')}
      ${big(1080, 700, 'फ़्लाइट 19', { size: 130, color: '#FFFFFF', cls: 'ttl' })}${tag(1080, 800, '5 टॉरपीडो बॉम्बर · 14 लोग', { size: 40, fill: '#F0D27A', cls: 'tag n14' })}${tag(1650, 600, 'फ़ोर्ट लॉडरडेल, फ़्लोरिडा', { size: 32, fill: '#FFF', cls: 'tag ftl' })}${tag(360, 600, 'विश्व युद्ध ख़त्म', { size: 34, fill: '#FFF', cls: 'tag ww' })}`, over: `${caseTag(2, 'फ़्लाइट 19')}${yr('5 दिसंबर 1945', 'दोपहर 2:10')}` };
  },

  s07(A) {
    A.loop('.gn0', { rotation: -40, svgOrigin: '560 860' }, { rotation: 40, svgOrigin: '560 860' }, 0.6);
    A.loop('.gn2', { rotation: 0, svgOrigin: '1160 860' }, { rotation: 360, svgOrigin: '1160 860' }, 1.1, 0, 'none');
    A.pop('.tn', 0.5); blink(A, '.tay1', [1.5, 4]);
    const tg = A.cue('घबराई');
    swapFace(A, '.tay1', '.tay2', tg);
    A.pop('.b1', A.cue('मेरे')); talk(A, '.tay2', A.cue('मेरे'), A.dur - 0.5);
    A.pop('.b2', A.cue('मुझे'));
    A.tween('.cam', tg, 0.15, { x: 0 }, { x: 8 }, 'none', { repeat: 7, yoyo: true });
    return { svg: `${T.cockpit()}${T.guy(960, 1260, 1.45, { outfit: 'pilot', hair: 'pilot', face: 'neutral', pose: 'wheel', cls: 'tay1', skin: K.skin[0] })}${T.guy(960, 1260, 1.45, { outfit: 'pilot', hair: 'pilot', face: 'scared', pose: 'wheel', cls: 'tay2', skin: K.skin[0] })}
      ${tag(960, 150, 'लेफ़्टिनेंट चार्ल्स टेलर', { size: 42, fill: '#F0D27A', cls: 'tag tn' })}${T.bubble(500, 300, '"मेरे दोनों कम्पास काम नहीं कर रहे!"', { size: 38, tail: 1 }, 'bubble b1')}${T.bubble(1440, 420, '"मुझे नहीं पता, हम कहाँ हैं!"', { size: 38, tail: -1 }, 'bubble b2')}`, over: caseTag(2, 'फ़्लाइट 19') };
  },

  s08(A) {
    const m = mp(VF);
    const [kx, ky] = m.xy(...PL.keys), [bx, by] = m.xy(...PL.bahamas), [fx, fy] = m.xy(...PL.ftl);
    A.pop('.ghost', A.cue('कीज़')); A.loop('.ghost', { opacity: 1 }, { opacity: 0.4 }, 0.6, A.cue('कीज़') + 0.6);
    A.pop('.real', A.cue('बहामास'));
    A.draw('.zig', A.cue('उत्तर-पूर्व'), 3.5);
    A.tween('.real', A.cue('हर'), 4, { x: 0, y: 0 }, { x: 520, y: -330 }, 'power1.inOut');
    A.pop('.sea2', A.cue('समंदर') - 0.3);
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.08, x: -60 });
    return { svg: `${m.base()}${pl(m, 'फ़ोर्ट लॉडरडेल', 'ftl', { cls: 'place', anchor: 'end', dx: -18 })}
      <g class="ghost">${planeIco(kx, ky - 10, 'gp', '#FFFFFF', 0)}${tag(kx + 40, ky + 70, 'टेलर का अंदाज़ा: फ़्लोरिडा कीज़', { size: 32, fill: '#FFF' })}</g>
      <g class="real">${planeIco(bx, by, 'rp', '#F0D27A', -35)}${tag(bx, by + 60, 'असल में: बहामास?', { size: 32, fill: '#F0D27A' })}</g>
      <path class="zig" d="M${bx} ${by}l120 -60l-40 -50l170 -70l-30 -60l200 -90" pathLength="1" stroke-dasharray="1" fill="none" stroke="#C2263A" stroke-width="8" stroke-linecap="round"/>
      ${tag(1500, 140, 'हर मोड़ → और गहरा समंदर', { size: 38, fill: '#C2263A', color: '#FFF', cls: 'tag sea2' })}`, over: caseTag(2, 'फ़्लाइट 19') };
  },

  s09(A) {
    oceanLife(A);
    for (let i = 0; i < 5; i++) { A.loop(`.av${i}`, { y: 0, rotation: -2 }, { y: 14, rotation: 2 }, 1.6 + i * 0.2); A.loop(`.av${i} .prop`, { scaleY: 1, ...C }, { scaleY: 0.3, ...C }, 0.08, 0, 'none'); }
    A.tween('.dusk', 0, A.cue('मौसम'), { opacity: 0 }, { opacity: 1 }, 'none');
    A.tween('.stormy', A.cue('मौसम'), 3, { opacity: 0 }, { opacity: 1 }, 'power1.inOut');
    A.fadeIn('.rainT', A.cue('मौसम') + 1, 2, 0);
    A.pop('.fuel', A.cue('ईंधन'));
    A.tween('.fuel .fn', A.cue('ईंधन'), 6, { rotation: 60, svgOrigin: '1640 300' }, { rotation: -62, svgOrigin: '1640 300' }, 'power1.in');
    A.pop('.msg', A.cue('जैसे'));
    flashes(A, [A.cue('मौसम') + 2.5, A.cue('जैसे') + 1]);
    const pos = [[560, 380], [880, 440], [1160, 360], [720, 560], [1040, 600]];
    return { svg: `<g>${T.sky('day')}</g><g class="dusk">${T.sky('dusk')}</g><g class="stormy">${T.sky('storm')}</g>${T.lightningBolt(300, -40, 1)}${T.sea(760, 'storm')}${pos.map(([x, y], i) => T.avenger(x, y, 0.5, `av av${i}`)).join('')}${T.rainfall()}
      ${g('fuel', `<circle cx="1640" cy="300" r="130" fill="#1A1A1A" stroke="#1E1612" stroke-width="8"/><circle cx="1640" cy="300" r="112" fill="#F4F1EA"/><path d="M1550 240a112 112 0 0 1 180 0" stroke="#C2263A" stroke-width="0"/><text x="1560" y="360" font-family="Oswald" font-weight="700" font-size="44" fill="#C2263A">E</text><text x="1700" y="360" font-family="Oswald" font-weight="700" font-size="44" fill="#1E1612">F</text><text x="1640" y="250" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="28" fill="#1E1612">FUEL</text><path class="fn" d="M1640 300V210" stroke="#C2263A" stroke-width="10" stroke-linecap="round"/><circle cx="1640" cy="300" r="14" fill="#1E1612"/>`)}
      ${T.bubble(760, 150, '"पहला विमान 10 गैलन से नीचे आए, तो सब साथ पानी में उतरेंगे"', { size: 34, tail: -1 }, 'bubble msg')}${T.flashRect()}`, over: caseTag(2, 'फ़्लाइट 19') };
  },

  s10(A) {
    oceanLife(A, { cloudX: -60 });
    A.loop('.radio .wavef', { scaleY: 1, ...C }, { scaleY: 0.05, ...C }, 0.4, 0);
    blink(A, '.op', [2, 5.5]);
    A.pop('.cal', 0.6);
    A.tween('.mariner', A.cue('सी-प्लेन'), 4, { x: -900, opacity: 1 }, { x: 0, opacity: 1 }, 'power1.out');
    A.tween('.mariner', A.cue('वापस'), 1.5, { opacity: 1 }, { opacity: 0 }, 'power1.in');
    A.pop('.n27', A.cue('सत्ताईस')); A.pop('.n6', A.cue('छह'));
    swapFace(A, '.op', '.op2', A.cue('वापस'));
    return { svg: `<rect x="-200" y="-200" width="1180" height="1500" fill="url(#troom)"/>${T.radioSet(500, 640, 0.9)}${T.guy(340, 1080, 0.95, { outfit: 'radio', hair: 'headset', face: 'worried', pose: 'mic', prop: T.props.mic, cls: 'op' })}${T.guy(340, 1080, 0.95, { outfit: 'radio', hair: 'headset', face: 'sad', pose: 'head', cls: 'op2' })}
      ${T.bubble(460, 160, '"फ़्लाइट 19, जवाब दो…"', { size: 36, tail: -1 }, 'bubble cal')}
      <svg x="980" y="0" width="940" height="1080" viewBox="980 0 940 1080" overflow="hidden"><g transform="translate(0 0)">${T.sky('night', { seed: 9, moonX: 1700 })}${T.sea(640, 'night')}${T.mariner(1450, 330, 0.7)}</g></svg>
      <rect x="976" y="-10" width="8" height="1100" fill="#1E1612"/>
      ${big(1450, 820, '27 लोग', { size: 110, color: '#FFFFFF', cls: 'n27' })}${big(1450, 950, '6 विमान', { size: 90, color: '#F0D27A', cls: 'n6' })}`, over: caseTag(2, 'फ़्लाइट 19') };
  },

  s11(A) {
    oceanLife(A, { cloudX: -40 });
    bob(A, '.shipw', 6, 2.4, 1);
    A.tween('.boom', 0.6, 1.2, { opacity: 0, scale: 0.2, ...C }, { opacity: 1, scale: 1, ...C }, 'expo.out');
    A.loop('.boom', { scale: 1, ...C }, { scale: 1.12, ...C }, 0.5, 1.8);
    A.pop('.tank', A.cue('फ़्यूल'));
    const tn = A.cue('नेवी');
    A.fadeOut('.part1', tn - 0.3, 0.5);
    A.fadeIn('.part2', tn, 0.6, 0);
    A.pop('.rep1', tn + 0.3);
    A.pop('.mom', A.cue('माँ'));
    A.tween('.strike', A.cue('बाद'), 0.6, { scaleX: 0, ...TOL }, { scaleX: 1, ...TOL }, 'power2.out');
    A.pop('.rep2', A.cue('अज्ञात', 1));
    A.tween('.unk', A.cue('अज्ञात', 2), 1, { opacity: 0, scale: 2, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    A.loop('.unk', { opacity: 1 }, { opacity: 0.7 }, 0.8, A.cue('अज्ञात', 2) + 1);
    return { svg: `<g class="part1">${T.sky('night', { seed: 11 })}${T.sea(650, 'night')}<g class="boom"><circle cx="1200" cy="300" r="160" fill="url(#tfire)"/><circle cx="1200" cy="300" r="60" fill="#FFF3B0" opacity="0.9"/></g>
        <g class="shipw">${T.collier(520, 760, 0.45)}</g>${T.guy(420, 1080, 0.7, { outfit: 'sailor', hair: 'sailor', face: 'shock', pose: 'point', skin: K.skin[1] })}${tag(1200, 520, '"उड़ता फ़्यूल टैंक"', { size: 40, fill: '#C2263A', color: '#FFF', cls: 'tag tank' })}</g>
      <g class="part2"><rect x="-200" y="-200" width="2320" height="1500" fill="url(#tlib)"/><circle cx="960" cy="200" r="700" fill="url(#tlamp)"/>
        <g transform="rotate(-3 760 520)"><rect x="480" y="200" width="560" height="680" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/><text x="760" y="290" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="44" fill="#1E1612">U.S. NAVY BOARD</text><text x="760" y="340" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="30" fill="#5A4330">FLIGHT 19 · 1946</text>
        <g class="rep1"><text x="760" y="480" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="44" fill="#1E1612">CAUSE: PILOT ERROR</text><rect class="strike" x="530" y="460" width="460" height="10" fill="#C2263A"/></g>
        <g class="rep2"><text x="760" y="640" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="40" fill="#C2263A">"CAUSES OR REASONS</text><text x="760" y="690" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="40" fill="#C2263A">UNKNOWN"</text></g></g>
        ${T.guy(1420, 1080, 1.0, { outfit: 'dress', hair: 'bun', hairColor: K.hair[3], face: 'sad', pose: 'hold', cls: 'mom', prop: T.props.paper })}${tag(1420, 380, 'टेलर की माँ', { size: 36, fill: '#F0D27A', cls: 'tag mom' })}
        ${big(960, 1000, 'अज्ञात', { size: 150, color: '#F0D27A', cls: 'unk' })}</g>`, over: caseTag(2, 'फ़्लाइट 19') };
  },

  s12(A) {
    oceanLife(A);
    A.tween('.collier', 0, A.dur, { x: -260 }, { x: 260 }, 'none');
    bob(A, '.cbob', 6, 2.6, 0.8);
    A.pop('.cn', A.cue('साइक्लॉप्स')); A.pop('.n306', A.cue('तीन'));
    A.pop('.bb', A.cue('बारबाडोस'));
    const tk = A.cue('कभी');
    A.tween('.fog', tk - 0.5, 2.5, { opacity: 0 }, { opacity: 0.95 }, 'power1.inOut');
    A.pop('.nod', A.cue('मलबा')); A.pop('.nom', A.cue('संदेश'));
    return { svg: `${T.sky('day', { sunX: 400 })}${T.sea(600, 'day')}<g class="cbob">${T.collier(960, 720, 0.85)}</g>
      <rect class="fog" x="-200" y="-200" width="2320" height="1500" fill="#C9D8E2"/>
      ${tag(960, 120, 'USS साइक्लॉप्स', { size: 50, fill: '#F0D27A', cls: 'tag cn' })}${tag(960, 210, '306 लोग सवार', { size: 40, fill: '#FFF', cls: 'tag n306' })}${tag(300, 300, 'बारबाडोस से रवाना', { size: 34, fill: '#FFF', cls: 'tag bb' })}
      ${tag(700, 860, 'न मलबा', { size: 50, fill: '#C2263A', color: '#FFF', cls: 'tag nod' })}${tag(1220, 860, 'न कोई संदेश', { size: 50, fill: '#C2263A', color: '#FFF', cls: 'tag nom' })}`, over: `${caseTag(3, 'साइक्लॉप्स')}${yr('मार्च 1918')}` };
  },

  s13(A) {
    oceanLife(A, { cloudX: -60 });
    A.tween('.cbob', A.cue('मैंगनीज़'), 2, { y: 0 }, { y: 90 }, 'power2.inOut');
    A.pop('.ore', A.cue('मैंगनीज़')); A.pop('.ot', A.cue('ज़रूरत'));
    A.pop('.eng', A.cue('इंजन'));
    A.pop('.sis', A.cue('जुड़वाँ'));
    A.pop('.why', A.cue('वजह'));
    A.pop('.wv', A.cue('ढाँचा'));
    return { svg: `${T.sky('storm', { seed: 2 })}${T.sea(620, 'storm')}<g class="cbob">${T.collier(760, 720, 0.85)}${g('ore', [0, 1, 2, 3, 4].map((i) => `<path d="M${400 + i * 110} 660q50 -80 100 0z" fill="#3A3A42" stroke="#1E1612" stroke-width="4"/>`).join(''))}</g>
      ${tag(760, 140, 'भारी मैंगनीज़ — ज़रूरत से ज़्यादा', { size: 42, fill: '#F0D27A', cls: 'tag ot' })}
      ${g('eng', `<rect x="1460" y="260" width="240" height="170" rx="14" fill="#5A5F66" stroke="#1E1612" stroke-width="6"/><circle cx="1530" cy="345" r="44" fill="#3A3A42" stroke="#1E1612" stroke-width="5"/><path d="M1600 300l70 90M1670 300l-70 90" stroke="#C2263A" stroke-width="14" stroke-linecap="round"/>${tag(1580, 480, 'एक इंजन ख़राब', { size: 34, fill: '#C2263A', color: '#FFF' })}`)}
      ${g('sis', `${T.collier(1480, 860, 0.3)}${T.collier(1720, 900, 0.28)}${tag(1600, 980, 'प्रोटियस · नेरियस (1941)', { size: 32, fill: '#FFF' })}`)}
      ${tag(760, 1000, 'वजह: भारी माल + कमज़ोर ढाँचा', { size: 42, fill: '#1F7A4A', color: '#FFF', cls: 'tag why' })}${T.verdict(380, 400, 'हादसा', '#F0D27A', 'stamp wv', 90)}`, over: caseTag(3, 'साइक्लॉप्स') };
  },

  s14(A) {
    oceanLife(A, { cloudX: -60 });
    A.pop('.p1', A.cue('स्टार', 1) - 0.2); A.pop('.p2', A.cue('एरियल'));
    A.pop('.p3', A.cue('मरीन'));
    A.tween('.p1 .gx', A.cue('ग़ायब'), 0.8, { opacity: 0 }, { opacity: 0.55 }, 'none'); A.tween('.p2 .gx', A.cue('ग़ायब') + 0.3, 0.8, { opacity: 0 }, { opacity: 0.55 }, 'none');
    A.tween('.p3 .gx', A.cue('खो'), 0.8, { opacity: 0 }, { opacity: 0.55 }, 'none');
    A.loop('.pan .veh', { y: 0 }, { y: 10 }, 1.8);
    const panel = (x, cls, inner, l1, l2) => g(`pan ${cls}`, `<rect x="${x - 290}" y="160" width="580" height="760" rx="20" fill="#0E2236" stroke="#F0D27A" stroke-width="6"/><svg x="${x - 284}" y="166" width="568" height="520" viewBox="0 0 568 520"><rect width="568" height="520" fill="url(#tsky_dusk)"/><rect y="360" width="568" height="160" fill="url(#tsea_dusk)"/><g class="veh">${inner}</g></svg><rect class="gx" x="${x - 284}" y="166" width="568" height="520" fill="#0A0E18" opacity="0"/>${txt(x, 770, l1, { size: 44, color: '#FFFFFF', font: HF })}${txt(x, 840, l2, { size: 36, color: '#F0D27A', font: HF })}`);
    return { svg: `${T.sky('night', { seed: 14 })}${T.sea(900, 'night')}
      ${panel(340, 'p1', T.airliner(300, 220, 0.75), 'स्टार टाइगर', '1948 · 31 लोग')}${panel(960, 'p2', T.airliner(280, 240, 0.75, 'airliner', { color: '#E8D8B0' }), 'स्टार एरियल', '1949 · 20 लोग')}${panel(1580, 'p3', T.tanker(290, 400, 0.5), 'मरीन सल्फ़र क्वीन', '1963 · 39 लोग')}`, over: caseTag(4, 'और भी ग़ायब') };
  },

  s15(A) {
    oceanLife(A, { cloudX: -40 });
    bob(A, '.yacht', 8, 2, 2.5);
    A.pop('.mia', 0.5);
    A.pop('.help', A.cue('मदद')); talk(A, '.own', A.cue('मालिक'), A.cue('कोस्ट'));
    A.pop('.t19', A.cue('उन्नीस'));
    A.tween('.cutter', A.cue('कोस्ट'), 3, { x: 900, opacity: 1 }, { x: 0, opacity: 1 }, 'power2.out');
    A.tween('.beam', A.cue('कोस्ट') + 2.5, 3, { rotation: -20, svgOrigin: '1300 520' }, { rotation: 20, svgOrigin: '1300 520' }, 'sine.inOut', { repeat: 3, yoyo: true });
    const tv = A.cue('पर', 1);
    A.fadeOut('.yboat, .help', A.cue('कोस्ट'), 1.6);
    A.pop('.nothing', A.cue('कुछ'));
    return { svg: `${T.sky('night', { seed: 15, moonX: 400 })}<g class="mia">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${1200 + i * 90}" y="${560 - (i % 3) * 50 - 40}" width="70" height="${80 + (i % 3) * 50}" fill="#1A2238"/>${[0, 1, 2].map((j) => `<rect x="${1212 + i * 90}" y="${540 - (i % 3) * 50 - j * 22}" width="10" height="8" fill="#FFE27A"/>`).join('')}`).join('')}${txt(1520, 620, 'MIAMI', { size: 30, color: '#FFE27A' })}</g>${T.sea(600, 'night')}
      <g class="yboat">${T.yacht(600, 740, 0.9)}<g class="own">${T.guy(560, 640, 0.32, { outfit: 'tourist', hair: 'short', face: 'talk', pose: 'mic', prop: T.props.mic })}</g></g>
      <path class="beam" d="M1300 520L620 820L760 900z" fill="#FFF6C8" opacity="0.28"/>${T.cutter(1400, 760, 0.6)}
      ${T.bubble(560, 330, '"मदद! नाव ख़राब है"', { size: 38, tail: 1 }, 'bubble help')}${tag(960, 140, '19 मिनट में पहुँचा कोस्ट गार्ड', { size: 42, fill: '#E8742A', color: '#FFF', cls: 'tag t19' })}${big(700, 980, 'कुछ भी नहीं!', { size: 110, color: '#FFFFFF', cls: 'nothing' })}`, over: `${caseTag(5, 'विचक्राफ़्ट')}${yr('दिसंबर 1967', 'मियामी')}` };
  },

  s16(A) {
    blink(A, '.gad', [1.5, 5, 9]);
    A.loop('.gad .head', { rotation: -2, ...B }, { rotation: 2, ...B }, 0.25, 0.5);
    A.tween('.mag', A.cue('आर्गोसी'), 1, { opacity: 0, scale: 0.3, rotation: -20, ...C }, { opacity: 1, scale: 1, rotation: 0, ...C }, 'back.out(1.6)');
    A.pop('.dead', A.cue('जानलेवा'));
    const tf = A.cue('आग');
    for (let i = 0; i < 8; i++) A.tween(`.copy${i}`, tf + i * 0.15, 1.4, { x: 0, y: 0, opacity: 0, scale: 0.3, rotation: 0, ...C }, { x: Math.cos(i * 0.8) * 760, y: Math.sin(i * 0.8) * 420, opacity: 1, scale: 1, rotation: (i % 2 ? 12 : -12), ...C }, 'power2.out');
    A.pop('.gn', 0.8);
    return { svg: `<rect x="-200" y="-200" width="2320" height="1500" fill="url(#tlib)"/><circle cx="560" cy="300" r="600" fill="url(#tlamp)"/>${T.bookshelf(1300, 120, 560, 720)}
      ${T.desk(560, 800, 700)}<g><rect x="390" y="700" width="260" height="100" rx="12" fill="#2E2E2E" stroke="#1E1612" stroke-width="5"/><rect x="420" y="640" width="200" height="80" fill="#F7F1E3" stroke="#1E1612" stroke-width="4"/></g>
      ${T.guy(760, 1080, 0.9, { outfit: 'suit', hair: 'side', hairColor: K.hair[1], face: 'sly', pose: 'hold', cls: 'gad' })}${tag(760, 140, 'लेखक विंसेंट गैडिस', { size: 40, fill: '#F0D27A', cls: 'tag gn' })}
      ${Array.from({ length: 8 }, (_, i) => T.magazine(960, 540, 0.3, {}, `mag copy${i}`)).join('')}${T.magazine(1150, 520, 0.85)}${tag(1150, 980, '"जानलेवा त्रिकोण"', { size: 46, fill: '#C2263A', color: '#FFF', cls: 'tag dead' })}`, over: yr('1964', 'आर्गोसी पत्रिका') };
  },

  s17(A) {
    A.tween('.bookc.hero', 0.3, 1.2, { opacity: 0, scale: 0.4, rotation: 10, ...C }, { opacity: 1, scale: 1, rotation: 0, ...C }, 'back.out(1.5)');
    A.loop('.glowb', { opacity: 0.6, scale: 0.95, ...C }, { opacity: 1, scale: 1.05, ...C }, 1.2);
    rise(A, '.ber', 1);
    A.pop('.best', A.cue('बेस्टसेलर'));
    A.pop('.stack', A.cue('भाषाओं'), 0.6, 0.1);
    A.tween('.atl', A.cue('अटलांटिस'), 1.2, { opacity: 0, y: 200 }, { opacity: 1, y: 0 }, 'power3.out');
    A.loop('.atl .bb', { y: 0, opacity: 0.8 }, { y: -60, opacity: 0 }, 1.4, A.cue('अटलांटिस'), 'none');
    A.tween('.ufo', A.cue('यू'), 1.2, { opacity: 0, y: -400 }, { opacity: 1, y: 0 }, 'power3.out');
    A.loop('.ufo', { y: 0, rotation: -3, ...C }, { y: 16, rotation: 3, ...C }, 1.2, A.cue('यू') + 1.2);
    A.loop('.ufo .beam', { opacity: 0.15 }, { opacity: 0.45 }, 0.5, A.cue('यू') + 1);
    return { svg: `${T.sky('night', { seed: 17 })}${T.sea(760, 'night')}<circle class="glowb" cx="960" cy="440" r="380" fill="url(#tspot)"/>${T.bookCover(960, 440, 1.05, {}, 'bookc hero')}
      ${T.guy(400, 1080, 0.95, { outfit: 'suit', hair: 'bald', hairColor: K.hair[0], face: 'proud', pose: 'hips', mustache: true, glasses: true, cls: 'ber' })}${tag(400, 380, 'चार्ल्स बर्लिट्ज़', { size: 38, fill: '#F0D27A', cls: 'tag ber' })}
      ${tag(960, 100, 'बेस्टसेलर!', { size: 48, fill: '#C2263A', color: '#FFF', cls: 'tag best' })}${g('stack', [0, 1, 2, 3, 4].map((i) => T.bookCover(1250 + (i % 3) * 40, 900 - i * 40, 0.22, {}, 'bookc')).join(''))}
      <g class="atl">${T.atlantis(1560, 1040, 0.55)}${T.bubbles(1560, 900, 300, 16)}${tag(1560, 640, 'अटलांटिस?', { size: 40, fill: '#2EB0E0', color: '#FFF' })}</g>${T.ufo(1560, 240, 0.8)}`, over: yr('1974', 'चार्ल्स बर्लिट्ज़') };
  },

  s18(A) {
    oceanLife(A);
    A.pop('.cin', A.cue('फ़िल्में')); A.pop('.tvv', A.cue('टीवी')); A.pop('.com', A.cue('कॉमिक्स'));
    A.tween('.monster', A.cue('राक्षस'), 1, { opacity: 0, y: 200 }, { opacity: 1, y: 0 }, 'back.out(1.4)');
    A.loop('.monster', { y: 0 }, { y: 16 }, 1.4, A.cue('राक्षस') + 1);
    A.pop('.portal', A.cue('पोर्टल')); A.loop('.portal .swirl', { rotation: 0, ...C }, { rotation: 360, ...C }, 2.5, A.cue('पोर्टल'), 'none');
    A.pop('.ufo', A.cue('एलियन')); A.loop('.ufo', { x: -20 }, { x: 20 }, 1.4, A.cue('एलियन') + 0.6);
    rise(A, '.crowd', A.cue('डरावनी'));
    A.pop('.money', A.cue('किताबें'), 0.6, 0.12);
    return { svg: `${T.sky('dusk', { seed: 18 })}${T.sea(640, 'dusk')}${T.seaMonster(300, 760, 0.8)}${T.portal(1000, 420, 170)}${T.ufo(1600, 230, 0.75)}
      ${g('cin', `<rect x="80" y="80" width="360" height="230" rx="10" fill="#1A1A1A" stroke="#1E1612" stroke-width="6"/><rect x="100" y="100" width="320" height="190" fill="#C2263A"/>${txt(260, 210, 'BERMUDA!', { size: 50, color: '#FFF' })}${txt(260, 260, 'IN CINEMAS', { size: 26, color: '#FFE27A' })}`)}
      ${g('tvv', `<rect x="1460" y="560" width="300" height="220" rx="24" fill="#5E3818" stroke="#1E1612" stroke-width="6"/><rect x="1490" y="590" width="220" height="160" rx="14" fill="#9FD0E6" stroke="#1E1612" stroke-width="4"/>${txt(1600, 685, 'MYSTERY!', { size: 34, color: '#1E1612' })}`)}
      ${g('com', `<g transform="rotate(-6 640 220)"><rect x="520" y="80" width="240" height="300" fill="#F4D03F" stroke="#1E1612" stroke-width="6"/>${txt(640, 140, 'TRIANGLE', { size: 36, color: '#C2263A' })}${txt(640, 180, 'OF DOOM', { size: 30, color: '#1E1612' })}</g>`)}
      ${T.crowd(180, 1090, 6, 0.5, { seed: 8, gap: 120 })}${g('money', [0, 1, 2, 3, 4, 5].map((i) => T.bookCover(1260 + i * 90, 980 - (i % 2) * 40, 0.2, {}, 'bookc')).join(''))}` };
  },

  s19(A) {
    blink(A, '.kus', [1.2, 4.5, 8, 12]);
    A.loop('.kus .head', { rotation: -3, ...B }, { rotation: 3, ...B }, 1.4);
    A.pop('.kn', 0.6);
    A.pop('.news', A.cue('अख़बार'), 0.6, 0.12); A.pop('.reps', A.cue('रिपोर्टें'), 0.6, 0.12); A.pop('.wx', A.cue('मौसम'));
    A.tween('.lamp', 0, A.dur, { opacity: 0.85 }, { opacity: 1 }, 'none');
    return { svg: `<rect x="-200" y="-200" width="2320" height="1500" fill="url(#tlib)"/>${T.bookshelf(80, 80, 520, 760, 2)}${T.bookshelf(1340, 80, 520, 760, 6)}<circle class="lamp" cx="960" cy="420" r="620" fill="url(#tlamp)"/>${T.desk(960, 820, 900)}
      ${T.guy(960, 1080, 1.05, { outfit: 'sweater', hair: 'bald', hairColor: K.hair[1], face: 'think', pose: 'hold', glasses: true, prop: T.props.magnifier, cls: 'kus', skin: K.skin[4] })}
      ${tag(960, 130, 'लैरी कुशे — लाइब्रेरियन, एरिज़ोना', { size: 42, fill: '#F0D27A', cls: 'tag kn' })}
      ${[0, 1, 2].map((i) => g('news', `<g transform="rotate(${-8 + i * 7} ${560 + i * 40} ${360 + i * 30})"><rect x="${430 + i * 40}" y="${260 + i * 30}" width="260" height="200" fill="#F4F1EA" stroke="#1E1612" stroke-width="4"/>${txt(560 + i * 40, 310 + i * 30, ['THE TIMES 1945', 'MIAMI HERALD', 'N.Y. TIMES 1918'][i], { size: 26, color: '#1E1612' })}<path d="M${450 + i * 40} ${340 + i * 30}h220M${450 + i * 40} ${370 + i * 30}h200M${450 + i * 40} ${400 + i * 30}h210" stroke="#8A7258" stroke-width="6"/></g>`)).join('')}
      ${[0, 1].map((i) => g('reps', `<rect x="${1180 + i * 60}" y="${280 + i * 40}" width="220" height="280" fill="#E8D8A8" stroke="#1E1612" stroke-width="4"/>${txt(1290 + i * 60, 330 + i * 40, 'NAVY REPORT', { size: 26, color: '#1E1612' })}`)).join('')}
      ${g('wx', `<rect x="1320" y="620" width="300" height="160" rx="10" fill="#F4F1EA" stroke="#1E1612" stroke-width="4"/><path d="M1340 740q40 -80 80 -20t80 -60t80 20" fill="none" stroke="#2A6D8E" stroke-width="6"/>${txt(1470, 650, 'WEATHER LOG', { size: 22, color: '#1E1612' })}`)}`, over: yr('1970s', 'एरिज़ोना स्टेट यूनिवर्सिटी') };
  },

  s20(A) {
    A.tween('.kb', 0.3, 1, { opacity: 0, scale: 0.4, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.5)');
    A.pop('.f1', A.cue('तूफ़ानों')); A.pop('.f2', A.cue('हज़ारों')); A.pop('.f3', A.cue('कभी'));
    A.loop('.f1 .bolt', { opacity: 0 }, { opacity: 1 }, 0.4, A.cue('तूफ़ानों'));
    const card = (x, cls, art, t) => g(cls, `<rect x="${x - 230}" y="560" width="460" height="420" rx="20" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/>${art}${txt(x, 930, t, { size: 34, color: '#1E1612', font: HF })}`);
    return { svg: `${T.sky('day', { seed: 20 })}${T.sea(760, 'day')}${T.bookCover(960, 290, 0.95, { bg: '#F4E2B0', fg: '#1E1612', l1: 'THE MYSTERY', l2: '— SOLVED', author: 'L. D. KUSCHE · 1975', fs: 44, art: '<path d="M-90 120L10 -60L110 120z" fill="none" stroke="#C2263A" stroke-width="6"/><path d="M-40 40l40 40l80 -110" stroke="#1F9A5A" stroke-width="16" fill="none" stroke-linecap="round"/>' }, 'bookc kb')}
      ${card(380, 'f1', `<g transform="translate(380 720)"><path d="M-130 0q0 -70 70 -70q20 -50 80 -40q60 -10 70 50q50 10 40 60z" fill="#5D6A78" stroke="#1E1612" stroke-width="5"/><path class="bolt" d="M0 0l-30 70h26l-20 70l60 -90h-26l20 -50z" fill="#FFE27A" stroke="#1E1612" stroke-width="3"/></g>`, 'तूफ़ान, जो छिपाए गए')}
      ${card(960, 'f2', `<g transform="translate(960 730)"><path d="M-120 60L0 -80L120 60z" fill="none" stroke="#C2263A" stroke-width="8"/><circle cx="150" cy="-60" r="18" fill="#C2263A"/><path d="M40 0q60 -60 110 -60" stroke="#1E1612" stroke-width="4" stroke-dasharray="10 8" fill="none"/></g>`, 'हज़ारों किमी दूर डूबे')}
      ${card(1540, 'f3', `<g transform="translate(1540 730)"><path d="M-70 60v-70a70 70 0 0 1 140 0v70l-24 -20l-23 20l-23 -20l-23 20l-23 -20z" fill="#E8F0F4" stroke="#1E1612" stroke-width="5"/><circle cx="-24" cy="-20" r="10" fill="#1E1612"/><circle cx="24" cy="-20" r="10" fill="#1E1612"/></g>`, 'कुछ कभी हुए ही नहीं')}` };
  },

  s21(A) {
    blink(A, '.kus', [1, 4]);
    A.pop('.e1', A.cue('ग़लत')); A.pop('.e2', A.cue('आधा')); A.pop('.e3', A.cue('सनसनी'));
    A.pop('.ops', A.cue('मिलाकर'), 0.5, 0.15);
    A.tween('.res', A.cue('गढ़'), 0.9, { opacity: 0, scale: 2.2, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    A.tween('.cam', A.cue('गढ़') + 0.1, 0.08, { x: 0 }, { x: 10 }, 'none', { repeat: 5, yoyo: true });
    const box = (x, cls, t, c) => g(cls, `<rect x="${x - 190}" y="300" width="380" height="150" rx="18" fill="${c}" stroke="#1E1612" stroke-width="6"/>${txt(x, 395, t, { size: 40, color: '#FFF', font: HF })}`);
    return { svg: `<rect x="-200" y="-200" width="2320" height="1500" fill="#1E2A3A"/><rect x="120" y="180" width="1680" height="560" rx="20" fill="#2A3A2E" stroke="#5E3818" stroke-width="18"/>
      ${box(380, 'e1', 'ग़लत जानकारी', '#A23B2A')}${box(820, 'e2', 'आधा सच', '#B8862A')}${box(1260, 'e3', 'सनसनी', '#7A3AA0')}
      ${g('ops', `${txt(600, 400, '+', { size: 80, color: '#FFF' })}${txt(1040, 400, '+', { size: 80, color: '#FFF' })}${txt(1500, 400, '=', { size: 80, color: '#FFF' })}`)}
      ${big(1660, 400, '?', { size: 130, color: '#F0D27A', cls: 'ops' })}${T.verdict(960, 620, 'बनाया हुआ रहस्य', '#F0D27A', 'stamp res', 80)}
      ${T.guy(1640, 1080, 0.75, { outfit: 'sweater', hair: 'bald', hairColor: K.hair[1], face: 'proud', pose: 'point2', glasses: true, cls: 'kus', skin: K.skin[4], dir: -1 })}` };
  },

  s22(A) {
    const m = mp(VW);
    const lanes = [[[-80, 26], [-40, 40]], [[-76, 39], [-62, 14]], [[-80, 25], [-60, 17]], [[-74, 40], [-40, 30]], [[-66, 18], [-30, 36]]];
    lanes.forEach((l, i) => A.draw(`.lane${i}`, 0.5 + i * 0.3, 1.2));
    lanes.forEach((l, i) => { for (let j = 0; j < 3; j++) A.loop(`.mv${i}_${j}`, { x: 0, y: 0 }, { x: (m.xy(...l[1])[0] - m.xy(...l[0])[0]), y: (m.xy(...l[1])[1] - m.xy(...l[0])[1]) }, 7 + j, j * 2, 'none'); });
    A.pop('.us', A.cue('अमेरिका')); A.pop('.car', A.cue('कैरिबियन')); A.pop('.eu', A.cue('यूरोप'));
    A.pop('.cnt', A.cue('सैकड़ों'));
    A.pop('.eq', A.cue('ट्रैफ़िक'));
    const tri = TRI.map((p) => m.xy(...p).join(' ')).join('L');
    return { svg: `${m.base()}<path d="M${tri}Z" fill="#C2263A" fill-opacity="0.2" stroke="#C2263A" stroke-width="5"/>${lanes.map((l, i) => { const [a, b] = l.map((p) => m.xy(...p)); return `<path class="lane${i}" d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" pathLength="1" stroke-dasharray="1" stroke="#F0D27A" stroke-width="5" opacity="0.8"/>${[0, 1, 2].map((j) => (i % 2 ? planeIco : shipIco)(a[0], a[1], `mv${i}_${j}`, '#FFFFFF', i % 2 ? Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3 : 0)).join('')}`; }).join('')}
      ${tag(420, 330, 'अमेरिका', { size: 36, fill: '#FFF', cls: 'tag us' })}${tag(420, 920, 'कैरिबियन', { size: 36, fill: '#FFF', cls: 'tag car' })}${tag(1700, 300, 'यूरोप →', { size: 36, fill: '#FFF', cls: 'tag eu' })}
      ${tag(1300, 860, 'हर दिन सैकड़ों जहाज़ और विमान', { size: 40, fill: '#F0D27A', cls: 'tag cnt' })}${tag(1300, 960, 'ज़्यादा ट्रैफ़िक = ज़्यादा हादसे', { size: 40, fill: '#1F7A4A', color: '#FFF', cls: 'tag eq' })}`, over: factTag(1, 'भारी ट्रैफ़िक') };
  },

  s23(A) {
    const m = mp(VT);
    A.draw('.gs', 0.4, 1.8);
    A.loop('.gsf', { strokeDashoffset: 0 }, { strokeDashoffset: -240 }, 2, 0, 'none');
    A.pop('.gsl', A.cue('गल्फ़'));
    A.pop('.riv', A.cue('नदी'));
    for (let i = 0; i < 4; i++) A.tween(`.deb${i}`, A.cue('मलबे') + i * 0.3, 5, { x: 0, y: 0, opacity: 1 }, { x: 560, y: -700, opacity: 0 }, 'power1.in');
    A.pop('.hrs', A.cue('घंटों'));
    A.pop('.nt', A.cue('निशान'));
    const gsPts = [[-82, 23.6], [-80, 24.4], [-79.6, 26.5], [-79.8, 29], [-78.5, 31.5], [-75.5, 34.5], [-72, 36.5]].map((p) => m.xy(...p).join(' ')).join('L');
    const [dx, dy] = m.xy(-79.7, 26.8);
    return { svg: `${m.base()}<path class="gs" d="M${gsPts}" pathLength="1" stroke-dasharray="1" stroke="#E8742A" stroke-width="44" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.55"/><path class="gsf" d="M${gsPts}" stroke="#FFE27A" stroke-width="8" stroke-dasharray="40 40" fill="none" stroke-linecap="round"/>
      ${[0, 1, 2, 3].map((i) => `<g class="deb${i}"><rect x="${dx - 14 + i * 10}" y="${dy - 8 + i * 14}" width="${26 - i * 3}" height="10" fill="#8A5A2E" stroke="#1E1612" stroke-width="2"/></g>`).join('')}
      ${tag(1300, 160, 'गल्फ़ स्ट्रीम — समंदर के अंदर की नदी', { size: 42, fill: '#E8742A', color: '#FFF', cls: 'tag gsl' })}${tag(1300, 260, 'तेज़ बहाव, ~9 km/h तक', { size: 36, fill: '#FFF', cls: 'tag riv' })}
      ${tag(1300, 860, 'मलबा कुछ घंटों में दूर', { size: 40, fill: '#F0D27A', cls: 'tag hrs' })}${tag(1300, 960, 'इसलिए अक्सर कोई निशान नहीं', { size: 40, fill: '#1F7A4A', color: '#FFF', cls: 'tag nt' })}`, over: factTag(2, 'गल्फ़ स्ट्रीम') };
  },

  s24(A) {
    oceanLife(A, { cloudX: -260 });
    bob(A, '.tanker', 16, 1.6, 3);
    A.pop('.hur', A.cue('तूफ़ानों')); A.loop('.hur .spin', { rotation: 0, ...C }, { rotation: -360, ...C }, 2.4, A.cue('तूफ़ानों'), 'none');
    A.fadeIn('.rainT', A.cue('मौसम'), 1.5, 0);
    const tr = A.cue('अचानक');
    A.tween('.rogue', tr, 3, { y: 700, scale: 0.6, ...B }, { y: 0, scale: 1, ...B }, 'power2.out');
    A.pop('.rw', A.cue('रोग'));
    swapFace(A, '.cap1', '.cap2', tr + 1);
    flashes(A, [A.cue('बदलता'), tr + 2]);
    return { svg: `${T.sky('storm', { seed: 24 })}${T.lightningBolt(500, -40, 1)}${T.sea(640, 'storm')}${T.tanker(700, 800, 0.6)}${T.rogueWave(1400, 900, 1.2)}${T.rainfall()}
      ${g('hur', `<circle cx="300" cy="260" r="150" fill="#1E2530" opacity="0.85" stroke="#E8F0F4" stroke-width="4"/><circle cx="300" cy="260" r="22" fill="#E8F0F4"/><g class="spin">${[0, 1, 2, 3].map((i) => `<path transform="rotate(${i * 90} 300 260)" d="M300 260q60 -30 40 -130" stroke="#E8F0F4" stroke-width="22" fill="none" stroke-linecap="round"/>`).join('')}</g>${tag(300, 450, 'तूफ़ानों का रास्ता', { size: 34, fill: '#FFF' })}`)}
      ${T.guy(330, 1090, 0.65, { outfit: 'officer', hair: 'captain', face: 'worried', pose: 'hold', prop: T.props.binoc, cls: 'cap1' })}${T.guy(330, 1090, 0.65, { outfit: 'officer', hair: 'captain', face: 'scream', pose: 'cheeks', cls: 'cap2' })}
      ${tag(1400, 140, 'रोग वेव — अचानक उठी दैत्य लहर', { size: 42, fill: '#C2263A', color: '#FFF', cls: 'tag rw' })}${T.flashRect()}`, over: factTag(3, 'मौसम और लहरें') };
  },

  s25(A) {
    A.loop('.wv0', { x: 0 }, { x: -90 }, 3.2);
    A.tween('.sinker', 0.8, A.dur - 1, { y: 0, rotation: 0, ...C }, { y: 760, rotation: 25, ...C }, 'power1.in');
    A.pop('.tr', A.cue('प्यूर्टो'));
    A.draw('.depth', A.cue('गहरा', 1), 2.5);
    A.pop('.km', A.cue('आठ'));
    A.pop('.imp', A.cue('नामुमकिन'));
    A.loop('.fish', { x: -30 }, { x: 30 }, 3);
    return { svg: `${T.sky('day', { seed: 25 })}<rect x="-200" y="200" width="2320" height="1200" fill="url(#tdeep)"/><g class="wv wv0"><path d="M-300 200${Array.from({ length: 14 }, () => 'q50 -14 100 0t100 0').join('')}V230H-300z" fill="#4FA0C0"/></g>
      <path d="M-200 1080L300 980L500 1060L700 1000L760 1100z" fill="#0A1A26"/><path d="M1400 1100L1500 990L1700 1040L2120 960V1100z" fill="#0A1A26"/>
      <g class="sinker">${T.collier(960, 250, 0.35)}</g>
      <g class="fish">${[[400, 500], [460, 540], [1500, 420]].map(([x, y]) => `<path d="M${x} ${y}q30 -20 60 0q-30 20 -60 0zm60 0l20 -14v28z" fill="#F0B35A"/>`).join('')}</g>
      <path class="depth" d="M1720 230V1060" pathLength="1" stroke-dasharray="1" stroke="#F0D27A" stroke-width="10"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<path d="M1700 ${230 + i * 92}h40" stroke="#F0D27A" stroke-width="5"/>${txt(1790, 240 + i * 92, `${i} km`, { size: 26, color: '#F0D27A', anchor: 'start' })}`).join('')}
      ${tag(700, 380, 'प्यूर्टो रिको ट्रेंच', { size: 44, fill: '#F0D27A', cls: 'tag tr' })}${big(1300, 920, '8+ किमी गहरा', { size: 90, color: '#FFFFFF', cls: 'km' })}${tag(700, 980, 'मलबा मिलना लगभग नामुमकिन', { size: 40, fill: '#C2263A', color: '#FFF', cls: 'tag imp' })}`, over: factTag(4, 'गहराई') };
  },

  s26(A) {
    A.loop('.wv0', { x: 0 }, { x: -90 }, 3.2);
    A.loop('.bb0', { y: 0, opacity: 0.9 }, { y: -260, opacity: 0 }, 1.6, 0, 'none'); A.loop('.bb1', { y: 0, opacity: 0.9 }, { y: -320, opacity: 0 }, 2, 0.4, 'none'); A.loop('.bb2', { y: 0, opacity: 0.9 }, { y: -200, opacity: 0 }, 1.3, 0.2, 'none'); A.loop('.bb3', { y: 0, opacity: 0.9 }, { y: -280, opacity: 0 }, 1.8, 0.6, 'none');
    A.pop('.meth', A.cue('मीथेन'));
    A.tween('.ship26', A.cue('डुबो'), 2, { y: 0 }, { y: 60 }, 'power2.in');
    A.pop('.noev', A.cue('सबूत'));
    const tc = A.cue('कम्पास');
    A.fadeOut('.under', tc - 0.4, 0.5); A.fadeIn('.part2', tc - 0.2, 0.6, 0);
    A.pop('.compass', tc); A.loop('.compass .needle', { rotation: -12, ...C }, { rotation: 12, ...C }, 1.4, tc);
    A.pop('.geo', A.cue('भूगोल'));
    return { svg: `<g class="under">${T.sky('day', { seed: 26 })}<rect x="-200" y="320" width="2320" height="1200" fill="url(#tdeep)"/><g class="wv wv0"><path d="M-300 320${Array.from({ length: 14 }, () => 'q50 -14 100 0t100 0').join('')}V350H-300z" fill="#4FA0C0"/></g>
        <g class="ship26">${T.tanker(960, 340, 0.45)}</g>${T.bubbles(960, 1020, 700, 40)}<path d="M-200 1040Q960 980 2120 1040V1300H-200z" fill="#3A2E22"/>
        ${tag(500, 560, 'मीथेन गैस? (एक अंदाज़ा)', { size: 40, fill: '#F0D27A', cls: 'tag meth' })}${T.verdict(1400, 620, 'कोई सबूत नहीं', '#C2263A', 'stamp noev', 70)}</g>
      <g class="part2" opacity="0">${T.sky('day', { seed: 27 })}${T.sea(760, 'day')}${T.compass(960, 470, 220)}${tag(960, 860, 'जादू नहीं — बस भूगोल', { size: 48, fill: '#1F7A4A', color: '#FFF', cls: 'tag geo' })}</g>`, over: '' };
  },

  s27(A) {
    oceanLife(A);
    A.pop('.w1', A.cue('कोस्ट')); A.pop('.w2', A.cue('लॉयड्स')); A.pop('.w3', A.cue('नोआ'));
    blink(A, '.wit', [3, 8, 14]);
    A.pop('.q', 0.3);
    const card = (x, cls, inner, t1, t2) => g(cls, `<rect x="${x - 290}" y="200" width="580" height="820" rx="22" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/>${inner}${txt(x, 900, t1, { size: 40, color: '#1E1612', font: HF })}${txt(x, 960, t2, { size: 30, color: '#1F7A4A', font: HF })}`);
    return { svg: `${T.sky('day', { seed: 27 })}${T.sea(700, 'day')}${tag(960, 110, 'फ़ैसला क्या है?', { size: 50, fill: '#F0D27A', cls: 'tag q' })}
      ${card(340, 'w1', T.guy(340, 820, 0.95, { outfit: 'coast', hair: 'cap', capColor: '#2A3550', face: 'smile', pose: 'salute', cls: 'wit', skin: K.skin[2] }), 'US कोस्ट गार्ड', 'कोई ख़ास ख़तरा नहीं')}
      ${card(960, 'w2', `<g transform="translate(960 520)"><path d="M-180 160v-200h360v200z" fill="#D8CDB6" stroke="#1E1612" stroke-width="5"/><path d="M-200 -40l200 -110l200 110z" fill="#B8A47A" stroke="#1E1612" stroke-width="5"/>${[-130, -65, 0, 65, 130].map((x) => `<rect x="${x - 14}" y="-30" width="28" height="180" fill="#EFE4CC" stroke="#1E1612" stroke-width="3"/>`).join('')}<text x="0" y="-60" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="34" fill="#1E1612">LLOYD'S</text></g>`, 'लॉयड्स, लंदन', 'कोई ज़्यादा प्रीमियम नहीं')}
      ${card(1580, 'w3', T.guy(1580, 820, 0.95, { outfit: 'labcoat', hair: 'curly', hairColor: K.hair[0], face: 'smile', pose: 'hold', glasses: true, prop: T.props.paper, cls: 'wit', skin: K.skin[3] }), 'NOAA (अमेरिकी एजेंसी)', 'ज़्यादा हादसों का सबूत नहीं')}` };
  },

  s28(A) {
    oceanLife(A, { cloudX: -60 });
    A.pop('.wreath', A.cue('असली')); bob(A, '.wreath', 6, 2.4, 3);
    A.pop('.real', A.cue('मारे'));
    const tk = A.cue('कहानियों');
    for (let i = 0; i < 6; i++) A.tween(`.ghost${i}`, tk + i * 0.15, 1.6, { opacity: 0, scale: 0.2, x: 0, y: 0, ...C }, { opacity: 0.95, scale: 1, x: Math.cos(i * 1.05) * 520, y: Math.sin(i * 1.05) * 170 - 20, ...C }, 'back.out(1.4)');
    A.pop('.bigm', A.cue('रहस्य', 2));
    for (let i = 0; i < 6; i++) A.tween(`.ghost${i}`, A.cue('पसंद') - 0.8, 0.6, { opacity: 0.95 }, { opacity: 0.3 }, 'none');
    A.tween('.verd', A.cue('पसंद') - 0.6, 1, { opacity: 0, scale: 2, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    return { svg: `${T.sky('dusk', { seed: 28 })}${T.sea(640, 'dusk')}
      ${g('wreath', `<circle cx="960" cy="800" r="80" fill="none" stroke="#3E7A3A" stroke-width="30"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle cx="${960 + Math.cos(i * 0.785) * 80}" cy="${800 + Math.sin(i * 0.785) * 80}" r="14" fill="${i % 2 ? '#F4F1EA' : '#C2263A'}"/>`).join('')}`)}
      ${tag(960, 960, 'असली हादसे · असली लोग', { size: 42, fill: '#F7F1E3', cls: 'tag real' })}
      ${[T.bookCover(960, 420, 0.3, {}, 'bookc'), T.magazine(960, 420, 0.3, {}, 'mag'), T.ufo(960, 420, 0.4), T.seaMonster(860, 480, 0.25), T.portal(960, 420, 70), T.atlantis(960, 480, 0.25)].map((x, i) => g(`ghost${i}`, x)).join('')}
      ${big(960, 250, 'रहस्य = हमारी कहानियाँ', { size: 90, color: '#FFFFFF', cls: 'verd' })}` };
  },

  s29(A) {
    oceanLife(A);
    A.tween('.cruise', 0, A.dur, { x: -300 }, { x: 300 }, 'none');
    bob(A, '.cbob', 5, 3, 0.5);
    rise(A, '.tour', A.cue('क्रूज़'));
    A.loop('.tour .tw', { rotation: -6, ...B }, { rotation: 6, ...B }, 0.5, A.cue('क्रूज़') + 0.8);
    A.pop('.ask', A.cue('डरेंगे'));
    A.pop('.cmt', A.cue('कमेंट'));
    A.tween('.sub', A.cue('सब्सक्राइब'), 0.7, { opacity: 0, scale: 0.3, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(2)');
    A.loop('.sub', { scale: 1, ...C }, { scale: 1.08, ...C }, 0.5, A.cue('सब्सक्राइब') + 0.8);
    return { svg: `${T.sky('day', { sunX: 1600, seed: 29 })}${T.sea(620, 'day')}<g class="cbob">${T.cruise(900, 720, 0.85)}</g>
      <g class="tour">${[0, 1, 2, 3].map((i) => T.guy(260 + i * 160, 1080, 0.55, { outfit: i % 2 ? 'dress' : 'tourist', hair: i % 2 ? 'bun' : ['short', 'curly'][i % 2], face: 'happy', pose: i % 2 ? 'up' : 'wave', skin: K.skin[i], hairColor: K.hair[i], cls: 'tw' })).join('')}</g>
      ${T.bubble(1100, 180, 'आप डरेंगे? 🙂', { size: 50, tail: -1 }, 'bubble ask').replace(' 🙂', '')}${tag(1500, 880, 'कमेंट में बताइए 👇'.replace(' 👇', ''), { size: 46, fill: '#F0D27A', cls: 'tag cmt' })}
      <g class="sub"><rect x="1360" y="940" width="340" height="96" rx="18" fill="#E02020" stroke="#1E1612" stroke-width="5"/>${txt(1530, 1004, 'SUBSCRIBE', { size: 46, color: '#FFF' })}</g>` };
  },
};
const TOL = { transformOrigin: '0% 50%' };

export function sfx(clips) {
  const by = Object.fromEntries(clips.filter((c) => c.kind === 'scene').map((c) => [c.id, c]));
  const total = clips.at(-1).start + clips.at(-1).dur;
  const at = (id, w, off = 0) => by[id].start + (by[id].sc.words.find((x) => x.w.includes(w))?.s ?? 0) + off;
  const amb = (id, file, vol) => ({ id: `amb_${id}`, file, start: by[id].start, dur: by[id].dur, vol, fadeIn: 0.8, fadeOut: 1 });
  return [
    { id: 'm_bed', file: 'music.wav', start: 0, dur: Math.min(900, total), vol: 0.14, fadeIn: 2, fadeOut: 5 },
    amb('s01', 'rain.wav', 0.35), { ...amb('s01', 'sea.wav', 0.3), id: 'amb_s01sea' },
    { id: 'th1', file: 'thunder.wav', start: by.s01.start + 1.2, dur: 5, vol: 0.5 }, { id: 'th2', file: 'thunder.wav', start: by.s01.start + 6.5, dur: 5, vol: 0.45 },
    { id: 'wh_s02', file: 'whoosh.wav', start: at('s02', 'बरमूडा'), dur: 1.4, vol: 0.45 },
    amb('s04', 'sea.wav', 0.3), { id: 'boom04', file: 'boom.wav', start: at('s04', 'आग', 1.2), dur: 3, vol: 0.45 },
    { id: 'eng06', file: 'rush.wav', start: by.s06.start + 0.5, dur: by.s06.dur - 0.5, vol: 0.3, fadeIn: 1, fadeOut: 1 },
    { id: 'hb07', file: 'heartbeat.wav', start: at('s07', 'घबराई'), dur: by.s07.start + by.s07.dur - at('s07', 'घबराई'), vol: 0.45 },
    amb('s09', 'rain.wav', 0.3), { id: 'th9', file: 'thunder.wav', start: at('s09', 'मौसम', 2.5), dur: 5, vol: 0.45 },
    amb('s10', 'wind.wav', 0.25), { id: 'boom11', file: 'boom.wav', start: by.s11.start + 0.6, dur: 4, vol: 0.5 },
    amb('s12', 'sea.wav', 0.3), amb('s15', 'sea.wav', 0.25), { id: 'sir15', file: 'siren.wav', start: at('s15', 'कोस्ट'), dur: 4, vol: 0.25, fadeOut: 1 },
    { id: 'wh_s16', file: 'whoosh.wav', start: at('s16', 'आग'), dur: 1.4, vol: 0.45 }, { id: 'sh17', file: 'shimmer.wav', start: by.s17.start + 0.3, dur: 3, vol: 0.4 },
    { id: 'clk20', file: 'clink.wav', start: at('s20', 'तूफ़ानों'), dur: 2, vol: 0.35 }, { id: 'boom21', file: 'boom.wav', start: at('s21', 'गढ़'), dur: 3, vol: 0.45 },
    amb('s24', 'rain.wav', 0.35), { id: 'th24', file: 'thunder.wav', start: at('s24', 'अचानक'), dur: 5, vol: 0.5 },
    amb('s28', 'sea.wav', 0.22), { id: 'bell28', file: 'bell.wav', start: at('s28', 'मारे'), dur: 6, vol: 0.35 },
    amb('s29', 'sea.wav', 0.25),
  ].filter(Boolean);
}

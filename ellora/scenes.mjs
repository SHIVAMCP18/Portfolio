// कैलाश मंदिर, एलोरा — एक पहाड़ से तराशा गया मंदिर. HD comic style (lib/hd.mjs + lib/ellora.mjs). Female narrator.
import * as L from '../lib/inkamber.mjs';
import * as M from '../lib/maps.mjs';
import * as T from '../lib/toon.mjs';
import * as H from '../lib/hd.mjs';
import * as E from '../lib/ellora.mjs';
import * as D from '../lib/deccan.mjs';
import { fonts, css as baseCss, HF, HT, tag, big, txt, C, B } from '../lib/hindi-film.mjs';
const { g } = L;
const K = T.T;
export { fonts };
export const title = 'कैलाश मंदिर — एक पहाड़ से तराशा गया अजूबा';
export const css = baseCss;
export const defs = () => `<svg width="0" height="0" style="position:absolute"><defs>${T.toonDefs()}${H.hdDefs()}${E.elDefs()}${D.dcDefs()}</defs></svg>`;

export const chapters = { s04: [1, 'पहाड़ और राजा'], s08: [2, 'ऊपर से नीचे'], s13: [3, 'रानी की कसम'], s16: [4, 'पत्थर में कहानियाँ'] };
export const chapterSvg = (n, t) => `${H.sky('dusk', { seed: n, sunX: 960, sunY: 760 })}${E.cliff(-200, 2120, 700, 1300)}<g opacity="0.5">${E.temple(960, 1000, 0.7)}</g>${L.label(960, 400, `अध्याय ${n}`, { font: HT, weight: 700, size: 52, color: '#F0D27A', cls: 'chap-num' })}<line class="chap-rule" x1="660" y1="440" x2="1260" y2="440" stroke="#F0D27A" stroke-width="4"/>${L.label(960, 570, t, { font: HF, weight: 800, size: 116, color: '#FFFFFF', cls: 'chap-title', extra: 'paint-order="stroke" stroke="#0A101C" stroke-width="12"' })}${H.finish(false)}`;

// ---------- helpers ----------
const mc = {}; const mp = (v) => mc[JSON.stringify(v)] ||= M.makeMap(v, { sea: '#2E6E8E', land: '#E8D8A8' });
function blink(A, sel, times) { for (const t of times) { A.tween(`${sel} .eyes`, t, 0.07, { scaleY: 1, ...C }, { scaleY: 0.1, ...C }, 'none'); A.tween(`${sel} .eyes`, t + 0.07, 0.09, { scaleY: 0.1, ...C }, { scaleY: 1, ...C }, 'none'); } }
const rise = (A, sel, t, d = 0.8) => A.tween(sel, t, d, { opacity: 0, y: 80 }, { opacity: 1, y: 0 }, 'back.out(1.4)');
const xMark = (x, y, s = 1, cls = 'xm') => `<path class="${cls}" d="M${x - 50 * s} ${y - 50 * s}l${100 * s} ${100 * s}M${x + 50 * s} ${y - 50 * s}l${-100 * s} ${100 * s}" stroke="#C2263A" stroke-width="${18 * s}" stroke-linecap="round"/>`;
const card = (x, y, w, h, inner, label, cls) => g(cls, `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="20" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/>${inner}${txt(x, y + h / 2 - 34, label, { size: 40, color: '#1E1612', font: HF })}`);
const tap = (A, t, sel = '.hammer', n = 8) => A.tween(sel, t, 0.18, { rotation: -25, ...C }, { rotation: 10, ...C }, 'power2.in', { repeat: n, yoyo: true });
const worker = (x, y, s, i, o = {}) => T.guy(x, y, s, { outfit: ['kurta', 'peasant'][i % 2], hair: ['turban', 'short', 'bald', 'side'][i % 4], capColor: ['#C2263A', '#E2B04A', '#2A6AB0'][i % 3], skin: K.skin[[2, 3, 1, 2][i % 4]], hairColor: K.hair[i % 2], mustache: i % 2 === 0, face: o.face || ['grin', 'talk', 'O', 'smile'][i % 4], pose: o.pose || 'hold', dir: o.dir || (i % 2 ? -1 : 1), cls: o.cls || `wk w${i}` });
const king = (x, y, s, o = {}) => T.guy(x, y, s, { outfit: 'royal', hair: 'crown', skin: K.skin[2], hairColor: K.hair[0], mustache: true, beard: o.beard, face: o.face || 'proud', pose: o.pose || 'down', dir: o.dir || 1, cls: o.cls || 'king' });
const queen = (x, y, s, o = {}) => T.guy(x, y, s, { outfit: 'lehenga', hair: 'bun', skin: K.skin[1], hairColor: K.hair[0], face: o.face || 'worried', pose: o.pose || 'hold', dir: o.dir || 1, cls: o.cls || 'queen' });
const kokasa = (x, y, s, o = {}) => T.guy(x, y, s, { outfit: 'kurta', hair: 'turban', capColor: '#E2B04A', beard: true, skin: K.skin[2], hairColor: K.hair[3], face: o.face || 'proud', pose: o.pose || 'point', dir: o.dir || 1, cls: o.cls || 'kok' });
const prof = (x, y, s, o = {}) => T.guy(x, y, s, { outfit: 'khaki', hair: 'short', glasses: true, mustache: true, skin: K.skin[2], hairColor: K.hair[3], face: o.face || 'talk', pose: o.pose || 'point', dir: o.dir || 1, cls: o.cls || 'prof' });
// the whole Kailasa complex inside its pit, seen from the front
const arcade = (y, n = 8) => Array.from({ length: n }, (_, i) => E.cave(240 + i * 205, y, 150, 120)).join('');
const kailasa = (o = {}) => `${H.sky(o.mood || 'gold', { sunX: o.sunX ?? 1520, sunY: o.sunY ?? 300, seed: o.seed || 3 })}${E.cliff(-200, 2120, 420, 1300)}
  <rect x="120" y="560" width="1680" height="600" fill="#5E5246" stroke="#1E1612" stroke-width="4"/><rect x="120" y="560" width="1680" height="600" fill="url(#elstrata)" opacity="0.6"/>${arcade(720)}${arcade(880)}
  ${H.ground(940, '#A08C70', '#6E5E4A')}
  ${E.pillar(300, 980, 0.85, 'pl1')}${E.elephant(470, 1000, 0.55, 1, 'el1')}${E.temple(1040, 950, 0.92)}${E.nandiShrine(1570, 1000, 0.75)}${E.pillar(1790, 990, 0.85, 'pl2')}`;
const fin = () => H.finish();

export const scenes = {
  s01(A) {
    A.pop('.loc', A.cue('एलोरा'));
    A.pop('.nb', A.cue('बनाया'));
    A.pop('.kt', A.cue('काटा'));
    A.tween('.chis', A.cue('तराशकर') - 0.4, 0.8, { opacity: 0, x: -120, y: -120 }, { opacity: 1, x: 0, y: 0 }, 'back.out(1.4)');
    tap(A, A.cue('तराशकर'), '.chis', 6);
    A.camera({ scale: 1.12, x: 0, y: -40 }, { scale: 1.0, x: 0, y: 0 }, 'sine.inOut');
    return { svg: `${kailasa()}${H.grass(960, 1080, 140)}${E.chips(1040, 330, 'chips')}<g class="chis">${E.chisel(1100, 330, 1.2, 30, 'ch')}</g>
      ${tag(380, 120, 'एलोरा, महाराष्ट्र', { size: 46, fill: '#FFF', cls: 'tag loc' })}
      <g class="nb">${big(960, 180, 'बनाया नहीं गया…', { size: 84, color: '#FFFFFF' })}</g><g class="kt">${big(960, 290, 'पहाड़ से काटा गया!', { size: 96, color: '#F0D27A' })}</g>${fin()}` };
  },

  s02(A) {
    A.pop('.br', A.cue('ईंट')); A.pop('.br .xm', A.cue('ईंट') + 0.3);
    A.pop('.l1', A.cue('मंदिर')); A.pop('.l2', A.cue('खंभे')); A.pop('.l3', A.cue('हाथी')); A.pop('.l4', A.cue('सीढ़ियाँ'));
    A.tween('.one', A.cue('एक ही चट्टान'), 0.9, { opacity: 0, scale: 1.8, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.08, x: -30 }, 'sine.inOut');
    return { svg: `${kailasa({ sunX: 1700, sunY: 200 })}${H.grass(960, 1080, 120)}
      <g class="br"><rect x="1500" y="110" width="150" height="80" fill="#B8583A" stroke="#1E1612" stroke-width="5"/><path d="M1500 150h150M1575 110v40M1540 150v40M1610 150v40" stroke="#1E1612" stroke-width="4"/>${xMark(1575, 150, 0.9)}</g>
      ${tag(1040, 230, 'मंदिर', { size: 44, fill: '#FFF', cls: 'tag l1' })}${tag(300, 250, 'खंभे', { size: 44, fill: '#FFF', cls: 'tag l2' })}${tag(470, 760, 'हाथी', { size: 44, fill: '#FFF', cls: 'tag l3' })}${tag(1570, 620, 'सीढ़ियाँ · पुल', { size: 44, fill: '#FFF', cls: 'tag l4' })}
      <g class="one">${big(780, 150, 'सब कुछ = 1 चट्टान', { size: 92, color: '#F0D27A' })}</g>${fin()}` };
  },

  s03(A) {
    A.pop('.yrs', A.cue('बारह'));
    A.pop('.gear', A.cue('मशीन')); A.pop('.gear .xm', A.cue('मशीन') + 0.3);
    A.pop('.q', A.cue('मुमकिन'));
    A.tween('.ttl', A.cue('कैलाश'), 0.9, { opacity: 0, scale: 1.8, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.06, x: 0 }, 'sine.inOut');
    return { svg: `${kailasa({ mood: 'dusk', sunX: 300, sunY: 560 })}${H.rays(300, 560)}
      ${tag(380, 120, '~1200 साल पहले', { size: 48, fill: '#F0D27A', cls: 'tag yrs' })}
      <g class="gear"><circle cx="1620" cy="190" r="70" fill="#8A9096" stroke="#1E1612" stroke-width="6"/><circle cx="1620" cy="190" r="26" fill="#3A3E44" stroke="#1E1612" stroke-width="5"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="1608" y="100" width="24" height="30" fill="#8A9096" stroke="#1E1612" stroke-width="4" transform="rotate(${i * 45} 1620 190)"/>`).join('')}${xMark(1620, 190, 1.1)}</g>
      <g class="q">${big(1040, 380, '?', { size: 200, color: '#C2263A' })}</g>
      <g class="ttl">${big(960, 560, 'कैलाश मंदिर का रहस्य', { size: 112, color: '#F0D27A' })}</g>${fin()}` };
  },

  s04(A) {
    A.tween('.cv', A.cue('चौंतीस'), 0.4, { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, 'back.out(2)', { stagger: 0.06 });
    A.pop('.km', A.cue('दो'));
    A.pop('.gb', A.cue('बौद्ध')); A.pop('.gh', A.cue('हिंदू')); A.pop('.gj', A.cue('जैन'));
    A.camera({ scale: 1.0, x: 40 }, { scale: 1.0, x: -40 }, 'sine.inOut');
    const caves = Array.from({ length: 17 }, (_, i) => `<g class="cv">${E.cave(110 + i * 106, 820 - (i % 3) * 30, 70 + (i % 2) * 20, 80 + (i % 3) * 14, 'cave')}</g>`).join('');
    return { svg: `${H.sky('gold', { sunX: 1700, sunY: 260 })}${H.hills(520, 80, '#A9A0A8', 4, true)}${E.cliff(-200, 2120, 520, 1300)}${caves}${H.ground(900, '#9A8A6A', '#6A5A44')}${H.grass(900, 1080, 150)}
      <g class="km"><path d="M80 960H1840" stroke="#F0D27A" stroke-width="6"/><path d="M80 940v40M1840 940v40" stroke="#F0D27A" stroke-width="6"/>${tag(960, 960, '~2 किमी लंबी चट्टान · 34 गुफाएँ', { size: 42, fill: '#F0D27A' })}</g>
      ${tag(330, 420, 'बौद्ध गुफाएँ', { size: 44, fill: '#F2B85A', cls: 'tag gb' })}${tag(960, 380, 'हिंदू गुफाएँ', { size: 44, fill: '#E87A5A', cls: 'tag gh' })}${tag(1600, 420, 'जैन गुफाएँ', { size: 44, fill: '#8AC07A', cls: 'tag gj' })}${fin()}` };
  },

  s05(A) {
    A.tween('.layers .ly', A.cue('बेसाल्ट'), 0.8, { scaleY: 0, ...B }, { scaleY: 1, ...B }, 'power2.out', { stagger: 0.25 });
    A.pop('.bs', A.cue('बेसाल्ट'));
    A.pop('.dk', A.cue('दक्कन'));
    A.tween('.c16', A.cue('सोलह'), 0.9, { opacity: 0, scale: 0.4, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.6)');
    A.pop('.kl', A.cue('कैलाश मंदिर'));
    return { svg: `${H.sky('day', { sunX: 1700, sunY: 200 })}${D.basaltLayers(560, 1080, 6)}<rect x="-200" y="540" width="2320" height="24" fill="#5A8A4A"/>
      ${tag(560, 700, 'बेसाल्ट: ज्वालामुखी की काली चट्टान', { size: 42, fill: '#FFF', cls: 'tag bs' })}${tag(1400, 700, 'दक्कन का पठार', { size: 42, fill: '#F0D27A', cls: 'tag dk' })}
      ${card(960, 300, 560, 380, `<g transform="translate(960 380) scale(0.3)">${E.temple(0, 0, 1)}</g>`, 'गुफा 16', 'c16')}
      ${tag(960, 540, 'कैलाश मंदिर', { size: 46, fill: '#C2263A', color: '#FFF', cls: 'tag kl' })}${fin()}` };
  },

  s06(A) {
    const m = mp({ center: [77, 19], scale: 1500 });
    A.tween('.rk', A.cue('राष्ट्रकूट'), 1.2, { opacity: 0, scale: 0.7, ...C }, { opacity: 1, scale: 1, ...C }, 'power2.out');
    A.pop('.ell', A.cue('यहाँ'));
    rise(A, '.king', A.cue('कृष्ण'));
    A.pop('.kn', A.cue('कृष्ण'));
    A.pop('.yr7', A.cue('सात सौ छप्पन'));
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.06, x: -20 }, 'sine.inOut');
    return { svg: `${m.base()}${M.blob(m, [[72.5, 23], [77, 24], [81.5, 21.5], [81, 16.5], [77.5, 13.5], [74, 15], [72.8, 19]], { fill: '#C2263A', op: 0.28, cls: 'rk' })}
      ${M.place(m, 'एलोरा', 75.18, 20.02, { cls: 'ell', size: 40, color: '#C2263A' })}${M.regionLabel(m, 'राष्ट्रकूट साम्राज्य', 77.5, 22.6, { size: 48, cls: 'rk' })}
      ${H.shadow(1560, 1062, 120)}${king(1560, 1060, 0.72, { pose: 'hips' })}${tag(1560, 330, 'राजा कृष्ण प्रथम', { size: 44, fill: '#F0D27A', cls: 'tag kn' })}
      ${tag(1560, 410, '756–773 ईस्वी', { size: 42, fill: '#FFF', cls: 'tag yr7' })}${H.finish(false)}` };
  },

  s07(A) {
    A.pop('.noi', A.cue('शिलालेख')); A.pop('.noi .xm', A.cue('शिलालेख') + 0.3);
    A.tween('.plate', A.cue('ताम्रपत्र'), 1, { opacity: 0, y: 200, rotation: -10, ...C }, { opacity: 1, y: 0, rotation: 0, ...C }, 'back.out(1.3)');
    A.pop('.kr', A.cue('कृष्णराज'));
    rise(A, '.gods', A.cue('देवता'));
    rise(A, '.shil', A.cue('शिल्पकार'));
    A.pop('.wow', A.cue('हैरान'));
    return { svg: `${H.sky('dusk', { sunX: 960, sunY: 700, clouds: false })}<rect x="-200" y="760" width="2320" height="600" fill="#4A3E34"/>${H.ground(760, '#7A6450', '#3A2E24')}
      <g class="noi"><rect x="160" y="200" width="380" height="240" fill="#8C7B68" stroke="#1E1612" stroke-width="5"/><text x="350" y="340" text-anchor="middle" font-family="'Mukta'" font-weight="700" font-size="40" fill="#3A2E24">शिलालेख?</text>${xMark(350, 320, 1.2)}</g>
      <g class="plate">${E.copperPlate(960, 560, 1.25, 'cp')}</g>${tag(960, 170, 'ताम्रपत्र, ~812 ईस्वी', { size: 46, fill: '#F0D27A' })}
      ${tag(960, 830, '"राजा कृष्णराज ने एलापुर में मंदिर बनवाया"', { size: 40, fill: '#FFF', cls: 'tag kr' })}
      <g class="gods">${H.shadow(1500, 1062, 90)}${T.guy(1500, 1060, 0.5, { outfit: 'royal', hair: 'crown', skin: '#7AA6D8', face: 'O', pose: 'cheeks', cls: 'god' })}</g>
      <g class="shil">${H.shadow(1740, 1062, 90)}${kokasa(1740, 1060, 0.5, { face: 'O', pose: 'cheeks', dir: -1 })}</g>
      <g class="wow">${big(1620, 420, 'वाह!', { size: 96, color: '#F0D27A' })}</g>${fin()}` };
  },

  s08(A) {
    A.tween('.blk', A.cue('नीचे'), 0.5, { opacity: 0, y: -300 }, { opacity: 1, y: 0 }, 'bounce.out', { stagger: 0.12 });
    A.pop('.nl', A.cue('आम'));
    A.pop('.arr', A.cue('ऊपर'));
    A.pop('.q8', A.cue('कैसे'));
    rise(A, '.wk', A.cue('पत्थर'));
    let bl = ''; for (let r = 0; r < 6; r++) for (let c = 0; c < 6 - r; c++) bl += `<rect class="blk" x="${700 + r * 45 + c * 90}" y="${930 - (r + 1) * 70}" width="88" height="68" fill="${['#C8A878', '#B89868'][(r + c) % 2]}" stroke="#1E1612" stroke-width="4"/>`;
    return { svg: `${H.sky('day', { sunX: 300, sunY: 220 })}${H.hills(780, 60, '#A8B098', 6, true)}${H.ground(930, '#B89A70', '#7A6244')}${bl}
      ${tag(960, 150, 'आम मंदिर: पत्थर पर पत्थर', { size: 46, fill: '#FFF', cls: 'tag nl' })}
      <g class="arr"><path d="M1380 880V420" stroke="#2FA35A" stroke-width="16"/><path d="M1340 450l40 -60l40 60z" fill="#2FA35A" stroke="#1E1612" stroke-width="4"/>${tag(1560, 640, 'नीचे → ऊपर', { size: 42, fill: '#2FA35A', color: '#FFF' })}</g>
      <g class="q8">${big(480, 330, 'कैसे?', { size: 120, color: '#C2263A' })}</g>
      ${H.shadow(420, 1062, 90)}${worker(420, 1060, 0.55, 0, { pose: 'up', face: 'grin' })}${H.grass(930, 1080, 120)}${fin()}` };
  },

  s09(A) {
    A.pop('.ul', A.cue('उल्टा'));
    A.tween('.trench', A.cue('खाइयाँ'), 1.6, { opacity: 0, strokeWidth: 0 }, { opacity: 1, strokeWidth: 90 }, 'power2.out');
    A.pop('.t3', A.cue('तीन'));
    A.tween('.block', A.cue('विशाल'), 0.6, { fill: '#8A7A62' }, { fill: '#C8A060' }, 'none', { repeat: 3, yoyo: true });
    A.pop('.bl9', A.cue('विशाल'));
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.06, x: 0 }, 'sine.inOut');
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#5A6A3E"/><rect x="-200" y="-200" width="2320" height="1480" filter="url(#hdblot)"/>${E.planView(960, 560, 1)}
      ${tag(380, 110, 'ऊपर से देखें', { size: 44, fill: '#FFF' })}${tag(1500, 110, 'कैलाश उल्टा बना!', { size: 48, fill: '#F0D27A', cls: 'tag ul' })}
      ${tag(960, 290, 'तीन तरफ़ गहरी खाइयाँ', { size: 44, fill: '#FFF', cls: 'tag t3' })}${tag(960, 640, 'बीच में विशाल चट्टान', { size: 44, fill: '#F0D27A', cls: 'tag bl9' })}${H.finish(false)}` };
  },

  s10(A) {
    A.tween('.cover', A.cue('ऊपर'), 9, { scaleY: 1, ...B }, { scaleY: 0, ...B }, 'none');
    A.pop('.p1', A.cue('शिखर')); A.pop('.p2', A.cue('दीवारें')); A.pop('.p3', A.cue('खंभे'));
    tap(A, A.cue('तराशा'), '.hammer', 20);
    A.pop('.err', A.cue('गलती'));
    A.pop('.err2', A.cue('वापस'));
    return { svg: `${H.sky('gold', { sunX: 1700, sunY: 200 })}${E.cliff(-200, 2120, 300, 1300)}
      <rect x="560" y="300" width="800" height="700" fill="#2A2224"/>${E.temple(960, 960, 0.85)}
      <g class="cover"><rect x="560" y="296" width="800" height="666" fill="url(#elrock)" stroke="#1E1612" stroke-width="4"/><rect x="560" y="296" width="800" height="666" fill="url(#elstrata)"/></g>
      ${E.chips(1040, 300, 'chips')}<g class="hammer">${E.hammer(1220, 260, 1, -20)}</g>${E.chisel(1130, 330, 1, 20)}
      ${tag(300, 420, '1. शिखर', { size: 44, fill: '#F0D27A', cls: 'tag p1' })}${tag(300, 560, '2. दीवारें', { size: 44, fill: '#F0D27A', cls: 'tag p2' })}${tag(300, 700, '3. खंभे', { size: 44, fill: '#F0D27A', cls: 'tag p3' })}
      ${tag(1640, 520, 'गलती = नामुमकिन', { size: 44, fill: '#C2263A', color: '#FFF', cls: 'tag err' })}${tag(1640, 620, 'कटा पत्थर वापस नहीं जुड़ता', { size: 36, fill: '#FFF', cls: 'tag err2' })}${fin()}` };
  },

  s11(A) {
    A.pop('.tc', A.cue('छेनी')); A.pop('.th', A.cue('हथौड़े')); A.pop('.tk', A.cue('कुदाल'));
    tap(A, A.cue('छेनी'), '.wk .hm', 30);
    rise(A, '.prof', A.cue('धवलीकर'));
    A.pop('.n250', A.cue('ढाई'));
    A.tween('.crowd', A.cue('ढाई'), 0.4, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, 'back.out(2)', { stagger: 0.05 });
    A.pop('.y55', A.cue('साढ़े'));
    const crowd = Array.from({ length: 14 }, (_, i) => `<g class="crowd">${worker(560 + i * 70, 700 + (i % 2) * 14, 0.2, i, { cls: 'cw' })}</g>`).join('');
    return { svg: `${H.sky('gold', { sunX: 1600, sunY: 220 })}${E.cliff(-200, 2120, 520, 1300)}${H.ground(900, '#9A8A6A', '#6A5A44')}${crowd}
      ${card(300, 260, 220, 200, E.chisel(300, 270, 0.9, 20), 'छेनी', 'tc')}${card(560, 260, 220, 200, E.hammer(560, 210, 0.8, -30), 'हथौड़ा', 'th')}${card(820, 260, 220, 200, `<path d="M780 190l80 80M790 250q40 -70 90 -60" stroke="#1E1612" stroke-width="12" fill="none" stroke-linecap="round"/>`, 'कुदाल', 'tk')}
      ${H.shadow(340, 1062, 90)}<g class="wk">${worker(340, 1060, 0.5, 1)}<g class="hm">${E.hammer(400, 800, 0.6, -10)}</g></g>${E.chips(440, 900)}
      ${H.shadow(1600, 1062, 100)}${prof(1600, 1060, 0.58, { dir: -1 })}${tag(1600, 300, 'एम के धवलीकर, पुरातत्वविद', { size: 38, fill: '#FFF' })}
      ${tag(1150, 400, '250 कारीगर', { size: 48, fill: '#F0D27A', cls: 'tag n250' })}${tag(1150, 490, '≈ 5.5 साल', { size: 48, fill: '#F0D27A', cls: 'tag y55' })}${H.grass(900, 1080, 120)}${fin()}` };
  },

  s12(A) {
    const m = mp({ center: [77.5, 17], scale: 2400 });
    A.pop('.nq', A.cue('नक़्शा'));
    A.pop('.pt', A.cue('पट्टडकल'));
    A.pop('.vt', A.cue('विरुपाक्ष'));
    A.draw('.ar .shaft', A.cue('कारीगर'), 1.4); A.pop('.ar .head', A.cue('कारीगर') + 1.3, 0.3);
    return { svg: `${m.base()}${M.place(m, 'एलोरा', 75.18, 20.02, { size: 40, color: '#C2263A' })}${M.place(m, 'पट्टडकल', 75.82, 15.95, { size: 40, cls: 'pt', color: '#2A6AB0' })}
      ${M.arrow(m, [75.82, 15.95], [75.18, 20.02], { cls: 'ar', bend: 0.25, color: '#E2B04A' })}
      ${card(1500, 330, 520, 380, `<g transform="translate(1500 420) scale(0.3)">${E.temple(0, 0, 1)}</g>`, 'विरुपाक्ष मंदिर, पट्टडकल', 'vt')}
      ${tag(420, 140, 'शायद एक नक़्शा भी था', { size: 44, fill: '#FFF', cls: 'tag nq' })}${tag(1500, 640, 'कारीगर भी एलोरा आए?', { size: 40, fill: '#F0D27A', cls: 'tag ar' })}${H.finish(false)}` };
  },

  s13(A) {
    A.pop('.mk', A.cue('मराठी'));
    rise(A, '.king', A.cue('बीमार'));
    rise(A, '.queen', A.cue('रानी'));
    A.pop('.om', A.cue('शिव'));
    A.pop('.vw', A.cue('कसम'));
    A.pop('.fast', A.cue('उपवास'));
    blink(A, '.queen', [A.cue('प्रार्थना') + 0.4]);
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#3A2230"/><rect x="-200" y="760" width="2320" height="600" fill="#5A3A2A"/>${H.ground(820, '#7A4E36', '#3A2418')}
      <path d="M200 820V300q0 -120 120 -120h1280q120 0 120 120v520" fill="none" stroke="#E2B04A" stroke-width="10" opacity="0.5"/><circle cx="960" cy="380" r="120" fill="#FFC878" opacity="0.25" filter="url(#hdb8)"/>
      <g class="om"><path d="M920 470h80l-10 -120q-30 -20 -60 0z" fill="#3A3438" stroke="#1E1612" stroke-width="5"/><ellipse cx="960" cy="470" rx="80" ry="18" fill="#5A5054" stroke="#1E1612" stroke-width="5"/><path d="M930 380h60" stroke="#F4F1EA" stroke-width="6"/></g>
      ${H.shadow(480, 1062, 140)}<rect x="300" y="900" width="400" height="80" rx="16" fill="#C8A060" stroke="#1E1612" stroke-width="5"/>${king(480, 1060, 0.55, { face: 'worried', pose: 'head' })}
      ${H.shadow(1400, 1062, 100)}${queen(1400, 1060, 0.6, { face: 'worried', pose: 'hold', dir: -1 })}
      ${tag(420, 130, 'मराठी लोककथा', { size: 44, fill: '#F0D27A', cls: 'tag mk' })}${tag(1400, 300, 'कसम: शिखर देखने तक', { size: 40, fill: '#FFF', cls: 'tag vw' })}${tag(1400, 380, 'उपवास', { size: 48, fill: '#C2263A', color: '#FFF', cls: 'tag fast' })}${fin()}` };
  },

  s14(A) {
    rise(A, '.wks', A.cue('शिल्पकारों'));
    A.pop('.mon', A.cue('महीनों'));
    rise(A, '.kok', A.cue('कोकस'));
    A.pop('.wk1', A.cue('हफ़्ते'));
    A.tween('.chis', A.cue('काटना'), 0.6, { opacity: 0, y: -80 }, { opacity: 1, y: 0 }, 'back.out(1.4)');
    tap(A, A.cue('काटना') + 0.4, '.chis', 8);
    return { svg: `${H.sky('gold', { sunX: 1700, sunY: 220 })}${E.cliff(1100, 2120, 420, 1300)}${H.ground(900, '#9A8A6A', '#6A5A44')}
      <g class="wks">${[0, 1, 2].map((i) => H.shadow(200 + i * 170, 1062, 70) + worker(200 + i * 170, 1060, 0.45, i, { face: 'frown', pose: 'shrug' })).join('')}</g>
      ${tag(370, 400, '"महीनों लगेंगे!"', { size: 44, fill: '#FFF', cls: 'tag mon' })}
      ${H.shadow(860, 1062, 100)}${kokasa(860, 1060, 0.6)}${tag(860, 330, 'शिल्पकार कोकस', { size: 40, fill: '#F0D27A' })}
      <g class="wk1">${big(860, 220, '"1 हफ़्ते में शिखर!"', { size: 76, color: '#F0D27A' })}</g>
      ${E.chips(1400, 420)}<g class="chis">${E.chisel(1460, 420, 1.2, 25, 'ch')}</g>${H.grass(900, 1080, 120)}${fin()}` };
  },

  s15(A) {
    A.tween('.book', A.cue('किताब'), 0.9, { opacity: 0, scale: 0.5, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.5)');
    A.pop('.y500', A.cue('पाँच'));
    A.tween('.ins', A.cue('शिलालेखों'), 0.5, { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, 'back.out(1.6)', { stagger: 0.2 });
    A.pop('.kf', A.cue('परिवार'));
    return { svg: `${H.sky('dusk', { sunX: 960, sunY: 820, clouds: false })}<rect x="-200" y="820" width="2320" height="600" fill="#3A2A22"/>
      <g class="book"><path d="M260 640q150 -60 300 0v-340q-150 -60 -300 0z" fill="#F2E4C4" stroke="#1E1612" stroke-width="6"/><path d="M560 640q150 -60 300 0v-340q-150 -60 -300 0z" fill="#EAD8B0" stroke="#1E1612" stroke-width="6"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M300 ${360 + i * 50}q110 -30 220 0M600 ${360 + i * 50}q110 -30 220 0" stroke="#8A6A4A" stroke-width="5" fill="none"/>`).join('')}</g>
      ${tag(560, 200, 'कथा-कल्पतरु (~500 साल पुरानी)', { size: 42, fill: '#F0D27A', cls: 'tag y500' })}
      ${[0, 1, 2].map((i) => `<g class="ins"><rect x="${1080 + i * 250}" y="${360 + (i % 2) * 40}" width="200" height="280" rx="16" fill="#8C7B68" stroke="#1E1612" stroke-width="5"/>${[0, 1, 2, 3, 4].map((j) => `<path d="M${1105 + i * 250} ${410 + (i % 2) * 40 + j * 40}h150" stroke="#4A3E34" stroke-width="6" stroke-dasharray="16 8"/>`).join('')}</g>`).join('')}
      ${tag(1430, 740, 'शिलालेख: "कोकस के परिवार के शिल्पकार"', { size: 38, fill: '#FFF', cls: 'tag kf' })}${fin()}` };
  },

  s16(A) {
    A.draw('.dl', A.cue('बयासी'), 1); A.pop('.d82', A.cue('बयासी'));
    A.draw('.dw', A.cue('छियालीस'), 1); A.pop('.d46', A.cue('छियालीस'));
    A.draw('.dh', A.cue('बत्तीस'), 1); A.pop('.d32', A.cue('बत्तीस'));
    A.tween('.bld .fl', A.cue('दस'), 0.25, { opacity: 0, scaleY: 0, ...B }, { opacity: 1, scaleY: 1, ...B }, 'power2.out', { stagger: 0.04 });
    A.pop('.d10', A.cue('दस'));
    let fl = ''; for (let i = 0; i < 10; i++) fl += `<rect class="fl" x="1580" y="${940 - (i + 1) * 58}" width="180" height="56" fill="#9AB0C0" stroke="#1E1612" stroke-width="3"/><rect x="1600" y="${952 - (i + 1) * 58}" width="40" height="28" fill="#F4E9C8" opacity="0.8" class="fl"/><rect x="1700" y="${952 - (i + 1) * 58}" width="40" height="28" fill="#F4E9C8" opacity="0.8" class="fl"/>`;
    return { svg: `${H.sky('gold', { sunX: 300, sunY: 200 })}${H.hills(800, 50, '#A9A0A8', 8, true)}${H.ground(940, '#A08C70', '#6E5E4A')}${E.temple(820, 940, 0.92)}
      <path class="dl" d="M330 1010H1310" stroke="#F0D27A" stroke-width="6" pathLength="1" stroke-dasharray="1 1"/>${tag(820, 1010, 'आँगन ~82 मी × 46 मी', { size: 40, fill: '#F0D27A', cls: 'tag d82' })}
      <path class="dw" d="M1380 1000V940" stroke="#F0D27A" stroke-width="0" pathLength="1" stroke-dasharray="1 1"/><g class="d46"></g>
      <path class="dh" d="M1400 940V340" stroke="#F0D27A" stroke-width="6" pathLength="1" stroke-dasharray="1 1"/>${tag(1400, 300, '~32 मीटर', { size: 44, fill: '#F0D27A', cls: 'tag d32' })}
      <g class="bld">${fl}</g>${tag(1670, 240, '≈ 10 मंज़िला', { size: 40, fill: '#FFF', cls: 'tag d10' })}${H.grass(950, 1080, 100)}${fin()}` };
  },

  s17(A) {
    A.pop('.el1', A.cue('हाथियों')); A.pop('.eles', A.cue('हाथियों') + 0.3);
    A.pop('.nandi', A.cue('नंदी'));
    A.pop('.pl1', A.cue('ध्वज')); A.pop('.pl2', A.cue('ध्वज') + 0.2);
    A.pop('.brg', A.cue('पुल'));
    A.pop('.te', A.cue('हाथियों')); A.pop('.tn', A.cue('नंदी')); A.pop('.tp', A.cue('ध्वज')); A.pop('.tb', A.cue('पुल'));
    A.camera({ scale: 1.08, x: 60 }, { scale: 1.0, x: 0 }, 'sine.inOut');
    return { svg: `${kailasa({ sunX: 1700, sunY: 200 })}<path class="brg" d="M1450 790h-80" stroke="#B09A80" stroke-width="30"/><path class="brg" d="M1450 790h-80" stroke="#1E1612" stroke-width="4" stroke-dasharray="80 30"/>${H.grass(960, 1080, 120)}
      ${tag(470, 700, 'हाथी', { size: 42, fill: '#FFF', cls: 'tag te' })}${tag(1570, 560, 'नंदी मंडप', { size: 42, fill: '#FFF', cls: 'tag tn' })}${tag(300, 160, 'ध्वज स्तंभ', { size: 42, fill: '#FFF', cls: 'tag tp' })}${tag(1400, 720, 'पत्थर का पुल', { size: 38, fill: '#F0D27A', cls: 'tag tb' })}${fin()}` };
  },

  s18(A) {
    A.pop('.rm', A.cue('रामायण')); A.pop('.mb', A.cue('महाभारत'));
    A.tween('.ravana', A.cue('रावण'), 1, { opacity: 0, scale: 0.6, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.4)');
    A.tween('.rv', A.cue('उठाने'), 0.5, { y: 0 }, { y: -18 }, 'sine.inOut', { repeat: 7, yoyo: true });
    A.tween('.mtn', A.cue('उठाने'), 0.25, { rotation: -1.5, ...C }, { rotation: 1.5, ...C }, 'none', { repeat: 14, yoyo: true });
    A.pop('.rt', A.cue('रावण'));
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#4A3E34"/><rect x="-200" y="-200" width="2320" height="1480" fill="url(#elstrata)"/>
      <g class="rm">${card(320, 300, 400, 260, `<path d="M220 300q60 -80 120 0q-60 40 -120 0z M340 260l60 40" stroke="#1E1612" stroke-width="8" fill="#C8A060"/>`, 'रामायण', '')}</g>
      <g class="mb">${card(320, 680, 400, 260, `<path d="M240 700l70 -100l70 100z" fill="#C2263A" stroke="#1E1612" stroke-width="6"/><circle cx="310" cy="640" r="20" fill="#E2B04A" stroke="#1E1612" stroke-width="4"/>`, 'महाभारत', '')}</g>
      ${E.ravanaPanel(1180, 560, 1.15)}${tag(1180, 120, 'रावण, कैलाश पर्वत उठाते हुए', { size: 44, fill: '#F0D27A', cls: 'tag rt' })}${fin()}` };
  },

  s19(A) {
    A.pop('.say', A.cue('कहते'));
    rise(A, '.aur', A.cue('औरंगज़ेब'));
    A.pop('.rec', A.cue('रिकॉर्ड'));
    A.tween('.quote', A.cue('लिखा'), 0.9, { opacity: 0, scale: 0.6, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.4)');
    A.pop('.ajb', A.cue('अजूबा'));
    return { svg: `${kailasa({ mood: 'dusk', sunX: 1700, sunY: 600 })}<rect x="-200" y="-200" width="2320" height="1480" fill="#1A1020" opacity="0.35"/>
      ${tag(420, 120, 'कई लोग कहते हैं…', { size: 44, fill: '#FFF', cls: 'tag say' })}
      ${H.shadow(330, 1062, 100)}${T.guy(330, 1060, 0.6, { outfit: 'kurta', hair: 'topi', capColor: '#F4F1EA', beard: true, skin: K.skin[1], hairColor: K.hair[3], face: 'O', pose: 'cheeks', cls: 'aur' })}
      ${tag(330, 360, 'औरंगज़ेब', { size: 42, fill: '#F0D27A', cls: 'tag aur' })}${tag(1460, 120, 'इतिहास के रिकॉर्ड', { size: 42, fill: '#F0D27A', cls: 'tag rec' })}
      <g class="quote">${card(1180, 420, 980, 300, `<text x="1180" y="400" text-anchor="middle" font-family="'Mukta'" font-weight="700" font-size="44" fill="#1E1612">"ये एक अजूबा है… बिना देखे,</text><text x="1180" y="460" text-anchor="middle" font-family="'Mukta'" font-weight="700" font-size="44" fill="#1E1612">कोई बयान नहीं कर सकता"</text>`, '— औरंगज़ेब की लिखी बात', '')}</g>
      <g class="ajb">${big(1180, 680, 'अजूबा!', { size: 96, color: '#F0D27A' })}</g>${fin()}` };
  },

  s20(A) {
    A.tween('.badge', A.cue('यूनेस्को'), 1, { opacity: 0, scale: 0.3, rotation: -30, ...C }, { opacity: 1, scale: 1, rotation: 0, ...C }, 'back.out(1.6)');
    A.pop('.y83', A.cue('उन्नीस'));
    rise(A, '.tour', A.cue('आज'));
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.06, x: 0 }, 'sine.inOut');
    return { svg: `${kailasa({ sunX: 300, sunY: 240 })}${H.grass(960, 1080, 120)}
      <g class="tour">${[0, 1, 2].map((i) => H.shadow(700 + i * 260, 1066, 60) + T.guy(700 + i * 260, 1064, 0.32, { outfit: 'tourist', hair: ['long', 'short', 'curly'][i], skin: K.skin[i + 1], hairColor: K.hair[i], face: 'O', pose: i === 1 ? 'point' : 'cheeks', dir: i === 2 ? -1 : 1 })).join('')}</g>
      <g class="badge"><circle cx="1600" cy="230" r="130" fill="#2A6AB0" stroke="#F0D27A" stroke-width="12"/>${txt(1600, 210, 'UNESCO', { size: 44, color: '#FFF' })}${txt(1600, 262, 'विश्व धरोहर', { size: 36, color: '#F0D27A' })}</g>
      ${tag(1600, 420, '1983', { size: 48, fill: '#F0D27A', cls: 'tag y83' })}${fin()}` };
  },

  s21(A) {
    A.pop('.y12', A.cue('बारह'));
    A.tween('.qm', A.cue('हैरान'), 0.5, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, 'back.out(2)', { stagger: 0.15 });
    A.pop('.nm', A.cue('बिना मशीन')); A.pop('.nc', A.cue('कंप्यूटर'));
    return { svg: `${kailasa({ mood: 'night', sunX: 1650, sunY: 180, seed: 9 })}<rect x="-200" y="-200" width="2320" height="1480" fill="#0A1030" opacity="0.3"/>
      ${tag(960, 120, '1200 साल बाद भी…', { size: 48, fill: '#F0D27A', cls: 'tag y12' })}
      ${[[360, 300], [960, 260], [1560, 320]].map(([x, y]) => `<g class="qm">${big(x, y, '?', { size: 150, color: '#F0D27A' })}</g>`).join('')}
      ${tag(560, 460, 'बिना मशीन', { size: 44, fill: '#FFF', cls: 'tag nm' })}${tag(1360, 460, 'बिना कंप्यूटर', { size: 44, fill: '#FFF', cls: 'tag nc' })}${fin()}` };
  },

  s22(A) {
    A.pop('.h1', A.cue('हुनर')); A.pop('.h2', A.cue('लगन')); A.pop('.h3', A.cue('सब्र'));
    A.tween('.ghost', A.cue('छिपे'), 1.6, { opacity: 0 }, { opacity: 0.9 }, 'power1.inOut');
    A.pop('.cmt', A.cue('कमेंट'));
    rise(A, '.wks', A.cue('इंसान'));
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.08, x: 0 }, 'sine.inOut');
    return { svg: `${H.sky('dusk', { sunX: 960, sunY: 560 })}${H.rays(960, 560, 11)}${E.cliff(-200, 2120, 520, 1300)}
      <g class="ghost" opacity="0">${E.temple(960, 1000, 0.75).replace('class="temple"', 'class="gt"')}</g>
      <g class="wks">${[0, 1, 2].map((i) => H.shadow(260 + i * 200, 1062, 70) + worker(260 + i * 200, 1060, 0.45, i, { face: 'smile', pose: 'up' })).join('')}</g>
      ${tag(380, 140, 'हुनर', { size: 48, fill: '#F0D27A', cls: 'tag h1' })}${tag(960, 140, 'लगन', { size: 48, fill: '#F0D27A', cls: 'tag h2' })}${tag(1540, 140, 'सब्र', { size: 48, fill: '#F0D27A', cls: 'tag h3' })}
      ${tag(1340, 900, 'आप कभी एलोरा गए हैं? 👇 कमेंट करें', { size: 40, fill: '#C2263A', color: '#FFF', cls: 'tag cmt' })}${fin()}` };
  },
};

// तुंगुस्का — साइबेरिया का रहस्यमयी धमाका. Comic style (lib/toon.mjs + lib/taiga.mjs).
import * as L from '../lib/inkamber.mjs';
import * as M from '../lib/maps.mjs';
import * as T from '../lib/toon.mjs';
import * as G from '../lib/taiga.mjs';
import * as U from '../lib/luna.mjs';
import { fonts, css as baseCss, HF, HT, tag, big, txt, yr, C, B } from '../lib/hindi-film.mjs';
const { g } = L;
const K = T.T;
export { fonts };
export const title = 'तुंगुस्का — साइबेरिया का रहस्यमयी धमाका';
export const css = baseCss;
export const defs = () => `<svg width="0" height="0" style="position:absolute"><defs>${T.toonDefs()}${G.taigaDefs()}${U.lunaDefs()}</defs></svg>`;

export const chapters = { s04: [1, 'वो सुबह'], s09: [2, 'कुलिक की खोज'], s13: [3, 'तो फटा क्या?'], s17: [4, 'अजीब थ्योरियाँ'], s20: [5, 'आज का ख़तरा'] };
export const chapterSvg = (n, t) => `${T.sky('night', { seed: n + 3 })}${G.forest(760, { seed: n + 4, night: true })}${L.label(960, 400, `अध्याय ${n}`, { font: HT, weight: 700, size: 52, color: '#F0D27A', cls: 'chap-num' })}<line class="chap-rule" x1="660" y1="440" x2="1260" y2="440" stroke="#F0D27A" stroke-width="4"/>${L.label(960, 570, t, { font: HF, weight: 800, size: 116, color: '#FFFFFF', cls: 'chap-title', extra: 'paint-order="stroke" stroke="#0A101C" stroke-width="12"' })}`;

// ---------- helpers ----------
const OUT = 'paint-order="stroke" stroke="#0A101C" stroke-width="8"';
const TG = [101.9, 60.9], VAN = [102.3, 60.35], LON = [-0.12, 51.5];
const mc = {}; const mp = (v) => mc[JSON.stringify(v)] ||= M.makeMap(v, { sea: '#2E6E8E', land: '#E8D8A8' });
function blink(A, sel, times) { for (const t of times) { A.tween(`${sel} .eyes`, t, 0.07, { scaleY: 1, ...C }, { scaleY: 0.1, ...C }, 'none'); A.tween(`${sel} .eyes`, t + 0.07, 0.09, { scaleY: 0.1, ...C }, { scaleY: 1, ...C }, 'none'); } }
const swapFace = (A, a, b, t) => { A.set(b, 0, { opacity: 0 }); A.set(a, t, { opacity: 0 }); A.set(b, t, { opacity: 1 }); };
const rise = (A, sel, t, d = 0.8) => A.tween(sel, t, d, { opacity: 0, y: 80 }, { opacity: 1, y: 0 }, 'back.out(1.4)');
const shake = (A, t, n = 12, amp = 12) => A.tween('.cam', t, 0.05, { x: 0 }, { x: amp }, 'none', { repeat: n, yoyo: true });
const boom = (A, t, sel = '.bflash') => { A.tween(sel, t, 0.25, { opacity: 0, scale: 0.2, ...C }, { opacity: 1, scale: 1, ...C }, 'power2.out'); A.tween(sel, t + 0.6, 2.2, { opacity: 1 }, { opacity: 0 }, 'power1.in'); };
const rings = (A, t) => { for (let i = 0; i < 3; i++) A.tween(`.rings .r${i}`, t + i * 0.2, 1.6, { scale: 0.3, opacity: 0.9, ...C }, { scale: 5, opacity: 0, ...C }, 'power2.out'); };
const xMark = (x, y, s = 1, cls = 'xm') => `<path class="${cls}" d="M${x - 50 * s} ${y - 50 * s}l${100 * s} ${100 * s}M${x + 50 * s} ${y - 50 * s}l${-100 * s} ${100 * s}" stroke="#C2263A" stroke-width="${18 * s}" stroke-linecap="round"/>`;
const card = (x, y, w, h, inner, label, cls) => g(cls, `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="20" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/>${inner}${txt(x, y + h / 2 - 34, label, { size: 40, color: '#1E1612', font: HF })}`);
const semenov = (face, pose, o = {}) => T.guy(o.x ?? 760, o.y ?? 1060, o.s ?? 0.8, { outfit: 'porter', hair: 'cap', capColor: '#5A4A3A', face, pose, beard: true, hairColor: K.hair[1], skin: K.skin[1], cls: o.cls || 'sem' });
const kulik = (o = {}) => T.guy(o.x ?? 600, o.y ?? 1060, o.s ?? 0.8, { outfit: 'khaki', hair: 'cap', capColor: '#4E5A40', face: o.face || 'proud', pose: o.pose || 'point', beard: true, glasses: true, skin: K.skin[0], cls: o.cls || 'kul' });
const sky1908 = (mood = 'dusk', seed = 3) => T.sky(mood, { seed, horizon: 620 });

export const scenes = {
  s01(A) {
    A.drift('.clouds', 0, A.dur, { x: 0 }, { x: -120 });
    A.pop('.date', A.cue('तीस'));
    const tf = A.cue('आग');
    A.tween('.fball', tf - 0.4, 4, { x: -1300, y: -620, opacity: 1 }, { x: 0, y: 0, opacity: 1 }, 'power1.in');
    A.pop('.brt', A.cue('चमकदार'));
    const tb = A.cue('धमाका');
    A.tween('.fball', tb - 0.1, 0.2, { opacity: 1 }, { opacity: 0 }, 'none');
    boom(A, tb); rings(A, tb); shake(A, tb, 16, 14);
    A.tween('.forest', tb + 0.3, 1.2, { rotation: 0, ...B }, { rotation: 0, ...B }, 'none');
    A.pop('.loud', A.cue('सैकड़ों'));
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.06, x: 0 }, 'sine.inOut');
    return { svg: `${sky1908('dusk', 1)}${G.forest(700, { seed: 3 })}${G.fireball(1150, 330, 46, 26, 1200)}${G.shockRings(1150, 380)}${G.flash(1150, 380, 900)}
      ${tag(420, 110, '30 जून 1908 · सुबह 7:15', { size: 42, fill: '#FFF', cls: 'tag date' })}${tag(1500, 120, 'सूरज से भी चमकदार', { size: 40, fill: '#F0D27A', cls: 'tag brt' })}${tag(960, 980, 'सैकड़ों किलोमीटर तक आवाज़', { size: 44, fill: '#C2263A', color: '#FFF', cls: 'tag loud' })}` };
  },

  s02(A) {
    A.tween('.stand', 0.3, 1.4, { opacity: 1 }, { opacity: 0 }, 'power1.in');
    A.tween('.flat', 0.3, 1.6, { opacity: 0, x: -60 }, { opacity: 1, x: 0 }, 'power2.out');
    A.pop('.area', A.cue('वर्ग'));
    A.pop('.trees', A.cue('आठ'));
    A.pop('.match', A.cue('माचिस'));
    A.tween('.match .stk', A.cue('माचिस') + 0.4, 0.8, { rotation: 0, transformOrigin: '50% 100%' }, { rotation: 80, transformOrigin: '50% 100%' }, 'bounce.out', { stagger: 0.08 });
    A.pop('.hiro', A.cue('हिरोशिमा'));
    A.pop('.x100', A.cue('गुना'));
    return { svg: `${T.sky('storm', { seed: 4 })}<g class="stand">${G.forest(640, { seed: 5 })}</g>${G.flattened(640, 960, { seed: 6, n: 80 })}
      ${tag(480, 140, '~2,000 वर्ग किमी जंगल', { size: 46, fill: '#F0D27A', cls: 'tag area' })}${tag(480, 240, '8 करोड़+ पेड़ गिरे', { size: 46, fill: '#C2263A', color: '#FFF', cls: 'tag trees' })}
      <g class="match">${[0, 1, 2, 3, 4].map((i) => `<g class="stk"><rect x="${1360 + i * 40}" y="230" width="12" height="150" fill="#E8C98A" stroke="#1E1612" stroke-width="3"/><circle cx="${1366 + i * 40}" cy="226" r="12" fill="#C2263A" stroke="#1E1612" stroke-width="3"/></g>`).join('')}</g>
      <g class="hiro">${L.bomb(1500, 560, 0.8)}${txt(1500, 720, 'हिरोशिमा बम', { size: 40, color: '#FFF', font: HF, extra: OUT })}</g>${big(1500, 820, '× सैकड़ों', { size: 96, color: '#F0D27A', cls: 'x100' })}` };
  },

  s03(A) {
    A.pop('.c1', A.cue('गड्ढा')); A.pop('.c2', A.cue('उल्कापिंड')); A.pop('.c3', A.cue('चट्टान'));
    A.pop('.x1', A.cue('गड्ढा') + 0.4); A.pop('.x2', A.cue('उल्कापिंड') + 0.4); A.pop('.x3', A.cue('चट्टान') + 0.4);
    rise(A, '.det', A.cue('आख़िर')); blink(A, '.det', [A.cue('आख़िर') + 1.5, A.cue('आख़िर') + 4]);
    A.tween('.ttl', A.cue('खोलेंगे'), 0.9, { opacity: 0, scale: 1.8, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    return { svg: `${T.sky('storm', { seed: 7 })}${G.flattened(700, 960, { seed: 8, n: 60 })}
      ${card(420, 330, 400, 320, `<ellipse cx="420" cy="320" rx="130" ry="44" fill="#5A4A3A" stroke="#1E1612" stroke-width="5"/>`, 'कोई गड्ढा', 'c1')}${xMark(420, 300, 1.2, 'x1')}
      ${card(960, 330, 400, 320, G.asteroid(960, 300, 80, 'a1'), 'कोई उल्कापिंड', 'c2')}${xMark(960, 300, 1.2, 'x2')}
      ${card(1500, 330, 400, 320, `<path d="M1420 360l40 -110l80 -20l60 80l-30 60z" fill="#8A8078" stroke="#1E1612" stroke-width="5"/>`, 'कोई चट्टान', 'c3')}${xMark(1500, 300, 1.2, 'x3')}
      ${T.guy(300, 1080, 0.8, { outfit: 'suit', hair: 'side', face: 'think', pose: 'chin', cls: 'det', prop: T.props.magnifier })}
      ${big(1100, 760, 'तुंगुस्का का रहस्य', { size: 110, color: '#F0D27A', cls: 'ttl' })}` };
  },

  s04(A) {
    const m = mp({ center: [90, 60], scale: 620 });
    const [x, y] = m.xy(...TG);
    A.pop('.ru', 0.3);
    A.pop('.pin', A.cue('पॉडकामेन्नाया'));
    A.loop('.pin .pulse', { scale: 0.6, opacity: 0.9, ...C }, { scale: 2.2, opacity: 0, ...C }, 1.2, A.cue('पॉडकामेन्नाया'));
    A.pop('.rv', A.cue('नदी'));
    A.pop('.wild', A.cue('जंगल'));
    A.tween('.evk', A.cue('इवेंकी'), 0.9, { opacity: 0, x: 300 }, { opacity: 1, x: 0 }, 'power3.out');
    A.loop('.evk .deer', { y: 0 }, { y: -6 }, 0.8, A.cue('इवेंकी'));
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.1, x: -80 });
    return { svg: `${m.base()}${M.regionLabel ? '' : ''}${txt(500, 220, 'रूस', { size: 70, color: '#5A4330', font: HF, cls: 'ru' })}
      <g class="pin"><circle class="pulse" cx="${x}" cy="${y}" r="30" fill="#C2263A" opacity="0.6"/><circle cx="${x}" cy="${y}" r="16" fill="#C2263A" stroke="#FFF" stroke-width="5"/>${txt(x, y - 50, 'तुंगुस्का', { size: 56, color: '#C2263A', font: HF, extra: OUT.replace('#0A101C', '#FFF') })}</g>
      <path class="rv" d="M${x - 260} ${y + 60}q120 -40 200 -10t160 -20t140 30" stroke="#2E6E8E" stroke-width="8" fill="none"/>${tag(x - 60, y + 140, 'पॉडकामेन्नाया तुंगुस्का नदी', { size: 34, fill: '#FFF', cls: 'tag rv' })}
      ${tag(560, 900, 'जंगल · दलदल · नदियाँ', { size: 40, fill: '#F0D27A', cls: 'tag wild' })}
      <g class="evk"><rect x="1240" y="540" width="600" height="460" rx="22" fill="#0E1A2A" stroke="#F0D27A" stroke-width="6"/><clipPath id="evc"><rect x="1246" y="546" width="588" height="360" rx="16"/></clipPath><g clip-path="url(#evc)"><rect x="1246" y="546" width="588" height="360" fill="#9FD0E6"/><g transform="translate(1246 546) scale(0.31 0.34)">${G.forest(700, { seed: 9 })}</g>${G.chum(1400, 880, 0.75)}${G.reindeer(1650, 890, 0.6)}</g>${txt(1540, 965, 'इवेंकी लोग · हिरण · तंबू', { size: 38, color: '#FFF', font: HF })}</g>` };
  },

  s05(A) {
    A.pop('.vn', A.cue('वनावारा'));
    rise(A, '.sem', A.cue('सेम्योनोव')); blink(A, '.sem', [A.cue('सेम्योनोव') + 2]);
    const tf = A.cue('फट');
    A.tween('.split', tf, 0.8, { opacity: 0, scaleY: 0, transformOrigin: '50% 0%' }, { opacity: 1, scaleY: 1, transformOrigin: '50% 0%' }, 'power2.out');
    A.tween('.firesky', A.cue('उत्तर'), 1.6, { opacity: 0 }, { opacity: 0.9 }, 'power1.inOut');
    swapFace(A, '.sem .s1', '.sem .s2', tf);
    A.pop('.quote', A.cue('बताया'));
    return { svg: `${sky1908('day', 11)}<rect class="firesky" x="-200" y="-200" width="2320" height="900" fill="url(#tgfire)" opacity="0"/><path class="split" d="M1200 -50L1240 200L1180 340L1260 520" stroke="#FFF" stroke-width="22" fill="none" opacity="0"/>
      ${G.forest(640, { seed: 12 })}${G.cabin(1350, 1000, 0.9)}
      <g class="sem">${g('s1', semenov('neutral', 'down'))}${g('s2', semenov('shock', 'cheeks'))}</g>
      ${tag(420, 110, 'वनावारा — धमाके से ~65 किमी', { size: 40, fill: '#F0D27A', cls: 'tag vn' })}
      ${T.bubble(560, 480, '"आसमान दो हिस्सों में फट गया!"', { size: 40, tail: 1 }, 'bubble quote')}` };
  },

  s06(A) {
    const th = A.cue('गर्मी');
    A.tween('.heat', th, 1, { opacity: 0 }, { opacity: 0.55 }, 'power1.in');
    A.pop('.flm', A.cue('कमीज़'), 0.5, 0.1);
    A.loop('.flm path', { scaleY: 1, ...B }, { scaleY: 1.3, ...B }, 0.2, A.cue('कमीज़'));
    const tp = A.cue('धक्का');
    A.tween('.semv', tp, 1.2, { x: 0, y: 0, rotation: 0, ...B }, { x: -620, y: 0, rotation: -80, ...B }, 'power2.out');
    shake(A, tp, 14, 14);
    A.pop('.glass', A.cue('खिड़कियाँ'), 0.4, 0.06);
    A.pop('.quake', A.cue('काँपने'));
    A.loop('.ground2', { y: 0 }, { y: 6 }, 0.1, A.cue('काँपने'));
    return { svg: `${sky1908('dusk', 13)}<rect class="heat" x="-200" y="-200" width="2320" height="1500" fill="#FF7A2A" opacity="0"/><g class="ground2">${G.forest(640, { seed: 14 })}${G.cabin(1450, 1000, 0.9)}</g>
      <g class="semv">${semenov('scream', 'cheeks', { x: 900 })}<g class="flm">${[860, 920, 960].map((x) => `<path d="M${x} 860q-20 -50 0 -90q20 40 0 90z" fill="#FF9A2A" stroke="#C2263A" stroke-width="3"/>`).join('')}</g></g>
      <g class="glass">${[[1340, 880], [1380, 840], [1410, 900], [1350, 930]].map(([x, y]) => `<path d="M${x} ${y}l20 -14l10 20z" fill="#DFF2F8" stroke="#1E1612" stroke-width="3"/>`).join('')}</g>
      ${tag(560, 140, '"कमीज़ में आग लग गई हो जैसे"', { size: 40, fill: '#FFF', cls: 'tag flm2' })}${tag(1400, 140, 'ज़मीन काँपी', { size: 44, fill: '#C2263A', color: '#FFF', cls: 'tag quake' })}` };
  },

  s07(A) {
    A.tween('.chm', A.cue('तंबू'), 1.4, { x: 0, y: 0, rotation: 0, ...C }, { x: 700, y: -500, rotation: 200, ...C }, 'power2.in');
    A.tween('.dr', A.cue('हिरण'), 0.8, { rotation: 0, ...B }, { rotation: 90, ...B }, 'power2.in', { stagger: 0.2 });
    A.pop('.rain', A.cue('बरसती'), 0.5, 0.1);
    A.loop('.rain .dp', { y: 0, opacity: 1 }, { y: 300, opacity: 0.3 }, 0.9, A.cue('बरसती'), 'none');
    A.pop('.empty', A.cue('वीरान'));
    A.tween('.city', A.cue('शहर'), 1.2, { opacity: 0 }, { opacity: 0.55 }, 'power1.inOut');
    A.pop('.cityq', A.cue('शहर') + 0.4);
    return { svg: `${T.sky('storm', { seed: 15 })}<g class="city" opacity="0">${G.blocks(760, 7)}</g>${G.flattened(700, 960, { seed: 16, n: 50 })}
      <g class="chm">${G.chum(420, 900, 0.9)}</g>${[[900, 960], [1150, 1000], [1400, 970]].map(([x, y], i) => `<g class="dr">${G.reindeer(x, y, 0.6, { flip: i % 2 })}</g>`).join('')}
      <g class="rain">${Array.from({ length: 14 }, (_, i) => `<g class="dp"><path d="M${120 + i * 130} ${80 + (i % 3) * 60}q-14 -40 0 -70q14 30 0 70z" fill="#FF9A2A" stroke="#C2263A" stroke-width="3"/></g>`).join('')}</g>
      ${tag(560, 140, 'सैकड़ों हिरण मारे गए', { size: 42, fill: '#FFF', cls: 'tag dr2' })}${T.verdict(1460, 300, 'इलाका लगभग वीरान', '#1F9A5A', 'stamp empty', 62)}${tag(1460, 520, 'अगर यहाँ कोई शहर होता?', { size: 42, fill: '#C2263A', color: '#FFF', cls: 'tag cityq' })}` };
  },

  s08(A) {
    const m = mp({ center: [55, 56], scale: 420 });
    const [tx, ty] = m.xy(...TG), [lx, ly] = m.xy(...LON);
    const tw = A.cue('लहर');
    for (let i = 0; i < 4; i++) A.tween(`.pw${i}`, tw + i * 0.5, 3, { scale: 0.05, opacity: 0.9, ...C }, { scale: 1, opacity: 0, ...C }, 'power1.out');
    A.tween('.seismo', A.cue('मशीनों'), 0.6, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, 'power2.out');
    A.draw('.trace', A.cue('मशीनों') + 0.6, 2);
    const tn = A.cue('रातों');
    A.tween('.ngt', tn, 1.2, { opacity: 0 }, { opacity: 1 }, 'power1.inOut');
    A.pop('.ldn', A.cue('लंदन'));
    rise(A, '.rdr', A.cue('अख़बार'));
    return { svg: `${m.base()}<g class="pt"><circle cx="${tx}" cy="${ty}" r="16" fill="#C2263A" stroke="#FFF" stroke-width="5"/></g>${[0, 1, 2, 3].map((i) => `<circle class="pw${i}" cx="${tx}" cy="${ty}" r="1400" fill="none" stroke="#C2263A" stroke-width="10" opacity="0"/>`).join('')}
      ${G.seismo(120, 120, 520, 220)}${txt(380, 390, 'हवा के दबाव की लहर दर्ज', { size: 36, color: '#1E1612', font: HF })}
      <g class="ngt" opacity="0"><rect x="-200" y="-200" width="2320" height="1500" fill="url(#tgglow)"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${i * 300 - 80}" y="${700 - (i % 3) * 80}" width="220" height="${500 + (i % 3) * 80}" fill="#2A2A3A" stroke="#1E1612" stroke-width="4"/>`).join('')}<path d="M1300 700v-240h40v240" fill="#2A2A3A" stroke="#1E1612" stroke-width="4"/><circle cx="1320" cy="500" r="34" fill="#F7F1E3" stroke="#1E1612" stroke-width="4"/><path d="M1320 500v-24M1320 500h0" stroke="#1E1612" stroke-width="4"/>
        <g class="rdr">${T.guy(900, 1080, 0.75, { outfit: 'suit', hair: 'side', face: 'shock', pose: 'hold', prop: T.props.paper, skin: K.skin[4] })}</g>${tag(960, 160, 'आधी रात — फिर भी उजाला', { size: 44, fill: '#F0D27A' })}${tag(1320, 380, 'लंदन', { size: 40, fill: '#FFF', cls: 'tag ldn' })}</g>` };
  },

  s09(A) {
    A.pop('.pol', A.cue('राजनीतिक'));
    A.pop('.far', A.cue('दूर'));
    A.pop('.c08', 0.4);
    A.tween('.c27', A.cue('उन्नीस'), 1, { opacity: 0, x: -200, rotation: -10, ...C }, { opacity: 1, x: 0, rotation: 3, ...C }, 'back.out(1.4)');
    A.draw('.gap', A.cue('उन्नीस') + 0.6, 1.2);
    A.pop('.y19', A.cue('उन्नीस') + 1.4);
    A.drift('.snowT', 0, A.dur, { y: 0 }, { y: 200 });
    const cal = (x, y, yrs, cls, col) => g(cls, `<rect x="${x - 170}" y="${y - 190}" width="340" height="380" rx="18" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/><rect x="${x - 170}" y="${y - 190}" width="340" height="100" rx="18" fill="${col}"/>${big(x, y + 80, yrs, { size: 120, color: '#1E1612', extra: '' })}`);
    return { svg: `${T.sky('night', { seed: 17 })}${G.forest(720, { seed: 18, night: true })}
      ${cal(420, 420, '1908', 'c08', '#5A5E66')}${cal(1500, 420, '1927', 'c27', '#C2263A')}<path class="gap" d="M620 420Q960 240 1300 420" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" fill="none" stroke="#F0D27A" stroke-width="8"/>
      ${big(960, 250, '19 साल', { size: 100, color: '#F0D27A', cls: 'y19' })}${tag(560, 760, 'रूस में राजनीतिक उथल-पुथल', { size: 40, fill: '#FFF', cls: 'tag pol' })}${tag(1400, 760, 'बहुत दूर, बहुत वीरान', { size: 40, fill: '#F0D27A', cls: 'tag far' })}` };
  },

  s10(A) {
    A.tween('.exp', 0.3, 5, { x: -700 }, { x: 0 }, 'power1.out');
    A.loop('.exp .guy', { y: 0, ...B }, { y: -10, ...B }, 0.4, 0.3);
    A.pop('.kn', A.cue('कुलिक'));
    A.pop('.th', A.cue('यक़ीन'));
    A.pop('.th .met', A.cue('उल्कापिंड'));
    A.pop('.iron', A.cue('लोहा'));
    return { svg: `${T.sky('day', { seed: 19 })}${G.forest(640, { seed: 20 })}<rect x="-200" y="900" width="2320" height="400" fill="url(#tgmarsh)"/>
      <g class="exp">${kulik({ x: 700 })}${T.guy(480, 1060, 0.7, { outfit: 'porter', hair: 'topi', face: 'worried', pose: 'hold', skin: K.skin[0], prop: T.props.book('#5E3818') })}${T.guy(300, 1060, 0.7, { outfit: 'parka', hair: 'beanie', face: 'neutral', pose: 'hold', skin: K.skin[4], prop: T.props.logbook })}</g>
      ${tag(700, 140, 'लियोनिड कुलिक · 1927', { size: 44, fill: '#F0D27A', cls: 'tag kn' })}
      <g class="th">${T.bubble(1380, 300, 'यहाँ ज़रूर एक बड़ा उल्कापिंड है!', { size: 40, tail: 1 })}<g class="met">${G.asteroid(1380, 560, 120)}</g></g>${tag(1380, 760, 'कीमती लोहा?', { size: 42, fill: '#9AA7B0', color: '#1E1612', cls: 'tag iron' })}` };
  },

  s11(A) {
    A.tween('.bmap', 0.3, 1.4, { opacity: 0, scale: 0.6, ...C }, { opacity: 1, scale: 1, ...C }, 'power2.out');
    const tb = A.cue('बाहर');
    A.pop('.arr', tb, 0.5, 0.08);
    A.pop('.push', A.cue('धक्का'));
    const tc = A.cue('बीच', 2);
    A.tween('.side', tc - 0.5, 1, { opacity: 0, y: 200 }, { opacity: 1, y: 0 }, 'power3.out');
    A.pop('.tele', A.cue('टेलीफ़ोन'));
    return { svg: `<rect x="-200" y="-200" width="2320" height="1500" fill="#6E7A42"/>${G.blastMap(620, 520, 380, { n: 200 })}
      <g class="arr">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const r = a * Math.PI / 180; return `<g><path d="M${620 + Math.cos(r) * 120} ${520 + Math.sin(r) * 110}L${620 + Math.cos(r) * 300} ${520 + Math.sin(r) * 270}" stroke="#C2263A" stroke-width="10" stroke-linecap="round"/><circle cx="${620 + Math.cos(r) * 300}" cy="${520 + Math.sin(r) * 270}" r="14" fill="#C2263A"/></g>`; }).join('')}</g>
      ${tag(620, 1000, 'पेड़ बीच से बाहर की ओर गिरे', { size: 40, fill: '#F0D27A', cls: 'tag push' })}
      <g class="side"><rect x="1100" y="180" width="760" height="680" rx="22" fill="#9FD0E6" stroke="#1E1612" stroke-width="6"/><rect x="1106" y="700" width="748" height="154" fill="url(#tgburnt)"/>${[1180, 1260, 1700, 1780].map((x, i) => G.fallen(x, 760 + (i % 2) * 30, 110, x < 1480 ? 190 : -10)).join('')}${[1380, 1460, 1540, 1600].map((x) => G.pole(x, 760, 340)).join('')}${txt(1480, 260, 'बीच में: खड़े, बिना पत्तियों के', { size: 38, color: '#1E1612', font: HF })}</g>${tag(1480, 920, '"टेलीफ़ोन के खंभे"', { size: 44, fill: '#C2263A', color: '#FFF', cls: 'tag tele' })}` };
  },

  s12(A) {
    A.loop('.dig .guy', { rotation: -6, ...B }, { rotation: 6, ...B }, 0.6, 0.3);
    A.pop('.yrs', A.cue('सालों'));
    A.pop('.pits', A.cue('गड्ढे'), 0.5, 0.15);
    A.tween('.none', A.cue('नहीं'), 0.6, { opacity: 0, scale: 2.4, rotation: -20, ...C }, { opacity: 1, scale: 1, rotation: -6, ...C }, 'power4.in');
    A.tween('.deeper', A.cue('गहरा'), 0.8, { opacity: 0, scale: 1.6, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    const shovel = (x) => `<path d="M${x + 40} 720l60 220" stroke="#6A4424" stroke-width="10" stroke-linecap="round"/><path d="M${x + 90} 930l30 10l-6 40l-34 -10z" fill="#9AA7B0" stroke="#1E1612" stroke-width="3"/>`;
    return { svg: `${T.sky('storm', { seed: 21 })}${G.flattened(640, 960, { seed: 22, n: 40 })}<rect x="-200" y="900" width="2320" height="400" fill="url(#tgmarsh)" opacity="0.8"/>
      <g class="pits">${[300, 700, 1100, 1500].map((x) => `<ellipse cx="${x}" cy="1000" rx="120" ry="34" fill="#2A3428" stroke="#1E1612" stroke-width="5"/>`).join('')}</g>
      <g class="dig">${[[420, 0], [820, 1], [1220, 2]].map(([x, i]) => `${i === 1 ? kulik({ x, face: 'worried', pose: 'hold', cls: 'guy kul' }) : T.guy(x, 1050, 0.7, { outfit: 'porter', hair: 'topi', face: 'worried', pose: 'hold', skin: K.skin[i + 1] })}${shovel(x)}`).join('')}</g>
      ${tag(560, 140, 'सालों तक खुदाई', { size: 44, fill: '#FFF', cls: 'tag yrs' })}${T.verdict(1400, 300, 'कोई उल्कापिंड नहीं', '#C2263A', 'stamp none', 76)}${big(1400, 520, 'रहस्य और गहरा', { size: 80, color: '#F0D27A', cls: 'deeper' })}` };
  },

  s13(A) {
    A.pop('.most', A.cue('वैज्ञानिक'));
    A.pop('.nohit', A.cue('टकराई'));
    const tr = A.cue('पत्थर');
    A.tween('.rock', tr, 1, { opacity: 0, scale: 0.3, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.6)');
    A.pop('.cmp', A.cue('मीटर'));
    A.pop('.ice', A.cue('बर्फ़'));
    A.tween('.dive', A.cue('वायुमंडल') - 0.6, 2.5, { x: -500, y: -400, opacity: 0 }, { x: 0, y: 0, opacity: 1 }, 'power2.in');
    return { svg: `${U.blackSky(23)}<path d="M-200 1000Q960 760 2120 1000V1400H-200z" fill="#3D8FB0" opacity="0.5"/><path d="M-200 1060Q960 840 2120 1060V1400H-200z" fill="#2A6D8E"/>
      ${tag(560, 120, 'ज़्यादातर वैज्ञानिक कहते हैं:', { size: 42, fill: '#FFF', cls: 'tag most' })}${tag(560, 210, 'ज़मीन से टकराई ही नहीं', { size: 44, fill: '#F0D27A', cls: 'tag nohit' })}
      <g class="rock">${G.asteroid(560, 560, 150)}</g><g class="cmp"><rect x="820" y="400" width="90" height="300" fill="#8A93A0" stroke="#1E1612" stroke-width="5"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="836" y="${420 + i * 46}" width="22" height="26" fill="#DDE8F0"/><rect x="872" y="${420 + i * 46}" width="22" height="26" fill="#DDE8F0"/>`).join('')}${txt(700, 770, '~50–60 मीटर', { size: 46, color: '#F0D27A', font: HF })}</g>
      ${tag(560, 880, 'पत्थर? या बर्फ़ का टुकड़ा?', { size: 40, fill: '#BFE6F6', color: '#1E1612', cls: 'tag ice' })}<g class="dive">${G.fireball(1500, 820, 40, 40, 700)}</g>` };
  },

  s14(A) {
    const tf = A.cue('फट');
    A.tween('.obj', 0, tf, { x: -700, y: -380 }, { x: 0, y: 0 }, 'power1.in');
    A.tween('.obj', tf, 0.2, { opacity: 1 }, { opacity: 0 }, 'none');
    A.pop('.hot', A.cue('गर्म'));
    boom(A, tf); A.pop('.alt', tf + 0.3);
    A.pop('.ab', A.cue('एयरबर्स्ट'));
    const tw = A.cue('लहर');
    for (let i = 0; i < 3; i++) A.tween(`.sw${i}`, tw + i * 0.3, 2, { scale: 0.1, opacity: 1, ...C }, { scale: 1, opacity: 0.2, ...C }, 'power1.out');
    A.tween('.tl', tw + 1, 0.8, { rotation: 0, ...B }, { rotation: -75, ...B }, 'power2.in');
    A.tween('.tr', tw + 1, 0.8, { rotation: 0, ...B }, { rotation: 75, ...B }, 'power2.in');
    A.tween('.tm .tops', tw + 1.2, 0.5, { opacity: 1 }, { opacity: 0 }, 'none');
    A.pop('.mid', A.cue('बीच'));
    return { svg: `${T.sky('day', { seed: 25 })}<rect x="-200" y="860" width="2320" height="500" fill="url(#tgground)"/><path d="M80 860V160" stroke="#1E1612" stroke-width="4"/><path d="M60 300h40M60 580h40" stroke="#1E1612" stroke-width="4"/>${txt(170, 310, '10 किमी', { size: 30, color: '#1E1612' })}${txt(170, 590, '5 किमी', { size: 30, color: '#1E1612' })}
      <g class="obj">${G.fireball(960, 400, 40, 30, 600)}</g>${tag(500, 220, 'घर्षण → भीषण गर्मी', { size: 38, fill: '#FF9A2A', color: '#FFF', cls: 'tag hot' })}${G.flash(960, 400, 600)}
      ${[0, 1, 2].map((i) => `<ellipse class="sw${i}" cx="960" cy="400" rx="${900 + i * 120}" ry="${600 + i * 80}" fill="none" stroke="#FFF6D0" stroke-width="12" opacity="0"/>`).join('')}
      ${tag(1460, 380, '5–10 किमी ऊपर फटा', { size: 40, fill: '#C2263A', color: '#FFF', cls: 'tag alt' })}${big(1460, 230, 'एयरबर्स्ट', { size: 96, color: '#F0D27A', cls: 'ab' })}
      ${[300, 420, 540].map((x) => `<g class="tl">${G.pine(x, 880, 260)}</g>`).join('')}${[1380, 1500, 1620].map((x) => `<g class="tr">${G.pine(x, 880, 260)}</g>`).join('')}${[880, 1040].map((x) => `<g class="tm">${G.pole(x, 880, 250)}<g class="tops">${G.pine(x, 880, 260)}</g></g>`).join('')}
      ${tag(960, 1000, 'बीच वाले पेड़ खड़े रहे', { size: 38, fill: '#F0D27A', cls: 'tag mid' })}` };
  },

  s15(A) {
    A.pop('.deb', A.cue('बहस'));
    A.pop('.ca', A.cue('पत्थर'));
    A.pop('.q', A.cue('टुकड़े'));
    A.pop('.cb', A.cue('धूमकेतु'));
    A.pop('.made', A.cue('धूल'));
    const tv = A.cue('भाप');
    A.tween('.cb .comet', tv, 2, { opacity: 1, scale: 1, ...C }, { opacity: 0, scale: 1.6, ...C }, 'power1.in');
    A.pop('.steam', tv, 0.5, 0.1);
    A.loop('.steam path', { y: 0, opacity: 0.9 }, { y: -60, opacity: 0 }, 1.4, tv + 0.4);
    A.pop('.nothing', A.cue('बचा'));
    return { svg: `${U.blackSky(27)}${tag(960, 110, 'बहस अब भी जारी है', { size: 46, fill: '#F0D27A', cls: 'tag deb' })}
      ${card(520, 560, 640, 640, `${G.asteroid(520, 500, 150)}${T.bubble(520, 260, 'टुकड़े कहाँ गए?', { size: 40, tail: 1 }, 'bubble q')}`, 'अंतरिक्ष की चट्टान?', 'ca')}
      ${card(1400, 560, 640, 640, `${G.comet(1480, 500, 70, -150)}<g class="steam">${[1360, 1420, 1480].map((x) => `<path d="M${x} 460q-20 -30 0 -60q20 -30 0 -60" stroke="#DFF2F8" stroke-width="10" fill="none" stroke-linecap="round"/>`).join('')}</g>${tag(1400, 720, 'बर्फ़ + धूल', { size: 36, fill: '#BFE6F6', color: '#1E1612', cls: 'tag made' })}`, 'धूमकेतु?', 'cb')}
      ${T.verdict(1400, 380, 'कुछ नहीं बचा', '#2EB0E0', 'stamp nothing', 60)}` };
  },

  s16(A) {
    A.tween('.mic', 0.3, 0.9, { opacity: 0, y: 100 }, { opacity: 1, y: 0 }, 'power2.out');
    rise(A, '.sci', 0.6); blink(A, '.sci', [3, 8]);
    A.pop('.dots', A.cue('कण'), 0.4, 0.06);
    A.pop('.ni', A.cue('निकेल')); A.pop('.ir', A.cue('इरिडियम'));
    A.pop('.sp', A.cue('अंतरिक्ष'));
    A.loop('.dots circle', { scale: 1, ...C }, { scale: 1.2, ...C }, 0.8, A.cue('कण') + 0.6);
    const tile = (x, sym, name, n, col, cls) => g(cls, `<rect x="${x - 100}" y="250" width="200" height="220" rx="16" fill="${col}" stroke="#1E1612" stroke-width="7" filter="url(#tdrop)"/>${txt(x - 60, 295, n, { size: 30, color: '#1E1612' })}${big(x, 410, sym, { size: 110, color: '#1E1612', extra: '' })}${txt(x, 520, name, { size: 40, color: '#FFF', font: HF, extra: OUT })}`);
    return { svg: `<rect x="-200" y="-200" width="2320" height="1500" fill="#E8E4D8"/><rect x="-200" y="800" width="2320" height="600" fill="#B8B2A2"/>
      <g class="mic"><path d="M420 760V440l80 -120" stroke="#3A3A48" stroke-width="30" stroke-linecap="round" fill="none"/><rect x="460" y="240" width="70" height="140" rx="10" fill="#5A5E66" stroke="#1E1612" stroke-width="5" transform="rotate(30 495 310)"/><rect x="330" y="760" width="260" height="40" fill="#3A3A48" stroke="#1E1612" stroke-width="5"/></g>
      <g class="dots"><circle cx="1000" cy="660" r="200" fill="#F7F1E3" stroke="#1E1612" stroke-width="6"/>${[[920, 600, '#9AA7B0'], [1040, 580, '#C9BC9A'], [980, 700, '#9AA7B0'], [1080, 720, '#C9BC9A'], [900, 720, '#B9893A'], [1060, 650, '#9AA7B0']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="20" fill="${c}" stroke="#1E1612" stroke-width="3"/>`).join('')}</g>
      ${T.guy(240, 1080, 0.7, { outfit: 'labcoat', hair: 'curly', face: 'think', pose: 'chin', glasses: true, skin: K.skin[1], cls: 'sci' })}
      ${tile(1420, 'Ni', 'निकेल', '28', '#BFD0C0', 'ni')}${tile(1700, 'Ir', 'इरिडियम', '77', '#D8C8E8', 'ir')}${tag(1560, 640, 'अक्सर अंतरिक्ष से आई चीज़ों में', { size: 36, fill: '#2A3A6A', color: '#FFF', cls: 'tag sp' })}` };
  },

  s17(A) {
    A.pop('.w0', A.cue('ब्लैक')); A.pop('.w1', A.cue('एंटीमैटर')); A.pop('.w2', A.cue('एलियन')); A.pop('.w3', A.cue('टेस्ला'));
    A.tween('.w0 .bh', A.cue('ब्लैक'), A.dur - A.cue('ब्लैक'), { rotation: 0, ...C }, { rotation: 720, ...C }, 'none');
    A.loop('.w2 .ufo', { y: 0 }, { y: 10 }, 0.8, A.cue('एलियन'));
    A.loop('.w3 .zap', { opacity: 1 }, { opacity: 0.2 }, 0.15, A.cue('टेस्ला'));
    const c4 = [['ब्लैक होल?', `<g class="bh"><circle cx="300" cy="460" r="120" fill="#F0B35A" opacity="0.5"/><ellipse cx="300" cy="460" rx="150" ry="40" fill="none" stroke="#F0B35A" stroke-width="12"/><circle cx="300" cy="460" r="70" fill="#05060C" stroke="#1E1612" stroke-width="5"/></g>`],
      ['एंटीमैटर?', `<circle cx="760" cy="460" r="70" fill="#BFF6C8" stroke="#1E1612" stroke-width="5"/>${txt(760, 482, 'e⁺', { size: 60, color: '#1E1612' })}<circle cx="760" cy="460" r="110" fill="none" stroke="#7CFF9A" stroke-width="5" stroke-dasharray="12 10"/>`],
      ['एलियन यान?', T.ufo(1220, 440, 0.55, 'ufo')],
      ['टेस्ला का प्रयोग?', `<path d="M1660 600V400" stroke="#5A5E66" stroke-width="30"/><circle cx="1660" cy="370" r="50" fill="#9AA7B0" stroke="#1E1612" stroke-width="5"/><path class="zap" d="M1700 350l60 -40l-20 30l70 -40M1620 340l-60 -50l10 40l-60 -30" stroke="#9FE6FF" stroke-width="6" fill="none"/>`]];
    return { svg: `${T.sky('night', { seed: 29 })}${G.forest(820, { seed: 30, night: true })}${c4.map(([l, inner], i) => card(300 + i * 460, 470, 400, 480, inner, l, `w${i}`)).join('')}${tag(960, 100, 'अजीब थ्योरियाँ', { size: 48, fill: '#F0D27A' })}` };
  },

  s18(A) {
    for (let i = 0; i < 4; i++) A.pop(`.ns${i}`, A.cue('सबूत') + i * 0.25);
    A.pop('.ok', A.cue('भरोसा'));
    A.tween('.dim', A.cue('ज़्यादातर'), 0.8, { opacity: 1 }, { opacity: 0.35 }, 'none');
    return { svg: `${T.sky('night', { seed: 31 })}${G.forest(820, { seed: 32, night: true })}<g class="dim">${['ब्लैक होल', 'एंटीमैटर', 'एलियन', 'टेस्ला'].map((l, i) => `<g><rect x="${120 + i * 460}" y="160" width="300" height="160" rx="16" fill="#F7F1E3" stroke="#1E1612" stroke-width="5"/>${txt(270 + i * 460, 260, l, { size: 44, color: '#1E1612', font: HF })}</g>`).join('')}</g>
      ${[0, 1, 2, 3].map((i) => T.verdict(270 + i * 460, 380, 'सबूत नहीं', '#C2263A', `stamp ns${i}`, 46)).join('')}
      <g class="ok"><rect x="460" y="520" width="1000" height="260" rx="24" fill="#F7F1E3" stroke="#1F9A5A" stroke-width="8" filter="url(#tdrop)"/>${G.asteroid(620, 650, 70)}${G.comet(1320, 650, 40, -160)}${txt(960, 670, 'चट्टान या धूमकेतु', { size: 56, color: '#1E1612', font: HF })}${txt(960, 740, 'ज़्यादातर वैज्ञानिकों का भरोसा', { size: 36, color: '#1F9A5A', font: HF })}</g>` };
  },

  s19(A) {
    A.pop('.y07', 0.3);
    rise(A, '.ita', A.cue('इटली'));
    A.tween('.lake', A.cue('चेको'), 1.2, { opacity: 0, scale: 0.6, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.4)');
    A.pop('.frag', A.cue('टुकड़े'));
    A.draw('.fpath', A.cue('टुकड़े'), 1.2);
    A.pop('.dis', A.cue('सहमत'));
    A.tween('.qq', A.cue('पूरा'), 0.9, { opacity: 0, scale: 0.3, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(2)');
    return { svg: `${T.sky('day', { seed: 33 })}${G.forest(600, { seed: 34 })}
      <g class="lake"><ellipse cx="1180" cy="900" rx="360" ry="110" fill="#2E6E8E" stroke="#1E1612" stroke-width="6"/><ellipse cx="1100" cy="870" rx="120" ry="20" fill="#FFF" opacity="0.25"/>${tag(1180, 1000, 'चेको झील', { size: 44, fill: '#F0D27A' })}</g>
      <path class="fpath" d="M1600 80Q1400 400 1200 860" pathLength="1" stroke-dasharray="0.04 0.03" stroke-dashoffset="1" fill="none" stroke="#FF9A2A" stroke-width="8"/><g class="frag">${G.asteroid(1560, 160, 40)}</g>
      <g class="ita">${T.guy(320, 1060, 0.72, { outfit: 'labcoat', hair: 'side', face: 'talk', pose: 'point', skin: K.skin[4] })}${T.guy(520, 1060, 0.7, { outfit: 'labcoat', hair: 'bun', hairColor: K.hair[1], face: 'smile', pose: 'down', skin: K.skin[0] })}<rect x="250" y="440" width="150" height="100" fill="#FFF" stroke="#1E1612" stroke-width="4"/><rect x="250" y="440" width="50" height="100" fill="#1F9A5A"/><rect x="350" y="440" width="50" height="100" fill="#C2263A"/></g>
      ${tag(560, 120, '2007 · इटली के वैज्ञानिक', { size: 42, fill: '#FFF', cls: 'tag y07' })}${tag(1500, 500, 'कई वैज्ञानिक सहमत नहीं', { size: 38, fill: '#C2263A', color: '#FFF', cls: 'tag dis' })}${big(960, 360, '?', { size: 240, color: '#F0D27A', cls: 'qq' })}` };
  },

  s20(A) {
    const ts = A.cue('फटा');
    A.tween('.streak', ts - 2, 2, { x: -1400, y: -500 }, { x: 0, y: 0 }, 'none');
    A.tween('.streak', ts, 0.2, { opacity: 1 }, { opacity: 0 }, 'none');
    boom(A, ts); shake(A, ts + 0.6, 10, 10);
    A.pop('.y13', A.cue('तेरह'));
    A.pop('.cam2', A.cue('कैमरों'));
    A.tween('.win', A.cue('खिड़कियाँ'), 0.3, { opacity: 0.9 }, { opacity: 0.2 }, 'none', { stagger: 0.01 });
    A.pop('.hurt', A.cue('घायल'));
    rise(A, '.ppl', A.cue('घायल') - 0.6);
    return { svg: `${T.sky('day', { seed: 35, sunX: 400 })}${G.blocks(860, 9)}<g class="streak">${G.fireball(1300, 300, 34, 20, 1600)}</g>${G.flash(1300, 300, 700)}
      <g class="cam2"><rect x="120" y="140" width="380" height="240" rx="16" fill="#2A2A3A" stroke="#1E1612" stroke-width="6"/><rect x="140" y="160" width="340" height="190" fill="#9FD0E6"/><path d="M160 330L460 200" stroke="#FFF6D0" stroke-width="12"/><circle cx="460" cy="200" r="18" fill="#FFF"/><circle cx="470" cy="370" r="8" fill="#E8454A"/>${txt(310, 420, 'कैमरों में क़ैद', { size: 36, color: '#FFF', font: HF, extra: OUT })}</g>
      ${tag(960, 100, 'चेल्याबिंस्क, रूस · 2013', { size: 44, fill: '#F0D27A', cls: 'tag y13' })}${tag(1500, 760, '1,000+ लोग घायल', { size: 46, fill: '#C2263A', color: '#FFF', cls: 'tag hurt' })}
      <g class="ppl">${T.crowd(80, 1180, 6, 0.55, { faces: ['shock', 'scared', 'scream', 'shock', 'scared'], seed: 11 })}</g>` };
  },

  s21(A) {
    const td = A.cue('टक्कर');
    A.tween('.dart', td - 2.5, 2.5, { x: -900, y: 300 }, { x: 0, y: 0 }, 'power1.in');
    A.tween('.dart', td, 0.2, { opacity: 1 }, { opacity: 0 }, 'none');
    A.tween('.hit', td, 0.4, { opacity: 0, scale: 0.2, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(2)');
    A.tween('.hit', td + 0.8, 1, { opacity: 1 }, { opacity: 0 }, 'none');
    A.draw('.old', 0.3, 1.5);
    A.draw('.new', A.cue('बदल'), 1.6);
    A.pop('.y22', A.cue('नासा'));
    A.pop('.watch', A.cue('नज़र'));
    A.pop('.ready', A.cue('तैयार'));
    return { svg: `${U.blackSky(37)}${U.earth(240, 900, 160)}<path class="old" d="M1900 300Q1200 520 420 860" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" fill="none" stroke="#E8454A" stroke-width="5" opacity="0.6"/><path class="new" d="M1360 470Q900 420 400 300" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" fill="none" stroke="#7CFF9A" stroke-width="6"/>
      ${G.asteroid(1360, 470, 70)}<g class="dart">${G.dart(1360, 470, 0.25)}</g><g class="hit"><circle cx="1360" cy="470" r="110" fill="url(#tgflash)"/></g>
      ${tag(560, 120, 'आसमान पर नज़र', { size: 42, fill: '#FFF', cls: 'tag watch' })}${tag(1360, 160, 'नासा · डार्ट मिशन · 2022', { size: 42, fill: '#F0D27A', cls: 'tag y22' })}${tag(1400, 980, 'रास्ता बदला — भविष्य के लिए तैयारी', { size: 38, fill: '#1F9A5A', color: '#FFF', cls: 'tag ready' })}` };
  },

  s22(A) {
    A.tween('.calnd', 0.3, 0.9, { opacity: 0, rotation: 10, y: 100, ...C }, { opacity: 1, rotation: -3, y: 0, ...C }, 'back.out(1.5)');
    A.pop('.iad', A.cue('अंतरराष्ट्रीय'));
    A.loop('.rk', { rotation: -4, ...C }, { rotation: 4, ...C }, 1.2);
    return { svg: `${T.sky('night', { seed: 39 })}${G.forest(820, { seed: 40, night: true })}<g class="rk">${G.asteroid(1500, 300, 110)}</g>
      <g class="calnd"><rect x="500" y="200" width="460" height="520" rx="20" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/><rect x="500" y="200" width="460" height="120" rx="20" fill="#C2263A"/>${txt(730, 280, 'जून', { size: 56, color: '#FFF', font: HF })}${big(730, 560, '30', { size: 220, color: '#1E1612', extra: '' })}</g>
      ${tag(960, 860, 'अंतरराष्ट्रीय क्षुद्रग्रह दिवस', { size: 52, fill: '#F0D27A', cls: 'tag iad' })}` };
  },

  s23(A) {
    A.drift('.clouds', 0, A.dur, { x: 0 }, { x: -120 });
    A.tween('.dawn', 0, 4, { opacity: 0 }, { opacity: 1 }, 'none');
    A.pop('.yrs100', A.cue('सौ'));
    A.pop('.small', A.cue('छोटा'));
    A.pop('.o1', A.cue('पत्थर')); A.pop('.o2', A.cue('धूमकेतु')); A.pop('.o3', A.cue('कुछ'));
    rise(A, '.kid', A.cue('हिसाब')); blink(A, '.kid', [A.cue('हिसाब') + 2]);
    A.pop('.cmt', A.cue('कमेंट'));
    A.tween('.sub', A.cue('सब्सक्राइब'), 0.7, { opacity: 0, scale: 0.3, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(2)');
    A.loop('.sub', { scale: 1, ...C }, { scale: 1.08, ...C }, 0.5, A.cue('सब्सक्राइब') + 0.8);
    A.camera({ scale: 1.1, x: 0 }, { scale: 1.0, x: 0 });
    const opt = (x, t, cls) => g(cls, `<rect x="${x - 170}" y="330" width="340" height="110" rx="18" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/>${txt(x, 402, t, { size: 46, color: '#1E1612', font: HF })}`);
    return { svg: `${T.sky('night', { seed: 41 })}<g class="dawn">${T.sky('dusk', { seed: 41, horizon: 600 })}</g>${G.forest(700, { seed: 42 })}${[700, 760, 1180].map((x) => G.pole(x, 820, 220)).join('')}
      ${tag(960, 110, '100+ साल बाद भी रहस्य', { size: 46, fill: '#F0D27A', cls: 'tag yrs100' })}${tag(960, 210, 'एक छोटा टुकड़ा — बड़ी तबाही', { size: 40, fill: '#C2263A', color: '#FFF', cls: 'tag small' })}
      ${opt(560, 'पत्थर?', 'o1')}${opt(960, 'धूमकेतु?', 'o2')}${opt(1360, 'कुछ और?', 'o3')}
      ${T.guy(1640, 1080, 0.8, { outfit: 'parka', hair: 'beanie', face: 'think', pose: 'chin', skin: K.skin[2], cls: 'kid' })}
      ${tag(480, 960, 'कमेंट में बताइए', { size: 46, fill: '#F0D27A', cls: 'tag cmt' })}<g class="sub"><rect x="900" y="910" width="340" height="96" rx="18" fill="#E02020" stroke="#1E1612" stroke-width="5"/>${txt(1070, 974, 'SUBSCRIBE', { size: 46, color: '#FFF' })}</g>` };
  },
};

export function sfx(clips) {
  const by = Object.fromEntries(clips.filter((c) => c.kind === 'scene').map((c) => [c.id, c]));
  const total = clips.at(-1).start + clips.at(-1).dur;
  const at = (id, w, off = 0) => by[id].start + (by[id].sc.words.find((x) => x.w.includes(w))?.s ?? 0) + off;
  const amb = (id, file, vol) => ({ id: `amb_${id}`, file, start: by[id].start, dur: by[id].dur, vol, fadeIn: 0.8, fadeOut: 1 });
  return [
    { id: 'm_bed', file: 'music.wav', start: 0, dur: Math.min(900, total), vol: 0.14, fadeIn: 2, fadeOut: 5 },
    amb('s01', 'wind.wav', 0.25), { id: 'rs1', file: 'rush.wav', start: at('s01', 'आग', -0.4), dur: 4, vol: 0.4 }, { id: 'bm1', file: 'boom.wav', start: at('s01', 'धमाका'), dur: 3, vol: 0.7 }, { id: 'th1', file: 'thunder.wav', start: at('s01', 'धमाका', 0.3), dur: 5, vol: 0.5 },
    { id: 'wh2', file: 'whoosh.wav', start: by.s02.start + 0.3, dur: 1.4, vol: 0.4 }, { id: 'st3', file: 'sting.wav', start: at('s03', 'गड्ढा'), dur: 3, vol: 0.4 },
    amb('s04', 'wind.wav', 0.2), { id: 'bm5', file: 'boom.wav', start: at('s05', 'फट'), dur: 3, vol: 0.5 }, { id: 'bm6', file: 'boom.wav', start: at('s06', 'धक्का'), dur: 3, vol: 0.55 },
    { id: 'th7', file: 'thunder.wav', start: by.s07.start + 0.5, dur: 5, vol: 0.4 }, { id: 'hb8', file: 'heartbeat.wav', start: at('s08', 'रातों'), dur: 5, vol: 0.3, fadeOut: 1 },
    amb('s09', 'wind.wav', 0.3), amb('s10', 'wind.wav', 0.15), { id: 'st11', file: 'sting.wav', start: at('s11', 'टेलीफ़ोन'), dur: 3, vol: 0.35 },
    { id: 'bm12', file: 'boom.wav', start: at('s12', 'नहीं'), dur: 3, vol: 0.4 }, { id: 'rs13', file: 'rush.wav', start: at('s13', 'वायुमंडल', -0.6), dur: 3, vol: 0.35 },
    { id: 'bm14', file: 'boom.wav', start: at('s14', 'फट'), dur: 3, vol: 0.6 }, { id: 'sh15', file: 'shimmer.wav', start: at('s15', 'भाप'), dur: 3, vol: 0.35 },
    { id: 'sh16', file: 'shimmer.wav', start: at('s16', 'कण'), dur: 3, vol: 0.3 }, { id: 'hb17', file: 'heartbeat.wav', start: by.s17.start + 1, dur: 6, vol: 0.3, fadeOut: 1 },
    { id: 'cl18', file: 'clink.wav', start: at('s18', 'सबूत'), dur: 2, vol: 0.35 }, { id: 'rs20', file: 'rush.wav', start: at('s20', 'फटा', -2), dur: 3, vol: 0.4 }, { id: 'bm20', file: 'boom.wav', start: at('s20', 'फटा'), dur: 3, vol: 0.6 },
    { id: 'bm21', file: 'boom.wav', start: at('s21', 'टक्कर'), dur: 3, vol: 0.4 }, { id: 'bl22', file: 'bell.wav', start: at('s22', 'अंतरराष्ट्रीय'), dur: 5, vol: 0.3 },
    amb('s23', 'wind.wav', 0.2), { id: 'bl23', file: 'bell.wav', start: by.s23.start + 0.5, dur: 6, vol: 0.3 },
  ];
}

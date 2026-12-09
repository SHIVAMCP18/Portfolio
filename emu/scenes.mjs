// द ग्रेट ईमू वॉर 1932. Comic style (lib/toon.mjs + lib/outback.mjs).
import * as L from '../lib/inkamber.mjs';
import * as T from '../lib/toon.mjs';
import * as O from '../lib/outback.mjs';
import { fonts, css as baseCss, HF, HT, tag, big, txt, C, B } from '../lib/hindi-film.mjs';
const { g } = L;
const K = T.T;
export { fonts };
export const title = 'द ग्रेट ईमू वॉर — जब सेना पक्षियों से हार गई';
export const css = baseCss;
export const defs = () => `<svg width="0" height="0" style="position:absolute"><defs>${T.toonDefs()}${O.obDefs()}</defs></svg>`;

export const chapters = { s04: [1, 'खेत और ईमू'], s09: [2, 'मशीन गन बनाम ईमू'], s18: [3, 'दूसरी कोशिश'] };
export const chapterSvg = (n, t) => `${T.sky('dusk', { seed: n + 3, horizon: 720 })}${O.ground(780, { seed: n })}${O.flock(100, 1800, 800, 7, 0.32, { seed: n + 2 })}${L.label(960, 400, `अध्याय ${n}`, { font: HT, weight: 700, size: 52, color: '#F0D27A', cls: 'chap-num' })}<line class="chap-rule" x1="660" y1="440" x2="1260" y2="440" stroke="#F0D27A" stroke-width="4"/>${L.label(960, 570, t, { font: HF, weight: 800, size: 116, color: '#FFFFFF', cls: 'chap-title', extra: 'paint-order="stroke" stroke="#0A101C" stroke-width="12"' })}`;

// ---------- helpers ----------
const OUT = 'paint-order="stroke" stroke="#0A101C" stroke-width="8"';
function blink(A, sel, times) { for (const t of times) { A.tween(`${sel} .eyes`, t, 0.07, { scaleY: 1, ...C }, { scaleY: 0.1, ...C }, 'none'); A.tween(`${sel} .eyes`, t + 0.07, 0.09, { scaleY: 0.1, ...C }, { scaleY: 1, ...C }, 'none'); } }
const rise = (A, sel, t, d = 0.8) => A.tween(sel, t, d, { opacity: 0, y: 80 }, { opacity: 1, y: 0 }, 'back.out(1.4)');
const shake = (A, t, n = 12, amp = 12) => A.tween('.cam', t, 0.05, { x: 0 }, { x: amp }, 'none', { repeat: n, yoyo: true });
const card = (x, y, w, h, inner, label, cls) => g(cls, `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="20" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/>${inner}${txt(x, y + h / 2 - 34, label, { size: 40, color: '#1E1612', font: HF })}`);
const run = (A, t, sel = '.emu') => { A.loop(`${sel} .lg1`, { rotation: -25, transformOrigin: '50% 0%' }, { rotation: 25, transformOrigin: '50% 0%' }, 0.18, t); A.loop(`${sel} .lg2`, { rotation: 25, transformOrigin: '50% 0%' }, { rotation: -25, transformOrigin: '50% 0%' }, 0.18, t); };
const peck = (A, t, sel = '.emu') => A.loop(sel, { rotation: 0, ...B }, { rotation: 8, ...B }, 0.5, t);
const fire = (A, t, n = 10, sel = '.muzzle') => A.tween(sel, t, 0.06, { opacity: 0, scale: 0.6, ...C }, { opacity: 1, scale: 1.1, ...C }, 'none', { repeat: n * 2, yoyo: true });
const soldier = (x, y, s, o = {}) => T.guy(x, y, s, { outfit: 'khaki', hair: 'cap', capColor: '#6A6A3A', skin: K.skin[o.sk ?? 0], hairColor: K.hair[1], mustache: o.mus, face: o.face || 'proud', pose: o.pose || 'down', dir: o.dir || 1, cls: o.cls || 'sol' });
const meredith = (x, y, s, o = {}) => soldier(x, y, s, { mus: true, sk: 0, face: o.face || 'proud', pose: o.pose || 'point', dir: o.dir, cls: o.cls || 'mer' });
const farmer = (x, y, s, o = {}) => T.guy(x, y, s, { outfit: 'sweater', hair: 'cap', capColor: '#8A6A3A', beard: o.beard, skin: K.skin[o.sk ?? 4], hairColor: K.hair[2], face: o.face || 'worried', pose: o.pose || 'down', dir: o.dir || 1, cls: o.cls || 'far' });
const day = (o = {}) => O.sky(o);

export const scenes = {
  s01(A) {
    A.pop('.y32', A.cue('उन्नीस'));
    A.tween('.sq', A.cue('सेना'), 1.2, { opacity: 0, x: -300 }, { opacity: 1, x: 0 }, 'power3.out');
    A.pop('.gun', A.cue('मशीन'));
    A.tween('.enemy', A.cue('दुश्मन', 2), 0.8, { opacity: 0, x: 300 }, { opacity: 1, x: 0 }, 'back.out(1.4)');
    A.tween('.birds', A.cue('पक्षी'), 0.9, { opacity: 0, scale: 1.8, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    peck(A, A.cue('दुश्मन', 2), '.enemy .emu');
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.06, x: 0 }, 'sine.inOut');
    return { svg: `${day()}${O.ground(760)}<g class="sq">${soldier(260, 1060, 0.78, { face: 'proud', pose: 'salute' })}${O.lewisGun(560, 1000, 0.9, { cls: 'gun' })}</g>
      <g class="enemy">${O.emu(1420, 1040, 0.9, { flip: true, angry: true })}${O.emu(1680, 1000, 0.7, { flip: true })}</g>
      ${tag(420, 110, '1932 · ऑस्ट्रेलिया', { size: 46, fill: '#FFF', cls: 'tag y32' })}${big(1300, 320, 'दुश्मन: पक्षी!', { size: 110, color: '#F0D27A', cls: 'birds' })}` };
  },

  s02(A) {
    A.tween('.flock', 0.3, 1.4, { opacity: 0, x: 300 }, { opacity: 1, x: 0 }, 'power2.out');
    run(A, 0.3);
    A.tween('.flock', 0.3, A.dur, { x: 0 }, { x: -300 }, 'none');
    A.pop('.n20k', A.cue('बीस'));
    A.pop('.fast', A.cue('तेज़'));
    A.pop('.nofly', A.cue('उड़'));
    return { svg: `${day({ sunX: 300 })}${O.ground(720)}${O.flock(200, 2200, 740, 16, 0.4, { seed: 4, flip: true, spread: 300 })}
      ${big(960, 260, '~20,000 ईमू', { size: 120, color: '#F0D27A', cls: 'n20k' })}${tag(560, 430, 'तेज़ दौड़ते हैं', { size: 44, fill: '#FFF', cls: 'tag fast' })}${tag(1360, 430, 'उड़ नहीं सकते', { size: 44, fill: '#FFF', cls: 'tag nofly' })}` };
  },

  s03(A) {
    A.pop('.who', A.cue('किसने'));
    A.tween('.ttl', A.cue('वॉर'), 0.9, { opacity: 0, scale: 1.8, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    A.pop('.vs', A.cue('अजीब'));
    peck(A, 0.3);
    return { svg: `${T.sky('dusk', { seed: 3, horizon: 720 })}${O.ground(760)}${soldier(300, 1060, 0.8, { face: 'angry', pose: 'hips' })}${O.emu(1600, 1060, 0.9, { flip: true, angry: true, leader: true })}
      ${big(960, 640, 'VS', { size: 140, color: '#C2263A', cls: 'vs', font: 'Oswald' })}${tag(960, 140, 'जीता कौन?', { size: 50, fill: '#FFF', cls: 'tag who' })}
      ${big(960, 360, 'द ग्रेट ईमू वॉर', { size: 120, color: '#F0D27A', cls: 'ttl' })}` };
  },

  s04(A) {
    A.pop('.ww1', A.cue('विश्व'));
    A.tween('.vets', A.cue('लौटे'), 1, { opacity: 0, x: -300 }, { opacity: 1, x: 0 }, 'power3.out');
    A.tween('.aus', A.cue('पश्चिमी'), 0.9, { opacity: 0, scale: 0.6, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.4)');
    A.loop('.campion', { scale: 1, ...C }, { scale: 1.6, ...C }, 0.6, A.cue('पश्चिमी') + 0.8);
    A.pop('.land', A.cue('ज़मीन'));
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#E8DCC0"/>${O.ausMap(1340, 520, 1.2)}${tag(1100, 900, 'पश्चिमी ऑस्ट्रेलिया', { size: 44, fill: '#C2263A', color: '#FFF', cls: 'tag land' })}
      <g class="vets">${soldier(260, 1080, 0.72, { face: 'smile', pose: 'down' })}${soldier(440, 1080, 0.72, { face: 'happy', pose: 'wave', sk: 4 })}</g>
      ${tag(420, 140, 'पहला विश्व युद्ध (1914–18) के बाद', { size: 42, fill: '#FFF', cls: 'tag ww1' })}` };
  },

  s05(A) {
    A.pop('.dry', A.cue('सूखी'));
    rise(A, '.far', A.cue('पूर्व'));
    A.tween('.wheat .wst', A.cue('गेहूँ'), 1.4, { scaleY: 0, ...B }, { scaleY: 1, ...B }, 'back.out(1.4)', { stagger: 0.01 });
    blink(A, '.far', [A.cue('पूर्व') + 1.5]);
    return { svg: `${day({ sunX: 1700 })}${O.ground(700, { seed: 6 })}${O.wheat(760, { seed: 2, x0: 700 })}
      ${farmer(360, 1080, 0.82, { face: 'proud', pose: 'hips' })}
      ${tag(560, 140, 'सूखी, दूर-दराज़ ज़मीन', { size: 46, fill: '#FFF', cls: 'tag dry' })}${tag(1340, 300, 'गेहूँ की खेती', { size: 46, fill: '#F0D27A' })}` };
  },

  s06(A) {
    A.pop('.dep', A.cue('महामंदी'));
    A.pop('.promise', A.cue('मदद'));
    A.pop('.nope', A.cue('नहीं'));
    A.draw('.price', A.cue('दाम'), 1.6);
    rise(A, '.far', A.cue('उनतीस'));
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#E8DCC0"/>${farmer(300, 1080, 0.8, { face: 'sad', pose: 'head' })}
      <g><path d="M900 300V840H1760" stroke="#1E1612" stroke-width="6" fill="none"/><path class="price" d="M920 360L1100 420L1250 560L1400 640L1560 760L1720 800" stroke="#C2263A" stroke-width="12" fill="none"/>${txt(1330, 900, 'गेहूँ का दाम', { size: 44, color: '#1E1612', font: HF })}</g>
      ${tag(560, 140, '1929 · महामंदी', { size: 46, fill: '#FFF', cls: 'tag dep' })}${T.bubble(640, 360, '"हम मदद करेंगे"', { w: 420, size: 40 }, 'promise')}${T.verdict(640, 560, 'मदद नहीं आई', '#C2263A', 'nope', 64)}` };
  },

  s07(A) {
    A.tween('.flock', A.cue('आए'), 6, { x: -900 }, { x: 0 }, 'power1.out');
    run(A, A.cue('आए'));
    A.pop('.arrow', A.cue('तट'));
    A.pop('.wtr', A.cue('पानी'));
    return { svg: `${day()}${O.ground(720)}${O.wheat(780, { seed: 7, x0: 1100 })}<rect x="1180" y="820" width="220" height="70" rx="30" fill="#5A9AC8" stroke="#1E1612" stroke-width="4"/>
      ${O.flock(-300, 800, 760, 10, 0.42, { seed: 5, flip: false, spread: 260 })}
      ${tag(480, 130, 'अंदरूनी इलाके → तट', { size: 46, fill: '#FFF', cls: 'tag arrow' })}${tag(1400, 130, 'पानी + गेहूँ!', { size: 46, fill: '#F0D27A', cls: 'tag wtr' })}` };
  },

  s08(A) {
    peck(A, 0.3);
    A.tween('.ok .wst', A.cue('खा'), 2, { opacity: 1 }, { opacity: 0 }, 'none', { stagger: 0.02 });
        A.tween('.rabbit', A.cue('खरगोश'), 1.4, { opacity: 0, x: -400 }, { opacity: 1, x: 0 }, 'power2.out');
    A.pop('.l1', A.cue('खा')); A.pop('.l2', A.cue('रौंद')); A.pop('.l3', A.cue('बाड़ें'));
    shake(A, A.cue('टूट'), 6, 6);
    return { svg: `${day({ sunX: 300 })}${O.ground(700)}<g class="ok">${O.wheat(760, { seed: 8 })}</g>${O.wheat(760, { seed: 8, damaged: true, cls: 'wheat bad' })}${O.fence(1000, { broken: true })}
      ${O.flock(100, 1700, 800, 9, 0.46, { seed: 6, spread: 200 })}${O.rabbit(980, 1060, 0.9)}
      ${tag(380, 140, 'फ़सलें खाईं', { size: 44, fill: '#C2263A', color: '#FFF', cls: 'tag l1' })}${tag(960, 140, 'रौंद दीं', { size: 44, fill: '#C2263A', color: '#FFF', cls: 'tag l2' })}${tag(1540, 140, 'बाड़ें तोड़ीं', { size: 44, fill: '#C2263A', color: '#FFF', cls: 'tag l3' })}` };
  },

  s09(A) {
    rise(A, '.far', A.cue('किसान'));
    rise(A, '.min', A.cue('जॉर्ज'));
    A.pop('.nm', A.cue('जॉर्ज'));
    A.pop('.ask', A.cue('दो'));
    blink(A, '.min', [A.cue('जॉर्ज') + 1.5]);
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#D8CDB8"/><rect x="-200" y="860" width="2320" height="700" fill="#7A5A3A"/><rect x="1100" y="760" width="600" height="100" fill="#6A4A2A" stroke="#1E1612" stroke-width="5"/>
      ${farmer(320, 1080, 0.8, { face: 'angry', pose: 'point', beard: true })}${farmer(520, 1080, 0.76, { face: 'talk', pose: 'hips', sk: 0 })}
      ${T.guy(1420, 1080, 0.84, { outfit: 'suit', hair: 'bald', mustache: true, face: 'think', pose: 'chin', skin: K.skin[0], hairColor: K.hair[3], dir: -1, cls: 'min' })}
      ${tag(1420, 300, 'रक्षा मंत्री सर जॉर्ज पीयर्स', { size: 40, fill: '#F0D27A', cls: 'tag nm' })}${T.bubble(560, 340, '"हमें मशीन गन दो!"', { w: 460, size: 42 }, 'ask')}` };
  },

  s10(A) {
    rise(A, '.mer', A.cue('मेरेडिथ'));
    A.pop('.nm', A.cue('मेरेडिथ'));
    A.tween('.kit .it', A.cue('दो'), 0.6, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, 'back.out(1.6)', { stagger: 0.5 });
    A.pop('.cam1', A.cue('कैमरामैन'));
    return { svg: `${day()}${O.ground(760)}${meredith(300, 1080, 0.86, { pose: 'salute' })}
      ${tag(300, 300, 'मेजर मेरेडिथ', { size: 46, fill: '#F0D27A', cls: 'tag nm' })}
      <g class="kit"><g class="it">${soldier(640, 1060, 0.62)}${soldier(780, 1060, 0.62, { sk: 4 })}${txt(710, 520, '2 सैनिक', { size: 40, color: '#1E1612', font: HF })}</g>
      <g class="it">${O.lewisGun(1040, 960, 0.7)}${O.lewisGun(1060, 1040, 0.7)}${txt(1080, 700, '2 लुईस गन', { size: 40, color: '#1E1612', font: HF })}</g>
      <g class="it">${[0, 1, 2, 3, 4].map((i) => O.bullet(1380 + i * 40, 900, 1.2, 'b')).join('')}${txt(1460, 980, '10,000 गोलियाँ', { size: 40, color: '#1E1612', font: HF })}</g></g>
      <g class="cam1">${T.guy(1720, 1080, 0.62, { outfit: 'suit', hair: 'cap', face: 'happy', pose: 'hold', skin: K.skin[0], dir: -1, cls: 'cm' })}<rect x="1600" y="640" width="100" height="70" fill="#2A2A2A" stroke="#1E1612" stroke-width="4"/><circle cx="1610" cy="620" r="28" fill="#2A2A2A"/><circle cx="1680" cy="620" r="28" fill="#2A2A2A"/></g>` };
  },

  s11(A) {
    A.pop('.date', A.cue('नवंबर'));
    A.pop('.n50', A.cue('पचास'));
    A.pop('.range', A.cue('रेंज'));
    fire(A, A.cue('गोली'), 6);
    A.tween('.flock .e0', A.cue('गोली') + 0.3, 1.6, { x: 0 }, { x: -500 }, 'power2.out');
    A.tween('.flock .e1', A.cue('गोली') + 0.3, 1.6, { x: 0 }, { x: 600 }, 'power2.out');
    A.tween('.flock .e2', A.cue('गोली') + 0.3, 1.6, { x: 0 }, { x: -250 }, 'power2.out');
    A.tween('.flock .e3', A.cue('गोली') + 0.3, 1.6, { x: 0 }, { x: 800 }, 'power2.out');
    run(A, A.cue('गोली'));
    return { svg: `${day({ sunX: 300 })}${O.ground(740)}${O.lewisGun(320, 1000, 0.9)}${soldier(160, 1080, 0.72, { face: 'angry', pose: 'hold' })}
      ${O.flock(1100, 1700, 780, 8, 0.36, { seed: 11, spread: 120 })}<path class="range" d="M560 860H1020" stroke="#C2263A" stroke-width="6" stroke-dasharray="20 12"/>
      ${tag(480, 130, '2 नवंबर 1932', { size: 46, fill: '#FFF', cls: 'tag date' })}${tag(1400, 130, '~50 ईमू', { size: 46, fill: '#F0D27A', cls: 'tag n50' })}${tag(790, 800, 'रेंज से बाहर', { size: 36, fill: '#FFF', cls: 'tag range' })}` };
  },

  s12(A) {
    A.pop('.date', A.cue('चार'));
    A.pop('.dam', A.cue('बाँध'));
    A.tween('.flock', A.cue('हज़ार'), 5, { x: 900 }, { x: 0 }, 'power1.out');
    run(A, A.cue('हज़ार'));
    A.pop('.n1000', A.cue('हज़ार'));
    fire(A, A.cue('गोली'), 6);
    shake(A, A.cue('गोली'), 10, 8);
    return { svg: `${day()}${O.ground(740)}<ellipse cx="760" cy="840" rx="260" ry="50" fill="#5A9AC8" stroke="#1E1612" stroke-width="5" class="dam"/>
      ${O.lewisGun(260, 1020, 0.9)}${soldier(120, 1080, 0.72, { face: 'angry', pose: 'hold' })}
      ${O.flock(800, 1900, 760, 18, 0.36, { seed: 12, flip: true, spread: 260 })}
      ${tag(420, 130, '4 नवंबर · घात', { size: 46, fill: '#FFF', cls: 'tag date' })}${big(1300, 300, '1,000+ ईमू', { size: 110, color: '#F0D27A', cls: 'n1000' })}` };
  },

  s13(A) {
    A.pop('.n12', A.cue('बारह'));
    A.tween('.jam', A.cue('जाम'), 0.6, { opacity: 0, scale: 1.8, rotation: -10, ...C }, { opacity: 1, scale: 1, rotation: -6, ...C }, 'back.out(1.6)');
    A.tween('.gunj', A.cue('जाम'), 0.05, { x: 0 }, { x: 8 }, 'none', { repeat: 10, yoyo: true });
    A.tween('.smk', A.cue('जाम'), 1.6, { opacity: 0, y: 0 }, { opacity: 0.8, y: -80 }, 'power1.out');
    A.tween('.flock', A.cue('भाग'), 2.4, { x: 0 }, { x: 1400 }, 'power2.in');
    run(A, A.cue('भाग'));
    rise(A, '.sol', 0.3);
    return { svg: `${day({ sunX: 300 })}${O.ground(740)}<g class="gunj">${O.lewisGun(460, 1020, 1.1)}</g><g class="smk"><circle cx="740" cy="820" r="50" fill="#AAA"/><circle cx="790" cy="770" r="40" fill="#BBB"/></g>
      ${soldier(240, 1080, 0.78, { face: 'shock', pose: 'cheeks' })}${O.flock(900, 1800, 780, 10, 0.4, { seed: 13, spread: 200 })}
      ${big(1300, 300, 'सिर्फ़ 12', { size: 110, color: '#F0D27A', cls: 'n12' })}${T.verdict(560, 420, 'गन जाम!', '#C2263A', 'jam', 96)}` };
  },

  s14(A) {
    A.tween('.truck', A.cue('ट्रक'), 6, { x: -600 }, { x: 300 }, 'none');
    A.loop('.truck .wh', { rotation: 0, ...C }, { rotation: 360, ...C }, 0.4, A.cue('ट्रक'));
    A.loop('.truck', { y: 0 }, { y: -14 }, 0.15, A.cue('ऊबड़'));
    A.tween('.flock', A.cue('तेज़'), 6, { x: 0 }, { x: 1200 }, 'none');
    run(A, A.cue('तेज़'));
    A.pop('.f1', A.cue('तेज़'));
    A.pop('.f2', A.cue('ऊबड़'));
    return { svg: `${day()}${O.ground(740)}${O.flock(1000, 1600, 820, 6, 0.4, { seed: 14, spread: 120 })}${O.truck(300, 1060, 1.1, { gun: true })}${O.dust(-40, 1000, 400)}
      ${tag(560, 140, 'ईमू ट्रक से तेज़!', { size: 48, fill: '#F0D27A', cls: 'tag f1' })}${tag(1360, 140, 'ऊबड़-खाबड़ रास्ता', { size: 48, fill: '#FFF', cls: 'tag f2' })}` };
  },

  s15(A) {
    A.tween('.ld', A.cue('नेता'), 1, { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, 'back.out(1.4)');
    A.pop('.six', A.cue('छह'));
    A.loop('.ld .emu', { rotation: -4, ...B }, { rotation: 4, ...B }, 0.8, A.cue('पहरा'));
    A.pop('.warn', A.cue('सावधान'));
    peck(A, 0.3, '.flock .emu');
    return { svg: `${day({ sunX: 300 })}${O.ground(760)}${O.flock(1100, 1900, 860, 7, 0.34, { seed: 15, spread: 120 })}
      <g class="ld">${O.emu(760, 1060, 1.3, { flip: false, leader: true })}</g><path class="six" d="M520 1060V430M500 430h40M500 1060h40" stroke="#C2263A" stroke-width="6"/>${tag(400, 740, '~6 फ़ुट', { size: 44, fill: '#FFF', cls: 'tag six' })}
      ${tag(760, 140, 'झुंड का नेता', { size: 50, fill: '#F0D27A' })}${T.bubble(1300, 360, '"ख़तरा!"', { w: 260, size: 46 }, 'warn')}` };
  },

  s16(A) {
    A.pop('.b2500', A.cue('ढाई'));
    A.pop('.kills', A.cue('पचास'));
    A.tween('.paper', A.cue('अख़बारों'), 0.8, { opacity: 0, rotation: -30, scale: 0.5, ...C }, { opacity: 1, rotation: -4, scale: 1, ...C }, 'back.out(1.4)');
    A.pop('.back', A.cue('वापस'));
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#E8DCC0"/>
      <g class="b2500">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => O.bullet(220 + i * 46, 420, 1.3, 'b')).join('')}${txt(380, 540, '2,500 गोलियाँ', { size: 50, color: '#1E1612', font: HF })}</g>
      <g class="kills">${big(380, 760, '~50 – कुछ सौ', { size: 70, color: '#C2263A' })}${txt(380, 830, 'ईमू मरे', { size: 44, color: '#1E1612', font: HF })}</g>
      ${O.newspaper(1300, 480, 'EMUS WIN ROUND ONE', 1.3)}${T.verdict(1300, 900, '8 नवंबर: सेना वापस', '#C2263A', 'back', 70)}` };
  },

  s17(A) {
    rise(A, '.mer', A.cue('मेरेडिथ'));
    A.tween('.quote', A.cue('अगर'), 0.9, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, 'power2.out');
    A.tween('.tank', A.cue('टैंकों'), 0.8, { opacity: 0, scale: 1.6, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    blink(A, '.mer', [A.cue('मेरेडिथ') + 2, A.cue('टैंकों') + 1]);
    return { svg: `${T.sky('dusk', { seed: 17, horizon: 720 })}${O.ground(780)}${meredith(320, 1080, 0.88, { face: 'shock', pose: 'shrug' })}${O.emu(1560, 1060, 1, { flip: true, leader: true })}
      <g class="quote"><rect x="620" y="200" width="1100" height="300" rx="24" fill="#F7F1E3" stroke="#1E1612" stroke-width="6"/>${txt(1170, 290, '"इन पक्षियों जितनी गोलियाँ झेलने वाली सेना हो,', { size: 38, color: '#1E1612', font: HF })}${txt(1170, 350, 'तो हम दुनिया की किसी भी सेना से लड़ सकते हैं"', { size: 38, color: '#1E1612', font: HF })}${txt(1170, 440, '— मेजर मेरेडिथ', { size: 34, color: '#6A5A4A', font: HF })}</g>
      ${big(1100, 680, 'ईमू = टैंक?', { size: 100, color: '#F0D27A', cls: 'tank' })}` };
  },

  s18(A) {
    A.tween('.flock', 0.3, 4, { x: 900 }, { x: 0 }, 'power1.out');
    run(A, 0.3);
    rise(A, '.far', A.cue('गुहार'));
    A.pop('.date', A.cue('तेरह'));
    A.tween('.sq', A.cue('मैदान'), 1, { opacity: 0, x: -300 }, { opacity: 1, x: 0 }, 'power3.out');
    return { svg: `${day()}${O.ground(740)}${O.wheat(780, { seed: 18, damaged: true })}${O.flock(900, 1900, 800, 9, 0.4, { seed: 18, flip: true, spread: 200 })}
      ${farmer(560, 1080, 0.76, { face: 'angry', pose: 'point2', beard: true })}<g class="sq">${soldier(180, 1080, 0.76)}${O.lewisGun(340, 1020, 0.7)}</g>
      ${tag(960, 140, '13 नवंबर · दूसरा राउंड', { size: 48, fill: '#F0D27A', cls: 'tag date' })}` };
  },

  s19(A) {
    A.pop('.dec', A.cue('दिसंबर'));
    A.tween('.n1', A.cue('हज़ार'), 0.8, { opacity: 0, x: -100 }, { opacity: 1, x: 0 }, 'power2.out');
    A.tween('.n2', A.cue('छियासी'), 0.8, { opacity: 0, x: 100 }, { opacity: 1, x: 0 }, 'power2.out');
    A.tween('.eq', A.cue('दस', 2), 0.9, { opacity: 0, scale: 1.6, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#E8DCC0"/>${tag(960, 120, '10 दिसंबर · मेजर की रिपोर्ट', { size: 46, fill: '#FFF', cls: 'tag dec' })}
      <g class="n1">${big(520, 420, '9,860', { size: 150, color: '#1E1612', font: 'Oswald' })}${txt(520, 500, 'गोलियाँ', { size: 48, color: '#1E1612', font: HF })}</g>
      <g class="n2">${big(1400, 420, '986', { size: 150, color: '#C2263A', font: 'Oswald' })}${txt(1400, 500, 'ईमू', { size: 48, color: '#1E1612', font: HF })}</g>
      <g class="eq">${big(960, 760, '= हर ईमू पर 10 गोलियाँ', { size: 84, color: '#F0D27A' })}</g>` };
  },

  s20(A) {
    A.tween('.big', A.cue('बीस'), 1, { opacity: 0 }, { opacity: 1 }, 'none');
    A.tween('.small', A.cue('छोटी'), 0.6, { scale: 1.4, ...C }, { scale: 1, ...C }, 'power2.out');
    A.pop('.loss', A.cue('नुक़सान'));
    A.tween('.no', A.cue('मना'), 0.8, { opacity: 0, scale: 1.6, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    const dots = (n, x0, y0, cols, c, r) => Array.from({ length: n }, (_, i) => `<circle cx="${x0 + (i % cols) * (r * 2.6)}" cy="${y0 + Math.floor(i / cols) * (r * 2.6)}" r="${r}" fill="${c}"/>`).join('');
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#E8DCC0"/>
      <g class="big">${dots(200, 900, 260, 20, '#6A5442', 12)}${txt(1280, 860, '20,000 ईमू (हर बिंदु = 100)', { size: 40, color: '#1E1612', font: HF })}</g>
      <g class="small">${dots(10, 300, 420, 5, '#C2263A', 12)}${txt(360, 560, '986 मारे गए', { size: 42, color: '#C2263A', font: HF })}</g>
      ${tag(480, 760, 'फ़सलों का नुक़सान जारी', { size: 42, fill: '#FFF', cls: 'tag loss' })}${T.verdict(480, 920, 'सरकार: अब सेना नहीं', '#C2263A', 'no', 60)}` };
  },

  s21(A) {
    A.tween('.coin', A.cue('इनाम'), 0.7, { opacity: 0, y: -100 }, { opacity: 1, y: 0 }, 'bounce.out');
    A.tween('.fence rect', A.cue('बाड़ें'), 1.2, { scaleY: 0, ...B }, { scaleY: 1, ...B }, 'back.out(1.4)', { stagger: 0.05 });
    A.tween('.fence path', A.cue('बाड़ें') + 0.8, 1, { opacity: 0 }, { opacity: 1 }, 'none');
    A.pop('.f1', A.cue('इनाम')); A.pop('.f2', A.cue('बाड़ें'));
    peck(A, 0.3);
    return { svg: `${day({ sunX: 1700 })}${O.ground(740)}${O.wheat(800, { seed: 21, x1: 1000 })}${O.fence(1000)}${O.flock(1200, 1900, 860, 5, 0.36, { seed: 21, spread: 100 })}
      <g class="coin"><circle cx="400" cy="420" r="80" fill="#E2B04A" stroke="#1E1612" stroke-width="6"/>${txt(400, 440, '£', { size: 80, color: '#1E1612', font: 'Oswald', weight: 700 })}</g>
      ${tag(400, 580, 'हर ईमू पर इनाम', { size: 44, fill: '#F0D27A', cls: 'tag f1' })}${tag(1400, 600, 'लंबी बाड़ें', { size: 44, fill: '#FFF', cls: 'tag f2' })}` };
  },

  s22(A) {
    A.tween('.phone', A.cue('इंटरनेट'), 0.8, { opacity: 0, y: 100 }, { opacity: 1, y: 0 }, 'back.out(1.4)');
    A.tween('.likes .lk', A.cue('मशहूर'), 0.5, { opacity: 0, y: 40 }, { opacity: 1, y: -60 }, 'power2.out', { stagger: 0.25 });
    A.tween('.win', A.cue('जीता'), 0.8, { opacity: 0, scale: 0.4, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.8)');
    A.loop('.winner .emu', { y: 0 }, { y: -20 }, 0.4, A.cue('जीता'));
    return { svg: `${day()}${O.ground(780)}<g class="phone"><rect x="200" y="260" width="380" height="680" rx="40" fill="#1E1E28" stroke="#1E1612" stroke-width="6"/><rect x="226" y="310" width="328" height="560" fill="#F2ECDC"/><text x="390" y="420" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="44" fill="#1E1612">#EmuWar</text>${O.emu(390, 820, 0.6, { flip: true })}</g>
      <g class="likes">${[0, 1, 2, 3].map((i) => `<g class="lk"><path d="M${640 + i * 70} ${700 - i * 60}c-20 -30 -60 -10 -40 20l40 40l40 -40c20 -30 -20 -50 -40 -20z" fill="#E02020"/></g>`).join('')}</g>
      <g class="winner">${O.emu(1460, 1060, 1, { flip: true, leader: true })}${O.medal(1560, 640, 1, 'mdl')}</g>
      ${T.verdict(1300, 260, 'पक्षियों की जीत?', '#2FA35A', 'win', 84)}` };
  },

  s23(A) {
    peck(A, 0.3);
    A.pop('.l1', A.cue('ताक़त')); A.pop('.xm', A.cue('ताक़त') + 0.3);
    A.pop('.l2', A.cue('समझदारी'));
    A.pop('.cmt', A.cue('कमेंट'));
    rise(A, '.kid', A.cue('आपको'));
    A.tween('.sub', A.cue('कमेंट') + 0.8, 0.6, { scale: 0, ...C }, { scale: 1, ...C }, 'back.out(2)');
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.06, x: 0 });
    return { svg: `${T.sky('dusk', { seed: 23, horizon: 720 })}${O.ground(780)}${O.flock(100, 1300, 820, 6, 0.36, { seed: 23, spread: 80 })}
      ${tag(640, 200, 'हर बार ताक़त नहीं', { size: 48, fill: '#FFF', cls: 'tag l1' })}<path class="xm" d="M450 200h380" stroke="#C2263A" stroke-width="10"/>${tag(1280, 320, 'समझदारी ✓', { size: 50, fill: '#F0D27A', cls: 'tag l2' })}
      ${T.guy(1640, 1080, 0.8, { outfit: 'tourist', hair: 'short', face: 'think', pose: 'chin', skin: K.skin[2], cls: 'kid' })}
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
    { id: 'st1', file: 'sting.wav', start: at('s01', 'पक्षी'), dur: 3, vol: 0.4 }, { id: 'rs2', file: 'rush.wav', start: by.s02.start + 0.3, dur: 3, vol: 0.3 },
    { id: 'wh3', file: 'whoosh.wav', start: at('s03', 'वॉर'), dur: 1.4, vol: 0.4 }, amb('s05', 'wind.wav', 0.2), { id: 'cl6', file: 'clink.wav', start: at('s06', 'नहीं'), dur: 2, vol: 0.35 },
    { id: 'rs7', file: 'rush.wav', start: at('s07', 'आए'), dur: 3, vol: 0.3 }, { id: 'st9', file: 'sting.wav', start: at('s09', 'दो'), dur: 3, vol: 0.35 },
    { id: 'gn11', file: 'guns.wav', start: at('s11', 'गोली'), dur: 1.6, vol: 0.5 }, { id: 'gn12', file: 'guns.wav', start: at('s12', 'गोली'), dur: 1.6, vol: 0.55 },
    { id: 'cl13', file: 'clink.wav', start: at('s13', 'जाम'), dur: 2, vol: 0.5 }, { id: 'rs13', file: 'rush.wav', start: at('s13', 'भाग'), dur: 3, vol: 0.3 },
    { id: 'en14', file: 'engine.wav', start: at('s14', 'ट्रक'), dur: 6, vol: 0.35, fadeOut: 1 }, { id: 'st16', file: 'sting.wav', start: at('s16', 'वापस'), dur: 3, vol: 0.4 },
    { id: 'hb17', file: 'heartbeat.wav', start: at('s17', 'टैंकों'), dur: 3, vol: 0.3 }, { id: 'gn18', file: 'guns.wav', start: at('s18', 'मैदान'), dur: 1.6, vol: 0.4 },
    { id: 'cl19', file: 'clink.wav', start: at('s19', 'दस', 1), dur: 2, vol: 0.4 }, { id: 'bm20', file: 'boom.wav', start: at('s20', 'मना'), dur: 3, vol: 0.35 },
    { id: 'cl21', file: 'clink.wav', start: at('s21', 'इनाम'), dur: 2, vol: 0.4 }, { id: 'sh22', file: 'shimmer.wav', start: at('s22', 'जीता'), dur: 3, vol: 0.35 },
    amb('s23', 'wind.wav', 0.2), { id: 'bl23', file: 'bell.wav', start: by.s23.start + 0.5, dur: 6, vol: 0.3 },
  ];
}

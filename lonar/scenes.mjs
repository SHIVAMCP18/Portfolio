// लोणार झील — उल्कापिंड से बनी झील. Comic style (lib/toon.mjs + lib/deccan.mjs).
import * as L from '../lib/inkamber.mjs';
import * as M from '../lib/maps.mjs';
import * as T from '../lib/toon.mjs';
import * as D from '../lib/deccan.mjs';
import * as G from '../lib/taiga.mjs';
import * as U from '../lib/luna.mjs';
import * as R from '../lib/thar.mjs';
import { fonts, css as baseCss, HF, HT, tag, big, txt, C, B } from '../lib/hindi-film.mjs';
const { g } = L;
const K = T.T;
export { fonts };
export const title = 'लोणार झील — अंतरिक्ष से आया तोहफ़ा';
export const css = baseCss;
export const defs = () => `<svg width="0" height="0" style="position:absolute"><defs>${T.toonDefs()}${D.dcDefs()}${G.taigaDefs()}${U.lunaDefs()}${R.tharDefs()}</defs></svg>`;

export const chapters = { s04: [1, 'टक्कर'], s10: [2, 'चाँद से रिश्ता'], s14: [3, 'इतिहास और कथा'], s17: [4, 'रंग बदलती झील'] };
export const chapterSvg = (n, t) => `${T.sky('night', { seed: n + 3 })}${D.craterSection(960, 820, 1400, 260, { water: true })}${L.label(960, 400, `अध्याय ${n}`, { font: HT, weight: 700, size: 52, color: '#F0D27A', cls: 'chap-num' })}<line class="chap-rule" x1="660" y1="440" x2="1260" y2="440" stroke="#F0D27A" stroke-width="4"/>${L.label(960, 570, t, { font: HF, weight: 800, size: 116, color: '#FFFFFF', cls: 'chap-title', extra: 'paint-order="stroke" stroke="#0A101C" stroke-width="12"' })}`;

// ---------- helpers ----------
const OUT = 'paint-order="stroke" stroke="#0A101C" stroke-width="8"';
const mc = {}; const mp = (v) => mc[JSON.stringify(v)] ||= M.makeMap(v, { sea: '#2E6E8E', land: '#E8D8A8' });
function blink(A, sel, times) { for (const t of times) { A.tween(`${sel} .eyes`, t, 0.07, { scaleY: 1, ...C }, { scaleY: 0.1, ...C }, 'none'); A.tween(`${sel} .eyes`, t + 0.07, 0.09, { scaleY: 0.1, ...C }, { scaleY: 1, ...C }, 'none'); } }
const rise = (A, sel, t, d = 0.8) => A.tween(sel, t, d, { opacity: 0, y: 80 }, { opacity: 1, y: 0 }, 'back.out(1.4)');
const shake = (A, t, n = 12, amp = 12) => A.tween('.cam', t, 0.05, { x: 0 }, { x: amp }, 'none', { repeat: n, yoyo: true });
const boom = (A, t, sel = '.bflash') => { A.tween(sel, t, 0.25, { opacity: 0, scale: 0.2, ...C }, { opacity: 1, scale: 1, ...C }, 'power2.out'); A.tween(sel, t + 0.6, 2.2, { opacity: 1 }, { opacity: 0 }, 'power1.in'); };
const card = (x, y, w, h, inner, label, cls) => g(cls, `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="20" fill="#F7F1E3" stroke="#1E1612" stroke-width="6" filter="url(#tdrop)"/>${inner}${txt(x, y + h / 2 - 34, label, { size: 40, color: '#1E1612', font: HF })}`);
const geo = (x, y, s, o = {}) => T.guy(x, y, s, { outfit: 'khaki', hair: 'short', glasses: true, skin: K.skin[2], hairColor: K.hair[0], face: o.face || 'talk', pose: o.pose || 'point', dir: o.dir || 1, cls: o.cls || 'geo' });
const plain = (y = 760) => `<rect x="-200" y="${y}" width="2320" height="${1500 - y}" fill="url(#dcsoil)"/><rect x="-200" y="${y}" width="2320" height="18" fill="#5A8A4A"/>`;

export const scenes = {
  s01(A) {
    A.pop('.loc', A.cue('बुलढाणा'));
    A.tween('.ctop', A.cue('गोल'), 1.4, { opacity: 0, scale: 0.6, ...C }, { opacity: 1, scale: 1, ...C }, 'power2.out');
    A.pop('.w', A.cue('पौने'));
    A.pop('.dp', A.cue('गहरा'));
    A.pop('.lk', A.cue('हरी'));
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.1, x: 0 }, 'sine.inOut');
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#7A6A4A"/>${D.craterTop(960, 560, 380)}
      ${tag(420, 110, 'बुलढाणा, महाराष्ट्र', { size: 46, fill: '#FFF', cls: 'tag loc' })}
      <g class="w"><path d="M470 1010H1450" stroke="#F0D27A" stroke-width="6"/>${tag(960, 1010, '~1.8 किमी चौड़ा', { size: 44, fill: '#F0D27A' })}</g>
      ${tag(1640, 300, '~150 मीटर गहरा', { size: 42, fill: '#FFF', cls: 'tag dp' })}${tag(960, 560, 'हरी झील', { size: 44, fill: '#2FA35A', color: '#FFF', cls: 'tag lk' })}` };
  },

  s02(A) {
    A.pop('.nov', A.cue('ज्वालामुखी')); A.pop('.xm', A.cue('ज्वालामुखी') + 0.3);
    A.tween('.astro', A.cue('उल्कापिंड'), 2.4, { x: -900, y: -600 }, { x: 0, y: 0 }, 'power2.in');
    boom(A, A.cue('टकराया'));
    shake(A, A.cue('टकराया'), 14, 12);
    return { svg: `${T.sky('dusk', { seed: 2, horizon: 760 })}${plain(760)}<g class="nov">${D.volcano(360, 760, 0.6)}</g><path class="xm" d="M260 380l200 200M460 380l-200 200" stroke="#C2263A" stroke-width="20" stroke-linecap="round"/>
      ${G.asteroid(1300, 700, 70)}${G.flash(1300, 720, 900)}
      ${tag(1300, 140, 'अंतरिक्ष से उल्कापिंड', { size: 48, fill: '#F0D27A' })}` };
  },

  s03(A) {
    A.tween('.lake', A.cue('रंग'), 2, { fill: 'url(#dclake)' }, { fill: '#D8607E' }, 'none');
    A.tween('.ttl', A.cue('जानेंगे'), 0.9, { opacity: 0, scale: 1.8, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    A.pop('.cc', A.cue('रंग'));
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#6A5A3A"/>${D.craterTop(960, 600, 340)}
      ${tag(1560, 260, 'रंग बदलती झील?', { size: 46, fill: '#FFF', cls: 'tag cc' })}${big(960, 200, 'लोणार झील का रहस्य', { size: 116, color: '#F0D27A', cls: 'ttl' })}` };
  },

  s04(A) {
    A.pop('.y6', A.cue('छह'));
    A.tween('.erupt', A.cue('ज्वालामुखी'), 0.8, { opacity: 0, scale: 0.4, ...B }, { opacity: 1, scale: 1, ...B }, 'power2.out');
    A.tween('.flow', A.cue('लावा'), 2, { scaleY: 0, transformOrigin: '50% 0%' }, { scaleY: 1, transformOrigin: '50% 0%' }, 'power1.out');
    A.tween('.lavasea', A.cue('ढक'), 2, { scaleY: 0, ...B }, { scaleY: 1, ...B }, 'power1.out');
    shake(A, A.cue('ज्वालामुखी'), 10, 8);
    return { svg: `${T.sky('storm', { seed: 4 })}<rect x="-200" y="780" width="2320" height="700" fill="#4A3A32"/>${D.volcano(480, 800, 1, { erupt: true })}${D.volcano(1440, 800, 0.8, { erupt: true, cls: 'volc v2' })}
      <rect class="lavasea" x="-200" y="900" width="2320" height="600" fill="url(#dclava)" opacity="0.85"/>
      ${tag(960, 120, '~6.6 करोड़ साल पहले', { size: 48, fill: '#FFF', cls: 'tag y6' })}` };
  },

  s05(A) {
    A.tween('.layers .ly', A.cue('ठंडा'), 0.8, { scaleY: 0, ...B }, { scaleY: 1, ...B }, 'power2.out', { stagger: 0.3 });
    A.pop('.bs', A.cue('बेसाल्ट'));
    A.pop('.dk', A.cue('दक्कन'));
    rise(A, '.geo', A.cue('बेसाल्ट'));
    return { svg: `${T.sky('day', { seed: 5 })}${D.basaltLayers(560, 1080, 6)}<rect x="-200" y="540" width="2320" height="24" fill="#5A8A4A"/>
      ${geo(1640, 540, 0.62, { face: 'proud', pose: 'point', dir: -1 })}
      ${tag(560, 300, 'बेसाल्ट — काली चट्टान', { size: 48, fill: '#FFF', cls: 'tag bs' })}${tag(1100, 160, 'दक्कन का पठार', { size: 52, fill: '#F0D27A', cls: 'tag dk' })}` };
  },

  s06(A) {
    A.pop('.lk', A.cue('लाखों'));
    A.tween('.astro', A.cue('चट्टान'), 4, { x: -900, y: -500 }, { x: 0, y: 0 }, 'none');
    A.loop('.astro', { rotation: 0, ...C }, { rotation: 360, ...C }, 6, A.cue('चट्टान'));
    A.pop('.wt', A.cue('बीस'));
    return { svg: `${U.blackSky(6, 200, 1080)}${U.earth(1600, 1300, 700)}<g transform="translate(0 0)">${G.asteroid(960, 500, 120)}</g>
      ${tag(480, 120, 'लाखों साल बाद…', { size: 46, fill: '#FFF', cls: 'tag lk' })}${big(960, 820, '~20 लाख टन', { size: 110, color: '#F0D27A', cls: 'wt' })}` };
  },

  s07(A) {
    A.tween('.fball', A.cue('तेज़'), 1.8, { x: -1200, y: -700, opacity: 1 }, { x: 0, y: 0, opacity: 1 }, 'power2.in');
    const tb = A.cue('धमाका');
    A.tween('.fball', tb, 0.15, { opacity: 1 }, { opacity: 0 }, 'none');
    boom(A, tb); shake(A, tb, 18, 16);
    A.tween('.rings .ring', tb, 1.6, { scale: 0.3, opacity: 0.9, ...C }, { scale: 5, opacity: 0, ...C }, 'power2.out', { stagger: 0.2 });
    for (let i = 0; i < 10; i++) A.tween(`.debris .db${i}`, A.cue('मलबा'), 1.6, { x: 0, y: 0, opacity: 1 }, { x: (i % 2 ? 1 : -1) * (200 + i * 50), y: -260 - (i % 3) * 80, opacity: 0 }, 'power2.out');
    A.pop('.melt', A.cue('पिघल'));
    A.tween('.newc', tb + 1.2, 1.4, { opacity: 0 }, { opacity: 1 }, 'power1.out');
    return { svg: `${T.sky('dusk', { seed: 7, horizon: 760 })}${plain(760)}<g class="newc">${D.craterSection(960, 760, 1100, 260)}</g>${G.fireball(960, 720, 50, 30, 1200)}${G.shockRings(960, 760)}${G.flash(960, 760, 1000)}
      <g class="debris">${Array.from({ length: 10 }, (_, i) => `<circle class="db${i}" cx="960" cy="760" r="${10 + (i % 3) * 6}" fill="#3A3A42"/>`).join('')}</g>
      ${tag(960, 160, 'चट्टानें पिघल गईं', { size: 48, fill: '#C2263A', color: '#FFF', cls: 'tag melt' })}` };
  },

  s08(A) {
    A.tween('.csec', A.cue('गड्ढा'), 1.2, { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, 'power2.out');
    A.tween('.rain line', A.cue('बारिश'), 1.2, { y: -200, opacity: 0 }, { y: 0, opacity: 1 }, 'none', { stagger: 0.03 });
    A.tween('.water', A.cue('झील'), 2, { scaleY: 0, ...B }, { scaleY: 1, ...B }, 'power1.out');
    A.pop('.lb', A.cue('झील'));
    let rain = ''; for (let i = 0; i < 40; i++) rain += `<line x1="${100 + i * 46}" y1="${120 + (i % 5) * 30}" x2="${88 + i * 46}" y2="${170 + (i % 5) * 30}" stroke="#6FA0C8" stroke-width="4"/>`;
    return { svg: `${T.sky('storm', { seed: 8 })}<g class="rain">${rain}</g>${D.craterSection(960, 620, 1300, 320, { water: true })}
      ${tag(960, 1000, 'गड्ढा → झील', { size: 50, fill: '#F0D27A', cls: 'tag lb' })}` };
  },

  s09(A) {
    A.pop('.q', A.cue('कब'));
    A.tween('.o1', A.cue('पचास'), 0.8, { opacity: 0, x: -100 }, { opacity: 1, x: 0 }, 'power2.out');
    A.tween('.o2', A.cue('सत्तर'), 0.8, { opacity: 0, x: 100 }, { opacity: 1, x: 0 }, 'power2.out');
    A.pop('.deb', A.cue('बहस'));
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#E8DCC0"/>${tag(960, 120, 'टक्कर कब हुई?', { size: 52, fill: '#FFF', cls: 'tag q' })}
      <g class="o1">${card(560, 460, 620, 340, big(560, 460, '~52,000', { size: 110, color: '#1E1612', font: 'Oswald' }), 'साल पहले (पुराना अनुमान)', 'c1')}</g>
      <g class="o2">${card(1360, 460, 620, 340, big(1360, 460, '~5,70,000', { size: 100, color: '#C2263A', font: 'Oswald' }), 'साल पहले (बाद की जाँच)', 'c2')}</g>
      ${T.verdict(960, 860, 'बहस जारी', '#C2263A', 'deb', 84)}` };
  },

  s10(A) {
    A.tween('.globe', A.cue('दुनिया'), 1, { opacity: 0, scale: 0.6, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.4)');
    A.pop('.one', A.cue('अकेला'));
    A.pop('.bs', A.cue('बेसाल्ट'));
    return { svg: `${U.blackSky(10, 200, 1080)}<g class="globe">${U.earth(620, 560, 360)}<circle cx="700" cy="560" r="22" fill="#C2263A" stroke="#FFF" stroke-width="6"/></g>
      ${big(1380, 420, 'दुनिया में अकेला', { size: 96, color: '#F0D27A', cls: 'one' })}${tag(1380, 580, 'पूरी तरह बेसाल्ट में बना उल्का गड्ढा', { size: 40, fill: '#FFF', cls: 'tag bs' })}` };
  },

  s11(A) {
    A.tween('.moon', A.cue('चाँद'), 1, { opacity: 0, x: -200 }, { opacity: 1, x: 0 }, 'power2.out');
    A.pop('.mare', A.cue('धब्बे'));
    A.tween('.mars', A.cue('मंगल'), 1, { opacity: 0, x: 200 }, { opacity: 1, x: 0 }, 'power2.out');
    rise(A, '.geo', A.cue('वैज्ञानिक'));
    return { svg: `${U.blackSky(11, 200, 1080)}<g class="moon">${U.moonBall(520, 480, 260)}<ellipse cx="460" cy="420" rx="90" ry="60" fill="#5A5A62" opacity="0.8"/><ellipse cx="600" cy="540" rx="70" ry="50" fill="#5A5A62" opacity="0.8"/></g>
      <g class="mars"><circle cx="1400" cy="480" r="200" fill="#C2603A" stroke="#1E1612" stroke-width="6"/><circle cx="1340" cy="440" r="36" fill="#9A4A2A"/><circle cx="1460" cy="540" r="26" fill="#9A4A2A"/>${txt(1400, 740, 'मंगल', { size: 48, color: '#FFF', font: HF, extra: OUT })}</g>
      ${tag(520, 820, 'काले धब्बे = बेसाल्ट', { size: 44, fill: '#F0D27A', cls: 'tag mare' })}${geo(960, 1080, 0.6, { face: 'think', pose: 'chin' })}` };
  },

  s12(A) {
    A.pop('.iit', A.cue('आईआईटी'));
    rise(A, '.geo', A.cue('स्टडी'));
    A.tween('.s1', A.cue('मिट्टी'), 0.8, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, 'back.out(1.4)');
    A.tween('.s2', A.cue('अपोलो'), 0.8, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, 'back.out(1.4)');
    A.pop('.eq', A.cue('मिलते'));
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#E4E8EC"/>${T.labBench ? '' : ''}<rect x="-200" y="860" width="2320" height="700" fill="#9AA4AE"/>
      ${tag(960, 110, '2019 · आईआईटी बॉम्बे', { size: 48, fill: '#FFF', cls: 'tag iit' })}${geo(260, 1080, 0.8, { face: 'happy', pose: 'point' })}
      <g class="s1">${card(760, 500, 420, 340, `<path d="M640 520q120 -80 240 0z" fill="#6A5A4A" stroke="#1E1612" stroke-width="5"/>`, 'लोणार की मिट्टी', 'c1')}</g>
      <g class="s2">${card(1500, 500, 420, 340, `<path d="M1400 540l30 -90l100 -20l60 80l-40 50z" fill="#8A8A92" stroke="#1E1612" stroke-width="5"/>`, 'अपोलो के चाँद-पत्थर', 'c2')}</g>
      ${big(1130, 500, '≈', { size: 140, color: '#C2263A', cls: 'eq', font: 'Oswald' })}` };
  },

  s13(A) {
    A.pop('.q', A.cue('पक्का'));
    A.tween('.bead', A.cue('काँच'), 0.8, { opacity: 0, scale: 0.3, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.8)');
    A.pop('.l1', A.cue('गर्मी'));
    A.tween('.srock', A.cue('चट्टानें'), 0.8, { opacity: 0, scale: 0.3, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.8)');
    A.pop('.l2', A.cue('दबाव'));
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#E8DCC0"/>${tag(960, 110, 'सबूत क्या है?', { size: 52, fill: '#FFF', cls: 'tag q' })}
      ${D.glassBead(600, 460, 120)}${tag(600, 700, 'टक्कर की गर्मी से बना काँच', { size: 40, fill: '#F0D27A', cls: 'tag l1' })}
      ${D.shockedRock(1340, 470, 1.6)}${tag(1340, 700, 'तेज़ दबाव के निशान', { size: 40, fill: '#F0D27A', cls: 'tag l2' })}` };
  },

  s14(A) {
    A.pop('.y1823', A.cue('तेईस'));
    rise(A, '.al', A.cue('अलेक्ज़ेंडर'));
    A.pop('.nm', A.cue('अलेक्ज़ेंडर'));
    A.tween('.note', A.cue('दर्ज'), 0.8, { opacity: 0, rotation: -10 }, { opacity: 1, rotation: 0 }, 'back.out(1.4)');
    return { svg: `${T.sky('day', { seed: 14 })}${D.craterSection(1300, 700, 1000, 220, { water: true })}
      ${T.guy(420, 1080, 0.86, { outfit: 'officer', hair: 'pilot', face: 'shock', pose: 'point', skin: K.skin[4], hairColor: K.hair[2], cls: 'al' })}
      ${tag(420, 140, '1823', { size: 52, fill: '#FFF', cls: 'tag y1823' })}${tag(420, 260, 'सी. जे. ई. अलेक्ज़ेंडर', { size: 44, fill: '#F0D27A', cls: 'tag nm' })}
      <g class="note"><rect x="760" y="140" width="300" height="200" fill="#F2E2B8" stroke="#1E1612" stroke-width="5"/><path d="M790 190h240M790 230h200M790 270h230" stroke="#8A6A40" stroke-width="6"/></g>` };
  },

  s15(A) {
    A.tween('.tm1', A.cue('मंदिर'), 1, { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, 'back.out(1.4)');
    A.tween('.tm2', A.cue('मंदिर') + 0.4, 1, { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, 'back.out(1.4)');
    A.pop('.ds', A.cue('दैत्य'));
    A.pop('.cen', A.cue('सदियों'));
    return { svg: `${T.sky('dusk', { seed: 15, horizon: 760 })}${plain(780)}<g class="tm1">${R.temple(620, 800, 1.1, { cls: 'temple' })}</g><g class="tm2">${R.temple(1320, 800, 0.8, { cls: 'temple t2' })}</g>
      ${tag(960, 140, 'सदियों से जाना-पहचाना', { size: 46, fill: '#FFF', cls: 'tag cen' })}${tag(620, 900, 'दैत्य सूदन मंदिर', { size: 44, fill: '#F0D27A', cls: 'tag ds' })}` };
  },

  s16(A) {
    A.pop('.lk', A.cue('लोककथा'));
    A.tween('.vish', A.cue('विष्णु'), 1, { opacity: 0, scale: 0.6, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.4)');
    A.tween('.asura', A.cue('लोणासुर'), 1, { opacity: 0, x: 200 }, { opacity: 1, x: 0 }, 'power2.out');
    A.tween('.name', A.cue('लोणार'), 0.9, { opacity: 0, scale: 1.8, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    return { svg: `${T.sky('dusk', { seed: 16, horizon: 760 })}${plain(800)}
      <g class="vish"><circle cx="560" cy="500" r="260" fill="url(#tsun)"/><circle cx="560" cy="380" r="70" fill="none" stroke="#E2B04A" stroke-width="16"/><path d="M560 300l14 40h42l-34 26l12 40l-34 -24l-34 24l12 -40l-34 -26h42z" fill="#E2B04A"/>${txt(560, 640, 'विष्णु', { size: 56, color: '#FFF', font: HF, extra: OUT })}</g>
      <g class="asura"><path d="M1300 1000q-40 -260 60 -360q100 100 60 360z" fill="#3A2A3A" stroke="#1E1612" stroke-width="6"/><path d="M1330 650l-30 -60M1390 650l30 -60" stroke="#1E1612" stroke-width="12"/><circle cx="1340" cy="700" r="10" fill="#C2263A"/><circle cx="1380" cy="700" r="10" fill="#C2263A"/>${txt(1600, 820, 'लोणासुर', { size: 48, color: '#FFF', font: HF, extra: OUT })}</g>
      ${tag(960, 120, 'लोककथा', { size: 46, fill: '#FFF', cls: 'tag lk' })}${big(960, 300, 'लोणासुर → लोणार', { size: 90, color: '#F0D27A', cls: 'name' })}` };
  },

  s17(A) {
    A.pop('.salt', A.cue('खारा'));
    A.pop('.alk', A.cue('क्षारीय'));
    A.tween('.soap circle', A.cue('साबुन'), 1, { opacity: 0, y: 40 }, { opacity: 0.8, y: -40 }, 'power2.out', { stagger: 0.1 });
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#6A5A3A"/>${D.craterTop(960, 600, 320)}
      <g class="soap">${Array.from({ length: 10 }, (_, i) => `<circle cx="${760 + i * 44}" cy="${600 + (i % 3) * 30}" r="${14 + (i % 3) * 6}" fill="none" stroke="#FFF" stroke-width="4"/>`).join('')}</g>
      ${tag(480, 160, 'खारा पानी', { size: 48, fill: '#FFF', cls: 'tag salt' })}${tag(1440, 160, 'बहुत क्षारीय (pH 9–10.5)', { size: 44, fill: '#F0D27A', cls: 'tag alk' })}` };
  },

  s18(A) {
    A.tween('.lens', A.cue('जीवन'), 1, { opacity: 0, scale: 0.4, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.4)');
    A.loop('.lens .mic', { x: -10, rotation: -8, ...C }, { x: 10, rotation: 8, ...C }, 1.2, A.cue('जीवन'));
    A.pop('.bac', A.cue('बैक्टीरिया'));
    A.pop('.first', A.cue('पहली'));
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#2A4A3A"/>${D.lens(800, 520, 320)}
      ${tag(1460, 360, 'बैक्टीरिया · सूक्ष्म जीव', { size: 44, fill: '#FFF', cls: 'tag bac' })}${tag(1460, 520, 'कुछ दुनिया में पहली बार यहीं मिले', { size: 38, fill: '#F0D27A', cls: 'tag first' })}` };
  },

  s19(A) {
    A.pop('.jun', A.cue('जून'));
    A.tween('.lake', A.cue('दो तीन'), 3, { fill: '#3A7A54' }, { fill: '#D8607E' }, 'none');
    A.pop('.days', A.cue('दो तीन'));
    rise(A, '.ppl', A.cue('हैरान'));
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#6A5A3A"/>${D.craterTop(820, 560, 330)}
      ${T.crowd(1300, 1100, 3, 0.62, { outfits: ['kurta', 'dress', 'sweater'], faces: ['shock', 'scream', 'shock'], poses: ['cheeks', 'point2', 'head'], gap: 190, cls: 'ppl' })}
      ${tag(480, 110, 'जून 2020', { size: 50, fill: '#FFF', cls: 'tag jun' })}${tag(1500, 300, 'सिर्फ़ 2–3 दिन में', { size: 44, fill: '#F0D27A', cls: 'tag days' })}` };
  },

  s20(A) {
    A.tween('.wl', A.cue('पानी'), 1.6, { scaleY: 1, ...B }, { scaleY: 0.55, ...B }, 'power1.inOut');
    A.pop('.s1', A.cue('खारापन'));
    A.tween('.lg', A.cue('सूक्ष्म'), 0.8, { opacity: 0 }, { opacity: 1 }, 'none');
    A.tween('.lp', A.cue('लाल'), 1.2, { opacity: 0 }, { opacity: 1 }, 'none');
    A.pop('.s2', A.cue('गुलाबी'));
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#E8DCC0"/>
      <g><rect x="200" y="300" width="400" height="560" fill="none" stroke="#1E1612" stroke-width="8"/><rect class="wl" x="206" y="420" width="388" height="434" fill="#5A9AC8"/>${txt(400, 920, 'पानी कम', { size: 44, color: '#1E1612', font: HF })}</g>
      ${tag(400, 200, 'खारापन बढ़ा', { size: 44, fill: '#C2263A', color: '#FFF', cls: 'tag s1' })}
      <g class="lg">${D.lens(1100, 560, 230)}</g><g class="lp">${D.lens(1100, 560, 230, true, 'lens lpk')}</g>
      ${tag(1600, 300, 'लाल रंग वाले जीव', { size: 42, fill: '#FFF', cls: 'tag s2' })}${big(1600, 840, '= गुलाबी झील', { size: 72, color: '#D8607E', cls: 's2' })}` };
  },

  s21(A) {
    A.tween('.b1', A.cue('स्मारक'), 0.8, { opacity: 0, scale: 0.5, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.6)');
    A.tween('.b2', A.cue('रामसर'), 0.8, { opacity: 0, scale: 0.5, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.6)');
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.06, x: 0 });
    const badge = (x, t1, t2, c, cls) => `<g class="${cls}"><circle cx="${x}" cy="520" r="200" fill="${c}" stroke="#1E1612" stroke-width="8"/><circle cx="${x}" cy="520" r="170" fill="none" stroke="#FFF" stroke-width="4" stroke-dasharray="10 8"/>${txt(x, 500, t1, { size: 44, color: '#FFF', font: HF })}${txt(x, 560, t2, { size: 40, color: '#FFF', font: HF })}</g>`;
    return { svg: `<rect x="-200" y="-200" width="2320" height="1480" fill="#3A6A4A"/>${badge(620, 'राष्ट्रीय भूवैज्ञानिक', 'स्मारक · 1979', '#A8743E', 'b1')}${badge(1300, 'रामसर साइट', '2020', '#2E6E8E', 'b2')}` };
  },

  s22(A) {
    A.pop('.t1', A.cue('कीटनाशक'));
    A.pop('.t2', A.cue('कचरा'));
    A.tween('.trash', A.cue('कचरा'), 0.8, { opacity: 0, y: -100 }, { opacity: 1, y: 0 }, 'bounce.out');
    A.pop('.t3', A.cue('गंदा'));
    A.tween('.dirty', A.cue('गंदा'), 2, { opacity: 0 }, { opacity: 0.55 }, 'none');
    return { svg: `${T.sky('storm', { seed: 22 })}${D.craterSection(960, 640, 1300, 300, { water: true })}<path class="dirty" d="M${960 - 468} ${640 + 135}Q960 ${640 + 315} ${960 + 468} ${640 + 135}z" fill="#6A5A2A"/>
      ${D.trash(780, 820, 1)}${D.trash(1120, 840, 0.8, 'trash t2b')}
      ${tag(380, 160, 'कीटनाशक', { size: 44, fill: '#C2263A', color: '#FFF', cls: 'tag t1' })}${tag(960, 160, 'कचरा', { size: 44, fill: '#C2263A', color: '#FFF', cls: 'tag t2' })}${tag(1540, 160, 'गंदा पानी', { size: 44, fill: '#C2263A', color: '#FFF', cls: 'tag t3' })}` };
  },

  s23(A) {
    A.tween('.astro', 0.3, 3, { x: -700, y: -400, opacity: 1 }, { x: 0, y: 0, opacity: 0.9 }, 'power1.out');
    A.pop('.gift', A.cue('तोहफ़ा'));
    A.pop('.cmt', A.cue('कमेंट'));
    rise(A, '.kid', A.cue('क्या'));
    A.tween('.sub', A.cue('कमेंट') + 0.8, 0.6, { scale: 0, ...C }, { scale: 1, ...C }, 'back.out(2)');
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.06, x: 0 });
    return { svg: `${T.sky('dusk', { seed: 23, horizon: 720 })}${D.craterSection(820, 720, 1200, 240, { water: true })}${G.asteroid(1500, 260, 60)}
      ${big(820, 300, 'अंतरिक्ष का तोहफ़ा', { size: 100, color: '#F0D27A', cls: 'gift' })}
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
    amb('s01', 'wind.wav', 0.25), { id: 'rs2', file: 'rush.wav', start: at('s02', 'उल्कापिंड'), dur: 3, vol: 0.4 }, { id: 'bm2', file: 'boom.wav', start: at('s02', 'टकराया'), dur: 3, vol: 0.7 },
    { id: 'wh3', file: 'whoosh.wav', start: at('s03', 'जानेंगे'), dur: 1.4, vol: 0.4 }, { id: 'th4', file: 'thunder.wav', start: at('s04', 'ज्वालामुखी'), dur: 5, vol: 0.5 },
    { id: 'rs6', file: 'rush.wav', start: at('s06', 'चट्टान'), dur: 3, vol: 0.3 }, { id: 'rs7', file: 'rush.wav', start: at('s07', 'तेज़', -0.4), dur: 3, vol: 0.4 },
    { id: 'bm7', file: 'boom.wav', start: at('s07', 'धमाका'), dur: 3, vol: 0.8 }, { id: 'th7', file: 'thunder.wav', start: at('s07', 'धमाका') + 0.3, dur: 5, vol: 0.4 },
    { id: 'th8', file: 'thunder.wav', start: at('s08', 'बारिश'), dur: 5, vol: 0.3 }, { id: 'st9', file: 'sting.wav', start: at('s09', 'बहस'), dur: 3, vol: 0.35 },
    { id: 'sh10', file: 'shimmer.wav', start: at('s10', 'अकेला'), dur: 3, vol: 0.35 }, { id: 'sh12', file: 'shimmer.wav', start: at('s12', 'मिलते'), dur: 3, vol: 0.3 },
    { id: 'cl13', file: 'clink.wav', start: at('s13', 'काँच'), dur: 2, vol: 0.35 }, { id: 'bl15', file: 'bell.wav', start: at('s15', 'मंदिर'), dur: 5, vol: 0.4 },
    { id: 'bm16', file: 'boom.wav', start: at('s16', 'वध'), dur: 3, vol: 0.4 }, { id: 'sh18', file: 'shimmer.wav', start: at('s18', 'जीवन'), dur: 3, vol: 0.3 },
    { id: 'st19', file: 'sting.wav', start: at('s19', 'गुलाबी'), dur: 3, vol: 0.4 }, { id: 'bl21', file: 'bell.wav', start: at('s21', 'रामसर'), dur: 5, vol: 0.35 },
    { id: 'hb22', file: 'heartbeat.wav', start: at('s22', 'ख़तरा'), dur: 4, vol: 0.3 }, amb('s23', 'wind.wav', 0.2), { id: 'bl23', file: 'bell.wav', start: by.s23.start + 0.5, dur: 6, vol: 0.3 },
  ];
}

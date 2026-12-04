// कोहिनूर की पूरी कहानी — scene builders. Maps: coastlines and places only (no political borders).
import * as L from '../lib/inkamber.mjs';
import * as M from '../lib/maps.mjs';
import * as E from '../lib/epic.mjs';
import * as I from '../lib/india.mjs';
import * as X from '../lib/space.mjs';
import * as BH from '../lib/bharat.mjs';
import * as MU from '../lib/mumbai.mjs';
import * as J from '../lib/jewels.mjs';
import { fonts, css as baseCss, HF, HT, tag, big, txt, yr, LB, TO, C, B, cal, clip, letterbox, year, mapCam, arrowIn } from '../lib/hindi-film.mjs';
const { P, g, S, Sthin, shadow } = L;
export { fonts };
export const css = baseCss + `.own{position:absolute;left:50%;top:22px;transform:translateX(-50%);display:flex;gap:10px;z-index:42;font:700 26px 'Mukta',Oswald}
.own span{padding:6px 16px;border-radius:30px;background:rgba(20,10,16,.72);color:#9D8F96;border:2px solid #5A4A52}
.own span.on{background:#E2B04A;color:#2B1D14;border-color:#2B1D14;box-shadow:0 0 18px rgba(240,200,96,.8)}
.own span.past{color:#C9BFC4;text-decoration:line-through}`;
export const defs = () => X.spaceDefs() + MU.mumbaiDefs() + J.jewelDefs();
export const title = 'कोहिनूर की पूरी कहानी';

const VS = { center: [70, 27], scale: 1800 }, VW = { center: [38, 37], scale: 700 }, VC = { center: [62, 31], scale: 1500 };
const PL = { golconda: [78.4, 17.38], delhi: [77.21, 28.61], agra: [78.0, 27.18], karnal: [76.98, 29.69], mashhad: [59.6, 36.3], kandahar: [65.7, 31.6], kabul: [69.2, 34.53], lahore: [74.35, 31.55], bombay: [72.88, 19.08], london: [-0.12, 51.5], tehran: [51.39, 35.69], kashmir: [74.8, 34.08] };
const KRISHNA = [[73.7, 17.9], [74.6, 16.9], [75.8, 16.4], [77.2, 16.3], [78.4, 16.2], [79.6, 16.5], [80.6, 16.1], [81.2, 15.8]];
const mc = {}; const mp = (v) => mc[JSON.stringify(v)] ||= M.makeMap(v);
const pl = (m, n, k, o) => M.place(m, n, ...PL[k], o);

export const chapters = {
  s04: [1, 'नदी का पत्थर'], s07: [2, 'मुग़लों का ख़ज़ाना'], s10: [3, 'नादिर शाह'], s14: [4, 'काबुल से लाहौर'],
  s18: [5, 'एक बच्चे का हीरा'], s23: [6, 'ताज का हीरा'], s27: [7, 'असली मालिक कौन?'],
};
export const chapterSvg = (n, t) => `${J.velvet()}${J.diamond(960, 230, 0.55, { rayR: 380, seed: n })}${L.label(960, 470, `अध्याय ${n}`, { font: HT, weight: 700, size: 52, color: J.J.gold, cls: 'chap-num' })}<line class="chap-rule" x1="660" y1="510" x2="1260" y2="510" stroke="${J.J.gold}" stroke-width="4"/>${L.label(960, 650, t, { font: HF, weight: 800, size: 120, color: P.snow, cls: 'chap-title' })}`;

// owners tracker (HTML overlay)
const OWN = ['मुग़ल', 'नादिर शाह', 'अफ़ग़ान', 'रणजीत सिंह', 'दलीप सिंह', 'ब्रिटेन'];
const own = (k) => `<div class="own">${OWN.map((n, i) => `<span class="${i === k ? 'on' : i < k ? 'past' : ''}">${n}</span>`).join('')}</div>`;
// diamond effects: rays spin, shine sweeps, sparkles twinkle
function gem(A, sel = '.diamond', k = 1, t0 = 0) {
  A.loop(`${sel} .rays`, { rotation: 0, ...C }, { rotation: 14, ...C }, 2.6, t0);
  A.loop(`${sel} .shine`, { x: 0 }, { x: 780 * k }, 1.6, t0, 'power2.inOut');
  for (let i = 0; i < 4; i++) A.loop(`${sel} .sp${i} .st`, { scale: 0.15, opacity: 0.2, ...C }, { scale: 1, opacity: 1, ...C }, 0.45 + i * 0.17, t0 + i * 0.2);
}
const portraitIn = (A, sel, t) => A.tween(sel, t, 0.9, { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, 'power3.out');
const stormClouds = (x0, n, cls = 'storm') => g(cls, Array.from({ length: n }, (_, i) => `<ellipse cx="${x0 + i * 170}" cy="${150 + (i % 3) * 50}" rx="${150 + (i % 2) * 40}" ry="${70 + (i % 3) * 14}" fill="#3A3340" stroke="${P.ink}" stroke-width="3" opacity="0.92"/>`).join(''));
const turban = (x, y, c, cls) => g(cls, `<path d="M${x - 60} ${y}q-6 -70 60 -76q66 6 60 76z" fill="${c}" ${S}/><path d="M${x - 54} ${y - 26}q54 -26 108 0" stroke="${P.ink}" stroke-width="2" fill="none" opacity="0.5"/>`);

export const scenes = {
  s01(A) {
    letterbox(A, 0);
    A.tween('.hero', 0.3, 1.6, { scale: 0.2, opacity: 0, ...C }, { scale: 1, opacity: 1, ...C }, 'expo.out');
    gem(A, '.hero', 1.4);
    A.pop('.t1', A.cue('हथेली'));
    A.pop('.t2', A.cue('बादशाह')); A.pop('.t3', A.cue('क़त्लेआम')); A.pop('.t4', A.cue('बच्चे')); A.pop('.t5', A.cue('चार'));
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.12, x: 0 }, 'sine.inOut');
    return { svg: `${J.velvet()}${J.diamond(960, 500, 1.4, { cls: 'diamond hero', seed: 1 })}
      ${tag(960, 820, 'हथेली में समा जाए, इतना छोटा', { size: 38, fill: P.snow, cls: 'tag t1' })}${tag(380, 260, 'बादशाह मारे गए', { size: 40, fill: J.J.gold, cls: 'tag t2' })}${tag(1540, 260, 'एक शहर में क़त्लेआम', { size: 40, fill: P.brick2, color: P.snow, cls: 'tag t3' })}
      ${tag(380, 700, '10 साल के बच्चे से राज छिना', { size: 36, fill: P.snow, cls: 'tag t4' })}${tag(1540, 700, '4 देशों का दावा', { size: 40, fill: J.J.gold, cls: 'tag t5' })}`, over: LB };
  },

  s02(A) {
    A.tween('.title', 0.2, 1.2, { opacity: 0, scale: 1.6, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    A.fadeIn('.mean', A.cue('रोशनी'), 0.8, 20);
    A.tween('.cr', A.cue('लंदन'), 1.2, { opacity: 0, x: 300 }, { opacity: 1, x: 0 }, 'power3.out');
    gem(A, '.cr .diamond', 0.42, 0);
    A.pop('.ldn', A.cue('लंदन'));
    A.tween('.curse', A.cue('श्राप'), 1.2, { opacity: 0 }, { opacity: 0.75 }, 'power1.inOut');
    A.pop('.ct', A.cue('श्राप'), 0.8);
    return { svg: `${J.velvet()}<rect class="curse" x="-200" y="-200" width="2320" height="1480" fill="#7A0F1E" opacity="0"/>${big(600, 420, 'कोहिनूर', { size: 200, color: P.snow, cls: 'title' })}${big(600, 560, 'कोह-ए-नूर = रोशनी का पहाड़', { size: 54, color: J.J.gold, cls: 'mean' })}
      ${J.crown(1480, 760, 1.0, { koh: true, cls: 'crown cr' })}${tag(1480, 880, 'लंदन का टावर, शाही मुकुट', { size: 34, fill: P.snow, cls: 'tag ldn' })}${tag(600, 760, 'और एक श्राप की कहानी…', { size: 44, fill: P.brick2, color: P.snow, cls: 'tag ct' })}` };
  },

  s03(A) {
    A.tween('.scroll', 0.2, 1.2, { scaleY: 0, ...TO('50% 0%') }, { scaleY: 1, ...TO('50% 0%') }, 'power3.out');
    A.fadeIn('.l1', A.cue('जो'), 0.8, 10); A.fadeIn('.l2', A.cue('पर दुनिया'), 0.8, 10); A.fadeIn('.l3', A.cue('सिर्फ़'), 0.8, 10);
    A.fadeOut('.scroll, .l1, .l2, .l3', A.cue('तो क्या') - 0.3, 0.5);
    A.pop('.q1', A.cue('श्राप सच'), 0.7); A.pop('.q2', A.cue('लंदन'), 0.7); A.pop('.q3', A.cue('असली'), 0.7);
    A.fadeIn('.go', A.cue('चलिए'), 0.8, 20);
    A.loop('.candle .flame', { scaleY: 1, ...B }, { scaleY: 1.2, ...B }, 0.35);
    return { svg: `${J.velvet()}${MU.candle(260, 980, 1.2)}${MU.candle(1660, 980, 1.2)}
      ${g('scroll', `<rect x="460" y="160" width="1000" height="620" rx="16" fill="#EAD9B0" ${S}/><rect x="440" y="140" width="1040" height="40" rx="20" fill="#B8862A" ${S}/><rect x="440" y="760" width="1040" height="40" rx="20" fill="#B8862A" ${S}/>`)}
      ${txt(960, 330, '"जो इस हीरे का मालिक होगा, वो दुनिया पर राज करेगा…', { size: 40, cls: 'l1' })}${txt(960, 450, '…पर दुनिया की हर मुसीबत भी झेलेगा।', { size: 40, cls: 'l2' })}${txt(960, 590, 'सिर्फ़ भगवान, या एक औरत, इसे बिना डर पहन सकती है।"', { size: 38, color: P.brick, cls: 'l3' })}
      ${tag(960, 250, 'क्या ये श्राप सच है?', { size: 50, fill: P.snow, cls: 'tag q1' })}${tag(960, 400, 'ये भारत से लंदन कैसे पहुँचा?', { size: 46, fill: J.J.gold, cls: 'tag q2' })}${tag(960, 550, 'असली मालिक कौन?', { size: 50, fill: P.snow, cls: 'tag q3' })}${big(960, 760, 'चलिए, शुरुआत से…', { size: 64, color: J.J.gold, cls: 'go' })}` };
  },

  s04(A) {
    const m = mp(VS);
    mapCam(A, 1.0, 1.1, -40);
    A.draw('.krishna', A.cue('कृष्णा'), 1.8);
    A.pop('.kl', A.cue('कृष्णा') + 1);
    A.pop('.place.gk', A.cue('गोलकुंडा'));
    A.tween('.gd', A.cue('बजरी'), 1, { opacity: 0, scale: 0.2, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.6)');
    gem(A, '.gd', 0.35);
    A.pop('.brz', A.cue('ब्राज़ील'), 0.8);
    const kr = KRISHNA.map((p) => m.xy(...p));
    const [gx, gy] = m.xy(...PL.golconda);
    return { svg: `${m.base()}<path class="krishna" d="M${kr.map((p) => p.join(' ')).join('L')}" pathLength="1" stroke-dasharray="1" stroke="#3E7C9C" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${g('kl', M.regionLabel(m, 'कृष्णा नदी', 76.5, 15.2, { size: 38, color: '#3E7C9C' }))}${pl(m, 'गोलकुंडा', 'golconda', { cls: 'place gk', anchor: 'end', dx: -20 })}
      ${J.diamond(gx + 110, gy - 120, 0.35, { cls: 'diamond gd', rayR: 380 })}${M.regionLabel(m, 'भारत', 79, 24, { size: 70, color: P.brick, op: 0.5 })}${tag(420, 170, 'जन्म — एक रहस्य', { size: 40, fill: P.snow, cls: 'tag' })}
      ${tag(1380, 1010, '1725 तक: दुनिया के सारे हीरे भारत से', { size: 36, fill: J.J.gold, cls: 'tag brz' })}`, over: '' };
  },

  s05(A) {
    A.loop('.wave.w0', { x: 0 }, { x: -60 }, 3); A.loop('.wave.w1', { x: -20 }, { x: 40 }, 2.4);
    A.loop('.sv1', { x: -14, rotation: -4, ...C }, { x: 14, rotation: 4, ...C }, 0.7);
    A.loop('.sv2', { x: 10, rotation: 3, ...C }, { x: -10, rotation: -3, ...C }, 0.8);
    A.pop('.pan', A.cue('छानकर'));
    A.tween('.vj', A.cue('वज्र'), 1.2, { opacity: 0, scale: 0.3, rotation: -90, ...C }, { opacity: 1, scale: 1, rotation: 0, ...C }, 'back.out(1.5)');
    A.pop('.ind', A.cue('इंद्र')); A.pop('.nb', A.cue('टूटता'));
    A.pop('.raja', A.cue('राजा'), 0.6, 0.15);
    return { svg: `${L.sky('url(#dusk)')}${L.sun(1600, 330, 90)}${J.river(560)}
      ${MU.civ(420, 860, 1.0, 0)}${J.sieve(460, 760, 1.0, 'sieve sv1')}${MU.civ(760, 900, 1.0, 1)}${J.sieve(800, 800, 1.0, 'sieve sv2')}${tag(600, 470, 'नदी की रेत छानकर हीरे', { size: 36, fill: P.snow, cls: 'tag pan' })}
      ${J.vajra(1450, 640, 1.0, 'vajra vj')}${tag(1450, 340, 'वज्र — इंद्र का हथियार', { size: 40, fill: J.J.gold, cls: 'tag ind' })}${tag(1450, 950, 'जो कभी नहीं टूटता', { size: 34, fill: P.snow, cls: 'tag nb' })}
      ${g('raja', `${tag(1000, 200, 'ताक़त', { size: 34, fill: P.snow })}${tag(1200, 200, 'क़िस्मत', { size: 34, fill: P.snow })}`)}` };
  },

  s06(A) {
    A.pop('.cal', A.cue('पंद्रह सौ छब्बीस'));
    A.fadeIn('.hum', A.cue('हुमायूँ'), 0.8, 20);
    A.tween('.ghost', A.cue('मशहूर'), 1, { opacity: 0 }, { opacity: 0.45 }, 'power1.inOut');
    A.pop('.qm', A.cue('वही'), 0.8);
    A.pop('.guess', A.cue('अंदाज़ा'), 0.8);
    A.fadeIn('.first', A.cue('पहला'), 0.8, 20);
    A.tween('.ghost', A.cue('पहला'), 1.2, { opacity: 0.45 }, { opacity: 1 }, 'power1.inOut');
    gem(A, '.ghost', 1);
    return { svg: `${L.sky()}${L.ground(900)}${cal(160, 160, 'आगरा', '1526', 'बाबर-हुमायूँ')}${g('hum', `${E.figure(700, 900, 1.3, { gear: 'turban', coat: P.olive, hatColor: P.snow, beard: P.ink })}${tag(700, 560, 'हुमायूँ को मिला एक मशहूर हीरा', { size: 34, fill: P.snow })}`)}
      ${J.diamond(1350, 480, 1.0, { cut: 'mughal', cls: 'diamond ghost' })}${big(1350, 520, '?', { size: 220, color: P.brick, cls: 'qm' })}${tag(1350, 780, 'वही कोहिनूर? — सिर्फ़ अंदाज़ा', { size: 38, fill: P.brick2, color: P.snow, cls: 'tag guess' })}
      ${tag(960, 1000, 'पहला पक्का ज़िक्र: ~100 साल बाद, एक सिंहासन पर', { size: 34, fill: J.J.gold, cls: 'tag first' })}` };
  },

  s07(A) {
    portraitIn(A, '.shahjahan', 0.3);
    A.tween('.throne', A.cue('तख़्त-ए-ताऊस') - 0.4, 1.6, { opacity: 0, y: 120, scale: 0.9, ...B }, { opacity: 1, y: 0, scale: 1, ...B }, 'power3.out');
    A.pop('.tt', A.cue('तख़्त-ए-ताऊस'));
    A.pop('.yrs', A.cue('सात साल'));
    A.pop('.gs .gm', A.cue('हीरों'), 0.5, 0.25);
    A.pop('.cost', A.cue('क़ीमत'), 0.8);
    A.loop('.throne .peacock', { y: 0 }, { y: -6 }, 1.1);
    const gms = [['हीरे', '#DDF2FF'], ['माणिक', J.J.ruby], ['पन्ने', J.J.emerald], ['मोती', J.J.pearl]].map(([n, c], i) => g('gm', `<circle cx="${1400 + (i % 2) * 200}" cy="${620 + Math.floor(i / 2) * 120}" r="28" fill="${c}" ${S}/>${txt(1400 + (i % 2) * 200 + 70, 632 + Math.floor(i / 2) * 120, n, { size: 30, anchor: 'start', color: P.snow })}`)).join('');
    return { svg: `${J.velvet()}${J.shahJahan(300, 1000, 1.25)}${J.peacockThrone(960, 1000, 0.95)}
      ${tag(960, 140, 'तख़्त-ए-ताऊस — मयूर सिंहासन', { size: 42, fill: J.J.gold, cls: 'tag tt' })}${tag(1560, 420, 'बनने में 7 साल', { size: 34, fill: P.snow, cls: 'tag yrs' })}${g('gs', gms)}${tag(1540, 920, 'क़ीमत: ताजमहल से कई गुना', { size: 32, fill: J.J.gold, cls: 'tag cost' })}`, over: own(0) };
  },

  s08(A) {
    A.camera({ scale: 1.0, x: 0, y: 0 }, { scale: 2.2, x: -40, y: 820 }, 'power2.inOut', 0, 3.5);
    A.tween('.kd', A.cue('कोहिनूर') - 0.3, 1, { opacity: 0, scale: 0.2, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.8)');
    gem(A, '.kd', 0.2);
    A.camera({ scale: 2.2, x: -40, y: 820 }, { scale: 1.0, x: 0, y: 0 }, 'power2.inOut', A.cue('लेकिन'), 2.5);
    A.fadeIn('.side', A.cue('लेकिन') + 1.8, 0.8, 20);
    A.pop('.egg', A.cue('अंडे'));
    A.pop('.ct', A.cue('कैरेट'), 0.8);
    gem(A, '.side .diamond', 1);
    return { svg: `${J.velvet()}${J.peacockThrone(960, 1000, 0.95)}${J.diamond(977, 1000 - 0.95 * 760, 0.2, { cut: 'mughal', cls: 'diamond kd', rayR: 600 })}
      ${g('side', `<rect x="1320" y="180" width="560" height="560" rx="20" fill="rgba(20,8,16,.6)" ${S}/>${J.diamond(1600, 400, 1.1, { cut: 'mughal', rays: false, seed: 4 })}`)}${tag(1600, 640, 'बेडौल, छोटे अंडे जैसा', { size: 36, fill: P.snow, cls: 'tag egg' })}${tag(1600, 830, '~186 कैरेट', { size: 56, fill: J.J.gold, cls: 'tag ct' })}`, over: own(0) };
  },

  s09(A) {
    portraitIn(A, '.rangila', 0.3);
    A.pop('.weak', A.cue('कमज़ोर'));
    A.pop('.rn', A.cue('रंगीला'));
    A.pop('.notes .nt', A.cue('संगीत'), 0.5, 0.2);
    A.loop('.notes .nt', { y: 0 }, { y: -20 }, 0.9, A.cue('संगीत') + 1);
    A.tween('.storm', A.cue('तूफ़ान') - 0.6, 3, { x: -900, opacity: 0 }, { x: 0, opacity: 1 }, 'power2.out');
    A.tween('.darken', A.cue('तूफ़ान'), 2.5, { opacity: 0 }, { opacity: 0.55 }, 'power1.in');
    const note = (x, y) => g('nt', `<path d="M${x} ${y}v-70l40 -12v70" stroke="${J.J.gold}" stroke-width="7" fill="none"/><circle cx="${x - 10}" cy="${y}" r="14" fill="${J.J.gold}"/><circle cx="${x + 30}" cy="${y - 12}" r="14" fill="${J.J.gold}"/>`);
    return { svg: `${L.sky('url(#dusk)')}${E.dome(1400, 960, 1.2)}${E.minaret(1050, 960, 1.1)}${E.minaret(1750, 960, 1.1)}<rect x="-200" y="960" width="2320" height="300" fill="#C9AE84"/>
      <rect class="darken" x="-200" y="-200" width="2320" height="1480" fill="#1A1420" opacity="0"/>${stormClouds(-100, 9)}${J.rangila(520, 1000, 1.2)}${g('notes', `${note(780, 420)}${note(880, 340)}${note(700, 300)}`)}
      ${tag(960, 220, 'मुग़ल साम्राज्य — कमज़ोर होता गया', { size: 36, fill: P.snow, cls: 'tag weak' })}${tag(520, 975, 'मुहम्मद शाह "रंगीला"', { size: 38, fill: J.J.gold, cls: 'tag rn' })}`, over: own(0) };
  },

  s10(A) {
    year(A, 0.4);
    portraitIn(A, '.nadir', 0.3);
    A.pop('.nn', A.cue('नादिर'));
    A.pop('.sh', A.cue('गड़रिये'));
    A.pop('.sw', A.cue('तलवार'));
    A.fadeIn('.bt', A.cue('करनाल') - 0.3, 0.8, 0);
    A.tween('.cav', A.cue('करनाल'), 4, { x: -700 }, { x: 200 }, 'power1.inOut');
    A.pop('.hrs', A.cue('घंटों'), 0.8);
    return { svg: `${L.sky('url(#dusk)')}${J.nadir(380, 1000, 1.3)}${tag(380, 400, 'नादिर शाह, ईरान', { size: 40, fill: J.J.gold, cls: 'tag nn' })}${tag(380, 200, 'गड़रिये के घर जन्म', { size: 34, fill: P.snow, cls: 'tag sh' })}${tag(380, 300, 'तलवार से बादशाह बना', { size: 34, fill: P.snow, cls: 'tag sw' })}
      ${g('bt', clip('cl10', 760, 160, 1100, 760, `${L.sky('url(#dusk)')}<rect x="760" y="760" width="1100" height="160" fill="#B49A78"/>${E.cavalry(700, 860, 6, 0.55, { gear: 'turban', coat: '#8A2A2A', weapon: 'spear', gallop: true, cls: 'cavalry cav' })}${L.smoke(1600, 760, 5, 'smoke sm', 2)}${txt(1310, 230, 'करनाल की लड़ाई', { size: 44 })}`))}
      ${tag(1310, 990, 'सिर्फ़ कुछ घंटों में मुग़ल सेना हारी', { size: 34, fill: P.brick2, color: P.snow, cls: 'tag hrs' })}`, over: `${own(1)}${yr('1739', 'करनाल')}` };
  },

  s11(A) {
    A.smoke('.sm', 0, 4, 200, 5);
    A.pop('.ent', A.cue('दाख़िल'));
    A.pop('.rum', A.cue('अफ़वाह'));
    A.tween('.red', A.cue('क़त्लेआम'), 2, { opacity: 0 }, { opacity: 0.45 }, 'power1.in');
    A.pop('.dead', A.cue('हज़ारों'), 0.8);
    A.pop('.loot', A.cue('लूट'), 0.8);
    A.pop('.chests .casket', A.cue('ख़ज़ाने'), 0.6, 0.2);
    return { svg: `${L.sky('url(#dusk)')}${E.dome(960, 880, 1.6)}${E.minaret(520, 900, 1.3)}${E.minaret(1400, 900, 1.3)}<rect x="-200" y="960" width="2320" height="300" fill="#B49A78"/>${L.smoke(700, 700, 5, 'smoke sm', 2.2)}${L.smoke(1250, 720, 5, 'smoke sm', 2.4)}
      <rect class="red" x="-200" y="-200" width="2320" height="1480" fill="#7A0F1E" opacity="0"/>${tag(960, 170, 'नादिर की सेना दिल्ली में', { size: 40, fill: P.snow, cls: 'tag ent' })}${tag(960, 280, 'एक अफ़वाह…', { size: 36, fill: P.snow, cls: 'tag rum' })}
      ${tag(960, 400, 'एक ही दिन में हज़ारों लोगों की जान गई', { size: 40, fill: P.ink, color: P.snow, cls: 'tag dead' })}${g('chests', `${J.casket(300, 1040, 0.7)}${J.casket(1620, 1040, 0.7)}`)}${tag(960, 1010, 'दिल्ली के ख़ज़ाने की लूट', { size: 36, fill: J.J.gold, cls: 'tag loot' })}`, over: `${own(1)}${yr('1739', 'दिल्ली')}` };
  },

  s12(A) {
    A.tween('.caravan', 0, A.cue('टैक्स') + 2, { x: 0 }, { x: -1300 }, 'none');
    A.pop('.tax', A.cue('टैक्स'), 0.8);
    A.fadeOut('.caravan, .tax', A.cue('किस्सा') - 0.4, 0.5);
    A.fadeIn('.swap', A.cue('किस्सा') - 0.2, 0.8, 0);
    A.pop('.legend', A.cue('किस्सा'));
    A.tween('.tbA', A.cue('बदल'), 1.6, { x: 0, y: 0 }, { x: 760, y: 0 }, 'power2.inOut');
    A.tween('.tbB', A.cue('बदल'), 1.6, { x: 0, y: 0 }, { x: -760, y: 0 }, 'power2.inOut');
    A.tween('.kd', A.cue('चमका') - 0.2, 0.9, { opacity: 0, scale: 0.2, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(2)');
    gem(A, '.kd', 0.6);
    A.tween('.koh', A.cue('कोह-ए-नूर'), 0.8, { opacity: 0, scale: 2.2, ...C }, { opacity: 1, scale: 1, ...C }, 'power4.out');
    let car = ''; for (let i = 0; i < 4; i++) car += E.elephant(700 + i * 520, 960, 0.8, 'elephant') + J.casket(720 + i * 520, 760, 0.5);
    return { svg: `${L.sky('url(#dusk)')}<rect x="-200" y="960" width="2320" height="300" fill="#C9AE84"/>${g('caravan', car)}${tag(960, 220, 'नादिर ने ईरान में 3 साल टैक्स माफ़ किया', { size: 40, fill: J.J.gold, cls: 'tag tax' })}
      ${g('swap', `${J.rangila(520, 1000, 1.15)}${J.nadir(1400, 1000, 1.15)}${turban(520, 1000 - 1.15 * 300, '#F2C14E', 'tbA')}${turban(1280 + 0, 1000 - 1.15 * 300, '#C2263A', 'tbB')}${tag(960, 140, 'एक मशहूर किस्सा…', { size: 40, fill: P.snow, cls: 'tag legend' })}`)}
      ${J.diamond(960, 470, 0.6, { cls: 'diamond kd', rayR: 520 })}${big(960, 760, 'कोह-ए-नूर!', { size: 120, color: P.snow, cls: 'koh' })}`, over: own(1) };
  },

  s13(A) {
    A.pop('.stamp1', A.cue('सबूत'), 0.8);
    A.fadeOut('.stamp1, .kd2', A.cue('सच जो भी') - 0.2, 0.5);
    A.fadeIn('.tent', A.cue('आठ साल') - 0.4, 0.9, 0);
    A.loop('.tent .candle .flame', { scaleY: 1, ...B }, { scaleY: 1.2, ...B }, 0.35);
    A.pop('.yr47', A.cue('सत्रह सौ सैंतालीस'));
    A.tween('.nd', A.cue('मार डाला') - 0.5, 1.6, { opacity: 1 }, { opacity: 0.15 }, 'power1.in');
    A.tween('.tent .candle', A.cue('मार डाला'), 0.6, { opacity: 1 }, { opacity: 0 }, 'power1.in');
    A.pop('.cur', A.cue('श्राप'), 0.8);
    gem(A, '.kd2', 0.8);
    return { svg: `${J.velvet()}${J.diamond(960, 430, 0.8, { cut: 'mughal', cls: 'diamond kd2' })}${g('stamp1', `<g transform="rotate(-8 960 760)"><rect x="560" y="700" width="800" height="120" rx="12" fill="none" stroke="${P.brick2}" stroke-width="8"/>${txt(960, 782, 'किस्सा — पक्का सबूत नहीं', { size: 52, color: '#E86A4A' })}</g>`)}
      ${g('tent', `<path d="M300 1000L960 220L1620 1000Z" fill="#5A2A1E" ${S}/><path d="M960 220L760 1000H1160Z" fill="#3A1A12"/>${g('nd', J.nadir(960, 1000, 1.0))}${MU.candle(1400, 990, 1.0)}`)}
      ${tag(1640, 200, '1747: अपने ही अफ़सरों ने मारा', { size: 34, fill: P.snow, cls: 'tag yr47' })}${tag(330, 200, 'श्राप की कहानी यहीं से…', { size: 36, fill: P.brick2, color: P.snow, cls: 'tag cur' })}`, over: own(1) };
  },

  s14(A) {
    const m = mp(VC);
    mapCam(A, 1.0, 1.08, -30);
    arrowIn(A, '.ar1', A.cue('अफ़ग़ान'), 1.6);
    portraitIn(A, '.afghan', A.cue('अब्दाली') - 0.3);
    A.pop('.ab', A.cue('अब्दाली'));
    A.pop('.af', A.cue('नींव'));
    A.pop('.place.kb, .place.kd', A.cue('काबुल'), 0.6, 0.3);
    A.pop('.blind', A.cue('अंधा'), 0.8);
    return { svg: `${m.base()}${M.regionLabel(m, 'ईरान', 56, 33, { size: 56 })}${M.regionLabel(m, 'हिंदुस्तान', 74, 26, { size: 56, color: P.brick })}${pl(m, 'मशहद', 'mashhad')}${pl(m, 'कंधार', 'kandahar', { cls: 'place kd' })}${pl(m, 'काबुल', 'kabul', { cls: 'place kb' })}${pl(m, 'दिल्ली', 'delhi')}
      ${M.arrow(m, PL.mashhad, PL.kandahar, { cls: 'arrow ar1', bend: -0.2, w: 10 })}${J.afghanKing(1620, 1000, 1.05)}${tag(1620, 975, 'अहमद शाह अब्दाली', { size: 38, fill: J.J.gold, cls: 'tag ab' })}
      ${tag(420, 200, 'आज के अफ़ग़ानिस्तान की नींव', { size: 34, fill: P.snow, cls: 'tag af' })}${tag(420, 960, 'गद्दी के लिए: भाई ने भाई को अंधा किया', { size: 34, fill: P.brick2, color: P.snow, cls: 'tag blind' })}`, over: `${own(2)}${''}` };
  },

  s15(A) {
    A.fadeIn('.lp', 0.3, 0.8, 0);
    A.pop('.sj', A.cue('शुजा'));
    A.tween('.bars', A.cue('क़ैद'), 0.8, { y: -700 }, { y: 0 }, 'bounce.out');
    A.fadeIn('.rp', A.cue('वफ़ा') - 0.3, 0.8, 0);
    A.pop('.wb', A.cue('वफ़ा'));
    A.draw('.letter-path', A.cue('मदद'), 1.6);
    A.tween('.env', A.cue('मदद'), 1.6, { x: 0, y: 0, opacity: 1 }, { x: 640, y: -40, opacity: 1 }, 'power2.inOut');
    A.pop('.promise', A.cue('वादा'), 0.8);
    gem(A, '.promise .diamond', 0.3);
    let bars = ''; for (let i = 0; i < 8; i++) bars += `<rect x="${110 + i * 100}" y="160" width="16" height="740" fill="${P.ink2}"/>`;
    return { svg: `${J.velvet()}${g('lp', clip('cl15', 60, 140, 860, 780, `<rect x="60" y="140" width="860" height="780" fill="#3A3340"/>${J.afghanKing(490, 920, 1.05)}${g('bars', bars)}`))}
      ${g('rp', clip('cl15b', 1000, 140, 860, 780, `<rect x="1000" y="140" width="860" height="780" fill="#4A2A3A"/>${I.woman(1200, 860, 1.6, 3)}${J.ranjit(1660, 920, 0.85)}`))}
      <path class="letter-path" d="M1250 540C1350 440 1500 440 1600 500" pathLength="1" stroke-dasharray="1" stroke="${J.J.gold}" stroke-width="5" fill="none" stroke-linecap="round"/>${g('env', `<rect x="1000" y="520" width="90" height="60" fill="${P.snow}" ${Sthin}/><path d="M1000 520l45 34l45 -34" stroke="${P.ink}" stroke-width="3" fill="none"/>`)}
      ${tag(490, 200, 'शाह शुजा — गद्दी गई, क़ैद मिली', { size: 32, fill: P.snow, cls: 'tag sj' })}${tag(1430, 200, 'वफ़ा बेगम', { size: 36, fill: J.J.gold, cls: 'tag wb' })}${g('promise', `${tag(1430, 1000, 'बदले में: कोहिनूर', { size: 36, fill: J.J.gold })}${J.diamond(1700, 1000, 0.3, { rayR: 300 })}`)}`, over: own(2) };
  },

  s16(A) {
    year(A, 0.4);
    A.tween('.ranjit', 0.2, 1.2, { opacity: 0, scale: 0.85, ...B }, { opacity: 1, scale: 1, ...B }, 'power3.out');
    A.loop('.glow', { opacity: 0.6, scale: 0.95, ...C }, { opacity: 1, scale: 1.05, ...C }, 1.6);
    A.pop('.sher', A.cue('शेर-ए-पंजाब'));
    A.pop('.misl', A.cue('मिसलों'));
    A.tween('.kd', A.cue('हाथ'), 1, { opacity: 0, scale: 0.2, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.8)');
    gem(A, '.kd', 0.7);
    A.pop('.back', A.cue('चौहत्तर'), 0.8);
    return { svg: `${J.velvet()}<circle class="glow" cx="560" cy="560" r="420" fill="url(#halo)" opacity="0.8"/>${J.ranjit(560, 1040, 1.6)}
      ${tag(1400, 200, 'महाराजा रणजीत सिंह — शेर-ए-पंजाब', { size: 38, fill: J.J.gold, cls: 'tag sher' })}${tag(1400, 310, 'सिख मिसलों को जोड़कर साम्राज्य', { size: 32, fill: P.snow, cls: 'tag misl' })}
      ${J.diamond(1400, 600, 0.7, { cls: 'diamond kd', rayR: 420 })}${tag(1400, 900, '74 साल बाद, फिर हिंदुस्तान में', { size: 38, fill: P.snow, cls: 'tag back' })}`, over: `${own(3)}${yr('1813', 'लाहौर')}` };
  },

  s17(A) {
    A.tween('.ab', 0.2, 1.4, { opacity: 0, scale: 0.5, ...C }, { opacity: 1, scale: 1, ...C }, 'expo.out');
    gem(A, '.ab .diamond', 0.62, 0.5);
    A.pop('.bz', A.cue('बाज़ूबंद'));
    A.pop('.dar', A.cue('दरबार'), 0.6); A.pop('.mehman', A.cue('मेहमानों'), 0.6);
    A.tween('.dim', A.cue('मौत'), 2, { opacity: 0 }, { opacity: 0.65 }, 'power1.in');
    A.pop('.y39', A.cue('मौत'));
    A.pop('.again', A.cue('वही'), 0.8);
    return { svg: `${J.velvet()}${J.armband(960, 470, 1.6, 'armband ab')}<rect class="dim" x="-200" y="-200" width="2320" height="1480" fill="#0B0608" opacity="0"/>
      ${tag(960, 790, 'बाँह पर — एक बाज़ूबंद में', { size: 40, fill: J.J.gold, cls: 'tag bz' })}${tag(560, 900, 'दरबार और त्योहार', { size: 34, fill: P.snow, cls: 'tag dar' })}${tag(1360, 900, 'मेहमानों को गर्व से दिखाया', { size: 34, fill: P.snow, cls: 'tag mehman' })}
      ${tag(960, 190, '1839: रणजीत सिंह की मौत', { size: 40, fill: P.snow, cls: 'tag y39' })}${tag(960, 300, 'और फिर वही हुआ…', { size: 40, fill: P.brick2, color: P.snow, cls: 'tag again' })}`, over: own(3) };
  },

  s18(A) {
    const xs = [300, 620, 940];
    xs.forEach((x, i) => { portraitIn(A, `.h${i}`, 0.3 + i * 0.5); A.tween(`.h${i}`, A.cue('मारे') + i * 0.6, 1, { opacity: 1, filter: 'grayscale(0)' }, { opacity: 0.3, filter: 'grayscale(1)' }, 'power1.in'); });
    A.pop('.yrs4', A.cue('चार साल'));
    A.tween('.duleep', A.cue('दलीप') - 0.4, 1.2, { opacity: 0, scale: 0.6, ...B }, { opacity: 1, scale: 1, ...B }, 'back.out(1.6)');
    A.pop('.dn', A.cue('दलीप'));
    A.pop('.age', A.cue('पाँच'), 0.8);
    return { svg: `${J.velvet()}${g('h0', J.afghanKing(300, 900, 0.75, 'pt'))}${g('h1', J.duleep(620, 900, 0.75, 'pt'))}${g('h2', J.rangila(940, 900, 0.75, 'pt'))}${tag(620, 980, 'साज़िशें और हत्याएँ — 4 साल में कई वारिस', { size: 32, fill: P.snow, cls: 'tag yrs4' })}
      ${J.duleep(1500, 1000, 1.1, 'pt duleep')}${tag(1500, 300, 'महाराजा दलीप सिंह', { size: 40, fill: J.J.gold, cls: 'tag dn' })}${tag(1500, 975, 'उम्र: सिर्फ़ 5 साल', { size: 40, fill: P.snow, cls: 'tag age' })}`, over: own(4) };
  },

  s19(A) {
    A.pop('.eic', A.cue('कंपनी'));
    A.pop('.last', A.cue('आख़िरी'));
    A.tween('.brit', A.cue('युद्ध') - 0.3, 3, { x: 500 }, { x: 0 }, 'power1.out');
    A.tween('.sikh', A.cue('युद्ध') - 0.3, 3, { x: -500 }, { x: 0 }, 'power1.out');
    A.smoke('.sm', A.cue('युद्ध'), 3.5, 180, 5);
    A.pop('.yy', A.cue('युद्ध'));
    A.pop('.brave', A.cue('बहादुरी'));
    A.pop('.betray', A.cue('धोखे'), 0.8);
    let br = '', sk = '';
    for (let i = 0; i < 6; i++) { br += E.figure(1180 + i * 120, 960 + (i % 2) * 20, 0.8, { gear: 'shako', coat: '#B8322A', weapon: 'rifle', i }); sk += E.figure(160 + i * 120, 960 + (i % 2) * 20, 0.8, { gear: 'turban', coat: '#E2B04A', hatColor: '#2F5DA8', weapon: 'spear', i, beard: P.ink }); }
    return { svg: `${L.sky('url(#dusk)')}<rect x="-200" y="960" width="2320" height="300" fill="#B49A78"/>${L.smoke(960, 860, 5, 'smoke sm', 2.6)}${g('sikh', sk)}${g('brit', br)}
      ${tag(960, 170, 'ईस्ट इंडिया कंपनी की नज़र: पंजाब', { size: 38, fill: P.snow, cls: 'tag eic' })}${tag(960, 280, 'भारत का आख़िरी बड़ा आज़ाद राज्य', { size: 34, fill: J.J.gold, cls: 'tag last' })}
      ${tag(960, 400, '1845–46 · 1848–49: एंग्लो-सिख युद्ध', { size: 34, fill: P.snow, cls: 'tag yy' })}${tag(450, 640, 'सिख सेना बहादुरी से लड़ी', { size: 34, fill: P.snow, cls: 'tag brave' })}${tag(1470, 640, 'पर धोखा और कमज़ोर नेतृत्व', { size: 34, fill: P.brick2, color: P.snow, cls: 'tag betray' })}`, over: own(4) };
  },

  s20(A) {
    year(A, 0.4);
    A.tween('.doc', 0.3, 1.2, { opacity: 0, y: 80, rotation: -4, ...C }, { opacity: 1, y: 0, rotation: -2, ...C }, 'power3.out');
    portraitIn(A, '.duleep', A.cue('दस साल') - 0.3);
    A.draw('.sig', A.cue('दस्तख़त'), 1.6);
    A.tween('.art3', A.cue('शर्त'), 0.8, { opacity: 0, fill: '#F5EEDC' }, { opacity: 1, fill: '#F7D9A0' }, 'power2.out');
    A.pop('.hin', A.cue('सौंप'), 0.8);
    A.pop('.lost', A.cue('राज्य भी'), 0.8);
    gem(A, '.doc .diamond', 0.25);
    const lines = ['TREATY OF LAHORE, 1849', '', 'ARTICLE III', 'The gem called the Koh-i-noor,', 'which was taken from Shah Sooja-ool-moolk', 'by Maharajah Runjeet Singh, shall be', 'surrendered by the Maharajah of Lahore', 'to the Queen of England.'];
    return { svg: `${J.velvet()}${g('doc', `<rect x="760" y="140" width="1000" height="800" fill="#F5EEDC" ${S}/><rect class="art3" x="800" y="350" width="920" height="300" fill="#F5EEDC" opacity="0"/>${lines.map((l, i) => L.label(1260, 240 + i * 62, l, { font: i === 0 ? 'Playfair Display' : 'Special Elite', weight: i === 0 ? 900 : 400, size: i === 0 ? 46 : 34 })).join('')}<path class="sig" d="M1300 860c30 -60 60 40 90 -10s40 -50 70 0s50 30 110 -20" pathLength="1" stroke-dasharray="1" stroke="#2F3E8A" stroke-width="5" fill="none"/>${J.diamond(1640, 820, 0.25, { rayR: 300 })}`)}
      ${J.duleep(380, 1000, 1.0)}${tag(380, 975, 'दलीप सिंह, उम्र 10', { size: 36, fill: J.J.gold, cls: 'tag dn' })}${tag(1260, 1010, 'हीरा → इंग्लैंड की महारानी को', { size: 36, fill: J.J.gold, cls: 'tag hin' })}${tag(380, 230, 'राज्य भी गया, हीरा भी', { size: 38, fill: P.brick2, color: P.snow, cls: 'tag lost' })}${tag(380, 330, '29 मार्च 1849 · लाहौर की संधि', { size: 34, fill: P.snow, cls: 'tag' })}`, over: `${own(4)}` };
  },

  s21(A) {
    A.pop('.dal', A.cue('डलहौज़ी'));
    A.tween('.cask', A.cue('बक्से'), 0.8, { opacity: 0, scale: 0.4, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.8)');
    A.loop('.shipg', { rotation: -3, y: -8, ...TO('50% 90%') }, { rotation: 3, y: 8, ...TO('50% 90%') }, 1.3);
    A.loop('.wave.w0', { x: 0 }, { x: -80 }, 1.6); A.loop('.wave.w1', { x: -40 }, { x: 40 }, 1.3); A.loop('.wave.w2', { x: 20 }, { x: -60 }, 1.9);
    A.pop('.md', A.cue('मीडिया'));
    A.pop('.chol', A.cue('हैज़ा'));
    A.tween('.dark', A.cue('तूफ़ान') - 0.5, 1.5, { opacity: 0 }, { opacity: 0.6 }, 'power1.in');
    A.tween('.rainfx', A.cue('तूफ़ान'), 0.8, { opacity: 0 }, { opacity: 1 }, 'none');
    A.loop('.rainfx', { y: 0 }, { y: 80 }, 0.25, A.cue('तूफ़ान'), 'none');
    for (let i = 0; i < 3; i++) A.tween('.bolt', A.cue('तूफ़ान') + 0.6 + i * 1.7, 0.12, { opacity: 0 }, { opacity: 1 }, 'none', { repeat: 3, yoyo: true });
    A.pop('.storm2', A.cue('तूफ़ान'));
    A.pop('.saved', A.cue('बचा'), 0.8);
    return { svg: `${MU.nightSky(21)}${g('shipg', L.ship(960, 760, 1.4, { sail: true, hull: '#3A2A1E' }))}${MU.sea(760)}<rect class="dark" x="-200" y="-200" width="2320" height="1480" fill="#0B0E16" opacity="0"/>${J.rain()}${J.lightning(1500, 60, 1.2)}
      ${tag(400, 180, 'लॉर्ड डलहौज़ी का इंतज़ाम', { size: 34, fill: P.snow, cls: 'tag dal' })}${g('cask', `${J.casket(400, 460, 0.9)}`)}${tag(960, 140, 'HMS मीडिया — बंबई से इंग्लैंड', { size: 36, fill: J.J.gold, cls: 'tag md' })}
      ${tag(1540, 300, 'जहाज़ पर हैज़ा', { size: 36, fill: P.snow, cls: 'tag chol' })}${tag(1540, 410, 'भयानक तूफ़ान', { size: 36, fill: P.brick2, color: P.snow, cls: 'tag storm2' })}${tag(960, 1010, 'डूबते-डूबते बचा', { size: 38, fill: P.snow, cls: 'tag saved' })}`, over: own(4) };
  },

  s22(A) {
    year(A, 0.4);
    portraitIn(A, '.victoria', 0.3);
    A.tween('.lid', A.cue('भेंट') - 0.6, 1, { rotation: 0, svgOrigin: '1520 820' }, { rotation: -70, svgOrigin: '1520 820' }, 'power2.inOut');
    A.tween('.kd', A.cue('भेंट'), 1.2, { opacity: 0, y: 120, scale: 0.4, ...C }, { opacity: 1, y: 0, scale: 1, ...C }, 'back.out(1.6)');
    gem(A, '.kd', 0.8);
    A.pop('.eic', A.cue('ढाई'));
    A.pop('.now', A.cue('ख़ज़ाने'), 0.8);
    return { svg: `${J.velvet()}${J.victoria(560, 1040, 1.5)}${J.casket(1640, 960, 1.1)}<g class="lid"><path d="M${1640 - 154} ${960 - 154}q154 -100 308 0z" fill="#8F4A1C" ${S}/></g>${J.diamond(1640, 560, 0.8, { cls: 'diamond kd', rayR: 460 })}
      ${tag(560, 200, 'महारानी विक्टोरिया', { size: 40, fill: J.J.gold, cls: 'tag vn' })}${tag(1640, 190, 'EIC की 250वीं सालगिरह पर भेंट', { size: 34, fill: P.snow, cls: 'tag eic' })}${tag(960, 1010, 'नदी का पत्थर → ब्रिटेन का ख़ज़ाना', { size: 38, fill: J.J.gold, cls: 'tag now' })}`, over: `${own(5)}${yr('3 जुलाई 1850', 'लंदन')}` };
  },

  s23(A) {
    year(A, 0.4);
    A.tween('.cp', 0.2, 1.4, { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, 'power3.out');
    A.pop('.big', A.cue('प्रदर्शनी'));
    A.tween('.crowd', A.cue('लाखों'), 1.5, { opacity: 0, y: 80 }, { opacity: 1, y: 0 }, 'power2.out');
    A.pop('.lakh', A.cue('लाखों'));
    A.fadeIn('.case', A.cue('निराश') - 0.2, 0.8, 0);
    A.pop('.cut', A.cue('कटिंग'));
    A.pop('.glass', A.cue('काँच'), 0.8);
    return { svg: `${L.sky()}${J.crystalPalace(960, 760, 1.3, 'crystal cp')}<rect x="-200" y="760" width="2320" height="500" fill="#9A9862"/>${I.crowd(120, 1800, 960, 26, 0.55, 3, 'crowd')}
      ${tag(960, 140, 'क्रिस्टल पैलेस — दुनिया की सबसे बड़ी प्रदर्शनी', { size: 36, fill: P.snow, cls: 'tag big' })}${tag(1600, 860, 'देखने आए लाखों लोग', { size: 34, fill: J.J.gold, cls: 'tag lakh' })}
      ${g('case', `<rect x="560" y="220" width="800" height="560" rx="16" fill="#1A1420" ${S}/><rect x="760" y="360" width="400" height="300" fill="#9DBFCC" opacity="0.3" stroke="${P.snow}" stroke-width="4"/>${J.diamond(960, 520, 0.9, { cut: 'mughal', rays: false, sparks: false, shine: false })}${tag(960, 730, 'पुरानी मुग़ल कटिंग — चमक नहीं', { size: 30, fill: P.snow, cls: 'tag cut' })}`)}
      ${tag(960, 290, '"ये तो काँच का एक टुकड़ा लगता है!"', { size: 40, fill: P.brick2, color: P.snow, cls: 'tag glass' })}`, over: `${own(5)}${yr('1851', 'लंदन')}` };
  },

  s24(A) {
    portraitIn(A, '.albert', 0.3);
    A.pop('.pa', A.cue('एल्बर्ट'));
    A.pop('.wheel', A.cue('कारीगरों'));
    A.loop('.wheel .spk', { rotation: 0, svgOrigin: '960 560' }, { rotation: 360, svgOrigin: '960 560' }, 0.8, A.cue('कारीगरों'), 'none');
    A.pop('.d38', A.cue('अड़तीस'));
    A.tween('.old', A.cue('चमक') - 0.2, 1.2, { opacity: 1 }, { opacity: 0 }, 'power1.inOut');
    A.tween('.newd', A.cue('चमक') - 0.2, 1.2, { opacity: 0, scale: 0.7, ...C }, { opacity: 1, scale: 1, ...C }, 'power2.out');
    gem(A, '.newd', 0.8);
    A.fadeIn('.bal', A.cue('वज़न'), 0.8, 20);
    A.tween('.bal .beam', A.cue('घटकर'), 1.2, { rotation: 0, svgOrigin: '1460 626' }, { rotation: -12, svgOrigin: '1460 626' }, 'elastic.out(1, 0.5)');
    A.pop('.dust', A.cue('धूल'), 0.8);
    let spk = ''; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; spk += `<line x1="960" y1="560" x2="${960 + Math.cos(a) * 160}" y2="${560 + Math.sin(a) * 160}" stroke="${P.ink2}" stroke-width="6"/>`; }
    return { svg: `${J.velvet()}${J.albert(330, 1000, 1.15)}${tag(330, 975, 'प्रिंस एल्बर्ट', { size: 38, fill: J.J.gold, cls: 'tag pa' })}
      ${g('wheel', `<circle cx="960" cy="560" r="180" fill="#8A939A" ${S}/><g class="spk">${spk}</g><circle cx="960" cy="560" r="30" fill="${P.ink}"/>`)}${g('old', J.diamond(960, 300, 0.6, { cut: 'mughal', rays: false }))}${J.diamond(960, 300, 0.6, { cls: 'diamond newd', rayR: 420 })}
      ${tag(960, 840, '1852 — हॉलैंड के कारीगर, 38 दिन', { size: 34, fill: P.snow, cls: 'tag d38' })}${J.scaleBal(1460, 1060, 0.9, 'balance bal')}${tag(960, 960, '~40% हीरा धूल बन गया', { size: 40, fill: P.brick2, color: P.snow, cls: 'tag dust' })}`, over: own(5) };
  },

  s25(A) {
    year(A, 0.4);
    portraitIn(A, '.victoria', 0.2); portraitIn(A, '.duleep', 0.8);
    A.pop('.d15', A.cue('पंद्रह'));
    A.tween('.kd', A.cue('थमाया') - 0.4, 1.6, { x: 0 }, { x: 760 }, 'power2.inOut');
    gem(A, '.kd', 0.4);
    A.pop('.father', A.cue('पिता'), 0.8);
    A.tween('.kd', A.cue('लौटा') - 0.3, 1.6, { x: 760 }, { x: 0 }, 'power2.inOut');
    A.pop('.ret', A.cue('लौटा'));
    A.fadeIn('.paris', A.cue('पेरिस') - 0.2, 0.8, 20);
    A.tween('.duleep', A.cue('ग़रीबी'), 1.5, { opacity: 1, filter: 'grayscale(0)' }, { opacity: 0.6, filter: 'grayscale(1)' }, 'power1.in');
    return { svg: `${J.velvet()}<rect x="760" y="140" width="400" height="560" rx="200" fill="#F3E6C4" opacity="0.18" ${S}/>${J.victoria(500, 1040, 1.3)}${J.duleep(1420, 1040, 1.3)}${J.diamond(620, 560, 0.4, { cls: 'diamond kd', rayR: 380 })}
      ${tag(1420, 200, 'दलीप सिंह, अब 15 साल', { size: 36, fill: J.J.gold, cls: 'tag d15' })}${tag(960, 820, 'वही हीरा, जो कभी पिता की बाँह पर था', { size: 34, fill: P.snow, cls: 'tag father' })}${tag(960, 920, '…चुपचाप लौटा दिया', { size: 36, fill: J.J.gold, cls: 'tag ret' })}
      ${g('paris', tag(1420, 300, 'बाद में: पेरिस में, ग़रीबी में मौत (1893)', { size: 30, fill: P.paper }))}`, over: `${own(5)}${yr('1854', 'बकिंघम पैलेस')}` };
  },

  s26(A) {
    A.pop('.wom', A.cue('औरतों'), 0.8);
    const cues = ['ब्रोच', 'एलेक्ज़ेंड्रा', 'मैरी', 'एलिज़ाबेथ'];
    cues.forEach((c, i) => { A.tween(`.k${i}`, A.cue(c) - 0.2, 0.9, { opacity: 0, y: 100 }, { opacity: 1, y: 0 }, 'back.out(1.5)'); });
    gem(A, '.k0 .diamond', 0.5); gem(A, '.k3 .diamond', 0.25);
    A.fadeOut('.k0, .k1, .k2, .lbls', A.cue('आज') - 0.3, 0.5);
    A.tween('.k3', A.cue('आज'), 1.4, { x: 0, scale: 1, ...B }, { x: -420, scale: 1.25, ...B }, 'power2.inOut');
    A.fadeIn('.tw', A.cue('टावर') - 0.2, 1, 30);
    A.pop('.sec', A.cue('सुरक्षा'));
    const lbl = (x, a, b) => `${txt(x, 860, a, { size: 34, color: J.J.gold })}${txt(x, 905, b, { size: 28, color: P.snow })}`;
    return { svg: `${J.velvet()}${g('k0', J.diamond(300, 560, 0.5, { rayR: 400 }))}${g('k1', J.crown(720, 760, 0.62, { cap: '#3A1A6A' }))}${g('k2', J.crown(1180, 760, 0.62, { cap: '#6A1A3A' }))}${g('k3', J.crown(1620, 760, 0.62, { koh: true, cap: '#4A1A2A', rays: false }))}
      ${g('lbls', `${lbl(300, 'विक्टोरिया', 'ब्रोच में')}${lbl(720, 'रानी एलेक्ज़ेंड्रा', '1902')}${lbl(1180, 'रानी मैरी', '1911')}`)}${lbl(1620, 'क्वीन मदर एलिज़ाबेथ', '1937')}
      ${tag(960, 180, 'श्राप की कहानी की तरह: सिर्फ़ औरतों ने पहना', { size: 36, fill: P.snow, cls: 'tag wom' })}${g('tw', J.towerLondon(1500, 900, 1.0))}${tag(1500, 1010, 'लंदन का टावर — भारी सुरक्षा', { size: 34, fill: J.J.gold, cls: 'tag sec' })}`, over: own(5) };
  },

  s27(A) {
    const m = mp(VC);
    mapCam(A, 1.0, 1.06, 0);
    A.pop('.c1', A.cue('भारत')); A.pop('.c2', A.cue('पाकिस्तान')); A.pop('.c3', A.cue('अफ़ग़ानिस्तान')); A.pop('.c4', A.cue('ईरान'));
    A.loop('.pulse .ring', { scale: 0.6, opacity: 1, ...C }, { scale: 1.5, opacity: 0.4, ...C }, 0.8);
    const claim = (n, k, yrs, cls, o = {}) => { const [x, y] = m.xy(...PL[k]); return g(cls, `${MU.pulse(x, y, 50, 'pulse')}${tag(x + (o.dx || 0), y + (o.dy ?? -80), `${n}${yrs ? ' · ' + yrs : ''}`, { size: 34, fill: o.fill || P.snow })}`); };
    return { svg: `${m.base()}${claim('भारत', 'delhi', '1947 से कई बार', 'c1', { fill: J.J.gold, dy: 90 })}${claim('पाकिस्तान', 'lahore', '1976', 'c2', { dx: 60 })}${claim('अफ़ग़ानिस्तान', 'kabul', '2000', 'c3', { dy: -80 })}${claim('ईरान', 'tehran', '', 'c4')}
      ${big(960, 1000, 'चार दावेदार, एक हीरा', { size: 60, color: P.snow })}` };
  },

  s28(A) {
    A.fadeIn('.tw', 0.3, 0.8, 30);
    A.pop('.legal', A.cue('क़ानूनी'), 0.8);
    portraitIn(A, '.pm', A.cue('कैमरन') - 0.3);
    A.slideIn('.quote', A.cue('अगर'), 1, 300);
    A.pop('.museum', A.cue('संग्रहालय'));
    return { svg: `${L.sky()}${L.ground(900)}${g('tw', J.towerLondon(420, 900, 1.2))}${tag(960, 170, 'ब्रिटेन: "लाहौर की संधि से क़ानूनी तौर पर मिला"', { size: 38, fill: P.snow, cls: 'tag legal' })}
      ${g('pm', `${L.person(1000, 900, 1.6, { coat: '#1E2A3A', hat: 'none', skin: '#F0CFB4' })}${txt(1000, 970, 'डेविड कैमरन, 2010', { size: 32 })}`)}
      ${g('quote', `${L.paperCard(1180, 300, 680, 420, '', { fill: '#F5EEDC' })}${txt(1520, 400, '"If you say yes to one,', { size: 36 })}${txt(1520, 460, 'you suddenly find the British', { size: 36 })}${txt(1520, 520, 'Museum would be empty."', { size: 36 })}${txt(1520, 630, '"एक लौटाया, तो संग्रहालय ख़ाली"', { size: 34, color: P.brick })}`)}${tag(1520, 800, 'असली डर: बाक़ी दावे भी खुल जाएँगे', { size: 30, fill: J.J.gold, cls: 'tag museum' })}` };
  },

  s29(A) {
    A.pop('.ny', A.cue('थमी'), 0.6);
    const cs = [['तेईस', 0], ['चौबीस', 1], ['छब्बीस', 2]];
    cs.forEach(([c, i]) => A.tween(`.card${i}`, A.cue(c) - 0.2, 0.9, { opacity: 0, y: 80 }, { opacity: 1, y: 0 }, 'back.out(1.4)'));
    A.pop('.no', A.cue('नहीं था'), 0.8);
    const card = (x, yrT, t1, inner, cls) => g(cls, `<rect x="${x - 270}" y="230" width="540" height="680" rx="18" fill="#F5EEDC" ${S}/>${big(x, 320, yrT, { size: 70, color: P.brick })}${inner}${txt(x, 860, t1, { size: 30 })}`);
    return { svg: `${J.velvet()}${tag(960, 140, 'लेकिन बहस थमी नहीं', { size: 40, fill: P.snow, cls: 'tag ny' })}
      ${card(380, '2023', 'राज्याभिषेक: क्वीन कैमिला का मुकुट', `${J.crown(380, 720, 0.6, { cap: '#4A1A6A' })}`, 'card0')}${tag(380, 960, 'कोहिनूर नहीं था', { size: 32, fill: P.brick2, color: P.snow, cls: 'tag no' })}
      ${card(960, '2024', 'टावर: "जीत की निशानी"', `${J.towerLondon(960, 720, 0.7)}`, 'card1')}${card(1540, '2026', 'NYC मेयर ममदानी: "भारत लौटाओ"', `${L.skyline(1290, 1790, 720, 31, { minH: 140, varH: 200, colors: [P.slate2, P.slate3, P.slate] })}`, 'card2')}` };
  },

  s30(A) {
    A.fadeIn('.q', 0.3, 0.8, 20);
    A.pop('.era', A.cue('दौर'));
    A.tween('.big1', A.cue('हीरे में नहीं'), 1, { opacity: 0, scale: 1.6, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    A.tween('.big2', A.cue('लालच'), 1, { opacity: 0, scale: 1.6, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    A.fadeOut('.q, .era, .big1, .big2', A.cue('और ये') - 0.3, 0.5);
    A.pop('.w1', A.cue('तलवार'), 0.7); A.pop('.w2', A.cue('संधि'), 0.7); A.pop('.w3', A.cue('दस्तख़त'), 0.7);
    gem(A, '.diamond', 0.5);
    return { svg: `${J.velvet()}${J.diamond(960, 640, 0.5, { cut: 'oval', rayR: 500 })}${tag(960, 170, 'क्या कोहिनूर सच में शापित है?', { size: 44, fill: P.snow, cls: 'tag q' })}${tag(960, 280, 'मालिक उस दौर के थे, जब तख़्त के लिए ख़ून आम था', { size: 32, fill: P.paper, cls: 'tag era' })}
      ${big(960, 880, 'श्राप हीरे में नहीं था…', { size: 70, color: P.snow, cls: 'big1' })}${big(960, 990, '…लालच में था', { size: 76, color: J.J.gold, cls: 'big2' })}
      ${tag(420, 300, 'तलवार', { size: 54, fill: P.brick2, color: P.snow, cls: 'tag w1' })}${tag(960, 300, 'संधि', { size: 54, fill: P.snow, cls: 'tag w2' })}${tag(1500, 300, 'एक बच्चे के दस्तख़त', { size: 48, fill: J.J.gold, cls: 'tag w3' })}` };
  },

  s31(A) {
    letterbox(A, 0);
    A.loop('.wave.w0', { x: 0 }, { x: -60 }, 3); A.loop('.wave.w1', { x: -20 }, { x: 40 }, 2.4);
    A.tween('.kd', A.cue('रेत') - 0.3, 1.6, { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, 'power2.out');
    gem(A, '.kd', 0.5);
    A.pop('.nums', A.cue('चार सौ'), 0.8);
    A.tween('.ask', A.cue('किसका'), 1, { opacity: 0, scale: 1.4, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    A.pop('.opts .tag', A.cue('किसका') + 0.6, 0.5, 0.15);
    A.pop('.cm', A.cue('कमेंट'), 0.8);
    A.camera({ scale: 1.08, x: 0 }, { scale: 1.0, x: 0 });
    const opts = ['भारत', 'पाकिस्तान', 'अफ़ग़ानिस्तान', 'ईरान', 'ब्रिटेन'];
    return { svg: `${L.sky('url(#dusk)')}${L.sun(1500, 380, 100)}${J.river(560)}${J.diamond(960, 760, 0.5, { cls: 'diamond kd', rayR: 520 })}
      ${tag(960, 190, '400 साल · 5 देश · अनगिनत कहानियाँ', { size: 40, fill: P.snow, cls: 'tag nums' })}${big(960, 360, 'कोहिनूर किसका है?', { size: 96, color: P.snow, cls: 'ask' })}
      ${g('opts', opts.map((o, i) => tag(240 + i * 360, 500, o, { size: 38, fill: i === 0 ? J.J.gold : P.snow })).join(''))}${tag(960, 950, 'कमेंट में ज़रूर बताइए', { size: 40, fill: J.J.gold, cls: 'tag cm' })}`, over: LB };
  },
};

export function sfx(clips) {
  const by = Object.fromEntries(clips.filter((c) => c.kind === 'scene').map((c) => [c.id, c]));
  const total = clips.at(-1).start + clips.at(-1).dur;
  const at = (id, w, off = 0) => by[id].start + (by[id].sc.words.find((x) => x.w.includes(w))?.s ?? 0) + off;
  return [
    { id: 'm_bed', file: 'music.wav', start: 0, dur: Math.min(840, total), vol: 0.16, fadeIn: 2, fadeOut: 5 },
    { id: 'fx_sh1', file: 'shimmer.wav', start: by.s01.start + 0.3, dur: 3, vol: 0.45 },
    { id: 'fx_wh1', file: 'whoosh.wav', start: by.s02.start + 0.1, dur: 1.4, vol: 0.5 },
    { id: 'fx_bell', file: 'bell.wav', start: at('s02', 'श्राप'), dur: 6, vol: 0.4 },
    { id: 'fx_sea', file: 'sea.wav', start: by.s05.start, dur: by.s05.dur, vol: 0.25, fadeIn: 1, fadeOut: 2 },
    { id: 'fx_sh2', file: 'shimmer.wav', start: at('s08', 'कोहिनूर'), dur: 3, vol: 0.45 },
    { id: 'fx_wind', file: 'wind.wav', start: by.s09.start + by.s09.dur * 0.6, dur: by.s09.dur * 0.4, vol: 0.35, fadeIn: 1, fadeOut: 1 },
    { id: 'fx_dr1', file: 'drums.wav', start: by.s10.start, dur: by.s10.dur, vol: 0.4, fadeIn: 1, fadeOut: 2 },
    { id: 'fx_clink', file: 'clink.wav', start: at('s11', 'लूट'), dur: 2, vol: 0.5 },
    { id: 'fx_sh3', file: 'shimmer.wav', start: at('s12', 'चमका'), dur: 3, vol: 0.55 },
    { id: 'fx_boom', file: 'boom.wav', start: at('s13', 'मार'), dur: 4, vol: 0.45 },
    { id: 'fx_sh4', file: 'shimmer.wav', start: at('s16', 'हाथ'), dur: 3, vol: 0.45 },
    { id: 'fx_dr2', file: 'drums.wav', start: by.s19.start, dur: by.s19.dur, vol: 0.4, fadeIn: 1, fadeOut: 2 },
    { id: 'fx_rain', file: 'rain.wav', start: at('s21', 'तूफ़ान'), dur: by.s21.start + by.s21.dur - at('s21', 'तूफ़ान'), vol: 0.45, fadeIn: 0.5, fadeOut: 1.5 },
    ...[0, 1, 2].map((i) => ({ id: `fx_th${i}`, file: 'thunder.wav', start: at('s21', 'तूफ़ान', 0.6 + i * 1.7), dur: 5, vol: 0.5 })),
    { id: 'fx_sh5', file: 'shimmer.wav', start: at('s22', 'भेंट'), dur: 3, vol: 0.5 },
    { id: 'fx_sh6', file: 'shimmer.wav', start: at('s24', 'चमक'), dur: 3, vol: 0.5 },
    { id: 'fx_bell2', file: 'bell.wav', start: at('s30', 'लालच'), dur: 6, vol: 0.4 },
    { id: 'fx_sh7', file: 'shimmer.wav', start: at('s31', 'रेत'), dur: 3, vol: 0.45 },
  ];
}

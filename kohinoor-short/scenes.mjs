// कोहिनूर — vertical Short (1080x1920), with burned-in captions. Reuses lib/jewels.mjs objects.
import * as L from '../lib/inkamber.mjs';
import * as X from '../lib/space.mjs';
import * as MU from '../lib/mumbai.mjs';
import * as J from '../lib/jewels.mjs';
import { fonts, css as baseCss, HF, tag, big, C } from '../lib/hindi-film.mjs';
const { P, g } = L;
export { fonts };
export const size = [1080, 1920];
export const captions = { words: 4 };
export const title = 'कोहिनूर — शापित हीरा? (Short)';
export const css = baseCss + `
.cap{position:absolute;left:50px;right:50px;top:1330px;text-align:center;font:800 78px/1.25 ${HF};color:#FFF6DA;opacity:0;z-index:45;
  text-shadow:0 0 0 #000,-5px -5px 0 #1A0F14,5px -5px 0 #1A0F14,-5px 5px 0 #1A0F14,5px 5px 0 #1A0F14,0 8px 24px rgba(0,0,0,.7)}
.pill{position:absolute;left:50%;top:70px;transform:translateX(-50%);z-index:44;padding:10px 34px;border-radius:40px;background:rgba(20,10,16,.78);
  border:3px solid #E2B04A;color:#F0C860;font:800 40px ${HF};white-space:nowrap;box-shadow:0 0 26px rgba(240,200,96,.45)}
.pill b{color:#FFF6DA;margin-left:10px}`;
export const defs = () => X.spaceDefs() + MU.mumbaiDefs() + J.jewelDefs();

const pill = (n, t) => `<div class="pill">श्राप ${n}/4<b>${t}</b></div>`;
function gem(A, sel = '.diamond', k = 1, t0 = 0) {
  A.loop(`${sel} .rays`, { rotation: 0, ...C }, { rotation: 14, ...C }, 2.6, t0);
  A.loop(`${sel} .shine`, { x: 0 }, { x: 780 * k }, 1.6, t0, 'power2.inOut');
  for (let i = 0; i < 4; i++) A.loop(`${sel} .sp${i} .st`, { scale: 0.15, opacity: 0.2, ...C }, { scale: 1, opacity: 1, ...C }, 0.45 + i * 0.17, t0 + i * 0.2);
}
const up = (A, sel, t) => A.tween(sel, t, 0.8, { opacity: 0, y: 80 }, { opacity: 1, y: 0 }, 'power3.out');
const flash = (A, t) => { A.tween('.flash', t, 0.08, { opacity: 0 }, { opacity: 0.85 }, 'none'); A.tween('.flash', t + 0.08, 0.5, { opacity: 0.85 }, { opacity: 0 }, 'power2.out'); };
const FLASH = `<rect class="flash" x="-100" y="-100" width="1280" height="2120" fill="#FFF3D0" opacity="0"/>`;
const RED = `<rect class="red" x="-100" y="-100" width="1280" height="2120" fill="#7A0F1E" opacity="0"/>`;

export const scenes = {
  s01(A) {
    A.tween('.hero', 0.1, 1.4, { scale: 0.1, opacity: 0, ...C }, { scale: 1, opacity: 1, ...C }, 'expo.out');
    gem(A, '.hero', 1.6);
    A.tween('.title', 0.5, 0.9, { opacity: 0, scale: 1.8, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    const t = A.cue('शापित');
    A.tween('.red', t, 0.6, { opacity: 0 }, { opacity: 0.55 }, 'power2.out');
    flash(A, t); flash(A, t + 0.9);
    A.tween('.bolt', t, 0.06, { opacity: 0 }, { opacity: 1 }, 'none'); A.tween('.bolt', t + 0.5, 0.3, { opacity: 1 }, { opacity: 0 }, 'none');
    A.pop('.cursed', t);
    A.camera({ scale: 1.0, x: 0 }, { scale: 1.15, x: 0 }, 'sine.inOut');
    return { svg: `${J.velvet()}${RED}${big(540, 330, 'कोहिनूर', { size: 190, color: '#FFF6DA', cls: 'title' })}${J.lightning(200, 420, 1.3)}${J.lightning(900, 380, 1.1)}
      ${J.diamond(540, 800, 1.7, { cls: 'diamond hero', seed: 1, rayR: 560 })}${tag(540, 1170, 'शापित?', { size: 64, fill: P.brick2, color: P.snow, cls: 'tag cursed' })}${FLASH}` };
  },

  s02(A) {
    up(A, '.throne', 0.1);
    gem(A, '.throne .diamond', 0.3);
    A.pop('.sj', A.cue('मयूर'));
    const n = A.cue('नादिर');
    A.tween('.throne', n - 0.2, 0.6, { opacity: 1, scale: 1, ...C }, { opacity: 0, scale: 0.7, ...C }, 'power2.in');
    A.fadeOut('.sj', n - 0.2, 0.4);
    up(A, '.nadir', n + 0.2);
    A.pop('.nn', n + 0.6);
    A.tween('.loot', A.cue('लूटकर'), 1.6, { x: 0, y: 0, opacity: 0 }, { x: 0, y: -380, opacity: 1 }, 'power2.inOut');
    gem(A, '.loot .diamond', 0.3);
    const k = A.cue('मारा');
    A.tween('.red', k, 0.5, { opacity: 0 }, { opacity: 0.6 }, 'power2.out'); flash(A, k);
    A.pop('.kill', k);
    return { svg: `${J.velvet()}${RED}${g('throne', `${J.peacockThrone(540, 1150, 0.95)}${J.diamond(557, 470, 0.22, { cls: 'diamond', rayR: 120 })}`)}
      ${tag(540, 230, 'शाहजहाँ का मयूर सिंहासन', { size: 46, fill: J.J.gold, cls: 'tag sj' })}
      ${J.nadir(540, 1220, 1.5)}${g('loot', J.diamond(840, 820, 0.4, { cls: 'diamond', rayR: 200 }))}${tag(540, 250, 'नादिर शाह — 1739 की लूट', { size: 46, fill: J.J.gold, cls: 'tag nn' })}
      ${tag(540, 360, '1747: अपने ही अफ़सरों ने मारा', { size: 44, fill: P.brick2, color: P.snow, cls: 'tag kill' })}${FLASH}`, over: pill(1, 'नादिर शाह') };
  },

  s03(A) {
    up(A, '.afghan', 0.1);
    A.pop('.blind', A.cue('अंधा'));
    A.tween('.red', A.cue('अंधा'), 0.5, { opacity: 0 }, { opacity: 0.45 }, 'power2.out');
    A.tween('.red', A.cue('रणजीत') - 0.3, 0.5, { opacity: 0.45 }, { opacity: 0 }, 'power2.out');
    const r = A.cue('रणजीत');
    up(A, '.ranjit', r);
    A.pop('.rn', r + 0.3);
    A.tween('.rd', r + 0.2, 1.0, { opacity: 0, scale: 0.2, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(1.8)');
    gem(A, '.rd', 0.35);
    const b = A.cue('बिखर');
    A.tween('.crack', b, 0.6, { opacity: 0 }, { opacity: 1 }, 'power2.out');
    A.pop('.pj', b);
    return { svg: `${J.velvet()}${RED}${J.afghanKing(280, 1080, 1.15)}${tag(280, 240, 'अफ़ग़ान गद्दी', { size: 44, fill: J.J.gold, cls: 'tag af' })}${tag(280, 340, 'भाई ने भाई को अंधा किया', { size: 34, fill: P.brick2, color: P.snow, cls: 'tag blind' })}
      ${J.ranjit(790, 1220, 0.95)}${J.diamond(790, 560, 0.4, { cls: 'diamond rd', rayR: 230 })}${tag(790, 1160, 'महाराजा रणजीत सिंह, 1813', { size: 34, fill: J.J.gold, cls: 'tag rn' })}
      <path class="crack" d="M540 120l-40 160l60 90l-70 140l50 110l-60 160l40 140" stroke="#1A0F14" stroke-width="10" fill="none" opacity="0"/>
      ${tag(540, 1240, '1839: मौत, फिर पंजाब बिखरा', { size: 40, fill: P.brick2, color: P.snow, cls: 'tag pj' })}`, over: pill(2, 'अफ़ग़ान · पंजाब') };
  },

  s04(A) {
    A.tween('.yr49', 0.1, 0.9, { opacity: 0, scale: 1.8, ...C }, { opacity: 1, scale: 1, ...C }, 'power3.out');
    up(A, '.duleep', 0.3);
    A.pop('.age', A.cue('दस'));
    gem(A, '.dk', 0.3);
    const t = A.cue('ले');
    A.tween('.dk', t, 1.4, { x: 0, y: 0, opacity: 1 }, { x: 420, y: -560, opacity: 0 }, 'power2.in');
    A.tween('.flag', t, 0.8, { opacity: 0, x: 120 }, { opacity: 1, x: 0 }, 'power3.out');
    A.pop('.took', t + 0.4);
    return { svg: `${J.velvet()}${big(540, 400, '1849', { size: 200, color: J.J.gold, cls: 'yr49' })}${J.duleep(540, 1220, 1.5)}${J.diamond(700, 900, 0.35, { cls: 'diamond dk', rayR: 200 })}
      ${tag(540, 1180, 'दलीप सिंह — उम्र सिर्फ़ 10 साल', { size: 40, fill: J.J.gold, cls: 'tag age' })}
      ${g('flag', `<rect x="840" y="430" width="10" height="260" fill="${P.ink}"/><rect x="850" y="430" width="160" height="100" fill="#C2263A" stroke="${P.ink}" stroke-width="4"/>`)}
      ${tag(540, 500, 'अंग्रेज़ों ने हीरा ले लिया', { size: 46, fill: P.brick2, color: P.snow, cls: 'tag took' })}`, over: pill(3, 'दलीप सिंह') };
  },

  s05(A) {
    up(A, '.cr', 0.1);
    gem(A, '.cr .diamond', 0.4);
    A.pop('.qn', A.cue('रानियों'));
    const t = A.cue('टावर');
    A.tween('.cr, .qn', t - 0.2, 0.6, { opacity: 1, scale: 1, ...C }, { opacity: 0, scale: 0.6, ...C }, 'power2.in');
    up(A, '.tower', t);
    A.pop('.ldn', t + 0.4);
    const q = A.cue('श्राप');
    A.tween('.vs', q, 0.6, { opacity: 0, scale: 0.4, ...C }, { opacity: 1, scale: 1, ...C }, 'back.out(2)');
    const c = A.cue('पूरी');
    A.tween('.cta', c, 0.6, { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, 'back.out(1.6)');
    A.loop('.cta', { scale: 1, ...C }, { scale: 1.06, ...C }, 0.6, c + 0.6);
    return { svg: `${J.velvet()}${J.crown(540, 800, 1.35, { koh: true, cls: 'crown cr' })}${tag(540, 920, 'सिर्फ़ रानियों ने पहना', { size: 44, fill: J.J.gold, cls: 'tag qn' })}
      ${J.towerLondon(540, 1190, 1.35)}${tag(540, 1240, 'आज: टावर ऑफ़ लंदन', { size: 40, fill: P.snow, cls: 'tag ldn' })}
      ${g('vs', `${tag(300, 230, 'श्राप?', { size: 60, fill: P.brick2, color: P.snow })}${tag(780, 230, 'लालच?', { size: 60, fill: J.J.gold })}`)}
      ${g('cta', tag(540, 360, 'पूरी कहानी → चैनल पर', { size: 52, fill: '#FFF6DA' }))}`, over: pill(4, 'ब्रिटेन') };
  },
};

export function sfx(clips) {
  const by = Object.fromEntries(clips.filter((c) => c.kind === 'scene').map((c) => [c.id, c]));
  const total = clips.at(-1).start + clips.at(-1).dur;
  const at = (id, w, off = 0) => by[id].start + (by[id].sc.words.find((x) => x.w.includes(w))?.s ?? 0) + off;
  return [
    { id: 'm_bed', file: 'music.wav', start: 0, dur: Math.min(70, total), vol: 0.2, fadeIn: 0.5, fadeOut: 2 },
    { id: 'fx_sh1', file: 'shimmer.wav', start: 0.1, dur: 3, vol: 0.5 },
    { id: 'fx_th1', file: 'thunder.wav', start: at('s01', 'शापित'), dur: 4, vol: 0.55 },
    ...['s02', 's03', 's04', 's05'].map((s) => ({ id: `fx_wh_${s}`, file: 'whoosh.wav', start: by[s].start, dur: 1.4, vol: 0.45 })),
    { id: 'fx_dr', file: 'drums.wav', start: at('s02', 'नादिर'), dur: by.s02.start + by.s02.dur - at('s02', 'नादिर'), vol: 0.35, fadeIn: 0.3, fadeOut: 1 },
    { id: 'fx_boom', file: 'boom.wav', start: at('s02', 'मारा'), dur: 3, vol: 0.45 },
    { id: 'fx_hb', file: 'heartbeat.wav', start: by.s04.start, dur: by.s04.dur, vol: 0.5, fadeOut: 0.5 },
    { id: 'fx_sh2', file: 'shimmer.wav', start: at('s05', 'रानियों'), dur: 3, vol: 0.45 },
    { id: 'fx_bell', file: 'bell.wav', start: at('s05', 'श्राप'), dur: 5, vol: 0.4 },
  ];
}

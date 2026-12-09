// Toon — expressive comic characters + painted-style ocean backgrounds (Bermuda Triangle and later videos).
// Characters are drawn in local units (feet at 0,0, ~560 tall) and placed with a transform,
// so the outer <g class> stays free for GSAP. Strokes scale with the figure: a comic ink look.
import { P, g, rng } from './inkamber.mjs';
const f = (n) => Math.round(n * 10) / 10;
const INK = '#1E1612';
const SK = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const SK3 = `stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;

export const T = {
  skin: ['#F2C9A0', '#E0A878', '#C68A5C', '#9C6440', '#F6D7BC'],
  hair: ['#2A1E16', '#5A3A22', '#8A5A2E', '#C9C2B8', '#E3B45A', '#1A1A1A'],
  sea: '#2E6E8E', sea2: '#1D4F6A', deep: '#0F2E42', foam: '#EAF4F4', sky: '#9FD0E6',
};

export function toonDefs() {
  return `
  <linearGradient id="tsky_day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5FA8D3"/><stop offset="0.6" stop-color="#A8D8EA"/><stop offset="1" stop-color="#F4E9C8"/></linearGradient>
  <linearGradient id="tsky_dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B3A6B"/><stop offset="0.45" stop-color="#B0587A"/><stop offset="0.8" stop-color="#F09A5A"/><stop offset="1" stop-color="#F8D27A"/></linearGradient>
  <linearGradient id="tsky_storm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E2530"/><stop offset="0.55" stop-color="#3C4A57"/><stop offset="1" stop-color="#6E7F86"/></linearGradient>
  <linearGradient id="tsky_night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070B1C"/><stop offset="0.6" stop-color="#16244A"/><stop offset="1" stop-color="#2E4470"/></linearGradient>
  <linearGradient id="tsea_day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3D8FB0"/><stop offset="0.5" stop-color="#2A6D8E"/><stop offset="1" stop-color="#174A66"/></linearGradient>
  <linearGradient id="tsea_dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B86A6A"/><stop offset="0.25" stop-color="#5A4C78"/><stop offset="1" stop-color="#1E2A4A"/></linearGradient>
  <linearGradient id="tsea_storm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3D5560"/><stop offset="0.5" stop-color="#243A45"/><stop offset="1" stop-color="#121F27"/></linearGradient>
  <linearGradient id="tsea_night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1C3058"/><stop offset="1" stop-color="#060C1E"/></linearGradient>
  <linearGradient id="tdeep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A7FA6"/><stop offset="0.35" stop-color="#11486A"/><stop offset="1" stop-color="#020A16"/></linearGradient>
  <radialGradient id="tsun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFF6D0"/><stop offset="0.25" stop-color="#FFE08A" stop-opacity="0.9"/><stop offset="1" stop-color="#FFC060" stop-opacity="0"/></radialGradient>
  <radialGradient id="tmoon" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#F4F2E0" stop-opacity="0.9"/><stop offset="1" stop-color="#9FB4E0" stop-opacity="0"/></radialGradient>
  <radialGradient id="tspot" cx="0.5" cy="0.4" r="0.6"><stop offset="0" stop-color="#FFF4D6" stop-opacity="0.55"/><stop offset="1" stop-color="#FFF4D6" stop-opacity="0"/></radialGradient>
  <linearGradient id="tcloud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#C9D8E2"/></linearGradient>
  <linearGradient id="tcloudS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5D6A78"/><stop offset="1" stop-color="#2C3440"/></linearGradient>
  <linearGradient id="tcloudD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7C9A8"/><stop offset="1" stop-color="#9A6A88"/></linearGradient>
  <linearGradient id="thull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A5F66"/><stop offset="1" stop-color="#2E3238"/></linearGradient>
  <linearGradient id="tmetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9AA7B0"/><stop offset="1" stop-color="#56636C"/></linearGradient>
  <linearGradient id="tnavy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7C8B6A"/><stop offset="1" stop-color="#4E5A40"/></linearGradient>
  <linearGradient id="twood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9A6234"/><stop offset="1" stop-color="#5E3818"/></linearGradient>
  <linearGradient id="troom" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E4A4E"/><stop offset="1" stop-color="#202A2E"/></linearGradient>
  <linearGradient id="tlib" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6B4A30"/><stop offset="1" stop-color="#3A2616"/></linearGradient>
  <radialGradient id="tlamp" cx="0.5" cy="0.2" r="0.8"><stop offset="0" stop-color="#FFE3A0" stop-opacity="0.75"/><stop offset="1" stop-color="#FFE3A0" stop-opacity="0"/></radialGradient>
  <radialGradient id="tfire" cx="0.5" cy="0.6" r="0.6"><stop offset="0" stop-color="#FFF3B0"/><stop offset="0.4" stop-color="#FF9A2E"/><stop offset="1" stop-color="#C2261A" stop-opacity="0"/></radialGradient>
  <radialGradient id="tvortex" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#020812"/><stop offset="0.5" stop-color="#0E3550"/><stop offset="1" stop-color="#2A6D8E" stop-opacity="0"/></radialGradient>
  <filter id="tsoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="tblur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
  <filter id="tdrop" x="-10%" y="-10%" width="130%" height="130%"><feDropShadow dx="0" dy="10" stdDeviation="8" flood-color="#000" flood-opacity="0.35"/></filter>`;
}

// ---------------- characters ----------------
const ARMS = {
  down: [[-74, -232, -72, -158], [74, -232, 72, -158]],
  point: [[-74, -232, -72, -158], [130, -300, 205, -318]],
  point2: [[-74, -232, -72, -158], [118, -360, 165, -440]],
  cheeks: [[-100, -290, -64, -392], [100, -290, 64, -392]],
  up: [[-112, -378, -126, -470], [112, -378, 126, -470]],
  hold: [[-86, -228, -26, -252], [86, -228, 26, -252]],
  mic: [[-74, -232, -72, -158], [104, -250, 66, -334]],
  chin: [[-70, -226, 0, -214], [78, -252, 22, -356]],
  hips: [[-150, -236, -66, -180], [150, -236, 66, -180]],
  wave: [[-74, -232, -72, -158], [112, -340, 128, -446]],
  salute: [[-74, -232, -72, -158], [108, -380, 44, -468]],
  shrug: [[-96, -252, -134, -318], [96, -252, 134, -318]],
  head: [[-110, -380, -60, -500], [110, -380, 60, -500]], // hands on head (despair)
  wheel: [[-80, -250, -40, -300], [80, -250, 40, -300]],
};
const OUTFIT = {
  pilot: { top: '#7A4A26', top2: '#5E3618', pants: '#8C7A52', collar: '#E8DCC0' },
  sailor: { top: '#F4F1EA', top2: '#D8D4CA', pants: '#2A3A5E', collar: '#2A3A5E' },
  officer: { top: '#2A3550', top2: '#1C2438', pants: '#2A3550', buttons: '#E2B04A', tie: '#1A1A1A', shirt: '#F4F1EA' },
  khaki: { top: '#B8A47A', top2: '#988656', pants: '#A8946A', tie: '#3A3020', shirt: '#C9B88E' },
  suit: { top: '#5A5E66', top2: '#44474E', pants: '#44474E', tie: '#A23B2A', shirt: '#F4F1EA' },
  sweater: { top: '#7A8A5A', top2: '#5E6E42', pants: '#5A4A3A', shirt: '#F4F1EA' },
  labcoat: { top: '#F4F6F6', top2: '#D6DCDC', pants: '#3A4A5A', shirt: '#6FA0C8', tie: '#2A3A5E' },
  doublet: { top: '#9A2A2A', top2: '#6E1A1A', pants: '#2E2420', trim: '#E2B04A' },
  coast: { top: '#E8742A', top2: '#C25A18', pants: '#2A3550' },
  tourist: { top: '#2FA39A', top2: '#1F7E76', pants: '#E8D8B0', flowers: true },
  dress: { top: '#C25A7A', top2: '#9A3A5A', dress: true },
  radio: { top: '#C9B88E', top2: '#A8946A', pants: '#5E5A48', tie: '#3A3020', shirt: '#C9B88E' },
  pilgrim: { top: '#E8862A', top2: '#C46A18', pants: '#F2ECDC' },
  royal: { top: '#7A1E3A', top2: '#5A1028', pants: '#F2ECDC', buttons: '#E2B04A', trim: '#E2B04A' },
  porter: { top: '#7A6A52', top2: '#5E5040', pants: '#4E4436', blanket: true },
  parka: { top: '#D8402A', top2: '#A82E1C', pants: '#2E3A4A', zip: true },
  kurta: { top: '#F2ECDC', top2: '#D8CFB8', pants: '#F2ECDC' },
  lehenga: { top: '#C2263A', top2: '#8E1A2A', dress: true, trim: '#E2B04A' },
  peasant: { top: '#8A6A4A', top2: '#6A4E32', pants: '#5A4A3A', shirt: '#E8DCC0' },
  peasantF: { top: '#5A7A9A', top2: '#40607E', dress: true, trim: '#E8DCC0' },
  peasantR: { top: '#A84A3A', top2: '#80342A', dress: true, trim: '#E8DCC0' },
  monk: { top: '#6A4E32', top2: '#4E3822', dress: true },
  physician: { top: '#2A2A34', top2: '#1A1A22', dress: true, trim: '#C9A24A' },
};

function eyesMouth(e, gx, gy) {
  // returns { eyes, brows, mouth, extra }
  const E = { rx: 15, ry: 19, pr: 8, by: -470, brow: 'flat', mouth: 'smile', sweat: false, blush: false, closed: false };
  const X = { neutral: {}, smile: { mouth: 'smile' }, talk: { mouth: 'talk' }, happy: { closed: true, mouth: 'grin', blush: true, brow: 'arch' },
    shock: { rx: 18, ry: 25, pr: 5, by: -486, brow: 'arch', mouth: 'O' }, scared: { rx: 17, ry: 23, pr: 5, by: -482, brow: 'worry', mouth: 'grimace', sweat: true },
    angry: { pr: 8, brow: 'angry', mouth: 'shout' }, worried: { brow: 'worry', mouth: 'frown', sweat: true }, sad: { brow: 'worry', mouth: 'frown' },
    think: { brow: 'raise', mouth: 'side' }, sly: { ry: 12, brow: 'angry', mouth: 'smirk' }, scream: { rx: 18, ry: 25, pr: 4, by: -488, brow: 'worry', mouth: 'scream', sweat: true },
    proud: { closed: true, mouth: 'smile', brow: 'arch' } }[e] || {};
  Object.assign(E, X);
  let eyes = '';
  for (const s of [-1, 1]) {
    const cx = s * 28, cy = -432;
    if (E.closed) eyes += `<path d="M${cx - 15} ${cy + 4}q15 -16 30 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
    else eyes += `<ellipse cx="${cx}" cy="${cy}" rx="${E.rx}" ry="${E.ry}" fill="#FFFFFF" ${SK3}/><circle cx="${cx + gx}" cy="${cy + gy}" r="${E.pr}" fill="${INK}"/><circle cx="${cx + gx + E.pr * 0.35}" cy="${cy + gy - E.pr * 0.4}" r="${f(E.pr * 0.32)}" fill="#FFF"/>`;
  }
  const by = E.by; let brows = '';
  const bw = (s, d) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  for (const s of [-1, 1]) {
    const x0 = s * 14, x1 = s * 44;
    if (E.brow === 'flat') brows += bw(s, `M${x0} ${by + 6}Q${s * 30} ${by - 2} ${x1} ${by + 4}`);
    if (E.brow === 'arch') brows += bw(s, `M${x0} ${by + 4}Q${s * 30} ${by - 12} ${x1} ${by + 2}`);
    if (E.brow === 'worry') brows += bw(s, `M${x0} ${by - 8}Q${s * 30} ${by - 4} ${x1} ${by + 8}`);
    if (E.brow === 'angry') brows += bw(s, `M${x0} ${by + 16}L${x1} ${by + 2}`);
    if (E.brow === 'raise') brows += bw(s, s < 0 ? `M${x0} ${by + 6}Q${s * 30} ${by + 2} ${x1} ${by + 6}` : `M${x0} ${by - 4}Q${s * 30} ${by - 18} ${x1} ${by - 6}`);
  }
  const my = -382; let mouth = '';
  const dark = '#5A1A1A', tongue = '#D8586A';
  switch (E.mouth) {
    case 'smile': mouth = `<path d="M-20 ${my - 4}q20 18 40 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`; break;
    case 'grin': mouth = `<path d="M-26 ${my - 8}q26 34 52 0z" fill="${dark}" ${SK3}/><path d="M-22 ${my - 6}h44v6q-22 4 -44 0z" fill="#FFF"/>`; break;
    case 'talk': mouth = `<g class="mo"><ellipse cx="0" cy="${my}" rx="14" ry="9" fill="${dark}" ${SK3}/><ellipse cx="0" cy="${my + 4}" rx="7" ry="3.5" fill="${tongue}"/></g>`; break;
    case 'O': mouth = `<ellipse class="mo" cx="0" cy="${my + 2}" rx="15" ry="21" fill="${dark}" ${SK3}/><ellipse cx="0" cy="${my + 14}" rx="9" ry="5" fill="${tongue}"/>`; break;
    case 'scream': mouth = `<path class="mo" d="M-26 ${my - 14}q26 -8 52 0q4 40 -26 44q-30 -4 -26 -44z" fill="${dark}" ${SK3}/><path d="M-22 ${my - 12}q22 -6 44 0v6h-44z" fill="#FFF"/><ellipse cx="0" cy="${my + 20}" rx="12" ry="6" fill="${tongue}"/>`; break;
    case 'grimace': mouth = `<rect x="-24" y="${my - 12}" width="48" height="22" rx="8" fill="#FFF" ${SK3}/><path d="M-24 ${my - 1}h48M-12 ${my - 12}v22M0 ${my - 12}v22M12 ${my - 12}v22" stroke="${INK}" stroke-width="2.5"/>`; break;
    case 'frown': mouth = `<path d="M-18 ${my + 6}q18 -16 36 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`; break;
    case 'shout': mouth = `<path class="mo" d="M-24 ${my - 6}q24 -12 48 0q-4 30 -24 30q-20 0 -24 -30z" fill="${dark}" ${SK3}/><path d="M-20 ${my - 7}q20 -8 40 0v5h-40z" fill="#FFF"/>`; break;
    case 'side': mouth = `<path d="M-6 ${my}q12 4 24 -6" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`; break;
    case 'smirk': mouth = `<path d="M-18 ${my}q20 10 36 -10" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`; break;
  }
  let extra = '';
  if (E.blush) extra += `<ellipse cx="-46" cy="-400" rx="14" ry="8" fill="#E86A6A" opacity="0.45"/><ellipse cx="46" cy="-400" rx="14" ry="8" fill="#E86A6A" opacity="0.45"/>`;
  if (E.sweat) extra += `<path class="sweat" d="M70 -478q10 18 0 26q-10 -8 0 -26z" fill="#BFE6F6" ${SK3}/>`;
  return { eyes: g('eyes', eyes), brows, mouth, extra };
}

function hairHat(st, hc, o) {
  const back = [], front = [];
  switch (st) {
    case 'short': front.push(`<path d="M-76 -436q-6 -86 76 -94q82 8 76 94q-14 -40 -40 -46q-10 14 -36 10q-22 -2 -30 -14q-34 10 -46 50z" fill="${hc}" ${SK}/>`); break;
    case 'side': front.push(`<path d="M-76 -430q-8 -94 78 -100q82 6 74 96q-8 -36 -26 -50q-40 26 -100 10q-18 18 -26 44z" fill="${hc}" ${SK}/>`); break;
    case 'bald': front.push(`<path d="M-74 -420q-6 -26 4 -44q6 26 4 52zM74 -420q6 -26 -4 -44q-6 26 -4 52z" fill="${hc}" ${SK3}/>`); break;
    case 'curly': front.push(`<path d="M-78 -440q-20 -40 10 -66q10 -40 50 -34q20 -26 54 -6q40 -4 42 38q30 26 0 70q-10 -40 -34 -48q-50 20 -100 0q-20 20 -22 46z" fill="${hc}" ${SK}/>`); break;
    case 'bun': back.push(`<circle cx="0" cy="-528" r="34" fill="${hc}" ${SK}/>`); front.push(`<path d="M-78 -420q-10 -104 78 -108q88 4 78 108q-10 -50 -40 -64q-40 30 -100 6q-12 20 -16 58z" fill="${hc}" ${SK}/>`); break;
    case 'long': back.push(`<path d="M-84 -440q-20 120 10 170h148q30 -50 10 -170z" fill="${hc}" ${SK}/>`); front.push(`<path d="M-80 -420q-8 -110 80 -112q88 2 80 112q-14 -54 -80 -64q-66 10 -80 64z" fill="${hc}" ${SK}/>`); break;
    case 'pilot':
      front.push(`<path d="M-82 -410q-6 -128 82 -128q88 0 82 128l-6 40q-14 6 -22 -4v-46q-50 -40 -108 0v46q-8 10 -22 4z" fill="#6A4022" ${SK}/><path d="M-50 -520q50 -20 100 0" stroke="#3E2410" stroke-width="4" fill="none"/>`);
      front.push(`<g class="goggles"><rect x="-64" y="-500" width="128" height="16" rx="8" fill="#3E2A1A" ${SK3}/><circle cx="-30" cy="-492" r="22" fill="#9FD0E6" ${SK}/><circle cx="30" cy="-492" r="22" fill="#9FD0E6" ${SK}/><path d="M-38 -498l10 -8M22 -498l10 -8" stroke="#FFF" stroke-width="4" stroke-linecap="round"/></g>`); break;
    case 'sailor': front.push(`<path d="M-76 -436q-6 -60 76 -70q82 10 76 70q-14 -30 -40 -34q-36 14 -72 0q-28 6 -40 34z" fill="${hc}" ${SK}/><path d="M-62 -500q62 -40 124 0v-22q-62 -36 -124 0z" fill="#FFFFFF" ${SK}/><path d="M-70 -500q70 -14 140 0q0 12 -8 16q-62 -10 -124 0q-8 -4 -8 -16z" fill="#F4F1EA" ${SK}/>`); break;
    case 'officer': case 'captain': {
      const cap = st === 'officer' ? '#F4F1EA' : '#2A3550';
      front.push(`<path d="M-76 -436q-6 -60 76 -70q82 10 76 70q-14 -30 -40 -34q-36 14 -72 0q-28 6 -40 34z" fill="${hc}" ${SK}/><path d="M-86 -520q86 -54 172 0q-6 26 -14 30h-144q-8 -4 -14 -30z" fill="${cap}" ${SK}/><path d="M-72 -490h144v18h-144z" fill="#1A1A1A" ${SK3}/><path d="M-74 -474q74 34 148 0q-30 22 -74 24q-44 -2 -74 -24z" fill="#111" ${SK3}/><circle cx="0" cy="-500" r="10" fill="#E2B04A" ${SK3}/>`); break; }
    case 'columbus': back.push(`<path d="M-84 -440q-16 110 14 150h140q30 -40 14 -150z" fill="${hc}" ${SK}/>`); front.push(`<path d="M-96 -500q96 -70 192 0q-20 18 -96 18q-76 0 -96 -18z" fill="#3A2A4A" ${SK}/><path d="M-60 -510q60 -70 120 0z" fill="#3A2A4A" ${SK}/><path d="M-80 -430q-6 -40 10 -60h140q16 20 10 60q-20 -36 -80 -40q-60 4 -80 40z" fill="${hc}" ${SK}/>`); break;
    case 'headset': front.push(`<path d="M-76 -436q-6 -86 76 -94q82 8 76 94q-14 -40 -40 -46q-10 14 -36 10q-22 -2 -30 -14q-34 10 -46 50z" fill="${hc}" ${SK}/><path d="M-82 -430q0 -120 82 -120q82 0 82 120" fill="none" stroke="#2A2A2A" stroke-width="10"/><rect x="-100" y="-456" width="28" height="52" rx="12" fill="#3A3A3A" ${SK3}/><rect x="72" y="-456" width="28" height="52" rx="12" fill="#3A3A3A" ${SK3}/><path d="M-86 -410q10 50 60 34" stroke="#2A2A2A" stroke-width="5" fill="none"/><circle cx="-24" cy="-376" r="8" fill="#2A2A2A"/>`); break;
    case 'cap': front.push(`<path d="M-76 -436q-6 -60 76 -70q82 10 76 70q-14 -30 -40 -34q-36 14 -72 0q-28 6 -40 34z" fill="${hc}" ${SK}/><path d="M-76 -470q-4 -70 76 -72q80 2 76 72z" fill="${o.capColor || '#2A3550'}" ${SK}/><path d="M20 -474q60 -6 96 10q-30 12 -96 4z" fill="${o.capColor || '#2A3550'}" ${SK}/>`); break;
    case 'turban': front.push(`<path d="M-80 -440q-10 -96 80 -100q90 4 80 100q-30 -24 -80 -20q-50 -4 -80 20z" fill="${o.capColor || '#E2B04A'}" ${SK}/><path d="M-76 -470q76 -50 152 0M-70 -500q70 -40 140 0" stroke="#000" stroke-opacity="0.18" stroke-width="6" fill="none"/><circle cx="0" cy="-506" r="12" fill="#C2263A" ${SK3}/><path d="M0 -518q10 -40 30 -50" stroke="#F4F1EA" stroke-width="6" fill="none"/>`); break;
    case 'crown': front.push(`<path d="M-76 -436q-6 -60 76 -70q82 10 76 70q-14 -30 -40 -34q-36 14 -72 0q-28 6 -40 34z" fill="${hc}" ${SK}/><path d="M-64 -490l10 -60l30 36l24 -52l24 52l30 -36l10 60z" fill="#E2B04A" ${SK}/><circle cx="0" cy="-506" r="9" fill="#C2263A"/>`); break;
    case 'topi': front.push(`<path d="M-76 -436q-6 -60 76 -70q82 10 76 70q-14 -30 -40 -34q-36 14 -72 0q-28 6 -40 34z" fill="${hc}" ${SK}/><path d="M-70 -478l10 -48h120l10 48z" fill="${o.capColor || '#2A3A2A'}" ${SK}/><path d="M-66 -492h132" stroke="#C2263A" stroke-width="7"/>`); break;
    case 'beanie': front.push(`<path d="M-80 -440q-6 -110 80 -112q86 2 80 112z" fill="${o.capColor || '#2A6AB0'}" ${SK}/><path d="M-82 -452h164v-22h-164z" fill="#F4F1EA" ${SK3}/><circle cx="0" cy="-556" r="20" fill="#F4F1EA" ${SK3}/>`); break;
    case 'none': break;
  }
  return { back: back.join(''), front: front.join('') };
}

// guy(x, y, s, { skin, hair, hairColor, outfit, pose, face, dir, gaze:[gx,gy], glasses, mustache, beard, prop, cls })
export function guy(x, y, s = 1, o = {}) {
  const skin = o.skin || T.skin[0], hc = o.hairColor || T.hair[0], out = OUTFIT[o.outfit || 'suit'], dir = o.dir || 1;
  const [L, R] = ARMS[o.pose || 'down'];
  const fm = eyesMouth(o.face || 'neutral', ...(o.gaze || [2, 2]));
  const hh = hairHat(o.hair || 'short', hc, o);
  const arm = ([ex, ey, hx, hy], sx) => {
    const sh = `${sx * 58} -306`;
    return `<path d="M${sh}Q${ex} ${ey} ${hx} ${hy}" fill="none" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M${sh}Q${ex} ${ey} ${hx} ${hy}" fill="none" stroke="${out.top}" stroke-width="24" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="16" fill="${skin}" ${SK3}/>`;
  };
  const frontArms = ['cheeks', 'head', 'mic', 'chin', 'salute', 'hold', 'wheel'].includes(o.pose);
  let legs;
  if (out.dress) legs = `<path d="M-52 -170l-34 150h172l-34 -150z" fill="${out.top}" ${SK}/>${out.trim ? `<path d="M-80 -34h160" stroke="${out.trim}" stroke-width="10"/>` : ''}<rect x="-30" y="-24" width="18" height="20" fill="${skin}"/><rect x="12" y="-24" width="18" height="20" fill="${skin}"/>`;
  else legs = `<path d="M-46 -160h40l-4 150h-34zM6 -160h40l-2 150h-34z" fill="${out.pants}" ${SK}/>`;
  const shoes = `<path d="M-48 -14h40q6 14 -4 16h-44q-6 -8 8 -16zM8 -14h40q14 8 8 16h-44q-10 -2 -4 -16z" fill="#2A1E16" ${SK3}/>`;
  let torso = `<path d="M-62 -318Q-74 -240 -52 -152L52 -152Q74 -240 62 -318Q0 -340 -62 -318Z" fill="${out.top}" ${SK}/><path d="M-30 -330Q-54 -240 -46 -156L-28 -156Q-36 -240 -18 -330Z" fill="${out.top2}" opacity="0.6"/>`;
  if (out.shirt) torso += `<path d="M-22 -326l22 44l22 -44z" fill="${out.shirt}" ${SK3}/>`;
  if (out.tie) torso += `<path d="M-7 -300h14l6 70l-13 16l-13 -16z" fill="${out.tie}" ${SK3}/>`;
  if (out.buttons) torso += [0, 1, 2].map((i) => `<circle cx="-18" cy="${-270 + i * 36}" r="5" fill="${out.buttons}"/><circle cx="18" cy="${-270 + i * 36}" r="5" fill="${out.buttons}"/>`).join('');
  if (o.outfit === 'sailor') torso += `<path d="M-56 -322l56 70l56 -70l-10 -8l-46 56l-46 -56z" fill="${out.collar}" ${SK3}/><path d="M-12 -262l12 26l12 -26z" fill="#C2263A" ${SK3}/>`;
  if (o.outfit === 'pilot') torso += `<path d="M-60 -322q60 30 120 0l-10 24q-50 26 -100 0z" fill="${out.collar}" ${SK3}/><path d="M0 -296v140" stroke="${INK}" stroke-width="3"/><rect x="-46" y="-250" width="30" height="22" rx="4" fill="${out.top2}" ${SK3}/>`;
  if (o.outfit === 'doublet') torso += `<path d="M0 -326v170M-50 -200h100" stroke="${out.trim}" stroke-width="6"/><path d="M-56 -324q56 30 112 0" fill="none" stroke="#F4F1EA" stroke-width="12"/>`;
  if (o.outfit === 'labcoat') torso += `<path d="M-14 -326l-8 170M14 -326l8 170" stroke="${INK}" stroke-width="3"/><rect x="24" y="-262" width="24" height="30" fill="#E4E8E8" ${SK3}/>`;
  if (o.outfit === 'coast') torso += `<path d="M-60 -250h120" stroke="#F4F1EA" stroke-width="10"/>`;
  if (out.flowers) torso += [[-36, -280], [20, -250], [-20, -200], [34, -190], [4, -296]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="9" fill="#F4D03F"/><circle cx="${a}" cy="${b}" r="4" fill="#E8742A"/>`).join('');
  if (o.outfit === 'royal' || o.outfit === 'lehenga') torso += `<path d="M-56 -324q56 30 112 0M0 -300v140" fill="none" stroke="#E2B04A" stroke-width="7"/>`;
  if (out.blanket) torso += `<path d="M-66 -320q66 50 132 0l-6 90q-60 30 -120 0z" fill="#9A3A2A" ${SK3}/><path d="M-60 -300q60 40 120 0" stroke="#E2B04A" stroke-width="4" fill="none"/>`;
  if (out.zip) torso += `<path d="M0 -326v170" stroke="#1E1612" stroke-width="4"/><path d="M-62 -322q62 -30 124 0l-6 -26q-56 -22 -112 0z" fill="#F4F1EA" ${SK3}/>`;
  if (o.outfit === 'pilgrim' || o.outfit === 'kurta') torso += `<path d="M-14 -326l14 40l14 -40" fill="none" stroke="${INK}" stroke-width="3"/>`;
  if (o.outfit === 'sweater') torso += [0, 1, 2, 3].map((i) => `<path d="M-56 ${-290 + i * 34}h112" stroke="${out.top2}" stroke-width="4" opacity="0.7"/>`).join('');
  const neck = `<rect x="-16" y="-352" width="32" height="34" fill="${skin}" ${SK3}/>`;
  let head = `${hh.back}<circle cx="-74" cy="-424" r="15" fill="${skin}" ${SK3}/><circle cx="74" cy="-424" r="15" fill="${skin}" ${SK3}/><ellipse cx="0" cy="-430" rx="76" ry="82" fill="${skin}" ${SK}/>`;
  head += `<path d="M-60 -380q60 46 120 0q-30 56 -60 54q-30 2 -60 -54z" fill="#000" opacity="0.06"/>`;
  if (o.beard) head += `<path d="M-72 -420q-6 80 72 96q78 -16 72 -96q-20 40 -42 40q-30 -12 -60 0q-22 0 -42 -40z" fill="${hc}" ${SK3}/>`;
  head += `${fm.eyes}${fm.brows}<path d="M-4 -416q12 10 0 18" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  if (o.mustache) head += `<path d="M-30 -398q15 -12 30 -2q15 -10 30 2q-10 12 -30 6q-20 6 -30 -6z" fill="${hc}" ${SK3}/>`;
  head += fm.mouth + fm.extra;
  if (o.glasses) head += `<circle cx="-28" cy="-432" r="24" fill="#DFF2F8" fill-opacity="0.25" stroke="${INK}" stroke-width="5"/><circle cx="28" cy="-432" r="24" fill="#DFF2F8" fill-opacity="0.25" stroke="${INK}" stroke-width="5"/><path d="M-4 -436h8M-52 -436h-22M52 -436h22" stroke="${INK}" stroke-width="5"/>`;
  head += hh.front;
  const prop = o.prop || '';
  const body = `<ellipse cx="0" cy="2" rx="80" ry="12" fill="#000" opacity="0.18"/>${legs}${shoes}${frontArms ? '' : arm(L, -1) + arm(R, 1)}${torso}${neck}<g class="head">${head}</g>${frontArms ? arm(L, -1) + arm(R, 1) : ''}${prop}`;
  return g(o.cls || 'guy', `<g transform="translate(${x} ${y}) scale(${f(s * dir)} ${s})">${body}</g>`);
}

// small props drawn in character-local units (pass as o.prop)
export const props = {
  mic: `<path d="M64 -330q-20 -6 -22 -30" stroke="#222" stroke-width="8" fill="none"/><rect x="30" y="-392" width="26" height="34" rx="12" fill="#3A3A3A" ${SK3}/>`,
  book: (c = '#A23B2A') => `<rect x="-44" y="-292" width="88" height="66" rx="4" fill="${c}" ${SK}/><path d="M0 -292v66" stroke="${INK}" stroke-width="3"/>`,
  paper: `<rect x="-48" y="-300" width="96" height="74" fill="#F7F1E3" ${SK3}/><path d="M-36 -284h72M-36 -270h60M-36 -256h70M-36 -242h50" stroke="#8A7258" stroke-width="4"/>`,
  binoc: `<rect x="-40" y="-452" width="34" height="44" rx="10" fill="#2A2A2A" ${SK3}/><rect x="6" y="-452" width="34" height="44" rx="10" fill="#2A2A2A" ${SK3}/>`,
  logbook: `<rect x="-46" y="-296" width="92" height="70" rx="3" fill="#7A4A26" ${SK}/><path d="M-36 -286h72" stroke="#E2B04A" stroke-width="4"/>`,
  magnifier: `<circle cx="70" cy="-420" r="34" fill="#DFF2F8" fill-opacity="0.35" stroke="#2A2A2A" stroke-width="9"/><path d="M48 -394l-14 26" stroke="#5E3818" stroke-width="12" stroke-linecap="round"/>`,
};

// a crowd of reacting faces (busts) — great for "everyone is shocked" beats
export function crowd(x0, y, n, s = 0.7, o = {}) {
  const r = rng(o.seed || 3); let out = '';
  const faces = o.faces || ['shock', 'scared', 'shock', 'worried', 'scream'];
  const outs = o.outfits || ['suit', 'sailor', 'tourist', 'dress', 'khaki', 'sweater'];
  const hairs = ['short', 'side', 'bun', 'curly', 'bald', 'long'];
  for (let i = 0; i < n; i++) {
    const oi = outs[i % outs.length];
    out += guy(f(x0 + i * (o.gap || 150) + (r() - 0.5) * 30), f(y + (i % 2) * 26), s * (0.9 + r() * 0.2), {
      skin: T.skin[Math.floor(r() * 5)], hairColor: T.hair[Math.floor(r() * 5)], hair: oi === 'dress' ? 'bun' : hairs[i % hairs.length], outfit: oi,
      face: faces[i % faces.length], pose: (o.poses || ['cheeks', 'point2', 'down', 'cheeks', 'up'])[i % 5], dir: r() < 0.5 ? 1 : -1, gaze: [r() * 6 - 3, -3], cls: `cw cw${i}`,
    });
  }
  return g(o.cls || 'crowd', out);
}

// ---------------- environments ----------------
const cloudShape = (cx, cy, w, fill, cls = 'cl', op = 1) => {
  const h = w * 0.32;
  return `<g class="${cls}" opacity="${op}"><path d="M${f(cx - w / 2)} ${cy}q${f(w * 0.05)} ${f(-h)} ${f(w * 0.25)} ${f(-h * 0.8)}q${f(w * 0.12)} ${f(-h * 0.9)} ${f(w * 0.3)} ${f(-h * 0.4)}q${f(w * 0.2)} ${f(-h * 0.5)} ${f(w * 0.3)} ${f(h * 0.4)}q${f(w * 0.15)} ${f(h * 0.1)} ${f(w * 0.15)} ${f(h * 0.8)}z" fill="${fill}"/><path d="M${f(cx - w / 2)} ${cy}h${w}" stroke="#000" stroke-opacity="0.08" stroke-width="10"/></g>`;
};
export function sky(mood = 'day', o = {}) {
  const r = rng(o.seed || 7);
  let out = `<rect x="-200" y="-200" width="2320" height="2400" fill="url(#tsky_${mood})"/>`;
  if (mood === 'day') out += `<circle cx="${o.sunX || 1500}" cy="${o.sunY || 220}" r="260" fill="url(#tsun)"/><circle cx="${o.sunX || 1500}" cy="${o.sunY || 220}" r="60" fill="#FFF6D0"/>`;
  if (mood === 'dusk') out += `<circle cx="${o.sunX || 960}" cy="${o.horizon || 640}" r="420" fill="url(#tsun)"/><circle cx="${o.sunX || 960}" cy="${(o.horizon || 640) - 10}" r="90" fill="#FFD27A" opacity="0.95"/>`;
  if (mood === 'night') { for (let i = 0; i < 120; i++) out += `<circle class="star${i % 3}" cx="${f(r() * 1920)}" cy="${f(r() * 560)}" r="${f(1 + r() * 2.4)}" fill="#FFF" opacity="${f(0.4 + r() * 0.6)}"/>`; out += `<circle cx="${o.moonX || 1560}" cy="180" r="160" fill="url(#tmoon)"/><circle cx="${o.moonX || 1560}" cy="180" r="54" fill="#F4F2E0"/>`; }
  const cf = { day: 'url(#tcloud)', dusk: 'url(#tcloudD)', storm: 'url(#tcloudS)', night: '#1E2C50' }[mood];
  const n = mood === 'storm' ? 9 : 5;
  let cl = '';
  for (let i = 0; i < n; i++) cl += cloudShape(f(-100 + i * (2100 / n) + r() * 120), f(mood === 'storm' ? 120 + r() * 260 : 160 + r() * 200), f(mood === 'storm' ? 420 + r() * 260 : 260 + r() * 200), cf, `cl c${i % 3}`, mood === 'storm' ? 0.95 : 0.85);
  out += g('clouds', cl);
  return out;
}
// layered sea with animated wave rows (.wv0 .. .wv3) and foam
export function sea(horizon = 640, mood = 'day', o = {}) {
  const bot = o.bottom || 1100;
  let out = `<rect x="-200" y="${horizon}" width="2320" height="${bot + 1300 - horizon}" fill="url(#tsea_${mood})"/>`;
  out += `<rect x="-200" y="${horizon - 2}" width="2320" height="6" fill="#FFF" opacity="${mood === 'night' ? 0.15 : 0.35}"/>`;
  if (mood === 'dusk') out += `<path d="M860 ${horizon}L1060 ${horizon}L1160 1100L760 1100z" fill="#FFD27A" opacity="0.22"/>`;
  if (mood === 'night') out += `<path d="M1500 ${horizon}L1620 ${horizon}L1700 1100L1420 1100z" fill="#F4F2E0" opacity="0.12"/>`;
  const rows = o.rows || 4, amp = mood === 'storm' ? 26 : 12;
  const col = { day: ['#4FA0C0', '#3A86A8', '#2A6D8E', '#1E5878'], dusk: ['#7A5A88', '#5A4C78', '#3E3E68', '#2A3050'], storm: ['#4E6670', '#3A525C', '#2A3F48', '#1C2E36'], night: ['#24406A', '#1C3458', '#142848', '#0C1C38'] }[mood];
  for (let i = 0; i < rows; i++) {
    const y = horizon + 30 + i * ((bot - horizon) / rows) * (0.6 + i * 0.25);
    const w = 160 + i * 70, a = amp * (1 + i * 0.7);
    let d = `M-300 ${f(y)}`; for (let x = -300; x < 2300; x += w) d += `q${f(w / 4)} ${f(-a)} ${f(w / 2)} 0t${f(w / 2)} 0`;
    out += `<g class="wv wv${i}"><path d="${d}V2600H-300z" fill="${col[i]}" opacity="0.95" transform="scale(1 1)"/><path d="${d}" fill="none" stroke="${T.foam}" stroke-width="${3 + i * 1.5}" stroke-opacity="${0.45 - i * 0.06}"/></g>`;
  }
  return out;
}
export function lightningBolt(x, y, s = 1, cls = 'bolt') {
  return `<g class="${cls}" opacity="0"><path d="M${x} ${y}l${f(-70 * s)} ${f(210 * s)}h${f(56 * s)}l${f(-60 * s)} ${f(230 * s)}l${f(150 * s)} ${f(-280 * s)}h${f(-64 * s)}l${f(56 * s)} ${f(-160 * s)}z" fill="#FFF6C8" stroke="#FFE27A" stroke-width="6" filter="url(#tsoft)"/><path d="M${x} ${y}l${f(-70 * s)} ${f(210 * s)}h${f(56 * s)}l${f(-60 * s)} ${f(230 * s)}l${f(150 * s)} ${f(-280 * s)}h${f(-64 * s)}l${f(56 * s)} ${f(-160 * s)}z" fill="#FFFDF0"/></g>`;
}
export function rainfall(cls = 'rainT', n = 160, seed = 5, H = 1400) {
  const r = rng(seed); let o = '';
  for (let i = 0; i < n; i++) { const x = -200 + r() * 2400, y = -200 + r() * H; o += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x - 26)}" y2="${f(y + 80)}" stroke="#CFE2EC" stroke-width="2.5" opacity="${f(0.3 + r() * 0.4)}"/>`; }
  return g(cls, o);
}
export const flashRect = (cls = 'flash') => `<rect class="${cls}" x="-200" y="-200" width="2320" height="2400" fill="#F4FAFF" opacity="0"/>`;

// ---------------- vehicles ----------------
// Grumman TBM Avenger, side view (facing right). Propeller blur .prop
export function avenger(x, y, s = 1, cls = 'plane', o = {}) {
  const body = o.color || 'url(#tnavy)';
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s * (o.dir || 1)} ${s})">
    <path d="M-260 -10q-10 -30 20 -40l40 -6q80 -30 250 -36q40 0 70 20q30 18 30 48q-4 30 -40 34l-300 10q-60 0 -70 -30z" fill="${body}" ${SK}/>
    <path d="M-280 -90l40 0l40 56l-60 4z" fill="${body}" ${SK}/><path d="M-290 -4l90 -4l-10 22l-70 4z" fill="${body}" ${SK}/>
    <path d="M-60 -62q30 -40 110 -40q30 0 40 26l-10 18z" fill="#BFE0EE" ${SK}/><path d="M-30 -90v30M10 -98v40M50 -96v36" stroke="${INK}" stroke-width="3"/>
    <path d="M-60 8q60 30 200 14l-20 20q-120 20 -190 -4z" fill="#5E6A4A" ${SK3}/>
    <circle cx="-120" cy="-10" r="24" fill="#F4F1EA" ${SK3}/><path d="M-120 -30l6 14h14l-11 9l4 15l-13 -9l-13 9l4 -15l-11 -9h14z" fill="#2A3550"/>
    <rect x="150" y="-48" width="22" height="58" rx="8" fill="#3A3A3A" ${SK3}/><path d="M172 -20h18" stroke="${INK}" stroke-width="8"/>
    <g class="prop"><ellipse cx="194" cy="-20" rx="10" ry="90" fill="#D8D8D8" opacity="0.35" ${SK3}/></g></g>`);
}
// Martin PBM Mariner flying boat (gull wing)
export function mariner(x, y, s = 1, cls = 'mariner') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s} ${s})">
    <path d="M-300 0q20 -60 120 -70l300 -10q80 0 110 40l-20 50q-200 30 -480 10q-30 -6 -30 -20z" fill="#7A8E9A" ${SK}/>
    <path d="M-320 -60l60 -70h30l-10 80z" fill="#6A7E8A" ${SK}/><path d="M-220 -78l130 -54l300 -4l130 54l-10 10l-120 -44l-300 4l-120 44z" fill="#8A9EAA" ${SK3}/>
    <ellipse cx="-60" cy="-110" rx="40" ry="16" fill="#5A6A74" ${SK3}/><ellipse cx="200" cy="-112" rx="40" ry="16" fill="#5A6A74" ${SK3}/>
    <path d="M100 -60q40 -20 70 6z" fill="#BFE0EE" ${SK3}/></g>`);
}
// 4-engine airliner (Avro Tudor-ish)
export function airliner(x, y, s = 1, cls = 'airliner', o = {}) {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s * (o.dir || 1)} ${s})">
    <path d="M-300 -20q0 -40 60 -44h420q70 0 100 40q-20 30 -100 34h-420q-60 -4 -60 -30z" fill="${o.color || '#D8DEE2'}" ${SK}/>
    <path d="M-290 -50l-20 -80h44l60 70z" fill="#B8C2C8" ${SK}/><path d="M-40 -10l-80 90h50l120 -90z" fill="#B8C2C8" ${SK}/>
    ${[-200, -150, -100, -50, 0, 50, 100, 150].map((xx) => `<circle cx="${xx}" cy="-30" r="9" fill="#5A8AA8" ${SK3}/>`).join('')}
    <path d="M-300 -10h580" stroke="#2A3550" stroke-width="6"/><path d="M220 -40q30 -6 50 10l-50 4z" fill="#5A8AA8" ${SK3}/></g>`);
}
// steam collier USS Cyclops (coaling derricks)
export function collier(x, y, s = 1, cls = 'collier') {
  let der = '';
  for (let i = 0; i < 6; i++) { const xx = -360 + i * 110; der += `<path d="M${xx} -70v-200M${xx - 40} -250h80M${xx} -260l-40 60M${xx} -260l40 60" stroke="${INK}" stroke-width="7" fill="none"/>`; }
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s} ${s})">
    <path d="M-500 -70h960l-60 110h-860z" fill="url(#thull)" ${SK}/><path d="M-500 -70h960" stroke="#C2263A" stroke-width="0"/><path d="M-470 10h880" stroke="#8A2A2A" stroke-width="14"/>
    ${der}<rect x="270" y="-170" width="150" height="100" fill="#D8D4CA" ${SK}/><rect x="300" y="-230" width="90" height="60" fill="#D8D4CA" ${SK}/><rect x="330" y="-300" width="34" height="70" fill="#2E3238" ${SK3}/>
    ${[290, 330, 370].map((xx) => `<rect x="${xx}" y="-150" width="22" height="18" fill="#5A8AA8" ${SK3}/>`).join('')}</g>`);
}
// tanker (Marine Sulphur Queen)
export function tanker(x, y, s = 1, cls = 'tanker') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s} ${s})">
    <path d="M-480 -60h930l-50 100h-840z" fill="#6A2A22" ${SK}/><path d="M-470 -60h910v-24h-910z" fill="#2E3238" ${SK3}/>
    <rect x="-450" y="-180" width="130" height="96" fill="#F0ECE0" ${SK}/><rect x="-430" y="-230" width="70" height="50" fill="#F0ECE0" ${SK}/><rect x="-400" y="-280" width="28" height="50" fill="#C2263A" ${SK3}/>
    <rect x="320" y="-150" width="110" height="66" fill="#F0ECE0" ${SK}/><path d="M-300 -90h560" stroke="#8A8A8A" stroke-width="6" stroke-dasharray="30 20"/></g>`);
}
// Columbus' caravel
export function caravel(x, y, s = 1, cls = 'caravel') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s} ${s})">
    <path d="M-260 -60q20 90 120 100h260q100 -10 130 -120l-60 20h-370z" fill="url(#twood)" ${SK}/><path d="M-250 -40h480" stroke="#3E2410" stroke-width="5"/>
    <path d="M-200 -64v-60h80v60M150 -84v-50h60v40" fill="#7A4A22" ${SK3}/>
    <path d="M0 -70v-380M-150 -70v-260M140 -90v-280" stroke="#3E2410" stroke-width="10"/>
    <path class="sail" d="M-120 -420q120 -20 240 0q20 120 0 220q-120 20 -240 0q-20 -110 0 -220z" fill="#F4EAD0" ${SK}/><path d="M-30 -370h60M0 -400v120M-50 -320h100" stroke="#C2263A" stroke-width="18"/>
    <path class="sail" d="M-220 -300q70 -14 140 0q12 80 0 150q-70 14 -140 0q-12 -76 0 -150z" fill="#F4EAD0" ${SK}/><path class="sail" d="M80 -340q60 -12 120 0q10 70 0 140q-60 12 -120 0q-10 -70 0 -140z" fill="#F4EAD0" ${SK}/>
    <path d="M0 -450l40 14l-40 14z" fill="#C2263A" ${SK3}/></g>`);
}
// small cabin cruiser (Witchcraft)
export function yacht(x, y, s = 1, cls = 'yacht') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s} ${s})">
    <path d="M-200 -30h390q20 0 30 -20l-40 70q-200 20 -360 0z" fill="#F4F1EA" ${SK}/><path d="M-196 0h380" stroke="#2A6D8E" stroke-width="10"/>
    <path d="M-120 -30v-70h150l40 70z" fill="#F4F1EA" ${SK}/><path d="M-100 -86h40v36h-40zM-40 -86h50l24 36h-74z" fill="#5A8AA8" ${SK3}/><path d="M-60 -100v-40" stroke="${INK}" stroke-width="5"/></g>`);
}
// coast guard cutter
export function cutter(x, y, s = 1, cls = 'cutter') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s} ${s})">
    <path d="M-320 -40h600q30 0 50 -30l-40 100h-580z" fill="#F4F1EA" ${SK}/><path d="M-200 -40l40 70" stroke="#E8742A" stroke-width="26"/><path d="M-170 -40l40 70" stroke="#2A5A9A" stroke-width="10"/>
    <rect x="-60" y="-140" width="200" height="100" fill="#F4F1EA" ${SK}/><path d="M-40 -120h160v30h-160z" fill="#5A8AA8" ${SK3}/><path d="M40 -140v-80M10 -200h60" stroke="${INK}" stroke-width="6"/>
    <circle class="beacon" cx="40" cy="-224" r="10" fill="#E8742A"/></g>`);
}
// cruise ship (modern ending)
export function cruise(x, y, s = 1, cls = 'cruise') {
  let w = ''; for (let r = 0; r < 4; r++) for (let i = 0; i < 16; i++) w += `<rect x="${-380 + i * 46}" y="${-60 - r * 50}" width="26" height="18" rx="4" fill="${r % 2 ? '#5AA0C8' : '#2E6E8E'}"/>`;
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s} ${s})">
    <path d="M-460 -30h900q40 0 60 -50l-40 140q-400 20 -880 0z" fill="#F4F6F8" ${SK}/><path d="M-450 10h880" stroke="#2A3550" stroke-width="16"/>
    <path d="M-400 -30v-220h700l60 90v130z" fill="#FFFFFF" ${SK}/>${w}<rect x="140" y="-320" width="70" height="70" fill="#C2263A" ${SK}/><rect x="140" y="-320" width="70" height="20" fill="#1A1A1A"/></g>`);
}

// ---------------- props / set pieces ----------------
export function compass(x, y, r = 120, cls = 'compass') {
  let ticks = ''; for (let i = 0; i < 36; i++) { const a = (i / 36) * Math.PI * 2, r1 = i % 9 === 0 ? r * 0.72 : r * 0.82; ticks += `<line x1="${f(x + Math.cos(a) * r1)}" y1="${f(y + Math.sin(a) * r1)}" x2="${f(x + Math.cos(a) * r * 0.9)}" y2="${f(y + Math.sin(a) * r * 0.9)}" stroke="${INK}" stroke-width="${i % 9 === 0 ? 5 : 2.5}"/>`; }
  const lab = (t, dx, dy) => `<text x="${f(x + dx * r * 0.55)}" y="${f(y + dy * r * 0.55 + r * 0.09)}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${f(r * 0.24)}" fill="${INK}">${t}</text>`;
  return g(cls, `<circle cx="${x}" cy="${y}" r="${f(r * 1.08)}" fill="#B8862A" ${SK}/><circle cx="${x}" cy="${y}" r="${r}" fill="#F7F1E3" ${SK}/>${ticks}${lab('N', 0, -1)}${lab('S', 0, 1)}${lab('E', 1, 0)}${lab('W', -1, 0)}
    <g class="needle"><path d="M${x} ${f(y - r * 0.78)}l${f(r * 0.12)} ${f(r * 0.78)}h${f(-r * 0.24)}z" fill="#C2263A" ${SK3}/><path d="M${x} ${f(y + r * 0.78)}l${f(r * 0.12)} ${f(-r * 0.78)}h${f(-r * 0.24)}z" fill="#3A4A5A" ${SK3}/><circle cx="${x}" cy="${y}" r="${f(r * 0.08)}" fill="#E2B04A" ${SK3}/></g>
    <ellipse cx="${f(x - r * 0.3)}" cy="${f(y - r * 0.4)}" rx="${f(r * 0.4)}" ry="${f(r * 0.18)}" fill="#FFF" opacity="0.35" transform="rotate(-30 ${x} ${y})"/>`);
}
export function radioSet(x, y, s = 1, cls = 'radio') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s} ${s})"><rect x="-200" y="-200" width="400" height="200" rx="14" fill="#5E6A5A" ${SK}/><rect x="-170" y="-170" width="200" height="90" rx="8" fill="#1A2A1E" ${SK3}/>
    <path class="wavef" d="M-160 -125q20 -30 40 0t40 0t40 0t40 0" fill="none" stroke="#7CFF9A" stroke-width="5"/>
    ${[60, 120].map((xx) => `<circle cx="${xx}" cy="-140" r="28" fill="#2A2A2A" ${SK3}/><path d="M${xx} -140v-22" stroke="#DDD" stroke-width="5"/>`).join('')}${[-150, -110, -70, -30].map((xx) => `<circle cx="${xx}" cy="-40" r="10" fill="${xx === -150 ? '#E85A3A' : '#E2B04A'}" class="${xx === -150 ? 'led' : ''}"/>`).join('')}</g>`);
}
export function desk(x, y, w = 600, cls = 'desk') {
  return g(cls, `<rect x="${x - w / 2}" y="${y}" width="${w}" height="40" fill="url(#twood)" ${SK}/><rect x="${x - w / 2 + 20}" y="${y + 40}" width="30" height="220" fill="#5E3818" ${SK3}/><rect x="${x + w / 2 - 50}" y="${y + 40}" width="30" height="220" fill="#5E3818" ${SK3}/>`);
}
export function bookshelf(x, y, w = 600, h = 700, seed = 4, cls = 'shelf') {
  const r = rng(seed); let b = '';
  const rows = Math.floor(h / 140);
  for (let row = 0; row < rows; row++) { let xx = x + 16; const yy = y + 20 + row * 140; while (xx < x + w - 40) { const bw = 18 + r() * 22, bh = 80 + r() * 36; b += `<rect x="${f(xx)}" y="${f(yy + 110 - bh)}" width="${f(bw)}" height="${f(bh)}" fill="${['#8A2A2A', '#2A4A6A', '#5A6A2A', '#7A5A2A', '#4A2A5A', '#B8862A'][Math.floor(r() * 6)]}" ${SK3}/>`; xx += bw + 3; } b += `<rect x="${x}" y="${yy + 110}" width="${w}" height="16" fill="#5E3818" ${SK3}/>`; }
  return g(cls, `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#3A2616" ${SK}/>${b}`);
}
export function magazine(x, y, s = 1, o = {}, cls = 'mag') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s} ${s})" filter="url(#tdrop)"><rect x="-170" y="-230" width="340" height="460" fill="${o.bg || '#F4E2B0'}" ${SK}/>
    <rect x="-170" y="-230" width="340" height="90" fill="${o.band || '#C2263A'}" ${SK3}/><text x="0" y="-162" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="64" fill="#FFF">${o.title || 'ARGOSY'}</text>
    <text x="0" y="-110" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="22" fill="${INK}">${o.date || 'FEBRUARY 1964'}</text>
    <path d="M-120 140L0 -60L120 140z" fill="#1D4F6A" ${SK}/><path d="M-120 140L0 -60L120 140" fill="none" stroke="#FFE27A" stroke-width="6"/>
    <text x="0" y="185" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="30" fill="${INK}">${o.line1 || 'THE DEADLY'}</text><text x="0" y="218" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="30" fill="#C2263A">${o.line2 || 'BERMUDA TRIANGLE'}</text></g>`);
}
export function bookCover(x, y, s = 1, o = {}, cls = 'bookc') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s} ${s})" filter="url(#tdrop)"><rect x="-150" y="-220" width="300" height="440" rx="6" fill="${o.bg || '#0E2236'}" ${SK}/><rect x="-150" y="-220" width="22" height="440" fill="#000" opacity="0.3"/>
    <text x="10" y="-150" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${o.fs || 40}" fill="${o.fg || '#FFE27A'}">${o.l1 || 'THE BERMUDA'}</text><text x="10" y="-104" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${o.fs || 40}" fill="${o.fg || '#FFE27A'}">${o.l2 || 'TRIANGLE'}</text>
    ${o.art || `<path d="M-90 120L10 -60L110 120z" fill="none" stroke="#FFE27A" stroke-width="6"/><circle cx="10" cy="60" r="40" fill="url(#tvortex)"/>`}
    <text x="10" y="190" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="24" fill="#FFF">${o.author || 'CHARLES BERLITZ'}</text></g>`);
}
export function ufo(x, y, s = 1, cls = 'ufo') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s} ${s})"><path d="M-60 -60L-160 260h320L60 -60z" fill="#BFF6C8" opacity="0.28" class="beam"/><ellipse cx="0" cy="-60" rx="160" ry="40" fill="url(#tmetal)" ${SK}/><path d="M-80 -80q80 -110 160 0z" fill="#9FE0F0" ${SK}/>${[-110, -55, 0, 55, 110].map((xx) => `<circle cx="${xx}" cy="-56" r="9" fill="#FFE27A" ${SK3}/>`).join('')}</g>`);
}
export function seaMonster(x, y, s = 1, cls = 'monster') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s} ${s})">${[-260, -120, 20].map((xx, i) => `<path d="M${xx} 0q60 -${150 - i * 30} 120 0z" fill="#2E7A5A" ${SK}/>`).join('')}<path d="M140 0q20 -260 120 -280q80 -10 90 60q-20 30 -70 20q-40 20 -40 200z" fill="#2E7A5A" ${SK}/><circle cx="300" cy="-240" r="14" fill="#FFF" ${SK3}/><circle cx="304" cy="-240" r="6" fill="${INK}"/><path d="M330 -206q-20 10 -40 0" stroke="${INK}" stroke-width="4" fill="none"/></g>`);
}
export function atlantis(x, y, s = 1, cls = 'atlantis') {
  let cols = ''; for (let i = 0; i < 6; i++) cols += `<rect x="${-250 + i * 90}" y="-200" width="34" height="200" fill="#9AB8C0" ${SK3}/>`;
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s} ${s})"><path d="M-300 0h600v30h-600z" fill="#7A9AA4" ${SK}/>${cols}<path d="M-290 -200h580l-290 -110z" fill="#8AAAB4" ${SK}/><path d="M-60 -300q60 -120 120 0" fill="#7A9AA4" ${SK}/></g>`);
}
export function portal(x, y, r = 200, cls = 'portal') {
  let rings = ''; for (let i = 0; i < 6; i++) rings += `<ellipse cx="${x}" cy="${y}" rx="${r - i * 30}" ry="${f((r - i * 30) * 0.9)}" fill="none" stroke="${['#7A3AF0', '#3A9AF0', '#7CFFE0'][i % 3]}" stroke-width="10" stroke-dasharray="40 24" opacity="${0.9 - i * 0.1}"/>`;
  return g(cls, `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#tvortex)"/>${g('swirl', rings)}`);
}
export function bubbles(x, y, w = 400, n = 30, seed = 9, cls = 'bubbles') {
  const r = rng(seed); let o = '';
  for (let i = 0; i < n; i++) o += `<circle class="bb bb${i % 4}" cx="${f(x - w / 2 + r() * w)}" cy="${f(y - r() * 300)}" r="${f(6 + r() * 22)}" fill="#DFF6FF" fill-opacity="0.25" stroke="#DFF6FF" stroke-width="3"/>`;
  return g(cls, o);
}
export function rogueWave(x, y, s = 1, cls = 'rogue') {
  return g(cls, `<g transform="translate(${x} ${y}) scale(${s} ${s})"><path d="M-500 200Q-300 180 -150 -100Q-60 -420 150 -430Q330 -420 300 -280Q240 -300 200 -250Q260 -200 190 -150Q100 -200 40 -60Q0 80 60 200z" fill="#1E5878" ${SK}/>
    <path d="M-150 -100Q-60 -420 150 -430Q330 -420 300 -280Q240 -300 200 -250Q260 -200 190 -150" fill="none" stroke="#EAF4F4" stroke-width="22" stroke-linecap="round"/>
    <path d="M-420 190Q-260 160 -160 -40" fill="none" stroke="#4FA0C0" stroke-width="14" opacity="0.7"/>${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${180 + i * 24}" cy="${-430 + (i % 2) * 30}" r="${10 + (i % 3) * 5}" fill="#EAF4F4"/>`).join('')}</g>`);
}
// stamp: big rotated verdict label (Hindi works: uses Baloo)
export function verdict(x, y, text, color = '#C2263A', cls = 'stamp', size = 96) {
  const w = [...text].length * size * 0.5 + 80;
  return g(cls, `<g transform="rotate(-8 ${x} ${y})"><rect x="${f(x - w / 2)}" y="${f(y - size * 0.75)}" width="${f(w)}" height="${f(size * 1.4)}" rx="14" fill="none" stroke="${color}" stroke-width="12"/><text x="${x}" y="${f(y + size * 0.35)}" text-anchor="middle" font-family="'Baloo 2', Oswald" font-weight="800" font-size="${size}" fill="${color}">${text}</text></g>`);
}
// speech bubble (Hindi text)
export function bubble(x, y, text, o = {}, cls = 'bubble') {
  const size = o.size || 40, w = o.w || [...text].length * size * 0.5 + 80, h = size * 1.9, tx = o.tail ?? -1;
  return g(cls, `<g filter="url(#tdrop)"><rect x="${f(x - w / 2)}" y="${f(y - h / 2)}" width="${f(w)}" height="${f(h)}" rx="${f(h / 2)}" fill="${o.fill || '#FFFFFF'}" ${SK}/><path d="M${f(x + tx * w * 0.2)} ${f(y + h / 2 - 4)}l${f(tx * 30)} 50l${f(-tx * 4)} -50z" fill="${o.fill || '#FFFFFF'}" ${SK}/><path d="M${f(x + tx * w * 0.2 - 2)} ${f(y + h / 2 - 6)}h${f(tx * 34)}" stroke="${o.fill || '#FFFFFF'}" stroke-width="8"/>
    <text x="${x}" y="${f(y + size * 0.36)}" text-anchor="middle" font-family="'Baloo 2', Oswald" font-weight="800" font-size="${size}" fill="${o.color || INK}">${text}</text></g>`);
}
// interior: radio room / control tower
export function towerRoom(cls = 'room') {
  return g(cls, `<rect x="-200" y="-200" width="2320" height="1500" fill="url(#troom)"/><rect x="200" y="80" width="1520" height="420" fill="url(#tsky_dusk)" ${SK}/>${[580, 960, 1340].map((x) => `<rect x="${x - 10}" y="80" width="20" height="420" fill="#2A3438" ${SK3}/>`).join('')}
    <rect x="-200" y="700" width="2320" height="600" fill="#2E2A26"/><circle cx="960" cy="0" r="700" fill="url(#tlamp)"/>`);
}
export function cockpit(cls = 'cockpit') {
  let gauges = ''; [[560, 860], [760, 860], [1160, 860], [1360, 860]].forEach(([x, y], i) => { gauges += `<circle cx="${x}" cy="${y}" r="64" fill="#1A1A1A" ${SK}/><circle cx="${x}" cy="${y}" r="52" fill="#2E3A34"/><path class="gn${i}" d="M${x} ${y}l0 -44" stroke="#F4F1EA" stroke-width="6" stroke-linecap="round"/>`; });
  return g(cls, `<path d="M-200 -200H2120V700H-200z" fill="url(#tsky_storm)"/><path d="M-200 600Q960 400 2120 600V1300H-200z" fill="#3A4030" ${SK}/><path d="M200 -200L420 640M1720 -200L1500 640M960 -200V460" stroke="#2A3020" stroke-width="40"/>${gauges}`);
}
export function triangleMap(m, pts, cls = 'tri') {
  const d = pts.map((p) => m.xy(...p).join(' ')).join('L');
  return `<path class="${cls}" d="M${d}Z" fill="#C2263A" fill-opacity="0.18" stroke="#C2263A" stroke-width="8" stroke-linejoin="round" pathLength="1" stroke-dasharray="1"/>`;
}

import * as T from '../../lib/toon.mjs';
import * as V from '../../lib/medieval.mjs';
import { write } from '../../lib/thumbkit.mjs';
const K = T.T, v = process.argv[2] === 'v';
const OUTS = ['peasantF', 'peasant', 'peasantR', 'peasant', 'peasantF', 'doublet'], HAIRS = ['bun', 'cap', 'long', 'short', 'bun', 'curly'];
const d = (x, y, s, i) => `<g transform="rotate(${i % 2 ? 8 : -8} ${x} ${y})">${T.guy(x, y, s, { outfit: OUTS[i % 6], hair: HAIRS[i % 6], capColor: '#6A4E32', skin: K.skin[[0, 4, 1, 0, 4, 1][i % 6]], hairColor: K.hair[i % 5], face: ['scream', 'scared', 'scream', 'worried', 'scared', 'scream'][i % 6], pose: i % 2 ? 'up' : 'wave', dir: i % 3 ? 1 : -1 })}</g>`;
const row = (x0, y, n, s, gap, off = 0) => Array.from({ length: n }, (_, i) => d(x0 + i * gap, y + (i % 2) * 24, s, i + off)).join('');
const art = v
  ? `${T.sky('dusk', { seed: 4 })}<g transform="translate(-420 420)">${V.row(880, { seed: 9 })}${V.street(880)}</g>${row(60, 1500, 4, 0.62, 250, 2)}${row(160, 1820, 3, 0.85, 340)}`
  : `${T.sky('dusk', { seed: 4 })}${V.cathedral(1500, 860, 0.9)}${V.row(880, { seed: 9 })}${V.street(880)}<g opacity="0.9">${row(900, 960, 5, 0.5, 200, 3)}</g>${row(1000, 1100, 4, 0.75, 250)}`;
write(new URL(v ? '../../dancing-short/thumbnail/thumb.html' : './thumb.html', import.meta.url), { W: v ? 1080 : 1920, H: v ? 1920 : 1080, vertical: v, defs: T.toonDefs() + V.medDefs(), art, t1: 'DANCING', t2: 'PLAGUE 1518', badge: 'THEY COULD NOT STOP', sub: 'STRASBOURG · THE TRUE STORY' });

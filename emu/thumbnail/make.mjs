import * as T from '../../lib/toon.mjs';
import * as O from '../../lib/outback.mjs';
import { write } from '../../lib/thumbkit.mjs';
const K = T.T, v = process.argv[2] === 'v';
const sol = (x, y, s, f) => T.guy(x, y, s, { outfit: 'khaki', hair: 'cap', capColor: '#6A6A3A', mustache: true, skin: K.skin[0], hairColor: K.hair[1], face: f, pose: 'up', dir: 1 });
const art = v
  ? `<g transform="scale(1.78)">${O.sky({})}</g><g transform="translate(-900 0) scale(1.78)">${O.ground(760)}</g>${O.flock(-100, 1200, 1400, 6, 0.6, { seed: 4, flip: true, spread: 300 })}${O.emu(760, 1700, 1.3, { flip: true, angry: true, leader: true })}${sol(250, 1840, 0.9, 'scream')}${O.lewisGun(380, 1800, 0.8)}`
  : `${O.sky({})}${O.ground(760)}${O.flock(900, 2100, 800, 9, 0.5, { seed: 4, flip: true, spread: 260 })}${O.emu(1560, 1020, 1.3, { flip: true, angry: true, leader: true })}${sol(1000, 1090, 0.78, 'scream')}${O.lewisGun(1180, 1040, 0.8)}`;
write(new URL(v ? '../../emu-short/thumbnail/thumb.html' : './thumb.html', import.meta.url), { W: v ? 1080 : 1920, H: v ? 1920 : 1080, vertical: v, defs: T.toonDefs() + O.obDefs(), art, t1: 'THE GREAT', t2: 'EMU WAR', badge: 'ARMY vs BIRDS. BIRDS WON', sub: 'AUSTRALIA · 1932' });

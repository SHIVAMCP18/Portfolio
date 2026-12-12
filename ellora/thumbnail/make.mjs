import * as T from '../../lib/toon.mjs';
import * as H from '../../lib/hd.mjs';
import * as E from '../../lib/ellora.mjs';
import { write } from '../../lib/thumbkit.mjs';
const v = process.argv[2] === 'v';
const art = v
  ? `<g transform="scale(1.78)">${H.sky('gold', { sunX: 420, sunY: 300, seed: 3 })}</g>${E.cliff(-200, 1280, 1000, 2000)}${H.ground(1640, '#A08C70', '#6E5E4A')}${E.temple(540, 1640, 1.12)}${H.rays(540, 900, 10)}`
  : `${H.sky('gold', { sunX: 1500, sunY: 260, seed: 3 })}${E.cliff(-200, 2120, 380, 1300)}${H.ground(960, '#A08C70', '#6E5E4A')}${E.temple(1380, 960, 0.95)}${E.elephant(1880, 1000, 0.5, -1)}`;
write(new URL(v ? '../../ellora-short/thumbnail/thumb.html' : './thumb.html', import.meta.url), { W: v ? 1080 : 1920, H: v ? 1920 : 1080, vertical: v, defs: T.toonDefs() + H.hdDefs() + E.elDefs(), art, t1: 'CARVED', t2: 'FROM ONE ROCK', accent: '#F0D27A', badge: 'NO BRICKS. NO MACHINES.', sub: 'KAILASA TEMPLE · ELLORA' });

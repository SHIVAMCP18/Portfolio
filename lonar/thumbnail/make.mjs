import * as T from '../../lib/toon.mjs';
import * as D from '../../lib/deccan.mjs';
import * as G from '../../lib/taiga.mjs';
import { write } from '../../lib/thumbkit.mjs';
const v = process.argv[2] === 'v';
const art = v
  ? `<rect width="1080" height="1920" fill="#6A5A3A"/>${D.craterTop(540, 1350, 420, { pink: true })}${G.asteroid(820, 1000, 70)}`
  : `<rect width="1920" height="1080" fill="#6A5A3A"/>${D.craterTop(1380, 580, 400, { pink: true })}${G.asteroid(1760, 150, 60)}`;
write(new URL(v ? '../../lonar-short/thumbnail/thumb.html' : './thumb.html', import.meta.url), { W: v ? 1080 : 1920, H: v ? 1920 : 1080, vertical: v, defs: T.toonDefs() + D.dcDefs() + G.taigaDefs(), art, t1: 'LONAR', t2: 'CRATER LAKE', accent: '#FF7AB0', badge: 'MADE BY A METEORITE', sub: 'MAHARASHTRA, INDIA' });

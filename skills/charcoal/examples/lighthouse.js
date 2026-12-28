// lighthouse.js: second example. A lighthouse turns its beam over a black sea. Copy it over assets/scene.js to see it.
import { run, ease, ramp, pop, sway } from './stage.js';
import { press, line, hatch, smudge, erase, rubbed, at, dust, sketch, pass, corners, oval, rect } from './coal.js';

// 1. what does not move is drawn once, with sketch(): the sky, the rock, the lighthouse
const sky = () => sketch('sky', 0, 0, 720, 1280, () => {
  smudge(rect(-80, -80, 880, 1100), 0.85, { soft: 20, streak: 0.55, fade: [0, 500, 0, 1300] });
  press(2, () => hatch(rect(-10, -10, 740, 620), 0.12, 13, 7, { len: 220, a: 0.6 }));
  for (const [x, y, r] of [[120, 260, 90], [250, 300, 70], [600, 200, 100]]) smudge(oval(x, y, r * 1.7, r * 0.6), 0.5, { soft: 12, streak: 0.3 });
});
const tower = () => sketch('tower', 200, 330, 340, 760, () => {
  const wall = 'M300 480H420L452 1000H268Z', room = 'M306 400H414V480H306Z', roof = 'M292 402L360 344L428 402Z', rock = 'M206 1080Q230 990 280 984H450Q500 1000 530 1080Z';
  for (const d of [rock, wall, room, roof]) erase(d, 1, 1);                         // the rubber goes first, so that the sky does not show through
  press(2, () => { hatch(rock, 0.6, 7, 5); hatch(rock, 2.2, 10, 5); hatch('M382 480H420L452 1000H400Z', 1.45, 7, 5); });
  press(3, () => { for (const [y, h] of [[540, 70], [700, 76], [860, 84]]) hatch(`M${300 - (y - 480) * 0.06} ${y}H${420 + (y - 480) * 0.06}L${424 + (y - 480) * 0.06} ${y + h}H${296 - (y - 480) * 0.06}Z`, 0.1, 6, 7); hatch(roof, 0.9, 5, 6); for (const d of [wall, room, roof, rock]) line(d, 6); line('M284 480H436M333 402V478M387 402V478', 6); });
});
// 2. the light is made with the rubber, and it turns
const beam = (t) => { const a = Math.sin(t * 1.5) * 0.45; for (const s of [0, Math.PI]) at(360, 440, () => { erase('M20 -10L640 -120L640 120L20 10Z', 0.34, 16); erase('M20 -6L560 -60L560 60L20 6Z', 0.3, 8); }, { r: a + s }); erase(oval(360, 440, 30, 28), 1, 5); };
// 3. the sea: the same drawing three times, each one at its own rhythm
const wave = (i) => sketch('wave' + i, -120, 0, 720, 260, () => { const d = 'M-120 60Q-60 0 0 50T120 50T240 50T360 50T480 50T600 60V250H-120Z'; erase(d, 1, 3); smudge(d, 0.7, { soft: 4, streak: 0.3 }); press(2, () => hatch(d, 0.1 + i * 0.05, 11, 6, { len: 140 })); press(3, () => line('M-120 60Q-60 0 0 50T120 50T240 50T360 50T480 50T600 60', 8, { again: 3 })); for (let k = 0; k < 6; k++) erase(oval(-60 + k * 120, 34, 26, 5), 0.8, 2); });
const sea = (t) => [0, 1, 2].forEach((i) => at(70 + 36 * sway(t, 2.6, i * 0.3), 1010 + i * 66 + 10 * sway(t, 1.9, i * 0.4), () => wave(i), { sx: 1.2 }));

function draw(t) {
  pass(ramp(t, 0, 0.8), 'M-60 60L780 200L-60 360L780 520L-60 700L780 860L-60 1010', 230, sky);
  if (t > 0.9) beam(t);
  pass(ramp(t, 0.6, 0.6), 'M260 340H480L240 480H490L230 640H500L220 800H510L200 960H540L200 1090H540', 170, tower);
  pass(ramp(t, 0.5, 0.5), 'M-40 1100H760L-40 1240H760', 220, () => sea(t));
  if (t > 2.4) pass(ramp(t, 2.4, 0.7), 'M60 190L660 160L60 260L660 240', 110, () => rubbed('NIGHT SWIM', 360, 240, 112));
  dust(0, 200, 720, 900, 160); corners(0.4);
}
run({ draw, dur: 5, sounds: [[0, 'rub'], [0.5, 'rub', 0.7], [0.6, 'scratch', 0.6], [0.9, 'wave', 0.7], [2.4, 'rub', 0.6], [3, 'wave', 0.7], ...[33, 40, 45].map((n) => [0.9, 'bow', 0.6, n]), [2.4, 'cello', 0.9, 57], [2.8, 'cello', 0.9, 52], [3.2, 'cello', 1, 45]] });

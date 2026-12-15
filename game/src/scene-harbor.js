// Chapter 1, Lantern Harbor: a dusk harbor painted from shapes; the right panel flips nine details.
import { circle, drawBarrel, drawBird, drawCat, drawCloud, drawCrate, drawLantern, drawWindow, ellipse, fillRound, polygon, ring, starShape, strokeLine, triangle, verticalGradient } from './primitives.js';
import { scatterPoints } from './random.js';

export const HARBOR_DIFFERENCES = [
  { id: 'moon', x: 506, y: 74, r: 34, label: 'the moon changed shape' },
  { id: 'lighthouse-band', x: 82, y: 245, r: 30, label: 'the lighthouse band changed colour' },
  { id: 'dark-window', x: 350, y: 296, r: 28, label: 'a cottage window went dark' },
  { id: 'sail-stripe', x: 407, y: 398, r: 34, label: 'the big sail lost its stripe' },
  { id: 'purple-lantern', x: 268, y: 187, r: 28, label: 'one lantern turned violet' },
  { id: 'dock-cat', x: 486, y: 474, r: 34, label: 'the dock cat wandered off' },
  { id: 'boat-flag', x: 172, y: 352, r: 28, label: 'the little boat flag changed colour' },
  { id: 'extra-gull', x: 428, y: 118, r: 30, label: 'an extra gull arrived' },
  { id: 'crate-emblem', x: 108, y: 482, r: 32, label: 'the crate emblem changed' },
];

const STARS = scatterPoints(7117, 70, 596, 230, 8);
const HOUSES = [
  { x: 138, w: 74, h: 92, wall: '#f2c99a', roof: '#b84a39' },
  { x: 218, w: 66, h: 76, wall: '#f7e3bd', roof: '#7c4a8c' },
  { x: 290, w: 80, h: 104, wall: '#f6b8a0', roof: '#9c3d54' },
  { x: 376, w: 64, h: 72, wall: '#ffe9c4', roof: '#38618c' },
  { x: 446, w: 78, h: 96, wall: '#f2c99a', roof: '#b84a39' },
];
const LANTERN_STRING = [70, 138, 204, 268, 334, 400, 466, 532];

function paintSky(ctx, changed) {
  ctx.fillStyle = verticalGradient(ctx, 0, 360, [[0, '#232a5e'], [0.45, '#5b4a8c'], [0.78, '#e2706a'], [1, '#ffb26b']]);
  ctx.fillRect(0, 0, 596, 372);
  for (const s of STARS) circle(ctx, s.x, s.y * 0.8, s.r * 0.8, 'rgba(255,246,220,0.85)');
  drawCloud(ctx, 150, 66, 1.05, 'rgba(88,72,140,0.75)');
  drawCloud(ctx, 352, 44, 0.8, 'rgba(120,90,160,0.65)');
  drawCloud(ctx, 470, 150, 0.7, 'rgba(232,130,120,0.55)');
  if (changed.has('moon')) {
    circle(ctx, 506, 74, 30, '#f4ecd8');
    circle(ctx, 522, 64, 26, '#3a3670');
  } else {
    const glow = ctx.createRadialGradient(506, 74, 8, 506, 74, 74);
    glow.addColorStop(0, 'rgba(255,214,120,0.75)'); glow.addColorStop(1, 'rgba(255,214,120,0)');
    ctx.fillStyle = glow; ctx.fillRect(424, 0, 164, 156);
    circle(ctx, 506, 74, 31, '#ffd97a');
    circle(ctx, 494, 64, 6, '#eebd5f'); circle(ctx, 516, 86, 8, '#eebd5f'); circle(ctx, 512, 58, 4, '#eebd5f');
  }
  drawBird(ctx, 238, 104, 1, '#2c2a55'); drawBird(ctx, 292, 84, 0.8, '#2c2a55');
  drawBird(ctx, 392, 140, 0.9, '#3a3266');
  if (changed.has('extra-gull')) drawBird(ctx, 428, 118, 1.15, '#23204d');
}
function paintLighthouse(ctx, changed) {
  polygon(ctx, [[0, 372], [58, 300], [128, 316], [150, 372]], '#3d4468');
  polygon(ctx, [[0, 372], [40, 330], [104, 338], [128, 372]], '#4c5480');
  const band = changed.has('lighthouse-band') ? '#2ec4b6' : '#e2483d';
  polygon(ctx, [[62, 316], [70, 168], [96, 168], [104, 316]], '#fff3da');
  polygon(ctx, [[66, 262], [68, 228], [99, 228], [101, 262]], band);
  polygon(ctx, [[69, 204], [70, 178], [96, 178], [97, 204]], band);
  fillRound(ctx, 60, 150, 46, 12, 4, '#33406e');
  fillRound(ctx, 68, 122, 30, 30, 4, '#ffd166');
  strokeLine(ctx, 83, 122, 83, 152, '#33406e', 3);
  triangle(ctx, 60, 122, 106, 122, 83, 96, '#e2483d');
  circle(ctx, 83, 92, 5, '#ffd166');
  const beam = ctx.createLinearGradient(98, 136, 430, 196);
  beam.addColorStop(0, 'rgba(255,224,140,0.5)'); beam.addColorStop(1, 'rgba(255,224,140,0)');
  polygon(ctx, [[98, 128], [452, 176], [452, 232], [98, 148]], beam);
  drawWindow(ctx, 76, 282, 14, 18, true);
  fillRound(ctx, 74, 292, 18, 24, 7, '#5b3a29');
}
function paintHouses(ctx, changed) {
  polygon(ctx, [[120, 372], [596, 330], [596, 372]], '#54406e');
  for (const house of HOUSES) {
    const base = 372; const top = base - house.h;
    fillRound(ctx, house.x, top, house.w, house.h, 3, house.wall);
    triangle(ctx, house.x - 8, top + 4, house.x + house.w + 8, top + 4, house.x + house.w / 2, top - 34, house.roof);
    fillRound(ctx, house.x + house.w - 20, top - 26, 12, 24, 2, '#8a5a44');
    ellipse(ctx, house.x + house.w - 12, top - 34, 8, 6, 'rgba(255,240,230,0.6)');
    ellipse(ctx, house.x + house.w - 6, top - 46, 11, 8, 'rgba(255,240,230,0.45)');
    drawWindow(ctx, house.x + 10, top + 18, 17, 21, true);
    const darkOne = changed.has('dark-window') && house.x === 290;
    drawWindow(ctx, house.x + house.w - 28, top + 18, 17, 21, !darkOne);
    if (house.h > 88) drawWindow(ctx, house.x + house.w / 2 - 9, top + 52, 17, 21, house.x !== 446);
    fillRound(ctx, house.x + house.w / 2 - 10, base - 34, 20, 34, 8, '#6b4230');
    circle(ctx, house.x + house.w / 2 + 5, base - 17, 2.4, '#ffd166');
  }
}
function paintLanternString(ctx, changed) {
  ctx.beginPath(); ctx.moveTo(18, 108);
  ctx.quadraticCurveTo(298, 196, 578, 104);
  ctx.strokeStyle = 'rgba(30,26,60,0.85)'; ctx.lineWidth = 2.5; ctx.stroke();
  const colors = ['#ff6b5e', '#ffd166', '#2ec4b6', '#ff9f45', '#ff6b9d', '#ffd166', '#7c5cff', '#ff6b5e'];
  LANTERN_STRING.forEach((x, i) => {
    const t = x / 596;
    const y = 108 + Math.sin(t * Math.PI) * 52 - t * 4;
    const color = changed.has('purple-lantern') && x === 268 ? '#9b5cff' : colors[i];
    strokeLine(ctx, x, y - 4, x, y + 12, 'rgba(30,26,60,0.9)', 2);
    drawLantern(ctx, x, y + 30, 0.92, color);
  });
}
function paintBoat(ctx, x, y, s, sail, stripe, flag) {
  strokeLine(ctx, x, y - 74 * s, x, y + 4 * s, '#5b3a29', 4 * s);
  triangle(ctx, x + 3 * s, y - 72 * s, x + 3 * s, y - 8 * s, x + 46 * s, y - 8 * s, sail);
  triangle(ctx, x - 3 * s, y - 64 * s, x - 3 * s, y - 8 * s, x - 34 * s, y - 8 * s, '#fff3da');
  if (stripe) polygon(ctx, [[x + 3 * s, y - 44 * s], [x + 27 * s, y - 44 * s], [x + 36 * s, y - 30 * s], [x + 3 * s, y - 30 * s]], '#e2483d');
  triangle(ctx, x, y - 74 * s, x, y - 60 * s, x + 22 * s, y - 67 * s, flag);
  polygon(ctx, [[x - 52 * s, y], [x + 56 * s, y], [x + 38 * s, y + 24 * s], [x - 34 * s, y + 24 * s]], '#8a4b32');
  fillRound(ctx, x - 52 * s, y - 6 * s, 108 * s, 9 * s, 4, '#c97b4a');
  circle(ctx, x - 22 * s, y + 11 * s, 5 * s, '#ffd166');
  circle(ctx, x + 2 * s, y + 11 * s, 5 * s, '#ffd166');
  circle(ctx, x + 26 * s, y + 11 * s, 5 * s, '#ffd166');
}
function paintWaterAndDock(ctx, changed) {
  ctx.fillStyle = verticalGradient(ctx, 372, 536, [[0, '#3b5a8c'], [0.4, '#2c4a7e'], [1, '#1d3468']]);
  ctx.fillRect(0, 372, 596, 164);
  for (let i = 0; i < 46; i += 1) {
    const x = (i * 83) % 580 + 8; const y = 386 + ((i * 37) % 92);
    const warm = i % 3 === 0;
    strokeLine(ctx, x, y, x + 18 + (i % 4) * 7, y, warm ? 'rgba(255,178,107,0.75)' : 'rgba(160,210,255,0.5)', 3);
  }
  ellipse(ctx, 506, 402, 34, 7, 'rgba(255,217,122,0.55)');
  ellipse(ctx, 500, 424, 24, 5, 'rgba(255,217,122,0.4)');
  paintBoat(ctx, 164, 410, 0.78, '#ffe9c4', true, changed.has('boat-flag') ? '#2fbf71' : '#e2483d');
  paintBoat(ctx, 386, 438, 1.08, '#fff6e3', !changed.has('sail-stripe'), '#7c5cff');
  paintBoat(ctx, 548, 404, 0.55, '#ffd9c4', true, '#2ec4b6');
  fillRound(ctx, 0, 486, 596, 50, 0, '#6b4a33');
  for (let x = 0; x < 596; x += 52) strokeLine(ctx, x, 486, x - 14, 536, 'rgba(46,30,18,0.55)', 3);
  strokeLine(ctx, 0, 486, 596, 486, '#8a6544', 5);
  for (const px of [40, 210, 372, 540]) fillRound(ctx, px, 470, 12, 34, 4, '#54382a');
  drawCrate(ctx, 108, 482, 0.92, changed.has('crate-emblem') ? 'moon' : 'star');
  drawBarrel(ctx, 164, 486, 0.9);
  drawBarrel(ctx, 196, 492, 0.74, '#38618c');
  drawCrate(ctx, 292, 494, 0.72, 'circle');
  drawLantern(ctx, 344, 472, 0.95, '#ffd166');
  strokeLine(ctx, 344, 430, 344, 452, '#54382a', 4);
  if (!changed.has('dock-cat')) drawCat(ctx, 486, 478, 1.05, '#26224a');
  else { ellipse(ctx, 486, 492, 26, 6, 'rgba(0,0,0,0.25)'); drawBarrel(ctx, 520, 490, 0.66); }
  starShape(ctx, 40, 512, 9, '#ff9f68');
  ring(ctx, 238, 514, 13, '#e2483d', 6); ring(ctx, 238, 514, 13, '#fff3da', 2);
}
export function paintHarborScene(ctx, changed) {
  paintSky(ctx, changed);
  paintLighthouse(ctx, changed);
  paintHouses(ctx, changed);
  paintWaterAndDock(ctx, changed);
  paintLanternString(ctx, changed);
}

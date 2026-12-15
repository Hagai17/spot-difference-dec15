// Chapter 4, Starlight Conservatory: a glass dome of plants, planets and ten small betrayals.
import { circle, drawPlant, drawWindow, ellipse, fillRound, polygon, ring, starShape, strokeLine, triangle, verticalGradient } from './primitives.js';
import { scatterPoints } from './random.js';

export const STARS_DIFFERENCES = [
  { id: 'planet-ring', x: 128, y: 118, r: 40, label: 'the ringed planet lost its ring' },
  { id: 'telescope', x: 404, y: 330, r: 38, label: 'the telescope changed colour' },
  { id: 'owl-hat', x: 516, y: 222, r: 34, label: 'the owl gained a hat' },
  { id: 'constellation', x: 300, y: 96, r: 38, label: 'a constellation star went out' },
  { id: 'flower-pot', x: 86, y: 428, r: 36, label: 'the flowers changed colour' },
  { id: 'rocket-fin', x: 192, y: 438, r: 34, label: 'the model rocket fin changed colour' },
  { id: 'globe', x: 332, y: 452, r: 36, label: 'the globe shows a new continent' },
  { id: 'book-spine', x: 490, y: 387, r: 36, label: 'a book spine changed colour' },
  { id: 'string-light', x: 260, y: 232, r: 30, label: 'one string light changed colour' },
  { id: 'comet', x: 478, y: 82, r: 38, label: 'a comet appeared' },
];

const STARS = scatterPoints(4242, 110, 596, 330, 6);
const CONSTELLATION = [[252, 128], [282, 96], [300, 118], [326, 78], [352, 104]];
function paintDomeSky(ctx, changed) {
  ctx.fillStyle = verticalGradient(ctx, 0, 536, [[0, '#141a3d'], [0.55, '#26306b'], [1, '#3d3a78']]);
  ctx.fillRect(0, 0, 596, 536);
  for (const s of STARS) { circle(ctx, s.x, s.y, s.r * 0.75, 'rgba(255,248,225,0.9)'); }
  circle(ctx, 64, 52, 4, '#ffffff'); starShape(ctx, 430, 150, 7, '#ffe9a8');
  starShape(ctx, 180, 210, 6, '#ffe9a8'); starShape(ctx, 552, 180, 6, '#ffffff');
  // Ringed planet
  circle(ctx, 128, 118, 38, '#e8a2c0');
  ellipse(ctx, 128, 104, 38, 12, '#f2c2d8'); ellipse(ctx, 128, 132, 36, 10, '#d17ba6');
  circle(ctx, 112, 100, 8, '#f7d3e4'); circle(ctx, 146, 128, 6, '#c96b9b');
  if (!changed.has('planet-ring')) {
    ctx.beginPath(); ctx.ellipse(128, 122, 66, 17, -0.28, 0, 6.2832);
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 7; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(128, 122, 78, 21, -0.28, 0, 6.2832);
    ctx.strokeStyle = 'rgba(255,209,102,0.45)'; ctx.lineWidth = 4; ctx.stroke();
  }
  circle(ctx, 214, 66, 17, '#8fd8ff'); ellipse(ctx, 214, 60, 17, 6, '#c9efff');
  circle(ctx, 388, 176, 12, '#ffb26b'); circle(ctx, 384, 172, 3.5, '#e07a4f');
  // Moon
  circle(ctx, 540, 64, 24, '#f4ecd8'); circle(ctx, 532, 56, 5, '#ddd2b8'); circle(ctx, 548, 74, 6, '#ddd2b8');
  if (changed.has('comet')) {
    const tail = ctx.createLinearGradient(478, 82, 396, 130);
    tail.addColorStop(0, 'rgba(190,240,255,0.95)'); tail.addColorStop(1, 'rgba(190,240,255,0)');
    polygon(ctx, [[478, 70], [392, 128], [404, 142], [486, 94]], tail);
    circle(ctx, 482, 82, 11, '#e8fbff'); circle(ctx, 482, 82, 6, '#ffffff');
  }
  // Constellation of the Kite
  for (let i = 0; i < CONSTELLATION.length - 1; i += 1) {
    if (changed.has('constellation') && i === 1) continue;
    strokeLine(ctx, CONSTELLATION[i][0], CONSTELLATION[i][1], CONSTELLATION[i + 1][0], CONSTELLATION[i + 1][1], 'rgba(190,220,255,0.65)', 2);
  }
  CONSTELLATION.forEach(([x, y], i) => {
    if (changed.has('constellation') && i === 2) { circle(ctx, x, y, 2, 'rgba(190,220,255,0.4)'); return; }
    starShape(ctx, x, y, 8, '#fff3c4');
  });
  // Glass dome ribs
  for (let i = 0; i <= 6; i += 1) {
    const x = 20 + i * 92;
    ctx.beginPath(); ctx.moveTo(x, 392);
    ctx.quadraticCurveTo(298 + (x - 298) * 0.35, -60, 596 - x, 392);
    ctx.strokeStyle = 'rgba(160,210,240,0.28)'; ctx.lineWidth = 4; ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(298, 392, 292, Math.PI, 0);
  ctx.strokeStyle = 'rgba(190,230,255,0.5)'; ctx.lineWidth = 6; ctx.stroke();
  ctx.beginPath(); ctx.arc(298, 392, 218, Math.PI, 0);
  ctx.strokeStyle = 'rgba(160,210,240,0.22)'; ctx.lineWidth = 4; ctx.stroke();
}
function paintStringLights(ctx, changed) {
  ctx.beginPath(); ctx.moveTo(14, 168); ctx.quadraticCurveTo(298, 252, 582, 162);
  ctx.strokeStyle = 'rgba(20,18,48,0.9)'; ctx.lineWidth = 2.5; ctx.stroke();
  const colors = ['#ffd166', '#ff6b9d', '#2ec4b6', '#ffd166', '#ff9f45', '#7c5cff', '#ffd166', '#ff6b5e'];
  colors.forEach((color, i) => {
    const x = 56 + i * 68;
    const y = 178 + Math.sin((x / 596) * Math.PI) * 40;
    const bulb = changed.has('string-light') && i === 3 ? '#37d67a' : color;
    const g = ctx.createRadialGradient(x, y + 14, 2, x, y + 14, 24);
    g.addColorStop(0, 'rgba(255,220,150,0.65)'); g.addColorStop(1, 'rgba(255,220,150,0)');
    ctx.fillStyle = g; ctx.fillRect(x - 24, y - 10, 48, 48);
    strokeLine(ctx, x, y, x, y + 8, 'rgba(20,18,48,0.9)', 2.5);
    circle(ctx, x, y + 15, 8, bulb);
    circle(ctx, x - 3, y + 12, 2.6, 'rgba(255,255,255,0.8)');
  });
}
function paintRoom(ctx, changed) {
  ctx.fillStyle = verticalGradient(ctx, 392, 536, [[0, '#4a3a6e'], [1, '#33265a']]);
  ctx.fillRect(0, 392, 596, 144);
  for (let x = 0; x < 596; x += 64) strokeLine(ctx, x, 392, x - 26, 536, 'rgba(20,16,48,0.45)', 3);
  strokeLine(ctx, 0, 392, 596, 392, '#6e5a9e', 5);
  ellipse(ctx, 298, 506, 190, 24, '#5b4a8c');
  ellipse(ctx, 298, 506, 150, 17, '#6e5a9e');
  starShape(ctx, 298, 506, 13, '#ffd166');
  // Bookshelf right
  fillRound(ctx, 438, 356, 128, 150, 6, '#6b4230');
  fillRound(ctx, 448, 366, 108, 130, 4, '#54382a');
  const bookColors = ['#e2483d', '#38618c', '#2fbf71', '#ffd166', '#7c5cff', '#ff6b9d', '#2ec4b6', '#ff9f45'];
  for (let shelf = 0; shelf < 3; shelf += 1) {
    const baseY = 404 + shelf * 44;
    strokeLine(ctx, 448, baseY + 4, 556, baseY + 4, '#8a6544', 6);
    let bx = 454;
    for (let i = 0; i < 7; i += 1) {
      const bw = 11 + ((i * 7 + shelf * 3) % 6);
      let color = bookColors[(i + shelf * 3) % bookColors.length];
      if (changed.has('book-spine') && shelf === 0 && i === 2) color = '#37d67a';
      fillRound(ctx, bx, baseY - 30, bw, 34, 2, color);
      strokeLine(ctx, bx + 3, baseY - 22, bx + bw - 3, baseY - 22, 'rgba(255,246,227,0.75)', 2.5);
      bx += bw + 3;
    }
  }
  // Globe on a stand
  strokeLine(ctx, 332, 486, 332, 518, '#8a6544', 7);
  ellipse(ctx, 332, 522, 34, 8, '#6b4230');
  circle(ctx, 332, 452, 36, '#3d8fd1');
  ellipse(ctx, 318, 438, 15, 10, '#37b57e', -0.5);
  ellipse(ctx, 348, 466, 13, 9, '#37b57e', 0.4);
  if (changed.has('globe')) ellipse(ctx, 344, 430, 12, 8, '#ffd166', 0.3);
  else ellipse(ctx, 314, 468, 9, 6, '#2f9e6e', 0.6);
  ctx.beginPath(); ctx.ellipse(332, 452, 42, 42, 0.42, 0, 6.2832);
  ctx.strokeStyle = '#c9973f'; ctx.lineWidth = 4; ctx.stroke();
  // Model rocket on a table
  fillRound(ctx, 168, 452, 104, 12, 5, '#6b4230');
  strokeLine(ctx, 182, 464, 182, 510, '#54382a', 7); strokeLine(ctx, 258, 464, 258, 510, '#54382a', 7);
  ellipse(ctx, 220, 392, 20, 52, '#f2f4ff');
  triangle(ctx, 200, 368, 240, 368, 220, 322, '#e2483d');
  circle(ctx, 220, 392, 11, '#8fd8ff'); ring(ctx, 220, 392, 11, '#38618c', 3.5);
  triangle(ctx, 202, 420, 176, 458, 204, 452, changed.has('rocket-fin') ? '#37d67a' : '#e2483d');
  triangle(ctx, 238, 420, 264, 458, 236, 452, '#e2483d');
  fillRound(ctx, 208, 438, 24, 14, 4, '#8a9bb5');
  starShape(ctx, 220, 420, 7, '#ffd166');
  // Telescope
  const tube = changed.has('telescope') ? '#7c5cff' : '#c9973f';
  ctx.save(); ctx.translate(404, 330); ctx.rotate(-0.62);
  fillRound(ctx, -78, -15, 156, 30, 14, tube);
  fillRound(ctx, 52, -19, 34, 38, 8, '#8a6544');
  ellipse(ctx, 86, 0, 7, 17, '#bfe9ff');
  fillRound(ctx, -96, -8, 22, 16, 6, '#54382a');
  ring(ctx, -30, 0, 17, 'rgba(90,55,25,0.65)', 5);
  ring(ctx, 22, 0, 17, 'rgba(90,55,25,0.65)', 5);
  ctx.restore();
  strokeLine(ctx, 404, 348, 368, 452, '#54382a', 7);
  strokeLine(ctx, 404, 348, 404, 456, '#54382a', 7);
  strokeLine(ctx, 404, 348, 442, 452, '#54382a', 7);
  circle(ctx, 404, 348, 10, '#8a6544');
  // Plants
  drawPlant(ctx, 86, 452, 1.25, '#2f9e6e', changed.has('flower-pot') ? '#7c5cff' : '#ff6b9d');
  drawPlant(ctx, 150, 486, 0.9, '#37b57e', '#ffd166');
  drawPlant(ctx, 556, 486, 0.95, '#2f9e6e', '#ff9f68');
  // Owl on a perch
  strokeLine(ctx, 478, 306, 562, 306, '#6b4230', 8);
  ellipse(ctx, 516, 262, 27, 34, '#a9713f');
  ellipse(ctx, 516, 272, 18, 24, '#f2d8ae');
  circle(ctx, 504, 240, 13, '#f2d8ae'); circle(ctx, 528, 240, 13, '#f2d8ae');
  circle(ctx, 504, 240, 6, '#26304d'); circle(ctx, 528, 240, 6, '#26304d');
  circle(ctx, 506, 238, 2, '#ffffff'); circle(ctx, 530, 238, 2, '#ffffff');
  triangle(ctx, 510, 250, 522, 250, 516, 259, '#ff9f45');
  ellipse(ctx, 490, 264, 10, 22, '#8a5a33', 0.35); ellipse(ctx, 542, 264, 10, 22, '#8a5a33', -0.35);
  strokeLine(ctx, 504, 296, 504, 306, '#ff9f45', 4); strokeLine(ctx, 528, 296, 528, 306, '#ff9f45', 4);
  if (changed.has('owl-hat')) {
    fillRound(ctx, 492, 214, 48, 9, 4, '#7c5cff');
    fillRound(ctx, 500, 182, 32, 34, 5, '#7c5cff');
    fillRound(ctx, 500, 204, 32, 9, 3, '#ffd166');
    starShape(ctx, 516, 194, 7, '#ffd166');
  }
  // Armchair and chart
  fillRound(ctx, 24, 330, 74, 66, 16, '#7c4a8c');
  fillRound(ctx, 16, 366, 90, 42, 14, '#8f5aa3');
  fillRound(ctx, 34, 344, 54, 34, 10, '#a971b8');
  drawWindow(ctx, 120, 316, 40, 52, true, '#4a3a6e');
  fillRound(ctx, 356, 252, 62, 46, 4, '#fff3da');
  starShape(ctx, 374, 268, 6, '#38618c'); starShape(ctx, 398, 282, 5, '#e2483d');
  strokeLine(ctx, 374, 268, 398, 282, 'rgba(56,97,140,0.7)', 2);
  strokeLine(ctx, 364, 290, 410, 290, 'rgba(90,70,50,0.6)', 2.5);
}
export function paintStarsScene(ctx, changed) {
  paintDomeSky(ctx, changed);
  paintRoom(ctx, changed);
  paintStringLights(ctx, changed);
}

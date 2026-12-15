// Chapter 3, Coral Observatory: a reef with a turtle, a chest and ten quiet changes.
import { circle, ellipse, fillRound, polygon, ring, starShape, strokeLine, triangle, verticalGradient } from './primitives.js';
import { scatterPoints } from './random.js';

export const CORAL_DIFFERENCES = [
  { id: 'fish-stripe', x: 150, y: 150, r: 36, label: 'the big fish changed its stripe' },
  { id: 'turtle-spot', x: 428, y: 208, r: 38, label: 'the turtle gained a shell spot' },
  { id: 'chest-gem', x: 298, y: 438, r: 36, label: 'the chest gem changed colour' },
  { id: 'jellyfish', x: 516, y: 116, r: 34, label: 'the jellyfish changed colour' },
  { id: 'starfish', x: 96, y: 492, r: 32, label: 'the starfish changed colour' },
  { id: 'bubble-cluster', x: 352, y: 108, r: 32, label: 'a bubble cluster vanished' },
  { id: 'coral-branch', x: 66, y: 368, r: 36, label: 'the tall coral changed colour' },
  { id: 'pearl-shell', x: 492, y: 486, r: 34, label: 'the shell lost its pearl' },
  { id: 'seahorse', x: 540, y: 330, r: 32, label: 'the seahorse turned around' },
  { id: 'anchor-chain', x: 196, y: 452, r: 34, label: 'the anchor chain lost a link' },
];

const PLANKTON = scatterPoints(9911, 90, 596, 500, 6);
function paintWater(ctx) {
  ctx.fillStyle = verticalGradient(ctx, 0, 536, [[0, '#1b7fa8'], [0.45, '#146b96'], [0.8, '#0d4d78'], [1, '#093c63']]);
  ctx.fillRect(0, 0, 596, 536);
  for (let i = 0; i < 5; i += 1) {
    const x = 40 + i * 124;
    polygon(ctx, [[x, 0], [x + 46, 0], [x + 108, 420], [x + 30, 420]], 'rgba(190,240,255,0.10)');
  }
  for (const p of PLANKTON) circle(ctx, p.x, p.y, p.r * 0.7, 'rgba(220,248,255,0.5)');
  ellipse(ctx, 298, 18, 330, 26, 'rgba(200,245,255,0.35)');
  for (let i = 0; i < 12; i += 1) ellipse(ctx, 30 + i * 50, 14 + (i % 3) * 7, 24, 6, 'rgba(255,255,255,0.35)');
}
function drawFish(ctx, x, y, s, body, stripe, flip = 1) {
  ellipse(ctx, x, y, 30 * s, 17 * s, body);
  triangle(ctx, x - 26 * s * flip, y, x - 46 * s * flip, y - 16 * s, x - 46 * s * flip, y + 16 * s, body);
  polygon(ctx, [[x - 4 * s, y - 15 * s], [x + 10 * s, y - 15 * s], [x + 6 * s, y + 15 * s], [x - 8 * s, y + 15 * s]], stripe);
  ellipse(ctx, x + 2 * s, y + 8 * s, 11 * s, 6 * s, stripe, 0.5 * flip);
  circle(ctx, x + 19 * s * flip, y - 4 * s, 4 * s, '#ffffff');
  circle(ctx, x + 20 * s * flip, y - 4 * s, 2.2 * s, '#17203c');
  ctx.beginPath(); ctx.arc(x + 26 * s * flip, y + 4 * s, 5 * s, 0.4, 2.4);
  ctx.strokeStyle = 'rgba(23,32,60,0.6)'; ctx.lineWidth = 2; ctx.stroke();
}
function paintCreatures(ctx, changed) {
  drawFish(ctx, 150, 150, 1.25, '#ff9f45', changed.has('fish-stripe') ? '#7c5cff' : '#fff3da');
  drawFish(ctx, 262, 96, 0.7, '#ffd166', '#e2483d');
  drawFish(ctx, 92, 252, 0.62, '#2ec4b6', '#fff3da', -1);
  drawFish(ctx, 330, 268, 0.55, '#ff6b9d', '#fff3da');
  drawFish(ctx, 470, 300, 0.6, '#8fd8ff', '#38618c', -1);
  for (let i = 0; i < 7; i += 1) drawFish(ctx, 120 + i * 34, 322 + Math.sin(i * 1.4) * 12, 0.34, '#cfe8ff', '#7ec8f7');
  // Turtle
  ellipse(ctx, 428, 208, 58, 40, '#2f9e6e');
  ellipse(ctx, 428, 202, 48, 32, '#37b57e');
  for (const [sx, sy, sr] of [[404, 188, 13], [436, 182, 11], [452, 206, 12], [416, 218, 12], [446, 226, 9]]) {
    polygon(ctx, [[sx - sr, sy], [sx - sr / 2, sy - sr * 0.8], [sx + sr / 2, sy - sr * 0.8], [sx + sr, sy], [sx + sr / 2, sy + sr * 0.8], [sx - sr / 2, sy + sr * 0.8]], '#257a54');
  }
  if (changed.has('turtle-spot')) starShape(ctx, 428, 204, 13, '#ffd166');
  circle(ctx, 492, 196, 17, '#57c98d');
  circle(ctx, 498, 192, 3.4, '#17203c'); circle(ctx, 499, 191, 1.4, '#ffffff');
  ctx.beginPath(); ctx.arc(496, 202, 7, 0.2, 1.9); ctx.strokeStyle = '#1d5c3e'; ctx.lineWidth = 2.4; ctx.stroke();
  ellipse(ctx, 384, 240, 22, 10, '#57c98d', 0.7); ellipse(ctx, 462, 244, 22, 10, '#57c98d', -0.6);
  ellipse(ctx, 376, 182, 18, 9, '#57c98d', -0.7);
  // Jellyfish
  const jelly = changed.has('jellyfish') ? '#2ec4b6' : '#ff8fc7';
  ctx.beginPath(); ctx.arc(516, 108, 34, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = jelly; ctx.fill();
  ellipse(ctx, 516, 108, 34, 10, jelly);
  circle(ctx, 502, 88, 6, 'rgba(255,255,255,0.55)'); circle(ctx, 528, 80, 4.5, 'rgba(255,255,255,0.5)');
  for (let i = -2; i <= 2; i += 1) {
    ctx.beginPath(); ctx.moveTo(516 + i * 13, 114);
    ctx.bezierCurveTo(506 + i * 15, 140, 528 + i * 12, 158, 514 + i * 14, 188);
    ctx.strokeStyle = jelly; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.stroke();
  }
  circle(ctx, 506, 100, 3, '#7a2c5a'); circle(ctx, 526, 100, 3, '#7a2c5a');
  // Seahorse
  const dir = changed.has('seahorse') ? -1 : 1;
  ctx.save(); ctx.translate(540, 330); ctx.scale(dir, 1);
  ctx.beginPath(); ctx.moveTo(0, -34);
  ctx.bezierCurveTo(22, -18, 20, 8, 4, 22);
  ctx.bezierCurveTo(-12, 36, 8, 52, 20, 42);
  ctx.strokeStyle = '#ffb26b'; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.stroke();
  circle(ctx, 4, -38, 12, '#ffb26b');
  fillRound(ctx, 10, -42, 20, 8, 4, '#ffb26b');
  triangle(ctx, -6, -48, 2, -62, 8, -46, '#ff8f5e');
  circle(ctx, 8, -40, 2.6, '#17203c');
  ellipse(ctx, -12, -8, 12, 7, 'rgba(255,217,122,0.85)', -0.7);
  for (let i = 0; i < 4; i += 1) strokeLine(ctx, -4 + i * 3, -22 + i * 14, 12 + i * 2, -18 + i * 14, 'rgba(180,90,40,0.55)', 2.5);
  ctx.restore();
  if (!changed.has('bubble-cluster')) {
    for (const [bx, by, br] of [[338, 128, 9], [356, 104, 13], [374, 82, 8], [348, 66, 6], [366, 140, 6]]) {
      ring(ctx, bx, by, br, 'rgba(230,250,255,0.9)', 2.4);
      circle(ctx, bx - br * 0.35, by - br * 0.35, br * 0.24, 'rgba(255,255,255,0.9)');
    }
  }
  for (const [bx, by, br] of [[60, 96, 7], [78, 70, 5], [548, 226, 8], [530, 200, 5]]) {
    ring(ctx, bx, by, br, 'rgba(230,250,255,0.8)', 2.2);
    circle(ctx, bx - 2, by - 2, 1.8, 'rgba(255,255,255,0.9)');
  }
}
function drawCoralBranch(ctx, x, y, s, color) {
  const branch = (bx, by, len, angle, width, depth) => {
    const ex = bx + Math.cos(angle) * len; const ey = by + Math.sin(angle) * len;
    strokeLine(ctx, bx, by, ex, ey, color, width);
    circle(ctx, ex, ey, width * 0.62, color);
    if (depth === 0) return;
    branch(ex, ey, len * 0.72, angle - 0.5, width * 0.72, depth - 1);
    branch(ex, ey, len * 0.72, angle + 0.45, width * 0.72, depth - 1);
  };
  branch(x, y, 44 * s, -Math.PI / 2, 11 * s, 3);
}
function drawSeaweed(ctx, x, y, h, color) {
  ctx.beginPath(); ctx.moveTo(x, y);
  ctx.bezierCurveTo(x - 16, y - h * 0.35, x + 16, y - h * 0.65, x - 4, y - h);
  ctx.strokeStyle = color; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.stroke();
  for (let i = 1; i <= 3; i += 1) ellipse(ctx, x + (i % 2 ? 11 : -11), y - (h * i) / 3.4, 11, 5, color, i % 2 ? -0.6 : 0.6);
}
function paintReef(ctx, changed) {
  polygon(ctx, [[0, 470], [140, 446], [320, 462], [470, 444], [596, 466], [596, 536], [0, 536]], '#e8cf9e');
  polygon(ctx, [[0, 492], [200, 472], [420, 486], [596, 474], [596, 536], [0, 536]], '#dcbd85');
  for (let i = 0; i < 26; i += 1) ellipse(ctx, (i * 67) % 590 + 4, 486 + ((i * 29) % 42), 9, 3.5, 'rgba(180,145,90,0.55)');
  ellipse(ctx, 70, 462, 92, 40, '#5b7fa6'); ellipse(ctx, 540, 458, 86, 38, '#52779e');
  ellipse(ctx, 298, 478, 120, 30, '#6b8db4');
  drawCoralBranch(ctx, 66, 452, 1.15, changed.has('coral-branch') ? '#2ec4b6' : '#ff6b8a');
  drawCoralBranch(ctx, 140, 462, 0.8, '#ff9f68');
  drawCoralBranch(ctx, 452, 460, 0.95, '#b388ff');
  drawCoralBranch(ctx, 540, 452, 0.75, '#ff6b8a');
  for (const [ax, ay, ac] of [[116, 448, '#ffd166'], [392, 452, '#ff8fc7'], [500, 440, '#ffd166']]) {
    for (let i = -3; i <= 3; i += 1) {
      strokeLine(ctx, ax, ay, ax + i * 9, ay - 26 + Math.abs(i) * 4, ac, 6);
      circle(ctx, ax + i * 9, ay - 28 + Math.abs(i) * 4, 5, ac);
    }
  }
  drawSeaweed(ctx, 24, 486, 150, '#2f9e6e'); drawSeaweed(ctx, 48, 492, 108, '#37b57e');
  drawSeaweed(ctx, 572, 490, 140, '#2f9e6e'); drawSeaweed(ctx, 548, 496, 96, '#257a54');
  drawSeaweed(ctx, 232, 492, 84, '#37b57e'); drawSeaweed(ctx, 366, 494, 72, '#2f9e6e');
  // Treasure chest
  fillRound(ctx, 248, 436, 100, 52, 7, '#8a5a33');
  ctx.beginPath(); ctx.arc(298, 438, 50, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#a9713f'; ctx.fill();
  for (const bx of [262, 290, 318]) strokeLine(ctx, bx, 400, bx, 488, '#5b3a29', 7);
  fillRound(ctx, 248, 432, 100, 12, 5, '#ffd166');
  circle(ctx, 298, 452, 13, '#ffd166'); ring(ctx, 298, 452, 13, '#b8860b', 3);
  polygon(ctx, [[298, 424], [312, 438], [298, 456], [284, 438]], changed.has('chest-gem') ? '#2ec4b6' : '#e2483d');
  ellipse(ctx, 298, 436, 6, 9, 'rgba(255,255,255,0.55)');
  for (let i = 0; i < 9; i += 1) circle(ctx, 238 + i * 15, 494 + (i % 2) * 7, 7, '#ffd94d');
  // Anchor and chain
  strokeLine(ctx, 196, 404, 196, 486, '#46536e', 9);
  ring(ctx, 196, 396, 11, '#46536e', 6);
  strokeLine(ctx, 168, 428, 224, 428, '#46536e', 8);
  ctx.beginPath(); ctx.arc(196, 462, 34, 0.25, Math.PI - 0.25);
  ctx.strokeStyle = '#46536e'; ctx.lineWidth = 9; ctx.stroke();
  triangle(ctx, 158, 470, 176, 452, 182, 478, '#46536e');
  triangle(ctx, 234, 470, 216, 452, 210, 478, '#46536e');
  const links = changed.has('anchor-chain') ? 3 : 5;
  for (let i = 0; i < links; i += 1) ring(ctx, 208 + i * 17, 388 - i * 13, 8, '#8a9bb5', 4);
  // Starfish and shell
  starShape(ctx, 96, 492, 24, changed.has('starfish') ? '#7c5cff' : '#ff9f45');
  for (const [dx, dy] of [[0, -12], [-11, 4], [11, 4], [0, 10], [-6, -4], [7, -5]]) circle(ctx, 96 + dx, 492 + dy, 2.6, 'rgba(255,255,255,0.75)');
  ctx.beginPath(); ctx.arc(492, 496, 34, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#ffb8c9'; ctx.fill();
  for (let i = -3; i <= 3; i += 1) strokeLine(ctx, 492, 496, 492 + i * 10, 496 - 30 + Math.abs(i) * 5, 'rgba(200,110,140,0.7)', 3);
  ellipse(ctx, 492, 498, 36, 10, '#ff9fb8');
  if (!changed.has('pearl-shell')) { circle(ctx, 492, 484, 12, '#fff6f0'); ellipse(ctx, 488, 480, 4, 3, '#ffffff'); }
  starShape(ctx, 410, 502, 14, '#ff8fc7');
  ellipse(ctx, 160, 508, 18, 9, '#fff0d6'); ellipse(ctx, 160, 504, 12, 6, '#ffd9b8');
}
export function paintCoralScene(ctx, changed) {
  paintWater(ctx);
  paintReef(ctx, changed);
  paintCreatures(ctx, changed);
}

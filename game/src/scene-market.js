// Chapter 2, Clockwork Market: noon stalls under a clock tower; ten details flip on the right.
import { circle, drawBird, drawCloud, drawCrate, drawWindow, ellipse, fillRound, polygon, ring, starShape, strokeLine, triangle, verticalGradient } from './primitives.js';

export const MARKET_DIFFERENCES = [
  { id: 'clock-hands', x: 298, y: 128, r: 38, label: 'the tower clock tells a new time' },
  { id: 'brass-gear', x: 468, y: 196, r: 34, label: 'the big gear changed colour' },
  { id: 'awning-stripe', x: 112, y: 288, r: 36, label: 'the fruit awning changed stripes' },
  { id: 'balloon', x: 526, y: 92, r: 32, label: 'a balloon changed colour' },
  { id: 'apple-pile', x: 96, y: 392, r: 34, label: 'the apples became oranges' },
  { id: 'bunting-flag', x: 176, y: 200, r: 30, label: 'a bunting flag vanished' },
  { id: 'street-lamp', x: 44, y: 330, r: 30, label: 'the street lamp lit up' },
  { id: 'sign-arrow', x: 414, y: 412, r: 34, label: 'the signpost arrow flipped' },
  { id: 'pigeon', x: 500, y: 478, r: 32, label: 'a pigeon flew away' },
  { id: 'potion-jar', x: 506, y: 377, r: 32, label: 'a potion jar changed colour' },
];

function paintSkyAndTower(ctx, changed) {
  ctx.fillStyle = verticalGradient(ctx, 0, 420, [[0, '#7ec8f7'], [0.6, '#bfe9ff'], [1, '#fff0c9']]);
  ctx.fillRect(0, 0, 596, 536);
  circle(ctx, 70, 62, 30, '#ffd94d'); ring(ctx, 70, 62, 40, 'rgba(255,217,77,0.5)', 6);
  drawCloud(ctx, 196, 58, 0.95, 'rgba(255,255,255,0.92)');
  drawCloud(ctx, 452, 46, 0.75, 'rgba(255,255,255,0.85)');
  drawBird(ctx, 150, 118, 0.9, '#38618c'); drawBird(ctx, 418, 104, 0.8, '#38618c');
  // Clock tower
  fillRound(ctx, 252, 150, 92, 252, 6, '#e8b07d');
  fillRound(ctx, 252, 150, 92, 252, 6, 'rgba(255,255,255,0)');
  for (let y = 190; y < 396; y += 34) strokeLine(ctx, 252, y, 344, y, 'rgba(160,100,55,0.4)', 3);
  triangle(ctx, 240, 154, 356, 154, 298, 74, '#38618c');
  fillRound(ctx, 292, 56, 12, 26, 4, '#2c4a7e');
  triangle(ctx, 304, 56, 304, 70, 330, 63, '#e2483d');
  circle(ctx, 298, 128, 40, '#fff6e3'); ring(ctx, 298, 128, 40, '#8a5a2b', 7);
  for (let i = 0; i < 12; i += 1) {
    const a = (i * Math.PI) / 6;
    circle(ctx, 298 + Math.cos(a) * 31, 128 + Math.sin(a) * 31, i % 3 === 0 ? 3.4 : 2, '#5b3a29');
  }
  const hourAngle = changed.has('clock-hands') ? -0.5 : -2.2;
  const minuteAngle = changed.has('clock-hands') ? 2.4 : 0.6;
  strokeLine(ctx, 298, 128, 298 + Math.cos(hourAngle) * 19, 128 + Math.sin(hourAngle) * 19, '#26304d', 6);
  strokeLine(ctx, 298, 128, 298 + Math.cos(minuteAngle) * 29, 128 + Math.sin(minuteAngle) * 29, '#26304d', 4);
  circle(ctx, 298, 128, 5, '#e2483d');
  drawWindow(ctx, 282, 216, 32, 44, false, '#7c5227');
  fillRound(ctx, 276, 330, 44, 72, 20, '#6b4230');
  circle(ctx, 310, 368, 3.5, '#ffd166');
  // Side buildings
  fillRound(ctx, 0, 196, 96, 206, 4, '#f6cfa5'); triangle(ctx, -6, 200, 102, 200, 48, 152, '#b84a39');
  fillRound(ctx, 500, 206, 96, 196, 4, '#f9dcb8'); triangle(ctx, 494, 210, 602, 210, 548, 164, '#7c4a8c');
  drawWindow(ctx, 18, 224, 22, 30, false); drawWindow(ctx, 56, 224, 22, 30, true);
  drawWindow(ctx, 522, 238, 22, 30, true); drawWindow(ctx, 558, 238, 22, 30, false);
  drawWindow(ctx, 36, 286, 24, 32, true); drawWindow(ctx, 536, 300, 24, 32, true);
}
function drawGear(ctx, x, y, r, teeth, color, hole) {
  for (let i = 0; i < teeth; i += 1) {
    const a = (i * Math.PI * 2) / teeth;
    fillRound(ctx, x + Math.cos(a) * r - 6, y + Math.sin(a) * r - 6, 12, 12, 3, color);
  }
  circle(ctx, x, y, r, color); circle(ctx, x, y, r * 0.42, hole);
  for (let i = 0; i < 4; i += 1) {
    const a = (i * Math.PI) / 2 + 0.4;
    circle(ctx, x + Math.cos(a) * r * 0.68, y + Math.sin(a) * r * 0.68, r * 0.14, hole);
  }
}
function paintBuntingAndGear(ctx, changed) {
  const flagColors = ['#e2483d', '#ffd166', '#2ec4b6', '#ff6b9d', '#7c5cff', '#ff9f45', '#2fbf71', '#e2483d', '#ffd166'];
  ctx.beginPath(); ctx.moveTo(8, 150); ctx.quadraticCurveTo(298, 226, 588, 146);
  ctx.strokeStyle = '#5b3a29'; ctx.lineWidth = 2.5; ctx.stroke();
  flagColors.forEach((color, i) => {
    const x = 52 + i * 62;
    const y = 158 + Math.sin((x / 596) * Math.PI) * 42;
    if (changed.has('bunting-flag') && i === 2) return;
    triangle(ctx, x - 15, y, x + 15, y - 2, x, y + 28, color);
  });
  drawGear(ctx, 468, 196, 30, 9, changed.has('brass-gear') ? '#2ec4b6' : '#e0a83c', '#bfe9ff');
  drawGear(ctx, 404, 238, 19, 8, '#b87333', '#d8f2ff');
  drawGear(ctx, 516, 252, 15, 8, '#8a9bb5', '#ffe9c4');
}
function paintStall(ctx, x, awningA, awningB, goods) {
  fillRound(ctx, x, 318, 176, 92, 5, '#a9713f');
  fillRound(ctx, x - 6, 306, 188, 18, 6, '#7c5227');
  for (let i = 0; i < 6; i += 1) {
    polygon(ctx, [[x - 12 + i * 33, 268], [x + 21 + i * 33, 268], [x + 13 + i * 33, 308], [x - 4 + i * 33, 308]], i % 2 ? awningB : awningA);
    ellipse(ctx, x + 4 + i * 33, 308, 16, 7, i % 2 ? awningB : awningA);
  }
  strokeLine(ctx, x + 4, 268, x + 4, 410, '#5b3a29', 6);
  strokeLine(ctx, x + 172, 268, x + 172, 410, '#5b3a29', 6);
  goods(ctx, x);
}
function fruitPile(ctx, x, y, color, leaf) {
  const rows = [[0, 0, 5], [1, -15, 4], [2, -29, 3]];
  for (const [row, dy, count] of rows) {
    for (let i = 0; i < count; i += 1) {
      const fx = x + i * 21 + row * 10; const fy = y + dy;
      circle(ctx, fx, fy, 11, color);
      ellipse(ctx, fx - 4, fy - 4, 4, 3, 'rgba(255,255,255,0.5)');
      if (leaf) ellipse(ctx, fx + 4, fy - 11, 6, 3, '#2f9e6e', -0.6);
    }
  }
}
function paintStalls(ctx, changed) {
  paintStall(ctx, 24, '#e2483d', changed.has('awning-stripe') ? '#2ec4b6' : '#fff3da', (c, x) => {
    fruitPile(c, x + 34, 392, changed.has('apple-pile') ? '#ff9f45' : '#e2483d', !changed.has('apple-pile'));
    fruitPile(c, x + 128, 392, '#ffd94d', true);
    fillRound(c, x + 16, 398, 66, 14, 4, '#7c5227'); fillRound(c, x + 104, 398, 66, 14, 4, '#7c5227');
  });
  paintStall(ctx, 396, '#38618c', '#fff3da', (c, x) => {
    const jarColors = ['#7c5cff', '#2ec4b6', changed.has('potion-jar') ? '#ff6b9d' : '#37d67a', '#ffd166'];
    jarColors.forEach((color, i) => {
      const jx = x + 34 + i * 38;
      fillRound(c, jx - 13, 356, 26, 42, 9, color);
      ellipse(c, jx - 5, 368, 4, 10, 'rgba(255,255,255,0.55)');
      fillRound(c, jx - 7, 346, 14, 12, 3, '#8a5a44');
      circle(c, jx + 4, 384, 3.5, 'rgba(255,255,255,0.7)');
      circle(c, jx - 4, 392, 2.6, 'rgba(255,255,255,0.7)');
    });
  });
}
function paintStreet(ctx, changed) {
  ctx.fillStyle = '#d9b98c'; ctx.fillRect(0, 402, 596, 134);
  for (let row = 0; row < 4; row += 1) {
    for (let i = 0; i < 9; i += 1) {
      ellipse(ctx, 36 + i * 68 + (row % 2) * 30, 428 + row * 30, 30, 12, row % 2 ? '#cda878' : '#e4c69a');
    }
  }
  // Lamp post
  strokeLine(ctx, 44, 452, 44, 330, '#33406e', 6);
  fillRound(ctx, 30, 452, 28, 10, 4, '#33406e');
  const lit = changed.has('street-lamp');
  if (lit) { const g = ctx.createRadialGradient(44, 318, 4, 44, 318, 52); g.addColorStop(0, 'rgba(255,214,120,0.85)'); g.addColorStop(1, 'rgba(255,214,120,0)'); ctx.fillStyle = g; ctx.fillRect(-8, 266, 104, 104); }
  fillRound(ctx, 30, 300, 28, 36, 7, lit ? '#ffd166' : '#cfe8f7');
  triangle(ctx, 24, 302, 64, 302, 44, 282, '#33406e');
  // Balloons
  const balloon = (x, y, color) => {
    ctx.beginPath(); ctx.moveTo(540, 404); ctx.quadraticCurveTo(x + 14, y + 70, x, y + 34);
    ctx.strokeStyle = 'rgba(70,60,90,0.7)'; ctx.lineWidth = 1.8; ctx.stroke();
    ellipse(ctx, x, y, 24, 30, color);
    ellipse(ctx, x - 8, y - 10, 7, 11, 'rgba(255,255,255,0.55)');
    triangle(ctx, x - 5, y + 29, x + 5, y + 29, x, y + 38, color);
  };
  balloon(492, 118, '#ff6b9d');
  balloon(526, 92, changed.has('balloon') ? '#2ec4b6' : '#e2483d');
  balloon(558, 128, '#ffd166');
  // Signpost
  strokeLine(ctx, 382, 500, 382, 386, '#6b4a33', 8);
  const dir = changed.has('sign-arrow') ? -1 : 1;
  polygon(ctx, [[382, 398], [382 + 64 * dir, 398], [382 + 82 * dir, 412], [382 + 64 * dir, 426], [382, 426]], '#38618c');
  ctx.fillStyle = '#fff6e3'; ctx.font = '700 15px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('PIER', 382 + 32 * dir, 413);
  polygon(ctx, [[382, 434], [382 - 58 * dir, 434], [382 - 74 * dir, 447], [382 - 58 * dir, 460], [382, 460]], '#b84a39');
  ctx.fillText('CAKE', 382 - 30 * dir, 448);
  drawCrate(ctx, 250, 478, 0.95, 'star');
  drawCrate(ctx, 306, 492, 0.72, 'moon');
  // Pigeons
  const pigeon = (x, y, s) => {
    ellipse(ctx, x, y, 17 * s, 11 * s, '#8a9bb5');
    circle(ctx, x + 15 * s, y - 9 * s, 8 * s, '#5f7fa6');
    triangle(ctx, x + 22 * s, y - 9 * s, x + 30 * s, y - 6 * s, x + 22 * s, y - 4 * s, '#ff9f45');
    ellipse(ctx, x - 3 * s, y - 2 * s, 10 * s, 6 * s, '#6e86a8', -0.4);
    triangle(ctx, x - 16 * s, y, x - 30 * s, y - 6 * s, x - 28 * s, y + 5 * s, '#5f7fa6');
    strokeLine(ctx, x, y + 10 * s, x, y + 17 * s, '#e2483d', 2.5);
    circle(ctx, x + 17 * s, y - 11 * s, 1.8 * s, '#17203c');
  };
  pigeon(452, 486, 0.95);
  if (!changed.has('pigeon')) pigeon(500, 478, 1.05);
  pigeon(150, 492, 0.85);
  starShape(ctx, 566, 486, 10, '#ff9f68');
  // Bicycle leaning by the tower
  ring(ctx, 214, 478, 24, '#33406e', 4); ring(ctx, 282, 478, 24, '#33406e', 4);
  strokeLine(ctx, 214, 478, 246, 440, '#e2483d', 5); strokeLine(ctx, 246, 440, 282, 478, '#e2483d', 5);
  strokeLine(ctx, 246, 440, 240, 478, '#e2483d', 5); strokeLine(ctx, 240, 478, 214, 478, '#e2483d', 4);
  strokeLine(ctx, 282, 478, 276, 436, '#33406e', 4); strokeLine(ctx, 264, 434, 288, 434, '#33406e', 5);
  fillRound(ctx, 232, 432, 26, 8, 4, '#6b4230');
}
export function paintMarketScene(ctx, changed) {
  paintSkyAndTower(ctx, changed);
  paintBuntingAndGear(ctx, changed);
  paintStreet(ctx, changed);
  paintStalls(ctx, changed);
}

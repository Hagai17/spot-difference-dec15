// Small canvas drawing primitives shared by every painted scene: shapes, gradients, critters.
export function roundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}
export function fillRound(ctx, x, y, w, h, r, color) {
  roundedRect(ctx, x, y, w, h, r); ctx.fillStyle = color; ctx.fill();
}
export function circle(ctx, x, y, r, color) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fillStyle = color; ctx.fill();
}
export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, 6.2832); ctx.fillStyle = color; ctx.fill();
}
export function ring(ctx, x, y, r, color, width = 3) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832);
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
}
export function triangle(ctx, x1, y1, x2, y2, x3, y3, color) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath();
  ctx.fillStyle = color; ctx.fill();
}
export function polygon(ctx, points, color) {
  ctx.beginPath(); ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath(); ctx.fillStyle = color; ctx.fill();
}
export function strokeLine(ctx, x1, y1, x2, y2, color, width = 3) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.stroke();
}
export function verticalGradient(ctx, y0, y1, stops) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}
export function starShape(ctx, x, y, r, color, points = 5, rot = -1.5708) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i += 1) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rot + (i * Math.PI) / points;
    const px = x + Math.cos(a) * rad; const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fillStyle = color; ctx.fill();
}
export function heartShape(ctx, x, y, s, color) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.85);
  ctx.bezierCurveTo(x - s * 1.25, y, x - s * 0.72, y - s * 1.05, x, y - s * 0.38);
  ctx.bezierCurveTo(x + s * 0.72, y - s * 1.05, x + s * 1.25, y, x, y + s * 0.85);
  ctx.fillStyle = color; ctx.fill();
}
export function drawCloud(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 34 * s, 15 * s, color);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 11 * s, color);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 12 * s, color);
  ellipse(ctx, x + 2 * s, y - 9 * s, 24 * s, 14 * s, color);
}
export function drawBird(ctx, x, y, s, color) {
  ctx.beginPath();
  ctx.moveTo(x - 13 * s, y);
  ctx.quadraticCurveTo(x - 5 * s, y - 8 * s, x, y);
  ctx.quadraticCurveTo(x + 5 * s, y - 8 * s, x + 13 * s, y);
  ctx.strokeStyle = color; ctx.lineWidth = 2.6 * s; ctx.lineCap = 'round'; ctx.stroke();
}
export function drawLantern(ctx, x, y, s, color, glow = true) {
  if (glow) { const g = ctx.createRadialGradient(x, y, 2, x, y, 30 * s); g.addColorStop(0, 'rgba(255,201,77,0.55)'); g.addColorStop(1, 'rgba(255,201,77,0)'); ctx.fillStyle = g; ctx.fillRect(x - 30 * s, y - 30 * s, 60 * s, 60 * s); }
  ellipse(ctx, x, y, 11 * s, 14 * s, color);
  ellipse(ctx, x - 4 * s, y - 3 * s, 4 * s, 8 * s, 'rgba(255,255,255,0.35)');
  fillRound(ctx, x - 6 * s, y - 17 * s, 12 * s, 5 * s, 2, '#5b3a29');
  fillRound(ctx, x - 6 * s, y + 12 * s, 12 * s, 5 * s, 2, '#5b3a29');
  strokeLine(ctx, x, y + 17 * s, x, y + 25 * s, '#ffd166', 2);
}
export function drawCat(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 20 * s, 13 * s, color);
  circle(ctx, x + 17 * s, y - 11 * s, 11 * s, color);
  triangle(ctx, x + 9 * s, y - 19 * s, x + 13 * s, y - 30 * s, x + 17 * s, y - 19 * s, color);
  triangle(ctx, x + 19 * s, y - 20 * s, x + 25 * s, y - 30 * s, x + 27 * s, y - 18 * s, color);
  ctx.beginPath(); ctx.moveTo(x - 18 * s, y - 4 * s);
  ctx.quadraticCurveTo(x - 34 * s, y - 22 * s, x - 26 * s, y - 34 * s);
  ctx.strokeStyle = color; ctx.lineWidth = 6 * s; ctx.lineCap = 'round'; ctx.stroke();
  circle(ctx, x + 21 * s, y - 12 * s, 1.8 * s, '#ffe9a8');
  strokeLine(ctx, x + 8 * s, y + 11 * s, x + 8 * s, y + 18 * s, color, 5 * s);
  strokeLine(ctx, x - 10 * s, y + 11 * s, x - 10 * s, y + 18 * s, color, 5 * s);
}
export function drawWindow(ctx, x, y, w, h, lit, frame = '#4a3226') {
  fillRound(ctx, x - 3, y - 3, w + 6, h + 6, 4, frame);
  fillRound(ctx, x, y, w, h, 3, lit ? '#ffd166' : '#2b3a5e');
  if (lit) ellipse(ctx, x + w / 2, y + h / 2, w * 0.3, h * 0.3, 'rgba(255,255,255,0.45)');
  strokeLine(ctx, x + w / 2, y, x + w / 2, y + h, frame, 2.5);
  strokeLine(ctx, x, y + h / 2, x + w, y + h / 2, frame, 2.5);
}
export function drawBarrel(ctx, x, y, s, hoop = '#6b4a2f') {
  fillRound(ctx, x - 17 * s, y - 26 * s, 34 * s, 52 * s, 9 * s, '#a9713f');
  ellipse(ctx, x, y - 26 * s, 17 * s, 6 * s, '#c98d54');
  for (const dy of [-14, 2, 18]) strokeLine(ctx, x - 17 * s, y + dy * s, x + 17 * s, y + dy * s, hoop, 4 * s);
  strokeLine(ctx, x - 6 * s, y - 24 * s, x - 6 * s, y + 24 * s, 'rgba(90,55,25,0.5)', 2);
  strokeLine(ctx, x + 7 * s, y - 24 * s, x + 7 * s, y + 24 * s, 'rgba(90,55,25,0.5)', 2);
}
export function drawCrate(ctx, x, y, s, emblem = 'star') {
  fillRound(ctx, x - 24 * s, y - 24 * s, 48 * s, 48 * s, 4, '#b9824e');
  ctx.strokeStyle = '#7c5227'; ctx.lineWidth = 3.5 * s;
  ctx.strokeRect(x - 24 * s, y - 24 * s, 48 * s, 48 * s);
  strokeLine(ctx, x - 24 * s, y - 24 * s, x + 24 * s, y + 24 * s, 'rgba(124,82,39,0.65)', 3 * s);
  strokeLine(ctx, x + 24 * s, y - 24 * s, x - 24 * s, y + 24 * s, 'rgba(124,82,39,0.65)', 3 * s);
  if (emblem === 'star') starShape(ctx, x, y, 11 * s, '#ffe9a8');
  else if (emblem === 'moon') { circle(ctx, x, y, 10 * s, '#ffe9a8'); circle(ctx, x + 5 * s, y - 3 * s, 8.5 * s, '#b9824e'); }
  else circle(ctx, x, y, 9 * s, '#ffe9a8');
}
export function drawPlant(ctx, x, y, s, leaf = '#2f9e6e', flower = '#ff6b9d') {
  polygon(ctx, [[x - 15 * s, y], [x + 15 * s, y], [x + 11 * s, y + 26 * s], [x - 11 * s, y + 26 * s]], '#c65d3b');
  fillRound(ctx, x - 17 * s, y - 6 * s, 34 * s, 9 * s, 3, '#e07a4f');
  for (let i = -2; i <= 2; i += 1) {
    ctx.beginPath(); ctx.moveTo(x, y - 4 * s);
    ctx.quadraticCurveTo(x + i * 11 * s, y - 26 * s, x + i * 15 * s, y - (34 - Math.abs(i) * 5) * s);
    ctx.strokeStyle = leaf; ctx.lineWidth = 5 * s; ctx.lineCap = 'round'; ctx.stroke();
    ellipse(ctx, x + i * 15 * s, y - (36 - Math.abs(i) * 5) * s, 7 * s, 4 * s, leaf, i * 0.5);
  }
  for (const [fx, fy] of [[-14, -30], [3, -42], [16, -27]]) {
    for (let p = 0; p < 5; p += 1) circle(ctx, x + fx * s + Math.cos(p * 1.257) * 5 * s, y + fy * s + Math.sin(p * 1.257) * 5 * s, 4.2 * s, flower);
    circle(ctx, x + fx * s, y + fy * s, 3.4 * s, '#ffd166');
  }
}
export function labelPill(ctx, x, y, text, bg, fg = '#ffffff', size = 15) {
  ctx.font = '700 ' + size + 'px system-ui, sans-serif';
  const w = ctx.measureText(text).width + 22;
  fillRound(ctx, x - w / 2, y - size * 0.85, w, size * 1.7, size * 0.85, bg);
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 1);
  return w;
}

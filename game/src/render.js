// Frame renderer: twin panels, found rings, hint pulse, wrong-click crosses, sparkles, zoom lens.
import { PANEL, panelOrigin } from './config.js';
import { circle, fillRound, ring, roundedRect, starShape, strokeLine } from './primitives.js';
import { changedSetForSide, panelPointAt } from './differences.js';
import { drawBackdrop, drawBottomHud, drawGameOverOverlay, drawPausedOverlay, drawTitleOverlay, drawTopHud, drawWinOverlay } from './hud.js';

function drawPanelFrame(ctx, side, level) {
  const { x, y } = panelOrigin(side);
  fillRound(ctx, x - 7, y - 7 + 6, PANEL.width + 14, PANEL.height + 14, 22, 'rgba(0,0,0,0.4)');
  fillRound(ctx, x - 7, y - 7, PANEL.width + 14, PANEL.height + 14, 22, '#fff6e3');
  ctx.save();
  roundedRect(ctx, x, y, PANEL.width, PANEL.height, 16);
  ctx.clip();
  ctx.translate(x, y);
  level.paint(ctx, changedSetForSide(level, side));
  ctx.restore();
  roundedRect(ctx, x, y, PANEL.width, PANEL.height, 16);
  ctx.strokeStyle = 'rgba(23,32,60,0.35)'; ctx.lineWidth = 2; ctx.stroke();
  const tag = side === 0 ? 'ORIGINAL' : 'THE TWIN';
  ctx.font = '800 14px system-ui, sans-serif';
  const w = ctx.measureText(tag).width + 24;
  fillRound(ctx, x + 14, y + 12, w, 28, 14, 'rgba(23,32,60,0.72)');
  ctx.fillStyle = '#ffe9a8'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(tag, x + 14 + w / 2, y + 27);
}
function drawFoundRing(ctx, x, y, r, pulse) {
  ring(ctx, x, y, r + pulse, 'rgba(255,255,255,0.95)', 7);
  ring(ctx, x, y, r + pulse, '#37d67a', 4.5);
  circle(ctx, x + r * 0.72, y - r * 0.72, 13, '#37d67a');
  ring(ctx, x + r * 0.72, y - r * 0.72, 13, '#ffffff', 2.5);
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + r * 0.72 - 5, y - r * 0.72);
  ctx.lineTo(x + r * 0.72 - 1.5, y - r * 0.72 + 4);
  ctx.lineTo(x + r * 0.72 + 6, y - r * 0.72 - 5);
  ctx.stroke();
}
function drawMarkers(ctx, state, level) {
  for (const side of [0, 1]) {
    const { x: ox, y: oy } = panelOrigin(side);
    for (const diff of level.differences) {
      if (state.found.has(diff.id)) {
        const fresh = state.lastFind && state.lastFind.id === diff.id;
        const age = fresh ? state.elapsed - state.lastFind.at : 99;
        const pulse = age < 0.45 ? Math.sin((age / 0.45) * Math.PI) * 9 : 0;
        drawFoundRing(ctx, ox + diff.x, oy + diff.y, diff.r, pulse);
      } else if (state.screen === 'over') {
        ring(ctx, ox + diff.x, oy + diff.y, diff.r, 'rgba(255,255,255,0.9)', 6);
        ring(ctx, ox + diff.x, oy + diff.y, diff.r, '#9b5cff', 4);
      }
    }
    if (state.hintDiff && state.elapsed < state.hintUntil && !state.found.has(state.hintDiff.id)) {
      const d = state.hintDiff;
      const pulse = 6 + Math.sin(state.elapsed * 7) * 5;
      ctx.setLineDash([10, 8]);
      ring(ctx, ox + d.x, oy + d.y, d.r + 16 + pulse, '#ffd166', 5);
      ctx.setLineDash([]);
      starShape(ctx, ox + d.x, oy + d.y - d.r - 30 - pulse, 11, '#ffd166');
    }
  }
  for (const mark of state.wrongMarks) {
    const age = state.elapsed - mark.at;
    if (age > 0.9) continue;
    const alpha = 1 - age / 0.9;
    ctx.globalAlpha = alpha;
    ring(ctx, mark.x, mark.y, 22, '#ff4757', 5);
    strokeLine(ctx, mark.x - 11, mark.y - 11, mark.x + 11, mark.y + 11, '#ff4757', 5);
    strokeLine(ctx, mark.x + 11, mark.y - 11, mark.x - 11, mark.y + 11, '#ff4757', 5);
    ctx.globalAlpha = 1;
  }
  for (const p of state.particles) {
    const age = state.elapsed - p.at;
    if (age < 0 || age > p.life) continue;
    const t = age / p.life;
    ctx.globalAlpha = 1 - t;
    starShape(ctx, p.x + p.vx * age, p.y + p.vy * age + 60 * age * age, p.r * (1 - t * 0.5), p.color);
    ctx.globalAlpha = 1;
  }
  if (state.lastFind && state.elapsed - state.lastFind.at < 1.4) {
    const d = state.lastFind;
    const rise = (state.elapsed - d.at) * 34;
    ctx.font = '900 26px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.globalAlpha = 1 - Math.max(0, state.elapsed - d.at - 0.8) / 0.6;
    ctx.fillStyle = '#ffffff';
    ctx.fillText('+' + d.points, d.screenX, d.screenY - d.r - 24 - rise);
    ctx.fillStyle = '#37d67a';
    ctx.fillText('+' + d.points, d.screenX, d.screenY - d.r - 26 - rise);
    ctx.globalAlpha = 1;
  }
}
function drawZoomLens(ctx, state, level) {
  if (!state.zoom || !state.mouse.inside) return;
  const point = panelPointAt(state.mouse.x, state.mouse.y);
  if (!point) return;
  const radius = 96; const zoom = 2.1;
  const { x: ox, y: oy } = panelOrigin(point.side);
  ctx.save();
  ctx.beginPath(); ctx.arc(state.mouse.x, state.mouse.y, radius, 0, 6.2832); ctx.clip();
  ctx.fillStyle = '#fff6e3'; ctx.fillRect(state.mouse.x - radius, state.mouse.y - radius, radius * 2, radius * 2);
  ctx.translate(state.mouse.x, state.mouse.y);
  ctx.scale(zoom, zoom);
  ctx.translate(-point.x, -point.y);
  level.paint(ctx, changedSetForSide(level, point.side));
  for (const diff of level.differences) {
    if (state.found.has(diff.id)) ring(ctx, diff.x, diff.y, diff.r, '#37d67a', 3);
  }
  ctx.restore();
  ring(ctx, state.mouse.x, state.mouse.y, radius, '#fff6e3', 7);
  ring(ctx, state.mouse.x, state.mouse.y, radius, '#7c5cff', 3.5);
  strokeLine(ctx, state.mouse.x + radius * 0.72, state.mouse.y + radius * 0.72, state.mouse.x + radius * 1.08, state.mouse.y + radius * 1.08, '#7c5cff', 11);
  void ox; void oy;
}
function drawCrosshair(ctx, state) {
  if (!state.crosshair.active || state.screen !== 'play') return;
  const { x, y } = state.crosshair;
  ring(ctx, x, y, 20, 'rgba(255,255,255,0.95)', 5);
  ring(ctx, x, y, 20, '#ff6b5e', 3);
  strokeLine(ctx, x - 30, y, x - 12, y, '#ff6b5e', 3.5);
  strokeLine(ctx, x + 12, y, x + 30, y, '#ff6b5e', 3.5);
  strokeLine(ctx, x, y - 30, x, y - 12, '#ff6b5e', 3.5);
  strokeLine(ctx, x, y + 12, x, y + 30, '#ff6b5e', 3.5);
  circle(ctx, x, y, 3, '#ff6b5e');
}
export function drawFrame(ctx, state, level) {
  drawBackdrop(ctx);
  drawPanelFrame(ctx, 0, level);
  drawPanelFrame(ctx, 1, level);
  drawMarkers(ctx, state, level);
  drawZoomLens(ctx, state, level);
  drawCrosshair(ctx, state);
  drawTopHud(ctx, state, level);
  drawBottomHud(ctx, state, level);
  if (state.screen === 'title') drawTitleOverlay(ctx, state);
  else if (state.screen === 'win') drawWinOverlay(ctx, state, level);
  else if (state.screen === 'over') drawGameOverOverlay(ctx, state, level);
  else if (state.paused) drawPausedOverlay(ctx);
}

// HUD and overlays: counter, timer bar, hearts, streak flame, progress pips, chapter cards.
import { HUD, PALETTE, VIEW, formatClock } from './config.js';
import { circle, fillRound, heartShape, labelPill, roundedRect, starShape } from './primitives.js';
import { LEVELS } from './scenes.js';
import { remainingCount } from './differences.js';
import { streakMultiplier } from './scoring.js';

export function drawBackdrop(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, VIEW.height);
  g.addColorStop(0, '#1a2148'); g.addColorStop(0.6, '#141a3d'); g.addColorStop(1, '#0d1226');
  ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  for (let i = 0; i < 60; i += 1) {
    circle(ctx, (i * 173) % VIEW.width, (i * 97) % VIEW.height, 1.3, 'rgba(255,246,220,0.35)');
  }
}
function hudPill(ctx, x, y, w, h) {
  fillRound(ctx, x, y, w, h, h / 2, 'rgba(255,246,227,0.10)');
  roundedRect(ctx, x, y, w, h, h / 2);
  ctx.strokeStyle = 'rgba(255,246,227,0.28)'; ctx.lineWidth = 1.6; ctx.stroke();
}
export function drawTopHud(ctx, state, level) {
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.gold;
  ctx.font = '800 27px system-ui, sans-serif';
  ctx.fillText('TWINLIGHT HARBOR', 26, 30);
  ctx.fillStyle = '#cfd8ff';
  ctx.font = '600 16px system-ui, sans-serif';
  ctx.fillText(level.chapter + ' — ' + level.name + ' · ' + level.difficulty, 27, 58);
  const remaining = remainingCount(level, state.found);
  hudPill(ctx, 452, 14, 376, 52);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 25px system-ui, sans-serif';
  ctx.fillText(state.found.size + ' / ' + level.differences.length + ' FOUND', 578, 41);
  labelPill(ctx, 758, 40, remaining + ' TO GO', remaining === 0 ? '#37d67a' : '#ff6b5e', '#ffffff', 17);
  // Timer
  hudPill(ctx, 846, 14, 190, 52);
  const frac = Math.max(0, state.timeLeft / level.seconds);
  fillRound(ctx, 858, 48, 166, 9, 5, 'rgba(255,255,255,0.18)');
  fillRound(ctx, 858, 48, 166 * frac, 9, 5, state.timeLeft < 30 ? '#ff6b5e' : '#2ec4b6');
  ctx.fillStyle = state.timeLeft < 30 ? '#ffb3ab' : '#ffffff';
  ctx.font = '800 24px system-ui, sans-serif';
  ctx.fillText('◷ ' + formatClock(state.timeLeft), 941, 33);
  // Hearts, score, streak
  for (let i = 0; i < 5; i += 1) {
    heartShape(ctx, 1072 + i * 30, 32, 11, i < state.lives ? '#ff6b5e' : 'rgba(255,255,255,0.22)');
  }
  ctx.textAlign = 'right';
  const mult = streakMultiplier(state.streak);
  ctx.fillStyle = '#ffd166';
  ctx.font = '800 16px system-ui, sans-serif';
  ctx.fillText(state.streak >= 2 ? 'STREAK ×' + mult : '', 1136, 62);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 23px system-ui, sans-serif';
  ctx.fillText(state.score.toLocaleString('en-US'), 1254, 62);
}
export function drawBottomHud(ctx, state, level) {
  const y = HUD.bottomY;
  ctx.textBaseline = 'middle';
  // Progress pips, one per difference
  level.differences.forEach((diff, i) => {
    const x = 44 + i * 34;
    const found = state.found.has(diff.id);
    circle(ctx, x, y + 24, 12, found ? '#37d67a' : 'rgba(255,246,227,0.16)');
    if (found) {
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x - 5, y + 24); ctx.lineTo(x - 1.5, y + 28); ctx.lineTo(x + 6, y + 19); ctx.stroke();
    } else {
      ctx.fillStyle = '#cfd8ff'; ctx.font = '700 13px system-ui, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('?', x, y + 25);
    }
  });
  ctx.textAlign = 'left';
  ctx.fillStyle = '#aebaff';
  ctx.font = '600 15.5px system-ui, sans-serif';
  ctx.fillText('Click a difference in either picture · H hint · Z magnifier · P pause · ←→↑↓ + Enter keyboard mark', 26, y + 56);
  // Hint and zoom chips
  labelPill(ctx, 1012, y + 24, '💡 HINT × ' + state.hintsLeft, state.hintsLeft > 0 ? '#7c5cff' : 'rgba(255,255,255,0.18)', '#ffffff', 16);
  labelPill(ctx, 1146, y + 24, state.zoom ? '🔍 ZOOM ON' : '🔍 ZOOM', state.zoom ? '#2ec4b6' : 'rgba(255,255,255,0.18)', '#ffffff', 16);
  // Chapter dots
  LEVELS.forEach((row, i) => {
    const x = 1216; const yy = y + 8 + i * 17;
    circle(ctx, x, yy, 6, state.chaptersCleared.has(i) ? '#ffd166' : i === state.levelIndex ? '#ffffff' : 'rgba(255,255,255,0.28)');
  });
  ctx.fillStyle = '#aebaff'; ctx.font = '700 12px system-ui, sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('CH', 1230, y + 24);
  if (state.message && state.elapsed < state.messageUntil) {
    labelPill(ctx, VIEW.width / 2, y + 24, state.message, 'rgba(23,32,60,0.88)', '#ffe9a8', 17);
  }
}
function overlayCard(ctx, w, h) {
  ctx.fillStyle = 'rgba(10,14,36,0.55)';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  const x = (VIEW.width - w) / 2; const y = (VIEW.height - h) / 2;
  fillRound(ctx, x + 6, y + 10, w, h, 26, 'rgba(0,0,0,0.35)');
  fillRound(ctx, x, y, w, h, 26, '#fff6e3');
  roundedRect(ctx, x, y, w, h, 26);
  ctx.strokeStyle = '#ffc94d'; ctx.lineWidth = 4; ctx.stroke();
  return { x, y };
}
export function drawTitleOverlay(ctx, state) {
  const { x, y } = overlayCard(ctx, 720, 520);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#7c5cff'; ctx.font = '800 19px system-ui, sans-serif';
  ctx.fillText('A SPOT-THE-DIFFERENCE VOYAGE IN FOUR CHAPTERS', VIEW.width / 2, y + 52);
  ctx.fillStyle = '#17203c'; ctx.font = '900 58px system-ui, sans-serif';
  ctx.fillText('Twinlight Harbor', VIEW.width / 2, y + 108);
  ctx.fillStyle = '#5a6486'; ctx.font = '600 19px system-ui, sans-serif';
  ctx.fillText('Two pictures, one lie in every lantern. Click each difference —', VIEW.width / 2, y + 152);
  ctx.fillText('in either picture — before the clock and your five hearts run out.', VIEW.width / 2, y + 180);
  LEVELS.forEach((level, i) => {
    const cy = y + 232 + i * 52;
    fillRound(ctx, x + 70, cy - 21, 580, 44, 14, i === state.levelIndex ? '#ffe9a8' : '#f3ead2');
    ctx.textAlign = 'left';
    ctx.fillStyle = '#17203c'; ctx.font = '800 20px system-ui, sans-serif';
    ctx.fillText((i + 1) + '. ' + level.name, x + 94, cy);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#7c5cff'; ctx.font = '700 17px system-ui, sans-serif';
    ctx.fillText(level.differences.length + ' differences · ' + level.difficulty, x + 626, cy);
    if (state.chaptersCleared.has(i)) starShape(ctx, x + 52, cy, 11, '#ffc94d');
  });
  ctx.textAlign = 'center';
  labelPill(ctx, VIEW.width / 2, y + 472, 'CLICK OR PRESS ENTER TO PLAY', '#ff6b5e', '#ffffff', 19);
}
export function drawWinOverlay(ctx, state, level) {
  const { y } = overlayCard(ctx, 620, 430);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#2f9e6e'; ctx.font = '800 20px system-ui, sans-serif';
  ctx.fillText('CHAPTER CLEAR', VIEW.width / 2, y + 50);
  ctx.fillStyle = '#17203c'; ctx.font = '900 46px system-ui, sans-serif';
  ctx.fillText(level.name, VIEW.width / 2, y + 98);
  for (let i = 0; i < 3; i += 1) {
    starShape(ctx, VIEW.width / 2 - 64 + i * 64, y + 160, 30, i < state.starsEarned ? '#ffc94d' : 'rgba(23,32,60,0.16)');
  }
  ctx.fillStyle = '#5a6486'; ctx.font = '700 20px system-ui, sans-serif';
  ctx.fillText('All ' + level.differences.length + ' differences found · ' + formatClock(state.timeLeft) + ' to spare', VIEW.width / 2, y + 214);
  ctx.fillText('Time bonus +' + state.lastTimeBonus + ' · Mistakes ' + state.mistakes + ' · Hints ' + state.hintsUsed, VIEW.width / 2, y + 248);
  ctx.fillStyle = '#17203c'; ctx.font = '900 34px system-ui, sans-serif';
  ctx.fillText('Score ' + state.score.toLocaleString('en-US'), VIEW.width / 2, y + 300);
  const last = state.levelIndex >= LEVELS.length - 1;
  labelPill(ctx, VIEW.width / 2, y + 366, last ? 'VOYAGE COMPLETE — ENTER TO SAIL AGAIN' : 'ENTER — NEXT CHAPTER: ' + LEVELS[state.levelIndex + 1].name.toUpperCase(), '#37d67a', '#ffffff', 18);
}
export function drawGameOverOverlay(ctx, state, level) {
  const { y } = overlayCard(ctx, 600, 380);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ff6b5e'; ctx.font = '800 20px system-ui, sans-serif';
  ctx.fillText(state.lives <= 0 ? 'OUT OF HEARTS' : 'THE LANTERNS WENT OUT', VIEW.width / 2, y + 56);
  ctx.fillStyle = '#17203c'; ctx.font = '900 44px system-ui, sans-serif';
  ctx.fillText(level.name, VIEW.width / 2, y + 106);
  ctx.fillStyle = '#5a6486'; ctx.font = '700 21px system-ui, sans-serif';
  ctx.fillText('You found ' + state.found.size + ' of ' + level.differences.length + ' differences.', VIEW.width / 2, y + 162);
  ctx.fillText('The unfound ones are circled in violet — study them!', VIEW.width / 2, y + 196);
  ctx.fillStyle = '#17203c'; ctx.font = '900 32px system-ui, sans-serif';
  ctx.fillText('Score ' + state.score.toLocaleString('en-US'), VIEW.width / 2, y + 252);
  labelPill(ctx, VIEW.width / 2, y + 318, 'ENTER — TRY THIS CHAPTER AGAIN', '#ff6b5e', '#ffffff', 18);
}
export function drawPausedOverlay(ctx) {
  const { y } = overlayCard(ctx, 440, 240);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#17203c'; ctx.font = '900 44px system-ui, sans-serif';
  ctx.fillText('Paused', VIEW.width / 2, y + 84);
  ctx.fillStyle = '#5a6486'; ctx.font = '700 19px system-ui, sans-serif';
  ctx.fillText('The pictures are holding still for you.', VIEW.width / 2, y + 132);
  labelPill(ctx, VIEW.width / 2, y + 184, 'P OR CLICK TO RESUME', '#7c5cff', '#ffffff', 17);
}

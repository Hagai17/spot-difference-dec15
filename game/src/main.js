// Twinlight Harbor game state machine: chapters, timer, lives, hints, streaks and the main loop.
import { PANEL, RULES, VIEW, panelOrigin } from './config.js';
import { LEVELS, levelByIndex } from './scenes.js';
import { differenceAt, isLevelComplete, panelPointAt, remainingCount } from './differences.js';
import { achievementsEarned, pointsForFind, starRating, timeBonus } from './scoring.js';
import { pickUnfoundHint } from './random.js';
import { playFindChime, playHintSparkle, playLevelFanfare, playMistakeBuzz, playTick } from './audio.js';
import { attachInput, moveCrosshair } from './input.js';
import { drawFrame } from './render.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusLine = document.getElementById('status');
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || 15);

export const state = {
  screen: 'title', paused: false, levelIndex: 0, level: levelByIndex(0),
  found: new Set(), score: 0, streak: 0, bestStreak: 0, lives: RULES.startLives,
  timeLeft: LEVELS[0].seconds, hintsLeft: RULES.hintsPerLevel, hintsUsed: 0, mistakes: 0,
  totalFound: 0, chaptersCleared: new Set(), elapsed: 0, lastFind: null,
  hintDiff: null, hintUntil: 0, message: '', messageUntil: 0, wrongMarks: [], particles: [],
  mouse: { x: 0, y: 0, inside: false }, zoom: false,
  crosshair: { x: VIEW.width / 2, y: 360, active: false },
  starsEarned: 0, lastTimeBonus: 0, announced: new Set(), lastTickSecond: -1,
};
function announce(text) { statusLine.textContent = text; }
function say(text, seconds = 2.6) {
  state.message = text;
  state.messageUntil = state.elapsed + seconds;
  announce(text);
}
export function startLevel(index) {
  state.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
  state.level = levelByIndex(state.levelIndex);
  state.found = new Set();
  state.lives = RULES.startLives;
  state.timeLeft = state.level.seconds;
  state.hintsLeft = RULES.hintsPerLevel;
  state.hintsUsed = 0;
  state.mistakes = 0;
  state.streak = 0;
  state.hintDiff = null;
  state.lastFind = null;
  state.wrongMarks = [];
  state.particles = [];
  state.screen = 'play';
  state.paused = false;
  say(state.level.tagline, 3.4);
}
function burstSparkles(x, y) {
  for (let i = 0; i < 18; i += 1) {
    const angle = (i / 18) * Math.PI * 2;
    state.particles.push({
      x, y, vx: Math.cos(angle) * (52 + (i % 4) * 19), vy: Math.sin(angle) * 58 - 30,
      r: 5 + (i % 3) * 2, at: state.elapsed, life: 0.9,
      color: ['#ffd166', '#37d67a', '#ff6b9d', '#8fd8ff'][i % 4],
    });
  }
}
function checkAchievements() {
  const earned = achievementsEarned({
    totalFound: state.totalFound, bestStreak: state.bestStreak,
    clearedNoHint: state.clearedNoHint, clearedSpeedy: state.clearedSpeedy,
    clearedFlawless: state.clearedFlawless, chaptersCleared: state.chaptersCleared.size,
  });
  for (const id of earned) {
    if (!state.announced.has(id)) {
      state.announced.add(id);
      if (state.totalFound > 1) say('Achievement unlocked — keep hunting!', 3);
    }
  }
}
function finishLevel() {
  state.lastTimeBonus = timeBonus(state.timeLeft);
  state.score += state.lastTimeBonus;
  state.starsEarned = starRating({
    mistakes: state.mistakes, hintsUsed: state.hintsUsed,
    secondsLeft: state.timeLeft, totalSeconds: state.level.seconds,
  });
  state.chaptersCleared.add(state.levelIndex);
  if (state.hintsUsed === 0) state.clearedNoHint = true;
  if (state.timeLeft >= 60) state.clearedSpeedy = true;
  if (state.mistakes === 0) state.clearedFlawless = true;
  state.screen = 'win';
  playLevelFanfare();
  checkAchievements();
  announce('Chapter clear. ' + remainingCount(state.level, state.found) + ' differences remain.');
}
function gameOver() {
  state.screen = 'over';
  playMistakeBuzz();
  announce('Game over. You found ' + state.found.size + ' of ' + state.level.differences.length + '.');
}
export function markAt(x, y) {
  if (state.screen !== 'play' || state.paused) return;
  const point = panelPointAt(x, y);
  if (!point) return;
  const diff = differenceAt(state.level, point);
  if (diff && !state.found.has(diff.id)) {
    state.found.add(diff.id);
    state.totalFound += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const points = pointsForFind(state.streak);
    state.score += points;
    if (state.hintDiff && state.hintDiff.id === diff.id) state.hintDiff = null;
    const origin = panelOrigin(point.side);
    state.lastFind = { id: diff.id, at: state.elapsed, points, r: diff.r, screenX: origin.x + diff.x, screenY: origin.y + diff.y };
    burstSparkles(origin.x + diff.x, origin.y + diff.y);
    playFindChime(state.streak);
    say('Found: ' + diff.label + '! ' + remainingCount(state.level, state.found) + ' to go.');
    checkAchievements();
    if (isLevelComplete(state.level, state.found)) finishLevel();
  } else if (diff && state.found.has(diff.id)) {
    say('Already found — ' + remainingCount(state.level, state.found) + ' still hiding.');
  } else {
    state.mistakes += 1;
    state.streak = 0;
    state.lives -= 1;
    state.timeLeft = Math.max(0, state.timeLeft - RULES.wrongClickSeconds);
    state.wrongMarks.push({ x, y, at: state.elapsed });
    playMistakeBuzz();
    say('Not there — minus ' + RULES.wrongClickSeconds + ' seconds and a heart.');
    if (state.lives <= 0 || state.timeLeft <= 0) gameOver();
  }
}
export function useHint() {
  if (state.screen !== 'play' || state.paused || state.hintsLeft <= 0) return;
  const diff = pickUnfoundHint(state.level.differences, state.found, seed * 31 + state.hintsUsed * 7 + state.found.size);
  if (!diff) return;
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - RULES.hintScoreCost);
  state.hintDiff = diff;
  state.hintUntil = state.elapsed + 4;
  playHintSparkle();
  say('Hint: look inside the dashed ring!');
}
function advance() {
  if (state.screen === 'title') startLevel(state.levelIndex);
  else if (state.screen === 'win') {
    if (state.levelIndex >= LEVELS.length - 1) { state.score = 0; state.chaptersCleared = new Set(); startLevel(0); }
    else startLevel(state.levelIndex + 1);
  } else if (state.screen === 'over') startLevel(state.levelIndex);
  else if (state.paused) state.paused = false;
}
function fitCanvas() {
  const scale = Math.min(window.innerWidth / VIEW.width, window.innerHeight / VIEW.height);
  canvas.width = VIEW.width;
  canvas.height = VIEW.height;
  canvas.style.width = Math.floor(VIEW.width * scale) + 'px';
  canvas.style.height = Math.floor(VIEW.height * scale) + 'px';
  canvas.style.left = Math.floor((window.innerWidth - VIEW.width * scale) / 2) + 'px';
  canvas.style.top = Math.floor((window.innerHeight - VIEW.height * scale) / 2) + 'px';
  canvas.style.position = 'fixed';
}
window.addEventListener('resize', fitCanvas);
fitCanvas();
attachInput(canvas, {
  onMove(point) { state.mouse = { ...point, inside: true }; },
  onLeave() { state.mouse.inside = false; },
  onPress(point) {
    state.mouse = { ...point, inside: true };
    if (state.screen !== 'play' || state.paused) advance();
    else markAt(point.x, point.y);
  },
  onKey(key) {
    if (key === 'h') useHint();
    else if (key === 'z') { state.zoom = !state.zoom; say(state.zoom ? 'Magnifier on — hover a picture.' : 'Magnifier off.'); }
    else if (key === 'p' || key === 'escape') { if (state.screen === 'play') state.paused = !state.paused; }
    else if (key === 'r' && state.screen === 'play') startLevel(state.levelIndex);
    else if (['1', '2', '3', '4'].includes(key)) startLevel(Number(key) - 1);
    else if (key.startsWith('arrow')) state.crosshair = moveCrosshair(state.crosshair, key);
    else if (key === 'enter' || key === ' ') {
      if (state.screen === 'play' && !state.paused && state.crosshair.active) markAt(state.crosshair.x, state.crosshair.y);
      else advance();
    }
  },
});
let previous = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - previous) / 1000);
  previous = now;
  if (!state.frozen) state.elapsed += dt;
  if (state.screen === 'play' && !state.paused && !state.frozen) {
    state.timeLeft -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole <= 10 && whole > 0 && whole !== state.lastTickSecond) { state.lastTickSecond = whole; playTick(); }
    if (state.timeLeft <= 0) { state.timeLeft = 0; gameOver(); }
  }
  state.wrongMarks = state.wrongMarks.filter((m) => state.elapsed - m.at < 1);
  state.particles = state.particles.filter((p) => state.elapsed - p.at < p.life + 0.1);
  drawFrame(ctx, state, state.level);
  requestAnimationFrame(frame);
}
const shot = params.get('shot');
if (shot) {
  stageShot(shot, state, startLevel);
  state.frozen = true;
  drawFrame(ctx, state, state.level);
  window.__shotReady = true;
  requestAnimationFrame(frame);
} else {
  startLevel(0);
  state.screen = 'title';
  requestAnimationFrame(frame);
}
void PANEL;

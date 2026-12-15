// Screenshot staging behind ?shot=cover|market|coral|win: real game states, found rings and all,
// so each frame shows two near-identical pictures, markers on finds, several still unfound and the
// remaining counter — exactly what a player mid-hunt sees.
import { panelOrigin } from './config.js';

function stageFinds(state, level, ids, points) {
  state.found = new Set(ids);
  state.totalFound = ids.length;
  const last = level.differences.find((d) => d.id === ids[ids.length - 1]);
  const origin = panelOrigin(1);
  state.lastFind = { id: last.id, at: state.elapsed - 0.55, points, r: last.r, screenX: origin.x + last.x, screenY: origin.y + last.y };
  state.particles = [];
  for (let i = 0; i < 16; i += 1) {
    const angle = (i / 16) * Math.PI * 2;
    state.particles.push({
      x: origin.x + last.x, y: origin.y + last.y,
      vx: Math.cos(angle) * (46 + (i % 4) * 17), vy: Math.sin(angle) * 52 - 26,
      r: 5 + (i % 3) * 2, at: state.elapsed - 0.32, life: 0.95,
      color: ['#ffd166', '#37d67a', '#ff6b9d', '#8fd8ff'][i % 4],
    });
  }
}
export function stageShot(name, state, startLevel) {
  state.elapsed = 42;
  if (name === 'market') {
    startLevel(1);
    state.elapsed = 42;
    const level = state.level;
    stageFinds(state, level, ['clock-hands', 'awning-stripe', 'balloon', 'bunting-flag'], 300);
    state.score = 1450; state.streak = 4; state.bestStreak = 4; state.lives = 4;
    state.timeLeft = 96; state.hintsLeft = 2; state.hintsUsed = 1; state.mistakes = 1;
    state.hintDiff = level.differences.find((d) => d.id === 'brass-gear');
    state.hintUntil = state.elapsed + 4;
    state.zoom = true;
    const origin = panelOrigin(0);
    state.mouse = { x: origin.x + 150, y: origin.y + 392, inside: true };
    state.message = 'Hint: look inside the dashed ring!';
    state.messageUntil = state.elapsed + 4;
    state.chaptersCleared = new Set([0]);
  } else if (name === 'coral') {
    startLevel(2);
    state.elapsed = 42;
    stageFinds(state, state.level, ['fish-stripe', 'jellyfish', 'starfish'], 200);
    state.score = 2900; state.streak = 3; state.bestStreak = 6; state.lives = 5;
    state.timeLeft = 141; state.hintsLeft = 3; state.mistakes = 0;
    state.chaptersCleared = new Set([0, 1]);
    state.message = 'The reef rearranges itself when you blink.';
    state.messageUntil = state.elapsed + 4;
  } else if (name === 'win') {
    startLevel(3);
    state.elapsed = 42;
    const level = state.level;
    stageFinds(state, level, level.differences.map((d) => d.id), 500);
    state.screen = 'win';
    state.score = 6850; state.streak = 10; state.bestStreak = 10; state.lives = 4;
    state.timeLeft = 74; state.hintsLeft = 2; state.hintsUsed = 1; state.mistakes = 1;
    state.starsEarned = 3; state.lastTimeBonus = 740;
    state.chaptersCleared = new Set([0, 1, 2, 3]);
  } else {
    startLevel(0);
    state.elapsed = 42;
    stageFinds(state, state.level, ['moon', 'purple-lantern', 'dark-window', 'boat-flag'], 300);
    state.score = 850; state.streak = 4; state.bestStreak = 4; state.lives = 5;
    state.timeLeft = 152; state.hintsLeft = 3; state.mistakes = 0;
    state.message = 'Found: the little boat flag changed colour!';
    state.messageUntil = state.elapsed + 4;
  }
  state.screen = name === 'win' ? 'win' : 'play';
  state.paused = false;
}

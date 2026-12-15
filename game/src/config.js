// Twinlight Harbor: board geometry, level table and scoring constants.
export const VIEW = { width: 1280, height: 720 };
export const PANEL = { width: 596, height: 536, top: 96, leftX: 26, rightX: 658 };
export const HUD = { height: 80, bottomY: 648 };
export const RULES = {
  startLives: 5,
  hintsPerLevel: 3,
  wrongClickSeconds: 5,
  hintScoreCost: 150,
  baseFindPoints: 100,
  maxStreakMultiplier: 5,
  clickForgiveness: 1.25,
};
export const LEVEL_TABLE = [
  { id: 'harbor', name: 'Lantern Harbor', chapter: 'Chapter 1 · Dusk', seconds: 210, difficulty: 'Gentle' },
  { id: 'market', name: 'Clockwork Market', chapter: 'Chapter 2 · Noon', seconds: 200, difficulty: 'Tricky' },
  { id: 'coral', name: 'Coral Observatory', chapter: 'Chapter 3 · Deep', seconds: 190, difficulty: 'Keen eye' },
  { id: 'stars', name: 'Starlight Conservatory', chapter: 'Chapter 4 · Night', seconds: 180, difficulty: 'Master' },
];
export const PALETTE = {
  ink: '#17203c', paper: '#fff6e3', gold: '#ffc94d', coral: '#ff6b5e',
  teal: '#2ec4b6', violet: '#7c5cff', sky: '#8fd8ff', good: '#37d67a',
};
export function panelOrigin(side) {
  return { x: side === 0 ? PANEL.leftX : PANEL.rightX, y: PANEL.top };
}
export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.ceil(totalSeconds));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}

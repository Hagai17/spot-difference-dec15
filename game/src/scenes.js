// Scene registry: binds each chapter's painter and difference list to its level-table row.
import { LEVEL_TABLE } from './config.js';
import { HARBOR_DIFFERENCES, paintHarborScene } from './scene-harbor.js';
import { MARKET_DIFFERENCES, paintMarketScene } from './scene-market.js';
import { CORAL_DIFFERENCES, paintCoralScene } from './scene-coral.js';
import { STARS_DIFFERENCES, paintStarsScene } from './scene-stars.js';

const PAINTERS = {
  harbor: { paint: paintHarborScene, differences: HARBOR_DIFFERENCES, tagline: 'Nine lanterns lie. Find every one.' },
  market: { paint: paintMarketScene, differences: MARKET_DIFFERENCES, tagline: 'The clock strikes noon, twice, differently.' },
  coral: { paint: paintCoralScene, differences: CORAL_DIFFERENCES, tagline: 'The reef rearranges itself when you blink.' },
  stars: { paint: paintStarsScene, differences: STARS_DIFFERENCES, tagline: 'Even the constellations are keeping secrets.' },
};
export const LEVELS = LEVEL_TABLE.map((row) => ({ ...row, ...PAINTERS[row.id] }));
export function levelByIndex(index) {
  return LEVELS[Math.max(0, Math.min(LEVELS.length - 1, index))];
}
export function totalDifferences() {
  return LEVELS.reduce((sum, level) => sum + level.differences.length, 0);
}

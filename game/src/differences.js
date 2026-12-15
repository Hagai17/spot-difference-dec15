// Difference engine: hit-testing clicks against a level's hidden changes and tracking what remains.
import { PANEL, RULES } from './config.js';

export function panelPointAt(x, y) {
  if (y < PANEL.top || y > PANEL.top + PANEL.height) return null;
  if (x >= PANEL.leftX && x <= PANEL.leftX + PANEL.width) return { side: 0, x: x - PANEL.leftX, y: y - PANEL.top };
  if (x >= PANEL.rightX && x <= PANEL.rightX + PANEL.width) return { side: 1, x: x - PANEL.rightX, y: y - PANEL.top };
  return null;
}
export function differenceAt(level, point) {
  let best = null; let bestDistance = Infinity;
  for (const diff of level.differences) {
    const distance = Math.hypot(point.x - diff.x, point.y - diff.y);
    if (distance <= diff.r * RULES.clickForgiveness && distance < bestDistance) {
      best = diff; bestDistance = distance;
    }
  }
  return best;
}
export function remainingCount(level, found) {
  return level.differences.length - found.size;
}
export function isLevelComplete(level, found) {
  return remainingCount(level, found) === 0;
}
export function changedSetForSide(level, side) {
  return side === 1 ? new Set(level.differences.map((d) => d.id)) : new Set();
}

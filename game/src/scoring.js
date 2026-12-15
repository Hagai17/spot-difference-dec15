// Scoring: streak multiplier, time bonus, star rating and the achievement shelf.
import { RULES } from './config.js';

export function streakMultiplier(streak) {
  return Math.min(RULES.maxStreakMultiplier, 1 + Math.floor(streak / 2));
}
export function pointsForFind(streak) {
  return RULES.baseFindPoints * streakMultiplier(streak);
}
export function timeBonus(secondsLeft) {
  return Math.max(0, Math.round(secondsLeft)) * 10;
}
export function starRating({ mistakes, hintsUsed, secondsLeft, totalSeconds }) {
  let stars = 3;
  if (mistakes >= 2 || hintsUsed >= 2) stars -= 1;
  if (mistakes >= 4 || secondsLeft < totalSeconds * 0.15) stars -= 1;
  return Math.max(1, stars);
}
export const ACHIEVEMENTS = [
  { id: 'first-find', name: 'First Lantern', blurb: 'Find your first difference' },
  { id: 'streak-5', name: 'On a Roll', blurb: 'Five finds without a mistake' },
  { id: 'no-hint', name: 'Unaided Eye', blurb: 'Clear a chapter with no hints' },
  { id: 'speedy', name: 'Swift Study', blurb: 'Clear a chapter with a minute to spare' },
  { id: 'flawless', name: 'Flawless Frame', blurb: 'Clear a chapter with no mistakes' },
  { id: 'all-chapters', name: 'Twinlight Keeper', blurb: 'Clear all four chapters' },
];
export function achievementsEarned(stats) {
  const earned = [];
  if (stats.totalFound >= 1) earned.push('first-find');
  if (stats.bestStreak >= 5) earned.push('streak-5');
  if (stats.clearedNoHint) earned.push('no-hint');
  if (stats.clearedSpeedy) earned.push('speedy');
  if (stats.clearedFlawless) earned.push('flawless');
  if (stats.chaptersCleared >= 4) earned.push('all-chapters');
  return earned;
}

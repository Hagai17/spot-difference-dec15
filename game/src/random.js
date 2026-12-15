// Fixed-seed randomness: decorative scatter is identical on every load and in every screenshot.
export function makeRng(seed) {
  let state = (seed >>> 0) || 1;
  return function nextRandom() {
    state ^= state << 13; state ^= state >>> 17; state ^= state << 5;
    return ((state >>> 0) % 100000) / 100000;
  };
}
export function scatterPoints(seed, count, width, height, margin = 12) {
  const rng = makeRng(seed);
  const points = [];
  for (let i = 0; i < count; i += 1) {
    points.push({ x: margin + rng() * (width - margin * 2), y: margin + rng() * (height - margin * 2), r: 0.6 + rng() * 1.9, phase: rng() * 6.283 });
  }
  return points;
}
export function pickUnfoundHint(differences, found, seed) {
  const open = differences.filter((d) => !found.has(d.id));
  if (!open.length) return null;
  const rng = makeRng(seed);
  return open[Math.floor(rng() * open.length) % open.length];
}

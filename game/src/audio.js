// Tiny WebAudio chimes, synthesized live: no audio files, no network.
let context = null;
function audioContext() {
  if (!context) {
    const Factory = window.AudioContext || window.webkitAudioContext;
    if (Factory) context = new Factory();
  }
  if (context && context.state === 'suspended') context.resume();
  return context;
}
function tone(freq, at, length, type = 'sine', gain = 0.12) {
  const ctx = audioContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  const start = ctx.currentTime + at;
  osc.type = type; osc.frequency.setValueAtTime(freq, start);
  amp.gain.setValueAtTime(gain, start);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(amp); amp.connect(ctx.destination);
  osc.start(start); osc.stop(start + length + 0.02);
}
export function playFindChime(streak) {
  const base = 660 + Math.min(streak, 8) * 45;
  tone(base, 0, 0.22); tone(base * 1.5, 0.07, 0.3);
}
export function playMistakeBuzz() { tone(150, 0, 0.25, 'square', 0.06); tone(118, 0.05, 0.3, 'square', 0.05); }
export function playHintSparkle() { tone(1180, 0, 0.16); tone(1560, 0.08, 0.2); tone(2090, 0.16, 0.26); }
export function playLevelFanfare() {
  [523, 659, 784, 1046].forEach((freq, i) => tone(freq, i * 0.13, 0.42, 'triangle', 0.14));
}
export function playTick() { tone(980, 0, 0.06, 'sine', 0.045); }

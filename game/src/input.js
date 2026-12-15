// Pointer and keyboard input: clicks in either panel, hint/zoom/pause keys, arrow-key crosshair.
import { VIEW } from './config.js';

export function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW.width,
    y: ((event.clientY - rect.top) / rect.height) * VIEW.height,
  };
}
export function attachInput(canvas, handlers) {
  canvas.addEventListener('pointermove', (event) => handlers.onMove(canvasPoint(canvas, event)));
  canvas.addEventListener('pointerdown', (event) => handlers.onPress(canvasPoint(canvas, event)));
  canvas.addEventListener('pointerleave', () => handlers.onLeave());
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) event.preventDefault();
    handlers.onKey(key, event);
  });
}
export function moveCrosshair(crosshair, key, step = 18) {
  const next = { ...crosshair, active: true };
  if (key === 'arrowleft') next.x -= step;
  if (key === 'arrowright') next.x += step;
  if (key === 'arrowup') next.y -= step;
  if (key === 'arrowdown') next.y += step;
  next.x = Math.max(20, Math.min(VIEW.width - 20, next.x));
  next.y = Math.max(90, Math.min(VIEW.height - 80, next.y));
  return next;
}

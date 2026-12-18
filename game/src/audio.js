// Tiny WebAudio chimes: play, hit, quest, win, loss. No audio files needed.
let ctx = null;
function tone(freq, at, dur, type = 'sine', gain = 0.08) {
  if (!ctx) return;
  const osc = ctx.createOscillator(); const g = ctx.createGain();
  osc.type = type; osc.frequency.value = freq;
  g.gain.setValueAtTime(gain, ctx.currentTime + at);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + at + dur);
  osc.connect(g).connect(ctx.destination);
  osc.start(ctx.currentTime + at); osc.stop(ctx.currentTime + at + dur);
}
export function unlockAudio() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
  if (ctx && ctx.state === 'suspended') ctx.resume();
}
export const sfx = {
  play() { tone(520, 0, 0.12, 'triangle'); tone(780, 0.07, 0.14, 'triangle'); },
  hit() { tone(160, 0, 0.16, 'sawtooth', 0.06); tone(90, 0.03, 0.2, 'square', 0.04); },
  quest() { [660, 880, 1100].forEach((f, i) => tone(f, i * 0.09, 0.18, 'triangle')); },
  win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.3, 'triangle', 0.1)); },
  loss() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.32, 'sine', 0.09)); },
};

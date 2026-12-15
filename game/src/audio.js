"use strict";
/* Tiny synthesized chimes — no audio files, everything is an oscillator. */
const Sound = (() => {
  let ctx = null, muted = false;
  function ensure() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  function tone(freq, at, dur, type = "sine", gain = 0.16) {
    if (muted) return;
    const ac = ensure(), t = ac.currentTime + at;
    const osc = ac.createOscillator(), g = ac.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(ac.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  }
  return {
    get muted() { return muted; },
    toggle() { muted = !muted; return muted; },
    found(streak) { const base = 660 + Math.min(streak, 8) * 55;
      tone(base, 0, 0.16); tone(base * 1.335, 0.07, 0.2); tone(base * 2, 0.14, 0.26); },
    miss() { tone(180, 0, 0.22, "triangle", 0.14); tone(140, 0.08, 0.26, "triangle", 0.12); },
    hint() { tone(1180, 0, 0.14, "sine", 0.1); tone(1560, 0.1, 0.18, "sine", 0.1); },
    win() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.34)); },
    lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, i * 0.16, 0.34, "triangle", 0.13)); },
    tick() { tone(990, 0, 0.06, "square", 0.045); },
  };
})();

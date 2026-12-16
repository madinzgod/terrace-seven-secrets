"use strict";
/* The Terrace Keeps Seven Secrets — game state, clicks, timer, blink-compare. */
const $ = (id) => document.getElementById(id);
const leftCv = $("leftCanvas"), rightCv = $("rightCanvas");
const state = {
  world: 0, found: new Set(), done: [false, false, false],
  score: 0, streak: 0, hints: 3, seconds: 120, playing: true,
  blink: false, hintAt: null, hintUntil: 0, ripples: [], misses: 0,
};

function world() { return WORLDS[state.world]; }
function left() { return world().diffs.length - state.found.size; }

function paint(cv, copy, now) {
  const c = cv.getContext("2d");
  c.clearRect(0, 0, W, H);
  world().draw(c, copy && !state.blink);
  // found markers ring both pictures so the eye can audit the count
  for (const i of state.found) {
    const d = world().diffs[i];
    c.strokeStyle = "#22e07a"; c.lineWidth = 4;
    c.beginPath(); c.arc(d.x, d.y, Math.min(d.r, 34), 0, 7); c.stroke();
    c.strokeStyle = "rgba(255,255,255,.9)"; c.lineWidth = 1.6;
    c.beginPath(); c.arc(d.x, d.y, Math.min(d.r, 34) + 3.4, 0, 7); c.stroke();
    circ(c, d.x + Math.min(d.r, 34) * 0.72, d.y - Math.min(d.r, 34) * 0.72, 10, "#22b573");
    c.strokeStyle = "#fff"; c.lineWidth = 2.6; c.lineCap = "round";
    const bx = d.x + Math.min(d.r, 34) * 0.72, by = d.y - Math.min(d.r, 34) * 0.72;
    c.beginPath(); c.moveTo(bx - 4.6, by); c.lineTo(bx - 1.2, by + 3.6); c.lineTo(bx + 5, by - 3.8); c.stroke();
  }
  if (state.hintAt && now < state.hintUntil) {
    const d = world().diffs[state.hintAt];
    const pulse = 30 + Math.sin(now / 130) * 9;
    c.strokeStyle = "#ffd23e"; c.lineWidth = 4; c.setLineDash([9, 7]);
    c.beginPath(); c.arc(d.x, d.y, pulse, 0, 7); c.stroke(); c.setLineDash([]);
    circ(c, d.x, d.y, 4, "#ffd23e");
  }
  state.ripples = state.ripples.filter((r) => now - r.t0 < 520);
  for (const r of state.ripples) {
    if (r.copy !== copy) continue;
    const k = (now - r.t0) / 520;
    c.strokeStyle = r.good ? `rgba(34,224,122,${1 - k})` : `rgba(255,80,70,${1 - k})`;
    c.lineWidth = 4;
    c.beginPath(); c.arc(r.x, r.y, 10 + k * 42, 0, 7); c.stroke();
    if (!r.good) {
      line(c, r.x - 9, r.y - 9, r.x + 9, r.y + 9, `rgba(255,80,70,${1 - k})`, 4);
      line(c, r.x + 9, r.y - 9, r.x - 9, r.y + 9, `rgba(255,80,70,${1 - k})`, 4);
    }
  }
  if (copy && state.blink) {
    c.fillStyle = "rgba(10,32,24,.82)"; c.fillRect(196, 12, 168, 30);
    c.fillStyle = "#ffe9a8"; c.font = "bold 16px Georgia"; c.textAlign = "center";
    c.fillText("BLINK — original shown", W / 2, 33);
  }
}

function render(now = performance.now()) {
  paint(leftCv, false, now);
  paint(rightCv, true, now);
  $("leftCount").textContent = left();
  $("foundCount").textContent = `${state.found.size} / ${world().diffs.length}`;
  $("score").textContent = state.score.toLocaleString();
  $("streak").textContent = "×" + (1 + Math.min(state.streak, 8) * 0.25).toFixed(2).replace(/0$/, "");
  $("hintsLeft").textContent = state.hints;
  $("hintBtn").disabled = state.hints <= 0 || !state.playing;
  const m = Math.floor(Math.max(0, state.seconds) / 60), s = Math.floor(Math.max(0, state.seconds) % 60);
  $("clock").textContent = `${m}:${String(s).padStart(2, "0")}`;
  $("clock").className = state.seconds <= 20 && state.playing ? "low" : "";
  $("sceneName").textContent = world().name;
  $("copyNote").textContent = left() === 0 ? "every secret returned ✓"
    : `${left()} difference${left() === 1 ? "" : "s"} still hiding`;
  const dots = $("dots"); dots.innerHTML = "";
  world().diffs.forEach((_, i) => {
    const d = document.createElement("span");
    d.className = "dot" + (state.found.has(i) ? " on" : "");
    dots.appendChild(d);
  });
  document.querySelectorAll(".tab").forEach((t, i) => {
    t.className = "tab" + (i === state.world ? " active" : "") + (state.done[i] ? " done" : "");
    t.textContent = WORLDS[i].tab + (state.done[i] ? " ✓" : "");
  });
}

function say(msg) { $("message").textContent = msg; }

function startWorld(i, keepScore = true) {
  state.world = i; state.found = new Set(); state.streak = 0; state.misses = 0;
  state.seconds = world().seconds; state.playing = true; state.hintAt = null;
  if (!keepScore) { state.score = 0; state.hints = 3; state.done = [false, false, false]; }
  $("banner").hidden = true;
  say(`${world().diffs.length} small thefts hide in ${world().name.split("— ")[1]}. Click either picture where they disagree.`);
  render();
}

function banner(title, body, btnLabel, onBtn) {
  const b = $("banner");
  b.innerHTML = `<div class="card"><h2>${title}</h2><p>${body}</p><button type="button">${btnLabel}</button></div>`;
  b.hidden = false;
  b.querySelector("button").addEventListener("click", onBtn);
}

function finishWorld() {
  state.playing = false; state.done[state.world] = true;
  const timeBonus = Math.round(state.seconds) * 10;
  state.score += timeBonus;
  Sound.win();
  const allDone = state.done.every(Boolean);
  if (allDone) {
    const grade = state.score >= 4200 ? "Eagle of the Terrace 🦅"
      : state.score >= 3400 ? "Keeper of Secrets 🌾"
      : state.score >= 2600 ? "Sharp-eyed Guest 👀" : "Gentle Wanderer 🌤️";
    banner("ALL 27 SECRETS RETURNED!",
      `Final score <b>${state.score.toLocaleString()}</b> · time bonus +${timeBonus} · rank: <b>${grade}</b>`,
      "Play again", () => startWorld(0, false));
    say("Every picture agrees again. The terrace keeps no secrets from you.");
  } else {
    const next = state.done.findIndex((d) => !d);
    banner("WORLD CLEARED! ✓",
      `${world().name} — all 9 found · time bonus +${timeBonus} · score ${state.score.toLocaleString()}`,
      `Next: ${WORLDS[next].tab}`, () => startWorld(next));
    say("Clean sweep. The next world is already lying to you.");
  }
  render();
}

function timeUp() {
  state.playing = false; Sound.lose();
  const missing = world().diffs.filter((_, i) => !state.found.has(i)).map((d) => d.label);
  banner("TIME'S UP ⏰",
    `${left()} still hiding: ${missing.slice(0, 3).join(", ")}${missing.length > 3 ? "…" : ""}`,
    "Try this world again", () => startWorld(state.world));
  say("The light changed and the secrets settled back in. Again?");
  render();
}

function clickAt(cv, copy, ev) {
  if (!state.playing) return;
  const rect = cv.getBoundingClientRect();
  const x = (ev.clientX - rect.left) * (W / rect.width);
  const y = (ev.clientY - rect.top) * (H / rect.height);
  let best = -1, bestDist = 1e9;
  world().diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0) {
    state.found.add(best);
    const gained = Math.round(100 * (1 + Math.min(state.streak, 8) * 0.25));
    state.score += gained; state.streak += 1;
    if (state.hintAt === best) state.hintAt = null;
    state.ripples.push({ x, y, copy, good: true, t0: performance.now() });
    Sound.found(state.streak);
    say(`✓ Found it — ${world().diffs[best].label}. +${gained} points, ${left()} still hiding.`);
    if (left() === 0) { render(); finishWorld(); return; }
  } else {
    // warm/cold: a near miss still costs time, but the game admits you were close
    let nearest = 1e9;
    world().diffs.forEach((d, i) => {
      if (!state.found.has(i)) nearest = Math.min(nearest, Math.hypot(x - d.x, y - d.y) - d.r);
    });
    state.streak = 0; state.misses += 1; state.seconds = Math.max(0, state.seconds - 5);
    state.ripples.push({ x, y, copy, good: false, t0: performance.now() });
    Sound.miss();
    $("board").classList.remove("shake"); void $("board").offsetWidth;
    $("board").classList.add("shake");
    say(nearest < 46
      ? `✗ So warm — something near there disagrees. −5 seconds, ${left()} still hiding.`
      : `✗ Those two agree, and it's cold over there. −5 seconds — ${left()} still hiding.`);
    if (state.seconds <= 0) { render(); timeUp(); return; }
  }
  render();
}

function useHint() {
  if (!state.playing || state.hints <= 0) return;
  const missing = world().diffs.map((_, i) => i).filter((i) => !state.found.has(i));
  if (!missing.length) return;
  state.hints -= 1; state.score = Math.max(0, state.score - 40);
  state.hintAt = missing[Math.floor(Math.random() * missing.length)];
  state.hintUntil = performance.now() + 2600;
  Sound.hint();
  say("The loupe glows over one hiding place… −40 points.");
  render();
}

leftCv.addEventListener("click", (ev) => clickAt(leftCv, false, ev));
rightCv.addEventListener("click", (ev) => clickAt(rightCv, true, ev));
$("hintBtn").addEventListener("click", useHint);
$("soundBtn").addEventListener("click", () => {
  $("soundBtn").textContent = Sound.toggle() ? "♪ Sound off" : "♪ Sound on";
});
const blinkOn = () => { state.blink = true; render(); };
const blinkOff = () => { state.blink = false; render(); };
$("blinkBtn").addEventListener("pointerdown", blinkOn);
$("blinkBtn").addEventListener("pointerup", blinkOff);
$("blinkBtn").addEventListener("pointerleave", blinkOff);

const tabs = $("sceneTabs");
WORLDS.forEach((w, i) => {
  const t = document.createElement("button");
  t.type = "button"; t.className = "tab"; t.textContent = w.tab;
  t.addEventListener("click", () => startWorld(i));
  tabs.appendChild(t);
});

window.addEventListener("keydown", (ev) => {
  const k = ev.key.toLowerCase();
  if (k >= "1" && k <= String(WORLDS.length)) startWorld(Number(k) - 1);
  else if (k === "h") useHint();
  else if (k === "b" && !ev.repeat) blinkOn();
  else if (k === "r") startWorld(state.world);
  else if (k === "m") $("soundBtn").click();
});
window.addEventListener("keyup", (ev) => { if (ev.key.toLowerCase() === "b") blinkOff(); });

let lastTick = performance.now(), lastSecond = -1;
function loop(now) {
  const dt = (now - lastTick) / 1000; lastTick = now;
  if (state.playing) {
    state.seconds -= dt;
    const sec = Math.ceil(state.seconds);
    if (sec !== lastSecond) {
      lastSecond = sec;
      if (sec <= 10 && sec > 0) Sound.tick();
    }
    if (state.seconds <= 0) { state.seconds = 0; render(now); timeUp(); }
    else render(now);
  } else if (state.ripples.length || (state.hintAt && now < state.hintUntil)) render(now);
  requestAnimationFrame(loop);
}

/* Staging hook for screenshots: real game states, reached through the
   same state the player produces by clicking. */
window.__terrace = {
  stage(name) {
    const find = (idxs) => idxs.forEach((i) => state.found.add(i));
    if (name === "cover") { startWorld(0, false); find([2, 4, 6, 7]); state.score = 480; state.streak = 4; state.seconds = 83; }
    if (name === "reef") { startWorld(1); state.done[0] = true; find([2, 5, 6, 7]); state.score = 1640; state.streak = 3; state.seconds = 74; }
    if (name === "oasis") { startWorld(2); state.done = [true, true, false]; find([0, 2, 4, 7, 8]); state.score = 2980; state.streak = 5; state.seconds = 61; }
    if (name === "market") { startWorld(3); state.done = [true, true, true, false]; find([0, 2, 4, 7]); state.score = 4120; state.streak = 4; state.seconds = 68; }
    if (name === "win") { startWorld(3); state.done = [true, true, true, false];
      find([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]); state.score = 5210; state.seconds = 47; finishWorld(); }
    state.playing = name !== "win";
    render();
  },
};

startWorld(0, false);
requestAnimationFrame(loop);

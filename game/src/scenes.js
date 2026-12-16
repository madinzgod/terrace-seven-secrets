"use strict";
/* Three painted worlds. Each draw function paints the ORIGINAL; when
   `copy` is true it applies that world's nine small thefts. Difference
   coordinates live beside the painting that hides them. */
const W = 560, H = 420;

function circ(c, x, y, r, fill) { c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.fillStyle = fill; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); c.fill();
}
function poly(c, pts, fill) {
  c.fillStyle = fill; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fill();
}
function line(c, x1, y1, x2, y2, stroke, w = 3) {
  c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = "round";
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
function grad(c, y0, y1, stops) {
  const g = c.createLinearGradient(0, y0, 0, y1);
  for (const [t, col] of stops) g.addColorStop(t, col);
  return g;
}
function cloud(c, x, y, s, fill = "rgba(255,255,255,.95)") {
  ell(c, x, y, 34 * s, 15 * s, fill); ell(c, x - 24 * s, y + 5 * s, 24 * s, 11 * s, fill);
  ell(c, x + 26 * s, y + 5 * s, 26 * s, 12 * s, fill); ell(c, x + 2 * s, y - 10 * s, 22 * s, 13 * s, fill);
}
function bird(c, x, y, s, col = "#23405e") {
  c.strokeStyle = col; c.lineWidth = 2.4 * s; c.lineCap = "round";
  c.beginPath(); c.arc(x - 7 * s, y, 7 * s, Math.PI * 1.15, Math.PI * 1.95); c.stroke();
  c.beginPath(); c.arc(x + 7 * s, y, 7 * s, Math.PI * 1.05, Math.PI * 1.85); c.stroke();
}
function palm(c, x, y, s, lean = 1, coconuts = 3) {
  c.strokeStyle = "#7a4d26"; c.lineWidth = 9 * s; c.lineCap = "round";
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 8 * s * lean, y - 52 * s, x + 26 * s * lean, y - 92 * s); c.stroke();
  const tx = x + 26 * s * lean, ty = y - 92 * s;
  c.strokeStyle = "#1e8a4c"; c.lineWidth = 5 * s;
  for (const a of [-2.7, -2.1, -1.45, -0.8, -0.15, 0.45]) {
    c.beginPath(); c.moveTo(tx, ty);
    c.quadraticCurveTo(tx + Math.cos(a) * 44 * s, ty + Math.sin(a) * 30 * s - 12 * s,
      tx + Math.cos(a) * 62 * s, ty + Math.sin(a) * 44 * s + 16 * s); c.stroke();
  }
  for (let i = 0; i < coconuts; i++) circ(c, tx - 8 * s + i * 9 * s, ty + 7 * s, 6 * s, "#5d7a1e");
}

/* ---------- World 1: the rice terrace at dawn ---------- */
function drawTerrace(c, copy) {
  c.fillStyle = grad(c, 0, H, [[0, "#7ec8f7"], [0.45, "#cdeffd"], [0.62, "#fff3c4"], [1, "#ffe9a8"]]);
  c.fillRect(0, 0, W, H);
  // sun with rays (copy: one ray shorter — no, the sun keeps its rays; the kite lies)
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(c, 82 + Math.cos(a) * 40, 66 + Math.sin(a) * 40, 82 + Math.cos(a) * 54, 66 + Math.sin(a) * 54, "#ffb52e", 5);
  }
  circ(c, 82, 66, 36, "#ffd23e"); circ(c, 82, 66, 29, "#ffe873");
  cloud(c, 238, 52, 1); cloud(c, 448, 84, 0.8);
  if (!copy) cloud(c, 356, 38, 0.62);                       // theft 1: a cloud is gone
  bird(c, 300, 96, 1); bird(c, 340, 78, 0.8); bird(c, 186, 118, 0.9);
  if (!copy) bird(c, 404, 122, 0.85);                       // theft 2: a bird is gone
  // volcano
  poly(c, [[330, 218], [452, 84], [560, 218]], "#5b7fa6");
  poly(c, [[330, 218], [452, 84], [492, 218]], "#4a6d94");
  poly(c, [[428, 112], [452, 84], [478, 114], [462, 104], [450, 118], [440, 104]], "#ffffff");
  ell(c, 452, 74, 16, 7, "rgba(255,255,255,.85)"); ell(c, 466, 62, 11, 5, "rgba(255,255,255,.7)");
  poly(c, [[0, 218], [120, 140], [262, 218]], "#6fae7e");
  poly(c, [[120, 140], [262, 218], [180, 218]], "#5c9a6c");
  // terraces: flooded steps catching the sky
  const steps = [
    [196, "#8fd14f", "#bfe8ff"], [232, "#74c13e", "#a8dcff"], [268, "#5fb233", "#8fd0f7"],
    [306, "#4da329", "#79c4ef"], [346, "#3f9122", "#63b6e6"], [388, "#33801c", "#4ea6da"],
  ];
  steps.forEach(([y, grass, water], i) => {
    c.fillStyle = grass; c.beginPath(); c.moveTo(0, y + 34);
    c.bezierCurveTo(150, y - 6 - i * 2, 380, y + 26, W, y - 4);
    c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
    c.fillStyle = water; c.beginPath(); c.moveTo(0, y + 30);
    c.bezierCurveTo(150, y - 9 - i * 2, 380, y + 22, W, y - 7);
    c.lineTo(W, y + 3); c.bezierCurveTo(380, y + 32, 150, y + 2, 0, y + 40); c.closePath(); c.fill();
    c.strokeStyle = "rgba(255,255,255,.55)"; c.lineWidth = 2;
    for (let s = 0; s < 5; s++) {
      const sx = 40 + s * 118 + (i % 2) * 34;
      c.beginPath(); c.moveTo(sx, y + 16); c.lineTo(sx + 34, y + 13); c.stroke();
    }
  });
  // hut on stilts
  line(c, 96, 252, 90, 286, "#6b4423", 6); line(c, 150, 252, 156, 286, "#6b4423", 6);
  c.fillStyle = "#a9743c"; c.fillRect(84, 214, 80, 42);
  c.strokeStyle = "#7a4d26"; c.lineWidth = 2;
  for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(84, 214 + i * 11); c.lineTo(164, 214 + i * 11); c.stroke(); }
  poly(c, [[72, 218], [124, 182], [176, 218]], "#8a5a2b");
  poly(c, [[72, 218], [124, 182], [176, 218], [164, 218], [124, 194], [84, 218]], "#6e451f");
  c.fillStyle = copy ? "#3a2c18" : "#ffd23e"; c.fillRect(112, 226, 22, 20);   // theft 3: window dark
  c.strokeStyle = "#5b3a1a"; c.strokeRect(112, 226, 22, 20);
  line(c, 123, 226, 123, 246, "#5b3a1a", 2);
  // scarecrow
  line(c, 262, 330, 262, 268, "#6b4423", 6); line(c, 228, 288, 296, 282, "#6b4423", 5);
  poly(c, [[244, 272], [280, 272], [288, 318], [236, 318]], copy ? "#c0392b" : "#2471a3"); // theft 4: shirt colour
  circ(c, 262, 258, 14, "#e8c39a");
  if (!copy) { ell(c, 262, 246, 26, 7, "#d9a441"); poly(c, [[246, 246], [262, 228], [278, 246]], "#e8b84b"); } // theft 5: hat gone
  circ(c, 257, 256, 2.2, "#333"); circ(c, 267, 256, 2.2, "#333");
  c.strokeStyle = "#333"; c.lineWidth = 2; c.beginPath(); c.arc(262, 262, 6, 0.2, Math.PI - 0.2); c.stroke();
  // buffalo
  ell(c, 428, 338, 52, 30, "#5d4a3a"); ell(c, 478, 322, 22, 18, "#6e5847");
  line(c, 396, 360, 392, 392, "#4a3a2e", 9); line(c, 452, 362, 456, 392, "#4a3a2e", 9);
  c.strokeStyle = "#e8dcc4"; c.lineWidth = 6; c.lineCap = "round";
  c.beginPath(); c.arc(486, 306, 17, Math.PI * 0.9, Math.PI * 1.75); c.stroke();
  if (!copy) { c.beginPath(); c.arc(466, 304, 15, Math.PI * 1.25, Math.PI * 2.05); c.stroke(); } // theft 6: horn gone
  circ(c, 484, 320, 3.4, "#1c1410"); ell(c, 496, 332, 8, 6, "#8a7260");
  line(c, 378, 322, 366, 362, "#4a3a2e", 5); circ(c, 365, 366, 6, "#33261c");
  ell(c, 424, 312, 30, 12, "#6e5847");
  // kite (copy: green instead of red) + string to the hut roof
  c.strokeStyle = "rgba(60,60,60,.65)"; c.lineWidth = 1.6;
  c.beginPath(); c.moveTo(150, 196); c.quadraticCurveTo(196, 150, 232, 104); c.stroke();
  poly(c, [[232, 66], [258, 96], [232, 132], [206, 96]], copy ? "#27ae60" : "#e74c3c"); // theft 7
  poly(c, [[232, 66], [258, 96], [232, 96]], copy ? "#2ecc71" : "#ff6b5e");
  line(c, 232, 132, 226, 158, "#333", 2);
  poly(c, [[218, 144], [234, 144], [226, 156]], "#f39c12");
  // ducks on the lowest water
  const duck = (x, y, s) => {
    ell(c, x, y, 17 * s, 10 * s, "#ffffff"); circ(c, x + 15 * s, y - 9 * s, 8 * s, "#ffffff");
    poly(c, [[x + 21 * s, y - 10 * s], [x + 32 * s, y - 7 * s], [x + 21 * s, y - 4 * s]], "#f39c12");
    circ(c, x + 17 * s, y - 11 * s, 1.8 * s, "#222"); ell(c, x - 3 * s, y - 2 * s, 10 * s, 6 * s, "#e8eef2");
  };
  duck(120, 392, 1); duck(176, 402, 0.8);
  if (!copy) duck(66, 404, 0.72);                            // theft 8: duckling gone
  palm(c, 36, 300, 0.95, 1, copy ? 1 : 3);                    // theft 9: coconuts taken
  palm(c, 528, 286, 0.8, -1, 3);
  // foreground flowers
  const cols = ["#ff5e8a", "#ffd23e", "#ffffff", "#b388ff"];
  for (let i = 0; i < 26; i++) {
    const fx = 14 + ((i * 83) % 532), fy = 398 + ((i * 29) % 18);
    circ(c, fx, fy, 3.4, cols[i % 4]); circ(c, fx, fy, 1.4, "#fff3c4");
  }
}

/* ---------- World 2: the reef that keeps a ledger ---------- */
function drawReef(c, copy) {
  c.fillStyle = grad(c, 0, H, [[0, "#37b6e8"], [0.5, "#1273b8"], [1, "#0a4a80"]]);
  c.fillRect(0, 0, W, H);
  c.fillStyle = "rgba(255,255,220,.16)";
  for (const x of [70, 190, 320, 450]) poly(c, [[x, 0], [x + 46, 0], [x + 96, H], [x + 8, H]], "rgba(255,255,220,.13)");
  ell(c, 280, 448, 340, 66, "#e8d9a8"); ell(c, 280, 440, 340, 60, "#f2e4b8");
  // coral garden
  const coral = (x, y, s, col) => {
    c.strokeStyle = col; c.lineWidth = 7 * s; c.lineCap = "round";
    for (const [dx, dy] of [[0, -46], [-24, -34], [24, -36], [-12, -52], [14, -56]]) {
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + dx * 0.4 * s, y + dy * 0.6 * s, x + dx * s, y + dy * s); c.stroke();
      circ(c, x + dx * s, y + dy * s, 5 * s, col);
    }
  };
  coral(64, 404, 1.1, "#ff6b8a"); coral(150, 414, 0.85, copy ? "#9b59b6" : "#ff9f43"); // theft 1
  coral(500, 406, 1.05, "#ff6b8a"); coral(428, 418, 0.8, "#ff9f43");
  // seaweed
  c.strokeStyle = "#1e9e6a"; c.lineWidth = 6; c.lineCap = "round";
  for (const x of [104, 196, 356, 466]) {
    c.beginPath(); c.moveTo(x, 414);
    c.bezierCurveTo(x - 14, 372, x + 14, 344, x - 4, 306); c.stroke();
  }
  // turtle
  ell(c, 150, 150, 62, 42, "#2e8b6e"); ell(c, 150, 146, 50, 33, "#3aa884");
  for (const [x, y, r] of [[128, 134, 13], [162, 128, 11], [146, 158, 12], [178, 150, 9], [116, 156, 9]])
    ell(c, x, y, r, r * 0.78, copy && x === 162 ? "#3aa884" : "#256f57");       // theft 2: shell patch
  circ(c, 222, 138, 17, "#57b894"); circ(c, 228, 134, 3.2, "#123");
  c.strokeStyle = "#123"; c.lineWidth = 2; c.beginPath(); c.arc(228, 142, 6, 0.3, 1.7); c.stroke();
  ell(c, 104, 188, 24, 11, "#57b894", 0.7); ell(c, 196, 186, 24, 11, "#57b894", -0.7);
  ell(c, 92, 122, 20, 10, "#57b894", -0.6);
  // fish school
  const fish = (x, y, s, col, dir = 1) => {
    ell(c, x, y, 20 * s, 11 * s, col);
    poly(c, [[x - 18 * s * dir, y], [x - 34 * s * dir, y - 12 * s], [x - 34 * s * dir, y + 12 * s]], col);
    circ(c, x + 11 * s * dir, y - 2 * s, 2.6 * s, "#123");
    c.strokeStyle = "rgba(255,255,255,.7)"; c.lineWidth = 2.4 * s;
    c.beginPath(); c.arc(x + 2 * s * dir, y, 8 * s, -1.1, 1.1); c.stroke();
  };
  fish(356, 96, 1, "#ffd23e"); fish(412, 122, 0.85, "#ffd23e"); fish(330, 140, 0.75, "#ffb52e");
  fish(458, 84, 0.7, copy ? "#e74c3c" : "#ffd23e");           // theft 3: one fish recoloured
  if (!copy) fish(392, 66, 0.62, "#ffd23e");                 // theft 4: one fish gone
  fish(84, 262, 0.9, "#ff8fab", 1); fish(486, 238, 0.95, "#4dd0e1", -1);
  // jellyfish
  const jelly = (x, y, s, col, tentacles) => {
    c.fillStyle = col; c.beginPath(); c.arc(x, y, 26 * s, Math.PI, 0); c.closePath(); c.fill();
    ell(c, x, y, 26 * s, 7 * s, col);
    c.strokeStyle = col; c.lineWidth = 3.4 * s; c.lineCap = "round";
    for (let i = 0; i < tentacles; i++) {
      const tx = x - 18 * s + i * (36 * s / Math.max(1, tentacles - 1));
      c.beginPath(); c.moveTo(tx, y + 4 * s);
      c.bezierCurveTo(tx - 7 * s, y + 26 * s, tx + 7 * s, y + 40 * s, tx - 3 * s, y + 60 * s); c.stroke();
    }
    circ(c, x - 8 * s, y - 12 * s, 3 * s, "rgba(255,255,255,.75)");
    circ(c, x + 9 * s, y - 16 * s, 2.4 * s, "rgba(255,255,255,.75)");
  };
  jelly(478, 150, 1, "rgba(255,140,200,.92)", copy ? 3 : 5); // theft 5: tentacles trimmed
  jelly(66, 84, 0.72, "rgba(140,220,255,.9)", 5);
  // octopus with a bowler hat (copy: hat stolen)
  ell(c, 268, 344, 40, 34, "#b565d8");
  for (let i = 0; i < 5; i++) {
    c.strokeStyle = "#b565d8"; c.lineWidth = 11; c.lineCap = "round";
    c.beginPath(); c.moveTo(238 + i * 15, 368);
    c.quadraticCurveTo(232 + i * 16, 392, 244 + i * 14 + (i % 2) * 10, 398); c.stroke();
  }
  circ(c, 254, 340, 5, "#fff"); circ(c, 282, 340, 5, "#fff");
  circ(c, 255, 341, 2.6, "#221133"); circ(c, 283, 341, 2.6, "#221133");
  c.strokeStyle = "#5e2a7a"; c.lineWidth = 2.6;
  c.beginPath(); c.arc(268, 352, 9, 0.25, Math.PI - 0.25); c.stroke();
  circ(c, 238, 354, 6, "rgba(255,150,190,.8)"); circ(c, 298, 354, 6, "rgba(255,150,190,.8)");
  if (!copy) { ell(c, 268, 312, 30, 7, "#2c3e50"); c.fillStyle = "#2c3e50"; c.fillRect(250, 288, 36, 26);
    c.fillStyle = "#e74c3c"; c.fillRect(250, 306, 36, 6); }   // theft 6: the hat
  // treasure chest (copy: lid shut, gems hidden)
  c.fillStyle = "#8a5a2b"; c.fillRect(372, 356, 84, 44);
  c.strokeStyle = "#5b3a1a"; c.lineWidth = 3; c.strokeRect(372, 356, 84, 44);
  if (copy) { c.fillStyle = "#a9743c"; c.beginPath(); c.arc(414, 356, 42, Math.PI, 0); c.closePath(); c.fill();
    c.strokeStyle = "#5b3a1a"; c.stroke(); }
  else {
    poly(c, [[372, 356], [384, 316], [452, 322], [456, 356]], "#a9743c");
    circ(c, 392, 348, 9, "#ffd23e"); circ(c, 414, 342, 10, "#ffe873"); circ(c, 436, 348, 9, "#ffd23e");
    circ(c, 403, 338, 5, "#e74c3c"); circ(c, 426, 336, 5, "#2ecc71"); circ(c, 414, 330, 5, "#4dd0e1");
  }                                                          // theft 7: chest shut
  c.fillStyle = "#ffd23e"; c.fillRect(406, 366, 16, 18); circ(c, 414, 374, 3.4, "#5b3a1a");
  // starfish + shells
  const star = (x, y, r, col) => {
    c.fillStyle = col; c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * 0.48 : r;
      const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
      i ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.closePath(); c.fill(); circ(c, x, y, r * 0.22, "rgba(255,255,255,.65)");
  };
  star(96, 368, 24, copy ? "#2ecc71" : "#ff8c42");            // theft 8: starfish dyed
  star(330, 398, 15, "#ff6b8a");
  ell(c, 210, 402, 15, 9, "#ffd9ec"); ell(c, 486, 388, 13, 8, "#fff3c4");
  // anchor
  c.strokeStyle = "#546e7a"; c.lineWidth = 8; c.lineCap = "round";
  c.beginPath(); c.arc(508, 306, 11, 0, 7); c.stroke();
  line(c, 508, 317, 508, 372, "#546e7a", 8); line(c, 482, 334, 534, 334, "#546e7a", 7);
  c.beginPath(); c.arc(508, 348, 30, 0.25, Math.PI - 0.25); c.stroke();
  poly(c, [[476, 362], [492, 356], [486, 374]], "#546e7a");
  poly(c, [[540, 362], [524, 356], [530, 374]], "#546e7a");
  // bubbles
  const bubbles = [[240, 96, 7], [258, 70, 5], [232, 48, 4], [330, 210, 6], [348, 186, 4], [120, 220, 5]];
  bubbles.forEach(([x, y, r], i) => {
    if (copy && i === 3) return;                              // theft 9: a bubble popped
    c.strokeStyle = "rgba(255,255,255,.85)"; c.lineWidth = 2;
    c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
    circ(c, x - r * 0.35, y - r * 0.35, r * 0.28, "rgba(255,255,255,.9)");
  });
}

/* ---------- World 3: the oasis at last light ---------- */
function drawOasis(c, copy) {
  c.fillStyle = grad(c, 0, H, [[0, "#2b2a5e"], [0.42, "#8e44ad"], [0.66, "#e67e5a"], [0.8, "#f7b267"], [1, "#f7d08a"]]);
  c.fillRect(0, 0, W, H);
  for (let i = 0; i < 46; i++) {
    const sx = (i * 97) % W, sy = (i * 53) % 150;
    circ(c, sx, sy, i % 5 === 0 ? 2.2 : 1.3, "rgba(255,255,255,.9)");
  }
  // crescent moon (copy: full)
  circ(c, 486, 62, 30, "#fdf6df");
  if (!copy) circ(c, 500, 54, 26, "#3a3670");                 // theft 1: moon filled in
  circ(c, 476, 54, 4, "rgba(200,190,160,.7)"); circ(c, 492, 74, 3, "rgba(200,190,160,.7)");
  // dunes
  poly(c, [[0, 268], [180, 216], [380, 262], [560, 228], [560, 420], [0, 420]], "#e8a95c");
  poly(c, [[0, 322], [220, 272], [440, 318], [560, 292], [560, 420], [0, 420]], "#dd9440");
  c.strokeStyle = "rgba(160,90,30,.5)"; c.lineWidth = 3;
  c.beginPath(); c.moveTo(0, 322); c.quadraticCurveTo(220, 272, 440, 318); c.stroke();
  // oasis pool
  ell(c, 150, 368, 128, 34, "#2e86c1"); ell(c, 150, 363, 118, 29, "#4db2e8");
  ell(c, 110, 358, 44, 8, "rgba(255,255,255,.5)"); ell(c, 196, 372, 34, 6, "rgba(255,255,255,.4)");
  ell(c, 150, 380, 70, 7, "rgba(247,208,138,.55)"); // last light lying on the water
  c.strokeStyle = "#f7d08a"; c.lineWidth = 4;
  c.beginPath(); c.ellipse(150, 366, 128, 34, 0, 0.15, Math.PI - 0.15); c.stroke();
  palm(c, 52, 352, 1.15, 1, copy ? 0 : 3);                    // theft 2: dates taken
  palm(c, 258, 344, 0.95, -1, 3);
  // tent with striped roof
  poly(c, [[330, 330], [410, 238], [490, 330]], "#7d3c5e");
  for (let i = 0; i < 4; i++)
    poly(c, [[330 + i * 40, 330], [410, 238], [352 + i * 40, 330]], i % 2 ? "#96507a" : "#7d3c5e");
  poly(c, [[388, 330], [410, 282], [432, 330]], copy ? "#2c1a24" : "#ffd23e"); // theft 3: lamp out
  line(c, 410, 238, 410, 214, "#5b3a1a", 4);
  poly(c, [[410, 214], [438, 222], [410, 232]], copy ? "#2ecc71" : "#e74c3c"); // theft 4: flag colour
  // lanterns on a string
  c.strokeStyle = "rgba(40,20,10,.8)"; c.lineWidth = 2;
  c.beginPath(); c.moveTo(258, 262); c.quadraticCurveTo(330, 300, 404, 252); c.stroke();
  const lantern = (x, y, col) => {
    line(c, x, y - 12, x, y - 4, "#5b3a1a", 2);
    ell(c, x, y + 8, 10, 13, col); ell(c, x, y + 8, 5, 9, "rgba(255,255,255,.55)");
    c.fillStyle = "#5b3a1a"; c.fillRect(x - 6, y - 5, 12, 4); c.fillRect(x - 6, y + 19, 12, 4);
  };
  lantern(292, 278, "#ffd23e"); lantern(330, 286, "#ff8c42");
  if (!copy) lantern(366, 276, "#ff5e8a");                    // theft 5: lantern missing
  // camel resting
  ell(c, 452, 366, 46, 26, "#c98d4e");
  ell(c, 436, 342, 20, 17, "#d69c5a"); ell(c, 468, 344, 17, 14, "#d69c5a");
  c.strokeStyle = "#c98d4e"; c.lineWidth = 15; c.lineCap = "round";
  c.beginPath(); c.moveTo(492, 356); c.quadraticCurveTo(516, 322, 512, 296); c.stroke();
  ell(c, 516, 290, 17, 11, "#d69c5a", -0.35);
  circ(c, 510, 286, 2.8, "#2c1a0a"); ell(c, 528, 296, 8, 5, "#b57a3e");
  line(c, 502, 280, 498, 268, "#b57a3e", 4);
  if (!copy) { c.fillStyle = "#c0392b"; c.fillRect(424, 336, 34, 16);
    c.fillStyle = "#ffd23e"; c.fillRect(424, 348, 34, 4); }   // theft 6: saddle blanket gone
  line(c, 420, 388, 452, 392, "#b57a3e", 10); line(c, 470, 390, 500, 386, "#b57a3e", 10);
  line(c, 408, 360, 392, 386, "#b57a3e", 5); circ(c, 390, 390, 6, "#8a5a2b");
  // well + pots
  c.fillStyle = "#9a7b5a"; c.fillRect(296, 352, 44, 30);
  c.strokeStyle = "#6e5638"; c.lineWidth = 2; c.strokeRect(296, 352, 44, 30);
  line(c, 300, 352, 300, 318, "#6b4423", 5); line(c, 336, 352, 336, 318, "#6b4423", 5);
  poly(c, [[292, 320], [318, 302], [344, 320]], "#8a5a2b");
  line(c, 318, 320, 318, 342, "#333", 2); c.fillStyle = "#546e7a"; c.fillRect(310, 342, 16, 12);
  const pot = (x, y, s, col) => {
    ell(c, x, y, 13 * s, 15 * s, col); c.fillStyle = col; c.fillRect(x - 7 * s, y - 22 * s, 14 * s, 9 * s);
    ell(c, x, y - 22 * s, 8 * s, 3.4 * s, "#5b3a1a");
  };
  pot(362, 388, 1, "#b3543a"); pot(388, 394, 0.8, "#c96a4a");
  if (!copy) pot(340, 396, 0.66, "#a34a32");                  // theft 7: a pot taken
  // cactus with a flower (copy: flower gone)
  c.strokeStyle = "#1e8a5a"; c.lineWidth = 17; c.lineCap = "round";
  c.beginPath(); c.moveTo(96, 300); c.lineTo(96, 226); c.stroke();
  c.lineWidth = 12;
  c.beginPath(); c.moveTo(96, 262); c.quadraticCurveTo(66, 262, 66, 234); c.stroke();
  c.beginPath(); c.moveTo(96, 248); c.quadraticCurveTo(126, 248, 126, 222); c.stroke();
  if (!copy) { for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      ell(c, 96 + Math.cos(a) * 9, 214 + Math.sin(a) * 9, 7, 5, "#ff5e8a", a);
    } circ(c, 96, 214, 5, "#ffd23e"); }                        // theft 8: flower picked
  // fox sitting by the pool (copy: tail tip white -> gone dark)
  ell(c, 238, 392, 20, 15, "#e67e22"); circ(c, 254, 374, 12, "#e67e22");
  poly(c, [[246, 366], [242, 350], [254, 360]], "#d35400");
  poly(c, [[258, 364], [262, 348], [268, 362]], "#d35400");
  poly(c, [[262, 378], [276, 382], [262, 388]], "#fdf6df");
  circ(c, 258, 372, 2.4, "#221100"); circ(c, 274, 381, 2.6, "#221100");
  c.strokeStyle = "#e67e22"; c.lineWidth = 12; c.lineCap = "round";
  c.beginPath(); c.moveTo(222, 396); c.quadraticCurveTo(196, 400, 188, 384); c.stroke();
  circ(c, 188, 382, 8, copy ? "#e67e22" : "#ffffff");         // theft 9: tail tip
  // rug + footprints
  poly(c, [[404, 402], [470, 394], [492, 410], [424, 418]], "#7d3c5e");
  poly(c, [[418, 402], [464, 397], [478, 408], [430, 413]], "#ffd23e");
  for (let i = 0; i < 5; i++) ell(c, 300 + i * 22, 404 - (i % 2) * 5, 5, 3, "rgba(160,90,30,.55)", 0.4);
}

/* ---------- World 4: the night market ---------- */
function drawMarket(c, copy) {
  c.fillStyle = grad(c, 0, H, [[0, "#1d2a5e"], [0.5, "#3a3f7d"], [1, "#6b4a7a"]]);
  c.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) circ(c, (i * 137) % W, (i * 53) % 150, 1.6, "rgba(255,255,255,.8)");
  circ(c, 496, 52, 26, "#fdf6df"); circ(c, copy ? 496 : 484, 44, 22, "#232c63"); // theft 1: moon fills
  // string lights
  for (let s = 0; s < 3; s++) {
    c.strokeStyle = "rgba(0,0,0,.5)"; c.lineWidth = 2;
    c.beginPath(); c.moveTo(0, 70 + s * 44); c.quadraticCurveTo(280, 118 + s * 44, 560, 70 + s * 44); c.stroke();
    for (let i = 0; i < 12; i++) {
      const t = i / 11, x = t * 560, y = (1 - t) * (1 - t) * (70 + s * 44) + 2 * (1 - t) * t * (118 + s * 44) + t * t * (70 + s * 44);
      const off = copy && s === 1 && i === 5;              // theft 2: a bulb went out
      circ(c, x, y + 8, 5, off ? "#555" : ["#ffd23e", "#ff7b6b", "#7be0a3", "#6bc5ff"][i % 4]);
    }
  }
  // stalls
  const stall = (x, roof, goods) => {
    poly(c, [[x - 8, 210], [x + 78, 210], [x + 62, 176], [x + 8, 176]], roof);
    c.fillStyle = "#8a5a33"; c.fillRect(x, 210, 70, 110);
    c.fillStyle = "#a06a3d"; c.fillRect(x - 4, 262, 78, 12);
    goods(x);
  };
  stall(40, "#e74c3c", (x) => { for (let i = 0; i < 6; i++) circ(c, x + 12 + i * 10, 252, 6, "#ff9f2e"); });
  stall(180, copy ? "#2e9e6b" : "#2470c9", (x) => { for (let i = 0; i < 5; i++) ell(c, x + 12 + i * 12, 252, 6, 8, "#c94f7c"); }); // theft 3: roof colour
  stall(320, "#f2b134", (x) => { for (let i = 0; i < (copy ? 3 : 5); i++) circ(c, x + 12 + i * 12, 252, 6, "#7be0a3"); }); // theft 4: melons taken
  stall(450, "#7d4fc9", (x) => { c.fillStyle = "#ffd23e"; c.fillRect(x + 8, 236, 20, 24); c.fillStyle = "#ff7b6b"; c.fillRect(x + 36, 236, 20, 24); });
  if (!copy) { poly(c, [[150, 150], [168, 150], [159, 132]], "#ffd23e"); } // theft 5: pennant gone
  // cat on crates
  c.fillStyle = "#6e4525"; c.fillRect(120, 330, 56, 44); c.fillRect(132, 296, 44, 36);
  ell(c, 154, 288, 20, 12, "#3a3a44"); circ(c, 172, 278, 10, "#3a3a44");
  poly(c, [[166, 272], [168, 260], [174, 270]], "#3a3a44"); poly(c, [[176, 270], [182, 260], [184, 272]], "#3a3a44");
  circ(c, 175, 277, 2, copy ? "#3a3a44" : "#ffd23e");     // theft 6: cat eye shut
  // lanterns on poles
  for (const x of [24, 536]) { line(c, x, 420, x, 300, "#4a3220", 6); }
  ell(c, 24, 282, 14, 18, "#ff7b6b");
  if (!copy) ell(c, 536, 282, 14, 18, "#ffd23e");         // theft 7: lantern missing
  // ground + rug + pots
  c.fillStyle = "#4a3560"; c.fillRect(0, 374, W, 46);
  poly(c, [[240, 392], [360, 392], [380, 414], [222, 414]], copy ? "#7d3c5e" : "#c94f7c"); // theft 8: rug colour
  ell(c, 430, 398, 14, 10, "#b5651d"); ell(c, 462, 402, 11, 8, "#cd7f32");
  if (!copy) ell(c, 496, 398, 12, 9, "#b5651d");          // theft 9: a pot taken
  // shoppers (silhouettes with bags)
  for (const [x, col] of [[96, "#2c2c38"], [292, "#38304a"], [404, "#2c3844"]]) {
    circ(c, x, 316, 9, col); ell(c, x, 348, 13, 24, col);
    c.fillStyle = "#c94f7c"; c.fillRect(x + 12, 340, 12, 16);
  }
  // hanging lanterns row
  for (let i = 0; i < 7; i++) ell(c, 60 + i * 72, 238 + (i % 2) * 10, 9, 12, ["#ff7b6b", "#ffd23e", "#7be0a3"][i % 3]);
  // sign
  c.fillStyle = "#fdf6df"; c.fillRect(238, 128, 84, 26);
  c.fillStyle = "#7d3c5e"; c.font = "bold 15px sans-serif"; c.textAlign = "center";
  c.fillText(copy ? "PASAR" : "PASAR!", 280, 146);         // theft 10: sign lost its !
}

const WORLDS = [
  {
    id: "terrace", tab: "🌾 1 · Terrace", name: "World 1 — The Rice Terrace at Dawn",
    draw: drawTerrace, seconds: 120,
    diffs: [
      { x: 356, y: 38, r: 40, label: "a cloud drifted off" },
      { x: 404, y: 122, r: 26, label: "a bird left the flock" },
      { x: 123, y: 236, r: 26, label: "the hut window went dark" },
      { x: 262, y: 295, r: 34, label: "the scarecrow changed shirts" },
      { x: 262, y: 240, r: 34, label: "the scarecrow lost his hat" },
      { x: 466, y: 302, r: 30, label: "the buffalo lost a horn" },
      { x: 232, y: 98, r: 38, label: "the kite turned green" },
      { x: 66, y: 400, r: 30, label: "a duckling paddled away" },
      { x: 62, y: 216, r: 34, label: "coconuts were taken" },
    ],
  },
  {
    id: "reef", tab: "🐢 2 · Reef", name: "World 2 — The Reef That Keeps a Ledger",
    draw: drawReef, seconds: 120,
    diffs: [
      { x: 150, y: 368, r: 40, label: "the coral changed colour" },
      { x: 162, y: 128, r: 30, label: "a shell patch faded" },
      { x: 458, y: 84, r: 34, label: "one fish blushed red" },
      { x: 392, y: 66, r: 30, label: "a fish left the school" },
      { x: 478, y: 182, r: 42, label: "the jellyfish lost tentacles" },
      { x: 268, y: 300, r: 36, label: "the octopus lost his hat" },
      { x: 414, y: 338, r: 46, label: "the treasure chest shut" },
      { x: 96, y: 368, r: 34, label: "the starfish was dyed green" },
      { x: 330, y: 210, r: 26, label: "a bubble popped" },
    ],
  },
  {
    id: "oasis", tab: "🌙 3 · Oasis", name: "World 3 — The Oasis at Last Light",
    draw: drawOasis, seconds: 120,
    diffs: [
      { x: 492, y: 58, r: 40, label: "the crescent filled in" },
      { x: 82, y: 266, r: 36, label: "the dates were picked" },
      { x: 410, y: 306, r: 34, label: "the tent lamp went out" },
      { x: 424, y: 222, r: 30, label: "the flag changed colour" },
      { x: 366, y: 284, r: 32, label: "a lantern went missing" },
      { x: 441, y: 344, r: 34, label: "the saddle blanket vanished" },
      { x: 340, y: 390, r: 28, label: "a pot was taken" },
      { x: 96, y: 214, r: 30, label: "the cactus flower was picked" },
      { x: 188, y: 382, r: 28, label: "the fox lost his white tail tip" },
    ],
  },
  {
    id: "market", tab: "🏮 4 · Market", name: "World 4 — The Night Market",
    draw: drawMarket, seconds: 120,
    diffs: [
      { x: 496, y: 52, r: 36, label: "the moon filled in" },
      { x: 255, y: 140, r: 24, label: "a string bulb went out" },
      { x: 215, y: 193, r: 36, label: "the stall roof changed colour" },
      { x: 368, y: 252, r: 30, label: "two melons were taken" },
      { x: 159, y: 141, r: 24, label: "the pennant vanished" },
      { x: 175, y: 277, r: 22, label: "the cat shut one eye" },
      { x: 536, y: 282, r: 30, label: "a lantern went missing" },
      { x: 300, y: 403, r: 36, label: "the rug changed colour" },
      { x: 496, y: 398, r: 26, label: "a clay pot was taken" },
      { x: 280, y: 141, r: 34, label: "the sign lost its exclamation" },
    ],
  },
];

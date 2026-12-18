"use strict";

// Canvas effects and Web Audio synthesis. No audio files are needed.
let audio,
  animating = false,
  frameId,
  done;
const motion = () => !matchMedia("(prefers-reduced-motion: reduce)").matches;
function wake() {
  try {
    if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === "suspended") audio.resume();
  } catch {}
}
function tone(mode, dur = 2) {
  if (!audio || !sound) return;
  const ctx = audio,
    t = ctx.currentTime,
    master = ctx.createGain();
  master.connect(ctx.destination);
  master.gain.value = 0.22;
  const osc = (a, b, start, d, vol, shape = "sine") => {
    let o = ctx.createOscillator(),
      g = ctx.createGain(),
      s = t + start;
    o.type = shape;
    o.frequency.setValueAtTime(a, s);
    o.frequency.exponentialRampToValueAtTime(b, s + d);
    g.gain.setValueAtTime(0.00001, s);
    g.gain.exponentialRampToValueAtTime(vol, s + 0.024);
    g.gain.exponentialRampToValueAtTime(0.00001, s + d);
    o.connect(g);
    g.connect(master);
    o.start(s);
    o.stop(s + d + 0.02);
  };
  if (dur < 1) {
    osc(400, 670, 0, 0.28, 0.4);
    osc(880, 990, 0.08, 0.21, 0.22);
    return;
  }
  let n = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate),
    data = n.getChannelData(0),
    p = 0;
  for (let j = 0; j < n.length; j++) {
    let u = j / n.length;
    p = p * 0.91 + (Math.random() - 0.5) * 0.62;
    data[j] = p * (Math.sin(Math.PI * u) ** 3 + Math.exp(-Math.abs(u - 0.32) * 40) * 1.7);
  }
  let src = ctx.createBufferSource(),
    f = ctx.createBiquadFilter();
  src.buffer = n;
  f.type = "lowpass";
  f.frequency.setValueAtTime(180, t);
  f.frequency.exponentialRampToValueAtTime(mode === "storm" ? 5700 : 1800, t + 0.58);
  f.frequency.exponentialRampToValueAtTime(200, t + dur);
  src.connect(f);
  f.connect(master);
  src.start(t);
  osc(164, 38, 0, 1.9, 0.9);
  osc(95, 25, 0.53, 1.4, 1.45);
  osc(60, 31, 0.59, 1.35, 0.75);
  if (mode === "web")
    for (let j = 0; j < 3; j++) osc(1220, 115, 0.18 + j * 0.23, 0.24, 0.52, "triangle");
  else if (mode === "storm")
    for (let j = 0; j < 5; j++) osc(95 + j * 11, 40, 0.25 + j * 0.18, 0.67, 0.55, "triangle");
  else if (["core", "rings", "clock"].includes(mode))
    for (let j = 0; j < 4; j++) osc(260 + j * 110, 1500, 0.08 + j * 0.1, 0.55, 0.23);
  else
    for (let j = 0; j < 4; j++) osc(110 * (1 + j * 0.5), 185 * (1 + j * 0.5), j * 0.12, 0.95, 0.31);
  setTimeout(() => master.disconnect(), 3000);
}
function finish() {
  if (!animating) return;
  cancelAnimationFrame(frameId);
  animating = false;
  const fn = done;
  done = null;
  document.body.style.overflow = "";
  document.querySelector("#burst").hidden = true;
  document.querySelector("main").inert = false;
  document.querySelector("header").inert = false;
  document.querySelector("footer").inert = false;
  fn?.();
  let el = document.querySelector("h1");
  if (el) {
    el.tabIndex = -1;
    el.focus({ preventScroll: true });
    el.style.outline = "none";
  }
}
// Build a reusable fractal field on a small texture. Motion is computed in polar coordinates.
let vapor;
function mist() {
  if (vapor) return vapor;
  const s = 384,
    c = document.createElement("canvas");
  c.width = c.height = s;
  const g = c.getContext("2d"),
    im = g.createImageData(s, s),
    d = im.data,
    rand = Float32Array.from({ length: 65536 }, Math.random);
  function field(x, y) {
    let X = Math.floor(x),
      Y = Math.floor(y),
      i = X & 255,
      j = Y & 255,
      b = (i + 1) & 255,
      jb = (j + 1) & 255,
      u = x - X,
      v = y - Y;
    u *= u * (3 - 2 * u);
    v *= v * (3 - 2 * v);
    return (
      (rand[i + j * 256] * (1 - u) + rand[b + j * 256] * u) * (1 - v) +
      (rand[i + jb * 256] * (1 - u) + rand[b + jb * 256] * u) * v
    );
  }
  for (let j = 0; j < s; j++)
    for (let i = 0; i < s; i++) {
      let x = (i - s / 2) / s,
        y = (j - s / 2) / s,
        r = Math.hypot(x, y),
        a = Math.atan2(y, x),
        w = a + r * 8,
        x1 = r * Math.cos(w),
        y1 = r * Math.sin(w),
        z = 0;
      for (let k = 0; k < 7; k++) {
        let f = (1 << k) * 9;
        z += field((x1 + 0.4) * f, (y1 + 0.6) * f) * Math.pow(0.58, k);
      }
      let id = 4 * (j * s + i),
        v = Math.max(0, z * 0.41 - 0.25);
      d[id] = d[id + 1] = d[id + 2] = 255;
      d[id + 3] = Math.min(255, 1850 * v * v * v) * Math.min(1, Math.max(0, (0.5 - r) * 10));
    }
  g.putImageData(im, 0, 0);
  vapor = c;
  return c;
}
function burst(mode, color, id, callback, explicit = false) {
  if (!motion() && !explicit) {
    callback();
    return;
  }
  animating = true;
  done = callback;
  const pane = document.querySelector("#burst"),
    cv = document.querySelector("#fx"),
    c = cv.getContext("2d", { alpha: false }),
    label = document.querySelector("#label");
  pane.hidden = false;
  pane.style.setProperty("--accent", color);
  document.body.style.overflow = "hidden";
  ["main", "header", "footer"].forEach((sel) => (document.querySelector(sel).inert = true));
  document.querySelector("#skip").focus({ preventScroll: true });
  if (!c) {
    finish();
    return;
  }
  const W = innerWidth,
    H = innerHeight,
    res = Math.min(devicePixelRatio, 1.45, 1550 / Math.max(W, H)),
    S = Math.min(W, H),
    R = Math.hypot(W, H) * 0.55,
    X = W * 0.5,
    Y = H * 0.475;
  cv.width = W * res;
  cv.height = H * res;
  c.setTransform(res, 0, 0, res, X * res, Y * res);
  const pi = Math.PI,
    TAU = 2 * pi,
    cos = Math.cos,
    sin = Math.sin,
    cl = (x) => Math.min(1, Math.max(x, 0)),
    ease = (x) => 1 - (1 - cl(x)) ** 3,
    lerp = (a, b, t) => a + (b - a) * t;
  let seed = 195723 + (id + 1) * 71;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const rgb = [1, 3, 5].map((i) => parseInt(color.substring(i, i + 2), 16));
  const motes = Array.from({ length: 500 }, () => [TAU * rnd(), rnd(), rnd(), rnd()]);
  const clouds = document.createElement("canvas");
  clouds.width = clouds.height = 384;
  let g = clouds.getContext("2d");
  g.drawImage(mist(), 0, 0);
  g.globalCompositeOperation = "source-in";
  g.fillStyle = color;
  g.fillRect(0, 0, 384, 384);
  const names = {
    storm: "Thunderstrike",
    core: "Reactor ignition",
    gate: "Astral gate",
    clock: "Time fracture",
    nova: "Supernova",
    rings: "Shock wave",
    web: "Three worlds",
    hex: "Chaos field",
    vortex: "Incursion",
    slash: "Rift",
    quake: "Impact",
    shards: "Kinetic pulse",
  };
  label.innerText = names[mode];
  label.style.opacity = 0;
  const glow = (x, y, r, hue = color, intensity = 1, flat = 1) => {
    if (r < 0.5 || intensity <= 0) return;
    c.save();
    c.translate(x, y);
    c.scale(1, flat);
    let a = c.createRadialGradient(0, 0, 0, 0, 0, r);
    a.addColorStop(0, "#ffffff");
    a.addColorStop(0.06, hue);
    a.addColorStop(0.3, hue + "65");
    a.addColorStop(1, hue + "00");
    c.fillStyle = a;
    c.globalAlpha = cl(intensity);
    c.fillRect(-r, -r, r * 2, r * 2);
    c.restore();
  };
  function stroke(w, col, opacity) {
    c.globalAlpha = cl(opacity);
    c.strokeStyle = col;
    c.lineWidth = w;
    c.stroke();
  }
  function arc(x, y, r, begin = 0, end = TAU) {
    c.moveTo(x + r * cos(begin), y + r * sin(begin));
    c.arc(x, y, r, begin, end);
  }
  function ring(radius, start, end, w, alpha, ink = color) {
    if (radius < 0) return;
    c.beginPath();
    arc(0, 0, radius, start, end);
    stroke(w, ink, alpha);
  }
  function fire(w, opacity, ink = color) {
    stroke(w * 15, ink, 0.046 * opacity);
    stroke(w * 5, ink, 0.22 * opacity);
    stroke(w * 1.9, ink, 0.74 * opacity);
    stroke(w, "#effaff", opacity);
  }
  function crack(x1, y1, x2, y2, rough, k) {
    if (!k) {
      c.lineTo(x2, y2);
      return;
    }
    const x = (x1 + x2) * 0.5 + (rnd() - 0.5) * rough,
      y = (y1 + y2) * 0.5 + (rnd() - 0.5) * rough;
    crack(x1, y1, x, y, rough * 0.55, k - 1);
    crack(x, y, x2, y2, rough * 0.55, k - 1);
  }
  function lightning(x0, y0, x1, y1, w, alpha, rough) {
    c.beginPath();
    c.moveTo(x0, y0);
    crack(x0, y0, x1, y1, rough, 7);
    fire(w, alpha);
    c.beginPath();
    for (let j = 0; j < 9; j++) {
      let t = rnd() * 0.95,
        dx = lerp(x0, x1, t),
        dy = lerp(y0, y1, t),
        l = (0.07 + rnd() * 0.2) * S,
        ang = rnd() * TAU;
      c.moveTo(dx, dy);
      crack(dx, dy, dx + l * cos(ang), dy + l * sin(ang), l * 0.75, 5);
    }
    fire(w * 0.36, alpha * 0.64);
  }
  function web(x, y, d, age, col, rot) {
    if (age <= 0) return;
    c.save();
    c.translate(x, y);
    c.rotate(rot + age * 0.35);
    let r = d * (ease(age * 2.3) + 0.13 * age),
      n = 14,
      b = TAU / n,
      alpha = cl(age * 9);
    c.beginPath();
    for (let i = 0; i < n; i++) {
      c.moveTo(0, 0);
      let a = i * b;
      c.lineTo(r * 1.35 * cos(a), r * 1.35 * sin(a));
    }
    fire(0.8, alpha, col);
    for (let j = 1; j <= 9; j++) {
      let rr = r * (j / 9) ** 1.68;
      c.beginPath();
      c.moveTo(rr, 0);
      for (let i = 0; i < n; i++) {
        let a = i * b,
          z = rr * (0.78 + 0.085 * sin(i * 6.3 + 5 * age));
        c.quadraticCurveTo(
          z * cos(a + b / 2),
          z * sin(a + b / 2),
          rr * cos(a + b),
          rr * sin(a + b),
        );
      }
      fire(j === 8 ? 1.4 : 0.58, alpha * (0.9 - j * 0.035), col);
    }
    glow(0, 0, d * 0.44, col, 0.88);
    glow(0, 0, d, col, 0.52, 0.015);
    c.restore();
  }
  function dial(t, sz, tech) {
    c.save();
    let rad = S * sz;
    for (let j = 0; j < 6; j++) {
      let dir = j % 2 ? -1 : 1,
        r = rad * (0.3 + 0.136 * j),
        offset = dir * (0.6 + j * 0.2) * t * 3,
        qty = tech ? 10 : 6;
      ring(r, 0, TAU, j === 5 ? 1.4 : 0.58, 0.55);
      c.beginPath();
      for (let n = 0; n < qty; n++) {
        let a = (TAU * n) / qty + offset;
        arc(0, 0, r, a, a + (TAU / qty) * (0.28 + 0.42 * sin(n * 3.2) ** 2));
      }
      fire(j % 3 === 0 ? 2.5 : 0.85, 0.9);
      c.beginPath();
      for (let n = 0; n < 96; n++) {
        let a = (TAU * n) / 96 + offset,
          b = r + (n % 8 === 0 ? 0.075 : 0.026) * rad;
        c.moveTo(r * cos(a), r * sin(a));
        c.lineTo(b * cos(a), b * sin(a));
      }
      stroke(0.85, j % 2 ? color : "#eeffff", 0.6);
    }
    if (!tech) {
      for (let j = 0; j < 3; j++) {
        c.rotate(t * 2 + (j * pi) / 4);
        c.beginPath();
        let d = 0.62 * rad;
        c.rect(-d, -d, 2 * d, 2 * d);
        fire(1, 0.75);
      }
    }
    c.restore();
  }
  if (sound) {
    wake();
    tone(mode);
  }
  let start = performance.now(),
    duration = mode === "web" || mode === "vortex" || mode === "storm" ? 2050 : 1550;
  function paint(ms) {
    if (!animating) return;
    let t = cl((ms - start) / duration);
    if (t >= 1) {
      finish();
      return;
    }
    let open = ease(t * 3.45),
      boom = cl((t - 0.28) / 0.72),
      expand = boom ** 3,
      hit = Math.exp(-Math.abs(t - 0.31) * 23),
      center = cl(t * 5),
      fade = cl((1 - t) * 8);
    label.style.opacity = cl((t - 0.29) * 7) * fade;
    label.style.letterSpacing = 3 + t * 6 + "px";
    c.globalAlpha = 1;
    c.globalCompositeOperation = "source-over";
    c.fillStyle = "#020409";
    c.fillRect(-X - 2, -Y - 2, W + 4, H + 4);
    c.globalCompositeOperation = "lighter";
    c.lineCap = "round";
    c.lineJoin = "round";
    c.save();
    c.translate(hit * 6 * sin(t * 313), hit * 5 * sin(t * 193));
    c.save();
    c.rotate(t * (mode === "storm" ? 0.3 : 1.3) + id * 4.1);
    for (let j = 0; j < 3; j++) {
      let d = S * (1.65 + j * 0.55) * (0.68 + open * 0.35 + expand);
      c.globalAlpha = (0.39 - j * 0.07) * center;
      c.drawImage(clouds, -d / 2, -d / 2, d, d);
      c.rotate(-2.4 - t * 0.83);
    }
    c.restore();
    const storm = mode === "storm",
      webs = mode === "web",
      vort = mode === "vortex",
      size = S * (0.235 * open + 0.29 * expand);
    if (storm) {
      seed = 1447 + Math.floor(t * 16) * 837 + id;
      for (let i = 0; i < 6; i++) {
        let a = (TAU * i) / 6 + 0.9,
          A = R * cos(a) * open,
          B = R * sin(a) * open;
        lightning(0, 0, A, B, 0.52 + rnd(), 0.19 + Math.abs(sin(t * 7 + i * 2)) * 0.52, R * 0.43);
      }
      lightning(0, 0, W * 0.17 * sin(t * 6), -H * 0.56, 2 + hit * 2, 0.95, S * 0.39);
      lightning(0, 0, -W * 0.13 * cos(t * 7), H * 0.56, 1.4 + hit * 2, 0.8, S * 0.42);
    } else if (webs) {
      let wide = W > H * 0.95,
        q = (wide ? W : H) * 0.29 * ease((t - 0.14) * 4);
      for (let j = -1; j <= 1; j++)
        web(
          wide ? q * j : 0,
          wide ? -j * S * 0.055 : q * j,
          Math.min(wide ? W * 0.165 : H * 0.156, S * 0.28),
          t - Math.abs(j) * 0.16,
          ["#ffab57", "#fa273a", "#448aff"][j + 1],
          j * 0.38,
        );
    } else if (vort || mode === "hex" || mode === "gate" || mode === "clock") {
      c.save();
      c.rotate(t * 1.4);
      c.scale(1, 0.94 + 0.06 * sin(t * 5));
      let radius = size * (vort ? 1 : 1.06);
      for (let j = 0; j < 56; j++) {
        let a = j * 0.32 + t * j * 0.035,
          r = radius * (1 + 0.09 * sin(j * 3.65 + t * 6));
        c.beginPath();
        for (let k = 0; k < 45; k++) {
          let x = k / 44,
            q = a + 1.25 * x,
            l = r * (1 + 0.27 * x ** 3 + 0.018 * cos(q * 9 + j * 9));
          c.lineTo(l * cos(q), l * sin(q));
        }
        stroke(
          j % 5 === 1 ? 1.55 : 0.7,
          j % 4 ? color : "#cbffff",
          0.13 * sin(j * 2.3) ** 2 + 0.22,
        );
      }
      for (let j = 0; j < 3; j++) {
        let s = radius * (1 + 0.06 * j);
        ring(s, 0, TAU, 0.9, 0.8);
      }
      if (mode === "hex" || mode === "gate" || mode === "clock") dial(t, radius / S, false);
      if (vort) {
        c.globalCompositeOperation = "source-over";
        c.globalAlpha = 1;
        c.beginPath();
        c.arc(0, 0, radius * 0.91, 0, TAU);
        let depth = c.createRadialGradient(0, 0, 0, 0, 0, Math.max(1, radius));
        depth.addColorStop(0, "#010003");
        depth.addColorStop(0.62, "#020709");
        depth.addColorStop(0.99, "#10593f");
        c.fillStyle = depth;
        c.fill();
        c.globalCompositeOperation = "lighter";
        seed = 710 + Math.floor(t * 12) * 137;
        for (let j = 0; j < 7; j++) {
          let a = (TAU * j) / 7 + t * 2.3;
          c.beginPath();
          c.moveTo(radius * cos(a), radius * sin(a));
          crack(
            radius * cos(a),
            radius * sin(a),
            R * cos(a + 0.34),
            R * sin(a + 0.34),
            S * 0.33,
            6,
          );
          fire(0.8, 0.39);
        }
      }
      c.restore();
    } else if (mode === "core" || mode === "rings") {
      dial(t, size / S, true);
      c.save();
      c.rotate(t * 2);
      c.beginPath();
      for (let j = 0; j <= 6; j++)
        c.lineTo(size * 0.29 * cos((j * pi) / 3), size * 0.29 * sin((j * pi) / 3));
      fire(3, 0.95);
      c.restore();
    } else if (mode === "slash" || mode === "shards" || mode === "quake") {
      seed = id * 507 + 87;
      if (mode === "slash") {
        c.save();
        c.rotate(-0.95);
        for (let j = -1; j <= 1; j++) {
          let y = j * S * 0.1;
          c.beginPath();
          c.moveTo(-R, y);
          c.quadraticCurveTo(
            0,
            y - S * 0.09,
            -R + R * 2 * ease((t - (j + 1) * 0.09) * 4),
            y - j * 40,
          );
          fire(3.7, 0.98);
          glow(0, y - 0.035 * S, R * 0.9, color, 0.96, 0.066);
        }
        c.restore();
      } else {
        for (let j = 0; j < 15; j++) {
          let a = (TAU * j) / 15;
          lightning(0, 0, R * cos(a) * open, R * sin(a) * open, 1, 0.62, S * 0.22);
        }
      }
    } else {
      for (let j = 0; j < 10; j++)
        ring((size * (0.42 + 0.15 * j) + S * t * 0.2) % (S * 0.7), 0, TAU, 1.6, 0.46);
    }
    if (!webs) {
      c.save();
      c.rotate(t * 0.55);
      for (let j = 0; j < 3; j++) {
        let r = (boom * 2 + j * 0.24) % 1;
        c.save();
        c.scale(1, j === 2 ? 0.37 : 1);
        ring(R * r * r, 0, TAU, 1 + 2 * (1 - r), (1 - r) * 0.69 * open);
        c.restore();
      }
      c.restore();
    }
    // Project individual moving points onto the lens, stretching nearer sparks.
    for (let j = 0; j < motes.length; j++) {
      const [a, b, e, u] = motes[j],
        r = (e + 0.32 * t + expand * 0.37) % 1,
        angle = a + (vort ? 1.7 * t * (1 - r) : u * 0.2 * t),
        depth = r * r,
        dist = (vort ? size * 0.93 : 0) + depth * R * (0.2 + 0.9 * open),
        w = cos(angle),
        h = sin(angle),
        x = w * dist,
        y = h * dist;
      let l = (0.35 + depth * 7) * (1 + hit * 4 + expand * 7) * b;
      if (j % 16 === 0 && !webs && !storm) {
        let z = (0.25 + u * 1.5) * (0.14 + depth) * S * 0.017;
        c.save();
        c.translate(x, y);
        c.rotate(u * 27 + t * (1 + u * 4));
        c.globalCompositeOperation = "source-over";
        c.globalAlpha = 0.94;
        c.beginPath();
        c.moveTo(-z, z);
        c.lineTo(z * 0.4, -z * 1.54);
        c.lineTo(z, z * 0.2);
        c.lineTo(0, z * 0.5);
        c.closePath();
        c.fillStyle = "#03070b";
        c.fill();
        stroke(0.8, color, 0.55);
        c.restore();
      } else {
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x + l * w - l * h * (vort ? 1.4 : 0), y + l * h + l * w * (vort ? 1.4 : 0));
        stroke(
          0.36 + u * u * 1.65,
          j % 6 === 0 ? "#c8eeff" : color,
          (0.2 + b * 0.8) * center * cl(6 * (1 - r)),
        );
      }
    }
    let amount = vort ? hit * 0.72 + 0.13 + expand : webs ? 0.14 + 0.62 * hit : 0.83 + hit * 0.45;
    glow(0, 0, S * (0.23 + 0.39 * hit + 0.21 * expand), color, amount * center);
    glow(0, 0, W * (0.34 + 0.5 * hit), color, amount * center, 0.026);
    glow(0, 0, S * 0.075, color, amount * center);
    if (vort) {
      glow(-size, 0, S * 0.16, color, 0.97);
      glow(size, 0, S * 0.15, color, 0.94);
    }
    c.restore();
    if (t > 0.93) {
      c.globalCompositeOperation = "source-over";
      c.fillStyle = "#020306";
      c.globalAlpha = cl((t - 0.93) / 0.07);
      c.fillRect(-X, -Y, W, H);
    }
    frameId = requestAnimationFrame(paint);
  }
  frameId = requestAnimationFrame(paint);
}

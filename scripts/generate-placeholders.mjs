/**
 * Generates illustrated placeholder imagery for the site.
 *
 * Each scene is drawn as SVG and rasterised to JPG with Playwright so the
 * site ships ordinary photos-in-waiting: replace any file in public/images
 * with a real photograph of the same name and nothing else needs to change.
 *
 *   node scripts/generate-placeholders.mjs
 */
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import { mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "images");
mkdirSync(outDir, { recursive: true });

/* ---------- deterministic randomness ---------- */
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/* ---------- palettes ---------- */
const MANGO = {
  banganapalli: { hi: "#fff2a8", base: "#f6cf3c", shade: "#d99a14", blush: null },
  himayat: { hi: "#f4f0a0", base: "#d6c443", shade: "#8f9a2a", blush: "#e9a93a" },
  alphonso: { hi: "#ffe08a", base: "#f5a623", shade: "#d8731a", blush: "#e2552f" },
  neelam: { hi: "#ffe39a", base: "#f2b431", shade: "#c97c16", blush: "#e8892a" },
  green: { hi: "#d7ec9a", base: "#94bf4a", shade: "#5c8a2a", blush: null },
};

let uid = 0;
const id = (p) => `${p}${uid++}`;

/* ---------- primitives ---------- */
function mango(x, y, rx, ry, rot, pal, { shadow = true } = {}) {
  const g = id("mg");
  const b = id("mb");
  const shape =
    "M-1,0 C-1,-0.66 -0.35,-1.02 0.22,-0.96 C0.82,-0.9 1.06,-0.38 1,0.12 C0.94,0.66 0.42,1.02 -0.12,0.96 C-0.7,0.9 -1,0.5 -1,0 Z";
  let s = `<defs>
    <radialGradient id="${g}" cx="0.36" cy="0.32" r="0.8">
      <stop offset="0" stop-color="${pal.hi}"/>
      <stop offset="0.45" stop-color="${pal.base}"/>
      <stop offset="1" stop-color="${pal.shade}"/>
    </radialGradient>
    ${
      pal.blush
        ? `<radialGradient id="${b}" cx="0.85" cy="0.2" r="0.75">
      <stop offset="0" stop-color="${pal.blush}" stop-opacity="0.85"/>
      <stop offset="1" stop-color="${pal.blush}" stop-opacity="0"/>
    </radialGradient>`
        : ""
    }
  </defs>`;
  if (shadow)
    s += `<ellipse cx="${x + rx * 0.08}" cy="${y + ry * 0.82}" rx="${rx * 0.95}" ry="${ry * 0.28}" fill="#2b1d0b" opacity="0.22" filter="url(#blur6)"/>`;
  s += `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${rx} ${ry})">
    <path d="${shape}" fill="url(#${g})"/>
    ${pal.blush ? `<path d="${shape}" fill="url(#${b})"/>` : ""}
    <ellipse cx="-0.35" cy="-0.45" rx="0.28" ry="0.13" fill="#fff" opacity="0.35" transform="rotate(-25 -0.35 -0.45)"/>
    <circle cx="0.93" cy="-0.22" r="0.06" fill="#6b4a1c"/>
  </g>`;
  return s;
}

function leaf(x, y, len, rot, tone = 0) {
  const g = id("lf");
  const dark = ["#1f5a2c", "#2a6a33", "#174b2b"][tone % 3];
  const light = ["#4f9a45", "#6aa84f", "#3f8a3c"][tone % 3];
  const w = len * 0.22;
  return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>
    <g transform="translate(${x} ${y}) rotate(${rot})">
      <path d="M0,0 Q${len * 0.45},${-w} ${len},0 Q${len * 0.45},${w} 0,0 Z" fill="url(#${g})"/>
      <path d="M0,0 Q${len * 0.5},${-w * 0.08} ${len * 0.96},0" stroke="#d8eab0" stroke-opacity="0.45" stroke-width="${Math.max(1, len * 0.012)}" fill="none"/>
    </g>`;
}

function tree(x, y, s, r, { fruit = true, tone = 0 } = {}) {
  const greens = [
    ["#1d4f2a", "#2c6b35", "#3f8a3c", "#5aa047"],
    ["#21552d", "#326f38", "#4a8f3f", "#6bab4c"],
  ][tone % 2];
  let out = `<rect x="${x - 7 * s}" y="${y - 60 * s}" width="${14 * s}" height="${62 * s}" rx="${4 * s}" fill="#5a3d22"/>`;
  out += `<path d="M${x},${y - 50 * s} L${x - 26 * s},${y - 92 * s} M${x},${y - 46 * s} L${x + 30 * s},${y - 88 * s}" stroke="#5a3d22" stroke-width="${7 * s}" stroke-linecap="round"/>`;
  const blobs = [
    [0, -120, 70],
    [-55, -100, 52],
    [55, -102, 54],
    [-28, -150, 50],
    [30, -152, 48],
    [0, -88, 48],
  ];
  blobs.forEach(([dx, dy, rr], i) => {
    out += `<circle cx="${x + dx * s}" cy="${y + dy * s}" r="${rr * s}" fill="${greens[i % 2]}"/>`;
  });
  blobs.slice(0, 5).forEach(([dx, dy, rr], i) => {
    out += `<circle cx="${x + (dx - rr * 0.2) * s}" cy="${y + (dy - rr * 0.25) * s}" r="${rr * 0.62 * s}" fill="${greens[2 + (i % 2)]}" opacity="0.85"/>`;
  });
  if (fruit) {
    for (let i = 0; i < 9; i++) {
      const fx = x + (r() * 150 - 75) * s;
      const fy = y + (-80 - r() * 80) * s;
      out += `<ellipse cx="${fx}" cy="${fy}" rx="${5.5 * s}" ry="${7.5 * s}" fill="${r() > 0.35 ? "#f4c542" : "#e5a524"}"/>`;
    }
  }
  return out;
}

function crate(x, y, w, h, pal, r) {
  const planks = 3;
  let s = `<ellipse cx="${x + w / 2}" cy="${y + h + 6}" rx="${w * 0.58}" ry="${h * 0.12}" fill="#2b1d0b" opacity="0.28" filter="url(#blur6)"/>`;
  // fruit heap behind the front planks
  const cols = Math.round(w / (h * 0.42));
  for (let row = 0; row < 2; row++) {
    for (let c = 0; c < cols; c++) {
      const mx = x + (w / cols) * (c + 0.5) + (row ? w / cols / 2 : 0) - (row ? w / cols / 4 : 0);
      if (mx > x + w - h * 0.1) continue;
      const my = y - h * 0.06 + row * h * 0.12;
      s += mango(mx, my, h * 0.24, h * 0.18, r() * 60 - 30, pal, { shadow: false });
    }
  }
  for (let i = 0; i < planks; i++) {
    const py = y + (h / planks) * i;
    s += `<rect x="${x}" y="${py + 3}" width="${w}" height="${h / planks - 6}" rx="3" fill="${i % 2 ? "#a8743f" : "#b98549"}"/>`;
    s += `<rect x="${x}" y="${py + 3}" width="${w}" height="3" fill="#d6a468" opacity="0.6"/>`;
  }
  s += `<rect x="${x - 4}" y="${y}" width="${w * 0.07}" height="${h}" rx="3" fill="#8e5f31"/>`;
  s += `<rect x="${x + w - w * 0.07 + 4}" y="${y}" width="${w * 0.07}" height="${h}" rx="3" fill="#8e5f31"/>`;
  return s;
}

function straw(cx, cy, w, h, r, count = 160) {
  let s = "";
  for (let i = 0; i < count; i++) {
    const x = cx + (r() - 0.5) * w;
    const y = cy + (r() - 0.5) * h;
    const len = 18 + r() * 40;
    const a = (r() - 0.5) * 1.6;
    const c = ["#e8c46a", "#d9ad4f", "#f1d88f", "#c99a3c"][i % 4];
    s += `<line x1="${x}" y1="${y}" x2="${x + Math.cos(a) * len}" y2="${y + Math.sin(a) * len}" stroke="${c}" stroke-width="${1.4 + r() * 1.6}" stroke-linecap="round" opacity="0.9"/>`;
  }
  return s;
}

function grain(w, h, opacity = 0.07) {
  return `<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 0 0.05  0 0 0 ${opacity} 0"/></filter>
  <rect width="${w}" height="${h}" filter="url(#grain)"/>`;
}

const commonDefs = `<filter id="blur6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="blur20" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="20"/></filter>
<filter id="blur40" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40"/></filter>`;

function svg(w, h, body) {
  uid = 0;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${commonDefs}</defs>${body}${grain(w, h)}</svg>`;
}

/* ---------- scenes ---------- */
function orchardScene(w, h, seed, { crates = true, sunX = 0.62 } = {}) {
  const r = rng(seed);
  const horizon = h * 0.5;
  const vp = { x: w * 0.52, y: horizon + 10 };
  let s = `<defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#cfe3c8"/><stop offset="0.55" stop-color="#fbe7b0"/><stop offset="1" stop-color="#ffd98a"/></linearGradient>
    <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8aa84a"/><stop offset="0.5" stop-color="#5f8a34"/><stop offset="1" stop-color="#3d6626"/></linearGradient>
    <radialGradient id="sun" cx="${sunX}" cy="0.42" r="0.5">
      <stop offset="0" stop-color="#fff7d6" stop-opacity="1"/><stop offset="0.25" stop-color="#ffe7a0" stop-opacity="0.75"/><stop offset="1" stop-color="#ffe7a0" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#sky)"/>
  <path d="M0,${horizon - 40} C${w * 0.2},${horizon - 90} ${w * 0.4},${horizon - 30} ${w * 0.6},${horizon - 70} S${w * 0.9},${horizon - 50} ${w},${horizon - 80} L${w},${horizon + 20} L0,${horizon + 20} Z" fill="#a9bf8a" opacity="0.7"/>
  <rect y="${horizon}" width="${w}" height="${h - horizon}" fill="url(#ground)"/>
  <path d="M${vp.x - 8},${horizon} L${vp.x + 8},${horizon} L${w * 0.72},${h} L${w * 0.3},${h} Z" fill="#c9a86a" opacity="0.55"/>`;
  // rows of trees receding to the vanishing point, far to near
  const depths = [0.08, 0.14, 0.22, 0.33, 0.48, 0.68, 0.95, 1.3];
  for (const d of depths) {
    const y = horizon + (h - horizon) * Math.min(d, 1.05) * 0.9;
    const sc = 0.18 + d * 1.05;
    for (const side of [-1, 1]) {
      for (const lane of [1, 2.15]) {
        const x = vp.x + side * (w * 0.09 * lane) * (0.25 + d * 2.1);
        if (x < -200 || x > w + 200) continue;
        s += `<ellipse cx="${x}" cy="${y + 2}" rx="${70 * sc}" ry="${12 * sc}" fill="#2d4f1c" opacity="0.35"/>`;
        s += tree(x, y, sc, r, { tone: lane > 2 ? 1 : 0 });
      }
    }
  }
  s += `<rect width="${w}" height="${h}" fill="url(#sun)"/>`;
  // light shafts
  for (let i = 0; i < 5; i++) {
    const x0 = w * sunX + (i - 2) * 30;
    s += `<path d="M${x0},${h * 0.38} L${x0 - 260 + i * 120},${h} L${x0 - 160 + i * 120},${h} Z" fill="#fff4c9" opacity="0.07"/>`;
  }
  if (crates) {
    s += crate(w * 0.6, h * 0.74, w * 0.2, h * 0.13, MANGO.banganapalli, r);
    s += crate(w * 0.74, h * 0.81, w * 0.22, h * 0.14, MANGO.neelam, r);
    for (let i = 0; i < 5; i++) s += mango(w * (0.56 + r() * 0.08), h * (0.92 + r() * 0.04), 18, 13, r() * 90, MANGO.banganapalli);
  }
  return s;
}

function harvestScene(w, h) {
  const r = rng(11);
  let s = orchardScene(w, h, 5, { crates: false, sunX: 0.3 });
  // foreground tree trunk & canopy framing top-left
  s += `<rect x="${w * 0.1}" y="${h * 0.15}" width="46" height="${h * 0.7}" rx="12" fill="#4d331c"/>`;
  for (let i = 0; i < 14; i++)
    s += `<circle cx="${w * (0.02 + r() * 0.42)}" cy="${h * (r() * 0.22)}" r="${70 + r() * 60}" fill="${["#1d4f2a", "#2c6b35", "#3f8a3c"][i % 3]}"/>`;
  for (let i = 0; i < 9; i++) s += mango(w * (0.06 + r() * 0.36), h * (0.08 + r() * 0.2), 16, 22, 80 + r() * 20, MANGO.banganapalli, { shadow: false });
  // bamboo harvesting pole with net basket
  s += `<line x1="${w * 0.52}" y1="${h * 1.02}" x2="${w * 0.33}" y2="${h * 0.22}" stroke="#c9a15a" stroke-width="12" stroke-linecap="round"/>`;
  s += `<line x1="${w * 0.52}" y1="${h * 1.02}" x2="${w * 0.33}" y2="${h * 0.22}" stroke="#e8c98a" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`;
  s += `<g transform="translate(${w * 0.33} ${h * 0.22})"><path d="M-38,-6 Q0,-22 38,-6 L26,58 Q0,74 -26,58 Z" fill="#efe2c0" opacity="0.92" stroke="#b89a5e" stroke-width="3"/>
    <path d="M-30,10 L30,10 M-28,28 L28,28 M-26,44 L26,44 M-14,-10 L-10,66 M0,-12 L0,68 M14,-10 L10,66" stroke="#b89a5e" stroke-width="2" opacity="0.8"/></g>`;
  // woven baskets of fruit on the ground
  const baskets = [
    [0.66, 0.84, 1],
    [0.84, 0.9, 1.15],
    [0.48, 0.93, 0.85],
  ];
  for (const [bx, by, sc] of baskets) {
    const cx = w * bx;
    const cy = h * by;
    const rw = 120 * sc;
    s += `<ellipse cx="${cx}" cy="${cy + 52 * sc}" rx="${rw * 1.05}" ry="${16 * sc}" fill="#2b1d0b" opacity="0.3" filter="url(#blur6)"/>`;
    for (let i = 0; i < 7; i++)
      s += mango(cx + (i - 3) * 30 * sc, cy - 16 * sc - (i % 2) * 12 * sc, 26 * sc, 20 * sc, r() * 70 - 35, MANGO.banganapalli, { shadow: false });
    s += `<path d="M${cx - rw},${cy - 10 * sc} L${cx + rw},${cy - 10 * sc} L${cx + rw * 0.8},${cy + 50 * sc} L${cx - rw * 0.8},${cy + 50 * sc} Z" fill="#b8874a"/>`;
    for (let k = 0; k < 5; k++)
      s += `<path d="M${cx - rw + k * 4},${cy - 2 * sc + k * 11 * sc} L${cx + rw - k * 4},${cy - 2 * sc + k * 11 * sc}" stroke="#8a5e2e" stroke-width="${3 * sc}" opacity="0.7"/>`;
    s += `<ellipse cx="${cx}" cy="${cy - 10 * sc}" rx="${rw}" ry="${10 * sc}" fill="none" stroke="#d8a868" stroke-width="${6 * sc}"/>`;
  }
  return s;
}

function packingScene(w, h) {
  const r = rng(23);
  let s = `<defs>
    <linearGradient id="wall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#efe3cb"/><stop offset="1" stop-color="#d9c7a5"/></linearGradient>
    <linearGradient id="table" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a87443"/><stop offset="1" stop-color="#6d4523"/></linearGradient>
    <linearGradient id="box" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9b07a"/><stop offset="1" stop-color="#b98a52"/></linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#wall)"/>
  <rect x="${w * 0.56}" y="${h * 0.06}" width="${w * 0.4}" height="${h * 0.42}" rx="6" fill="#bcd59a"/>`;
  // orchard through the window
  for (let i = 0; i < 8; i++)
    s += `<circle cx="${w * (0.58 + r() * 0.36)}" cy="${h * (0.3 + r() * 0.12)}" r="${30 + r() * 40}" fill="${["#3f8a3c", "#5aa047", "#2c6b35"][i % 3]}"/>`;
  s += `<rect x="${w * 0.56}" y="${h * 0.06}" width="${w * 0.4}" height="${h * 0.42}" rx="6" fill="none" stroke="#f6eedc" stroke-width="18"/>
  <line x1="${w * 0.76}" y1="${h * 0.06}" x2="${w * 0.76}" y2="${h * 0.48}" stroke="#f6eedc" stroke-width="12"/>
  <rect x="${w * 0.5}" y="0" width="${w * 0.03}" height="${h * 0.52}" fill="#e6d6b8"/>
  <rect y="${h * 0.52}" width="${w}" height="${h * 0.48}" fill="url(#table)"/>`;
  for (let i = 0; i < 6; i++)
    s += `<line x1="0" y1="${h * (0.56 + i * 0.08)}" x2="${w}" y2="${h * (0.57 + i * 0.08)}" stroke="#5a3a1e" stroke-width="2" opacity="0.35"/>`;
  // open boxes with mangoes nested in straw
  const boxes = [
    [0.08, 0.5, 0.36, 0.3],
    [0.5, 0.58, 0.4, 0.32],
  ];
  for (const [bx, by, bw, bh] of boxes) {
    const x = w * bx;
    const y = h * by;
    const W = w * bw;
    const H = h * bh;
    s += `<ellipse cx="${x + W / 2}" cy="${y + H + 6}" rx="${W * 0.55}" ry="14" fill="#2b1d0b" opacity="0.3" filter="url(#blur6)"/>`;
    s += `<path d="M${x},${y} L${x - W * 0.12},${y - H * 0.42} L${x + W * 0.18},${y - H * 0.36} L${x + W * 0.1},${y} Z" fill="#c99d65"/>`;
    s += `<path d="M${x + W},${y} L${x + W + W * 0.1},${y - H * 0.4} L${x + W * 0.86},${y - H * 0.36} L${x + W * 0.9},${y} Z" fill="#c4965c"/>`;
    s += `<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="4" fill="url(#box)"/>`;
    s += straw(x + W / 2, y + 6, W * 0.9, 20, r, 70);
    const n = 5;
    for (let i = 0; i < n; i++)
      s += mango(x + (W / n) * (i + 0.5), y + 6 - (i % 2) * 8, W / n / 2.1, W / n / 2.8, r() * 50 - 25, MANGO.banganapalli, { shadow: false });
    for (let i = 0; i < 3; i++)
      s += `<rect x="${x + W * (0.2 + i * 0.28)}" y="${y + H * 0.45}" width="${W * 0.1}" height="${H * 0.14}" rx="${H * 0.07}" fill="#7a5530" opacity="0.8"/>`;
  }
  for (let i = 0; i < 7; i++) s += mango(w * (0.12 + r() * 0.8), h * (0.9 + r() * 0.06), 30, 22, r() * 120, MANGO.neelam);
  return s;
}

function blossomScene(w, h) {
  const r = rng(37);
  let s = `<defs><radialGradient id="bg" cx="0.7" cy="0.3" r="0.9"><stop offset="0" stop-color="#fbeec2"/><stop offset="0.5" stop-color="#b9d391"/><stop offset="1" stop-color="#5d8a3a"/></radialGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>`;
  for (let i = 0; i < 26; i++)
    s += `<circle cx="${r() * w}" cy="${r() * h}" r="${20 + r() * 60}" fill="${["#fff6d2", "#dbe9b4", "#a8c97c"][i % 3]}" opacity="${0.18 + r() * 0.3}" filter="url(#blur20)"/>`;
  // branch
  s += `<path d="M-20,${h * 0.78} C${w * 0.25},${h * 0.66} ${w * 0.45},${h * 0.6} ${w * 1.05},${h * 0.42}" stroke="#5a3d22" stroke-width="26" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M${w * 0.38},${h * 0.64} C${w * 0.42},${h * 0.5} ${w * 0.48},${h * 0.36} ${w * 0.5},${h * 0.2}" stroke="#6a4728" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  for (let i = 0; i < 16; i++) s += leaf(w * (0.1 + r() * 0.85), h * (0.5 + r() * 0.3), 160 + r() * 90, r() * 360, i);
  // blossom panicles: cones of tiny florets
  const panicles = [
    [0.5, 0.2, 1.1],
    [0.7, 0.36, 0.9],
    [0.24, 0.58, 0.8],
    [0.86, 0.28, 0.75],
  ];
  for (const [px, py, sc] of panicles) {
    for (let i = 0; i < 120; i++) {
      const t = r();
      const spread = (1 - t) * 70 * sc;
      const x = w * px + (r() - 0.5) * spread * 2;
      const y = h * py - t * 230 * sc;
      s += `<circle cx="${x}" cy="${y}" r="${2.5 + r() * 4}" fill="${["#fff3c4", "#f6dc86", "#e9c46a", "#f3e7b9"][i % 4]}"/>`;
    }
  }
  // young green fruit hanging
  for (const [fx, fy] of [
    [0.6, 0.66],
    [0.66, 0.74],
    [0.56, 0.76],
  ]) {
    s += `<line x1="${w * fx}" y1="${h * 0.52}" x2="${w * fx}" y2="${h * fy - 30}" stroke="#7a5a2a" stroke-width="3"/>`;
    s += mango(w * fx, h * fy, 26, 38, 88, MANGO.green, { shadow: false });
  }
  return s;
}

function stillLife(w, h, kind) {
  const r = rng({ banganapalli: 3, himayat: 7, alphonso: 13, neelam: 19 }[kind]);
  const pal = MANGO[kind];
  const bgs = {
    banganapalli: ["#efe6d2", "#d8c9aa"],
    himayat: ["#6b4a2b", "#3f2a17"],
    alphonso: ["#7a8a4a", "#4a5a2a"],
    neelam: ["#a97a48", "#6a4526"],
  }[kind];
  let s = `<defs><radialGradient id="bg" cx="0.5" cy="0.35" r="0.85"><stop offset="0" stop-color="${bgs[0]}"/><stop offset="1" stop-color="${bgs[1]}"/></radialGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>`;
  if (kind === "himayat" || kind === "neelam") {
    for (let i = 0; i < 9; i++)
      s += `<line x1="0" y1="${h * (0.1 + i * 0.11)}" x2="${w}" y2="${h * (0.12 + i * 0.11)}" stroke="#2a1a0c" stroke-width="3" opacity="0.25"/>`;
  }
  if (kind === "alphonso") {
    for (let i = 0; i < 10; i++)
      s += `<circle cx="${r() * w}" cy="${r() * h * 0.5}" r="${40 + r() * 80}" fill="${["#4f7a32", "#9ab85a", "#c9d98a"][i % 3]}" opacity="0.5" filter="url(#blur40)"/>`;
  }
  if (kind === "banganapalli") {
    s += `<path d="M0,${h * 0.7} C${w * 0.3},${h * 0.62} ${w * 0.7},${h * 0.78} ${w},${h * 0.66} L${w},${h} L0,${h} Z" fill="#e6dcc6" opacity="0.8"/>`;
  }
  const cx = w * 0.5;
  const cy = h * 0.58;
  // leaves tucked behind the fruit
  for (let i = 0; i < 7; i++) s += leaf(cx + (r() - 0.5) * w * 0.5, cy + (r() - 0.6) * h * 0.4, 170 + r() * 80, i * 52 + r() * 20, i);
  // container
  if (kind === "banganapalli" || kind === "neelam") {
    const rw = w * (kind === "neelam" ? 0.34 : 0.4);
    s += `<ellipse cx="${cx}" cy="${cy + 70}" rx="${rw * 1.04}" ry="${rw * 0.34}" fill="#2b1d0b" opacity="0.3" filter="url(#blur20)"/>`;
    s += `<ellipse cx="${cx}" cy="${cy + 30}" rx="${rw}" ry="${rw * 0.38}" fill="${kind === "neelam" ? "#b4884a" : "#a87a44"}"/>`;
    for (let k = 1; k < 9; k++)
      s += `<ellipse cx="${cx}" cy="${cy + 30}" rx="${rw * (k / 9)}" ry="${rw * 0.38 * (k / 9)}" fill="none" stroke="#7d5428" stroke-width="3" opacity="0.5"/>`;
  } else if (kind === "himayat") {
    const rw = w * 0.38;
    s += `<ellipse cx="${cx}" cy="${cy + 64}" rx="${rw * 1.04}" ry="${rw * 0.34}" fill="#000" opacity="0.35" filter="url(#blur20)"/>`;
    s += `<ellipse cx="${cx}" cy="${cy + 30}" rx="${rw}" ry="${rw * 0.38}" fill="#3e6b4a"/>`;
    s += `<ellipse cx="${cx}" cy="${cy + 24}" rx="${rw * 0.8}" ry="${rw * 0.3}" fill="#4d7d58"/>`;
    s += straw(cx, cy + 10, rw * 1.2, 50, r, 30);
  } else {
    s += straw(cx, cy + 20, w * 0.7, h * 0.28, r, 260);
    s += crate(w * 0.17, h * 0.62, w * 0.66, h * 0.3, pal, r);
  }
  // fruit
  const positions =
    kind === "alphonso"
      ? []
      : [
          [-0.2, -0.06, 1],
          [0.04, -0.12, 1.05],
          [0.24, -0.04, 0.95],
          [-0.1, 0.06, 1.05],
          [0.14, 0.07, 1],
        ];
  for (const [dx, dy, sc] of positions)
    s += mango(cx + dx * w * 1.2, cy + dy * h * 1.2, 108 * sc, 76 * sc, r() * 50 - 25, pal);
  if (kind === "banganapalli" || kind === "himayat") {
    // sliced half showing flesh
    const sx = cx + w * (kind === "himayat" ? 0.26 : -0.3);
    const sy = cy + h * 0.2;
    s += `<ellipse cx="${sx}" cy="${sy + 30}" rx="78" ry="20" fill="#2b1d0b" opacity="0.25" filter="url(#blur6)"/>`;
    s += `<g transform="translate(${sx} ${sy}) rotate(-12)"><ellipse rx="80" ry="54" fill="${pal.shade}"/><ellipse rx="72" ry="47" fill="#ffc63a"/><ellipse rx="60" ry="38" fill="#ffd45a"/>
      <path d="M-50,-12 L50,-12 M-56,8 L56,8 M-20,-36 L-20,36 M14,-38 L14,38" stroke="#f0b223" stroke-width="3" opacity="0.6"/></g>`;
  }
  s += `<rect width="${w}" height="${h}" fill="url(#bg)" opacity="0" />`;
  return s;
}

/* ---------- render ---------- */
const scenes = {
  "hero-orchard": [1600, 1000, (w, h) => orchardScene(w, h, 1)],
  "orchard-harvest": [1440, 1080, harvestScene],
  "orchard-packing": [1440, 1080, packingScene],
  "orchard-blossom": [1440, 1080, blossomScene],
  "mango-banganapalli": [1200, 900, (w, h) => stillLife(w, h, "banganapalli")],
  "mango-himayat": [1200, 900, (w, h) => stillLife(w, h, "himayat")],
  "mango-alphonso": [1200, 900, (w, h) => stillLife(w, h, "alphonso")],
  "mango-neelam": [1200, 900, (w, h) => stillLife(w, h, "neelam")],
};

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
for (const [name, [w, h, draw]] of Object.entries(scenes)) {
  const markup = svg(w, h, draw(w, h));
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(`<html><body style="margin:0">${markup}</body></html>`);
  await page.screenshot({ path: join(outDir, `${name}.jpg`), type: "jpeg", quality: 84 });
  console.log("rendered", name, `${w}x${h}`);
}
await browser.close();

/**
 * Portrait pipeline → generates studio-graded 4:5 portraits from `linkdin dp.png`.
 *
 * Default run (`npm run build:portrait`):
 *   - Regenerates `public/me.jpg` (original crimson studio tone)
 *   - Preserves an existing custom `public/me-cyan.jpg` unless `--rebuild-cyan` is passed
 *
 * Generate a portrait for any future theme color:
 *   node scripts/process-portrait.mjs --out public/me-violet.jpg --hex #8b5cf6
 */

import sharp from "sharp";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const candidates = [
  "linkdin dp.png",
  "linkedin dp.png",
  "assets/c__Learnings_Projects_portfolio_linkdin_dp.png",
];

const SRC = candidates.find((p) => existsSync(resolve(process.cwd(), p)));
if (!SRC) {
  console.error("Source image not found. Tried:\n  " + candidates.join("\n  "));
  process.exit(1);
}

const W = 1200;
const H = 1500;

const overlay = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
     <defs>
       <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
         <stop offset="0%"   stop-color="#0a0a0a" stop-opacity="0.55"/>
         <stop offset="14%"  stop-color="#0a0a0a" stop-opacity="0.18"/>
         <stop offset="32%"  stop-color="#0a0a0a" stop-opacity="0.06"/>
         <stop offset="58%"  stop-color="#0a0a0a" stop-opacity="0.18"/>
         <stop offset="80%"  stop-color="#0a0a0a" stop-opacity="0.42"/>
         <stop offset="100%" stop-color="#0a0a0a" stop-opacity="0.62"/>
       </linearGradient>
       <radialGradient id="v" cx="50%" cy="36%" r="78%">
         <stop offset="48%"  stop-color="#0a0a0a" stop-opacity="0"/>
         <stop offset="100%" stop-color="#0a0a0a" stop-opacity="0.55"/>
       </radialGradient>
     </defs>
     <rect width="100%" height="100%" fill="url(#g)"/>
     <rect width="100%" height="100%" fill="url(#v)"/>
   </svg>`,
);

function parseHex(hex) {
  const clean = hex.replace("#", "").trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    throw new Error(`Invalid hex color: ${hex}`);
  }
  return [
    parseInt(clean.slice(0, 2), 16) / 255,
    parseInt(clean.slice(2, 4), 16) / 255,
    parseInt(clean.slice(4, 6), 16) / 255,
  ];
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function ellipseMask(nx, ny, cx, cy, rx, ry, feather = 0.25) {
  const dx = (nx - cx) / rx;
  const dy = (ny - cy) / ry;
  const d = Math.sqrt(dx * dx + dy * dy);
  return 1 - smoothstep(1 - feather, 1 + feather, d);
}

function skinProtection(nx, ny, r, g, b) {
  const faceZone = ellipseMask(nx, ny, 0.405, 0.195, 0.118, 0.12, 0.3);
  const chestZone = ellipseMask(nx, ny, 0.418, 0.365, 0.08, 0.13, 0.35);
  const wristZone = ellipseMask(nx, ny, 0.685, 0.805, 0.05, 0.05, 0.4);
  const beltZone = ellipseMask(nx, ny, 0.445, 0.74, 0.055, 0.035, 0.4);

  const region = Math.max(faceZone, chestZone, wristZone, beltZone);
  if (region <= 0.001) return 0;

  const isSkinTone =
    smoothstep(22, 42, r - g) *
    smoothstep(12, 26, g - b) *
    smoothstep(65, 115, r);
  const innerCore = ellipseMask(nx, ny, 0.405, 0.21, 0.082, 0.085, 0.28);
  return Math.max(innerCore, region * isSkinTone);
}

/**
 * Re-grades background neon light strips and suit rim highlights toward any target hex color
 * while protecting natural skin tones.
 */
function gradeAccentColor(rgbBuffer, width, height, targetHex) {
  const [tr, tg, tb] = parseHex(targetHex);
  const out = Buffer.from(rgbBuffer);

  for (let y = 0; y < height; y++) {
    const ny = y / height;
    for (let x = 0; x < width; x++) {
      const nx = x / width;
      const idx = (y * width + x) * 3;
      const r = out[idx];
      const g = out[idx + 1];
      const b = out[idx + 2];

      const protect = skinProtection(nx, ny, r, g, b);
      const allow = 1 - protect;
      if (allow <= 0.001) continue;

      const avgGB = (g + b) * 0.5;
      const redExcess = Math.max(0, r - avgGB);
      const isRightNeonZone = smoothstep(0.54, 0.76, nx);
      const chromaBoost =
        smoothstep(8, 52, redExcess) * (0.45 + 0.55 * isRightNeonZone);
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

      // Subtle cool/neutral studio balance + target accent tint on neon glow
      const baseNeutral = avgGB * 0.94 + lum * 4;
      const neutralR = baseNeutral * (0.92 + 0.08 * tr);
      const neutralG = baseNeutral * (0.94 + 0.06 * tg);
      const neutralB = baseNeutral * (0.94 + 0.06 * tb);

      const accentGain = redExcess * 1.45;
      const targetR = Math.min(255, avgGB * (0.45 + 0.55 * tr) + accentGain * tr);
      const targetG = Math.min(255, avgGB * (0.45 + 0.55 * tg) + accentGain * tg);
      const targetB = Math.min(255, avgGB * (0.45 + 0.55 * tb) + accentGain * tb);

      const mixR = neutralR * (1 - chromaBoost) + targetR * chromaBoost;
      const mixG = neutralG * (1 - chromaBoost) + targetG * chromaBoost;
      const mixB = neutralB * (1 - chromaBoost) + targetB * chromaBoost;

      out[idx] = Math.round(r + (mixR - r) * allow);
      out[idx + 1] = Math.round(g + (mixG - g) * allow);
      out[idx + 2] = Math.round(b + (mixB - b) * allow);
    }
  }
  return out;
}

const args = process.argv.slice(2);
const outIndex = args.indexOf("--out");
const hexIndex = args.indexOf("--hex");
const rebuildCyan = args.includes("--rebuild-cyan");

const base = sharp(SRC)
  .resize(W, H, {
    fit: "cover",
    position: "top",
    kernel: sharp.kernel.lanczos3,
    fastShrinkOnLoad: false,
  })
  .modulate({ brightness: 1.0, saturation: 0.96 })
  .linear(1.03, -2)
  .sharpen({ sigma: 0.6, m1: 0.5, m2: 1.6 });

if (outIndex !== -1 && hexIndex !== -1) {
  const outPath = args[outIndex + 1];
  const hex = args[hexIndex + 1];
  const { data: rawRgb } = await base
    .clone()
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const graded = gradeAccentColor(rawRgb, W, H, hex);
  await sharp(graded, { raw: { width: W, height: H, channels: 3 } })
    .composite([{ input: overlay, blend: "over" }])
    .jpeg({ quality: 96, mozjpeg: true, chromaSubsampling: "4:4:4", progressive: true })
    .toFile(outPath);
  console.log(`Wrote ${outPath} graded to ${hex} from "${SRC}" (${W}x${H})`);
} else {
  await base
    .clone()
    .composite([{ input: overlay, blend: "over" }])
    .jpeg({ quality: 96, mozjpeg: true, chromaSubsampling: "4:4:4", progressive: true })
    .toFile("public/me.jpg");
  console.log(`Wrote public/me.jpg from "${SRC}" (${W}x${H})`);

  if (rebuildCyan || !existsSync("public/me-cyan.jpg")) {
    const { data: rawRgb } = await base
      .clone()
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    const cyanRgb = gradeAccentColor(rawRgb, W, H, "#00d9ff");
    await sharp(cyanRgb, { raw: { width: W, height: H, channels: 3 } })
      .composite([{ input: overlay, blend: "over" }])
      .jpeg({ quality: 96, mozjpeg: true, chromaSubsampling: "4:4:4", progressive: true })
      .toFile("public/me-cyan.jpg");
    console.log(`Wrote public/me-cyan.jpg from "${SRC}" (${W}x${H})`);
  }
}

/**
 * Renders reel.html to weekend-dhamaka-reel.mp4 (1080x1920, 30 fps, H.264 + AAC) with music.wav,
 * plus a cover image. Run from this folder:
 *   python3 music.py && node render.mjs
 * `node render.mjs --stills 0.5,2.5,...` saves just those moments as a preview sheet.
 */
import { chromium } from "../../node_modules/playwright/index.mjs";
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const FPS = 30;
const stillsArg = process.argv.indexOf("--stills");
const out = process.argv[process.argv.indexOf("--out") + 1] && process.argv.includes("--out") ? process.argv[process.argv.indexOf("--out") + 1] : path.join(here, "frames");

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await page.goto("file://" + path.join(here, "reel.html"));
await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
const LEN = await page.evaluate(() => window.LEN);

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

if (stillsArg > 0) {
  const times = process.argv[stillsArg + 1].split(",").map(Number);
  for (const [i, t] of times.entries()) {
    await page.evaluate((t) => window.render(t), t);
    await page.screenshot({ path: path.join(out, `still-${String(i).padStart(2, "0")}.jpg`), type: "jpeg", quality: 85 });
  }
  await browser.close();
  console.log(`saved ${times.length} stills to ${out}`);
  process.exit(0);
}

const frames = Math.round(LEN * FPS);
for (let f = 0; f < frames; f++) {
  await page.evaluate((t) => window.render(t), f / FPS);
  await page.screenshot({ path: path.join(out, `${String(f).padStart(4, "0")}.jpg`), type: "jpeg", quality: 93 });
}
// Cover for the reel grid: the title scene once everything has landed.
await page.evaluate(() => window.render((window.LEN / 8) * 1.93));
await page.screenshot({ path: path.join(here, "weekend-dhamaka-cover.jpg"), type: "jpeg", quality: 92 });
await browser.close();

execFileSync("ffmpeg", [
  "-y", "-v", "error",
  "-framerate", String(FPS), "-i", path.join(out, "%04d.jpg"),
  "-i", path.join(here, "music.wav"),
  "-c:v", "libx264", "-preset", "slow", "-crf", "17", "-pix_fmt", "yuv420p", "-profile:v", "high",
  "-c:a", "aac", "-b:a", "192k", "-ar", "44100",
  "-shortest", "-movflags", "+faststart",
  path.join(here, "weekend-dhamaka-reel.mp4"),
], { stdio: "inherit" });
rmSync(out, { recursive: true, force: true });
console.log(`rendered ${frames} frames -> weekend-dhamaka-reel.mp4`);

// node tests/tools/filmstrip.mjs <out-dir> [--solid] key …
// Plays the icons in Chromium and writes one PNG per batch of 8: a row per icon, time running left to right (every 70 ms),
// taken from the browser's own rendered frames (CDP screencast), so it shows exactly what a user sees.
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const [outDir, ...rest] = process.argv.slice(2);
const solid = rest.includes("--solid");
const keys = rest.filter((a) => a !== "--solid");
const core = path.join(root, "packages/core/src");
const out = await build({
  entryPoints: [path.join(root, "tests/support/e2e/filmstrip.entry.ts")],
  bundle: true,
  write: false,
  format: "iife",
  define: { "process.env.NODE_ENV": '"production"' },
  plugins: [
    {
      name: "core",
      setup: (b) =>
        b.onResolve({ filter: /^pulsoicon-core(\/.*)?$/ }, ({ path: p }) => ({
          path: p === "pulsoicon-core" ? path.join(core, "index.ts") : path.join(core, `${p.slice("pulsoicon-core/".length)}.ts`),
        })),
    },
  ],
});
mkdirSync(outDir, { recursive: true });
const tmp = path.join(outDir, ".frames");
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 72, height: 72 * 8 }, deviceScaleFactor: 1 });
await page.setContent('<!doctype html><body style="margin:0;background:#fff"></body>');
await page.addScriptTag({ content: out.outputFiles[0].text });
const cdp = await page.context().newCDPSession(page);
for (let b = 0; b < keys.length; b += 8) {
  const batch = keys.slice(b, b + 8);
  await page.evaluate(([k, s]) => window.show(k, s), [batch, solid]);
  await page.waitForTimeout(150);
  const frames = [];
  cdp.removeAllListeners("Page.screencastFrame");
  cdp.on("Page.screencastFrame", async (f) => {
    frames.push({ t: f.metadata.timestamp, data: f.data });
    await cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {});
  });
  await cdp.send("Page.startScreencast", { format: "png", everyNthFrame: 1 });
  await page.waitForTimeout(120);
  // Repaint every frame, so the screencast keeps emitting frames even while nothing moves.
  const t0 = await page.evaluate(
    () =>
      new Promise((resolve) => {
        const start = Date.now() / 1000;
        window.play();
        const end = performance.now() + 1150;
        const tick = () => {
          document.body.style.background = Math.round(performance.now()) % 2 ? "#fff" : "#fffffe";
          if (performance.now() < end) requestAnimationFrame(tick);
          else resolve(start);
        };
        requestAnimationFrame(tick);
      }),
  );
  await cdp.send("Page.stopScreencast");
  rmSync(tmp, { recursive: true, force: true });
  mkdirSync(tmp);
  const files = [];
  for (let ms = 0, i = 0; ms <= 1050; ms += 70, i++) {
    const target = t0 + ms / 1000;
    const f = frames.reduce((best, x) => (Math.abs(x.t - target) < Math.abs(best.t - target) ? x : best), frames[0]);
    const file = path.join(tmp, `${String(i).padStart(2, "0")}.png`);
    writeFileSync(file, Buffer.from(f.data, "base64"));
    files.push(file);
  }
  const sheet = path.join(outDir, `${String(b / 8).padStart(2, "0")}-${batch[0]}${solid ? "-solid" : ""}.png`);
  execFileSync("magick", [...files, "-bordercolor", "#ddd", "-border", "1", "+append", sheet]);
  console.log(`${sheet}: ${batch.join(", ")} (${frames.length} frames captured)`);
}
rmSync(tmp, { recursive: true, force: true });
await browser.close();

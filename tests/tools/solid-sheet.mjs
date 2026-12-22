// node tests/tools/solid-sheet.mjs <out-dir> [--size 56] [--columns 10] [--rows 7] [key …]
// Draws icons in Chromium as outline and solid side by side, with their names, one PNG per page (every icon when no key is given),
// to check the solid drawings by eye.
import { mkdirSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { chromium } from "playwright-core";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const [outDir, ...rest] = process.argv.slice(2);
const option = (name, fallback) => {
  const at = rest.indexOf(`--${name}`);
  return at < 0 ? fallback : Number(rest.splice(at, 2)[1]);
};
const size = option("size", 56);
const columns = option("columns", 10);
const rows = option("rows", 7);
const core = path.join(root, "packages/core/src");
const keys = rest.length
  ? rest
  : readdirSync(path.join(core, "icons"))
      .map((f) => f.replace(/\.ts$/, ""))
      .sort();
const out = await build({
  entryPoints: [path.join(root, "tests/support/e2e/solid-sheet.entry.ts")],
  bundle: true,
  write: false,
  format: "iife",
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
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 400, height: 300 }, deviceScaleFactor: 1 });
await page.setContent('<!doctype html><body style="margin:0;background:#fff"></body>');
await page.addScriptTag({ content: out.outputFiles[0].text });
const per = columns * rows;
for (let b = 0; b < keys.length; b += per) {
  const batch = keys.slice(b, b + per);
  await page.evaluate(([k, c, s]) => window.sheet(k, c, s), [batch, columns, size]);
  const file = path.join(outDir, `${String(b / per).padStart(3, "0")}-${batch[0]}.png`);
  await page.locator("body > div").screenshot({ path: file });
  console.log(`${file}: ${batch[0]} … ${batch[batch.length - 1]}`);
}
await browser.close();

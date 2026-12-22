// node tests/e2e/motion/handle.spec.mjs: the promises of startAnimation() / stopAnimation() in a real browser, through pulsoicon-core/dom
// (the player of every web package). A play that runs to its end resolves when it ends; one that is cut short (played again, sent back to
// rest, switched off, removed) resolves at once, so code that awaits it always goes on. Also: a stroke drawing on leaves no second dash.
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { chromium } from "playwright-core";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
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
const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent("<!doctype html><body></body>");
await page.addScriptTag({ content: out.outputFiles[0].text });

const result = await page.evaluate(async () => {
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  /** "resolved" with the time it took, or "pending" when it has not settled after 3 s. */
  const settle = (promise) => {
    const start = performance.now();
    return Promise.race([promise.then(() => ({ state: "resolved", ms: Math.round(performance.now() - start) })), wait(3000).then(() => ({ state: "pending" }))]);
  };
  const fresh = (solid = false) => {
    window.show(["check"], solid);
    return window.players[0];
  };
  const out = {};

  let icon = fresh();
  const whole = settle(icon.startAnimation());
  await wait(250);
  out.dash = getComputedStyle(document.querySelector("path")).strokeDasharray;
  out.whole = await whole;

  icon = fresh();
  const first = settle(icon.startAnimation());
  await wait(100);
  const second = settle(icon.startAnimation());
  out.playedAgain = await first;
  out.second = await second;

  icon = fresh();
  const cut = settle(icon.startAnimation());
  await wait(100);
  const back = settle(icon.stopAnimation());
  out.sentBack = await cut;
  out.back = await back;

  icon = fresh();
  const off = settle(icon.startAnimation());
  await wait(100);
  icon.update({ animated: false });
  out.switchedOff = await off;

  icon = fresh();
  const gone = settle(icon.startAnimation());
  await wait(100);
  icon.destroy();
  out.removed = await gone;

  icon = fresh(true);
  out.solid = await settle(icon.startAnimation());
  return out;
});
await browser.close();

let failures = 0;
const expect = (ok, text) => {
  if (!ok) failures++;
  console.log(`${ok ? "ok  " : "FAIL"} ${text}`);
};
const within = (r, min, max) => r.state === "resolved" && r.ms >= min && r.ms <= max;
expect(within(result.whole, 450, 1200), `a whole play resolves when the motion ends: ${JSON.stringify(result.whole)}`);
expect(within(result.playedAgain, 50, 300), `played again: the first call resolves at once: ${JSON.stringify(result.playedAgain)}`);
expect(within(result.second, 450, 1200), `played again: the second call resolves when its motion ends: ${JSON.stringify(result.second)}`);
expect(within(result.sentBack, 50, 300), `sent back to rest: the play resolves at once: ${JSON.stringify(result.sentBack)}`);
expect(within(result.back, 150, 700), `sent back to rest: stopAnimation resolves at rest: ${JSON.stringify(result.back)}`);
expect(within(result.switchedOff, 50, 300), `animated switched off: the play resolves: ${JSON.stringify(result.switchedOff)}`);
expect(within(result.removed, 50, 300), `icon removed: the play resolves: ${JSON.stringify(result.removed)}`);
expect(within(result.solid, 300, 1200), `solid: a whole play resolves: ${JSON.stringify(result.solid)}`);
const gap = Number.parseFloat(result.dash.split(/[ ,]+/)[1]);
expect(gap >= 1, `a stroke drawing on has a gap as long as its path after the dash, so no second dash shows: "${result.dash}"`);
console.log(failures ? `${failures} failed` : "handle promises: every play and every interrupted play resolves");
process.exit(failures ? 1 : 0);

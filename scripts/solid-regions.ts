/**
 * Draws the solid of an icon whose body is made of several strokes (a pot under its lid, a car, a brand mark of separate
 * blocks), which the automatic solid in packages/core/src/solid.ts cannot tell is a body.
 *
 *   npx tsx scripts/solid-regions.ts <spec-file>
 *
 * The spec file has one icon per line: "key" writes its solid, "key ?" only lists the regions and the nodes, "key skip=1,3"
 * leaves those regions open, "key all" also fills the small regions on the rim (the eye of a handle), which are left open by default.
 * "key badge=4,5" names the nodes of a badge (a plus, a check, a pin at the corner): the body is closed around the badge and
 * filled with a bite where the badge sits ("clear=2.4" sets how far the bite stands off the badge, default 3; an open end of the
 * body within "reach=" units of that bite, default 5, is joined to it), and the badge
 * is drawn the way the automatic solid draws it. "badge=auto" takes the moving nodes that sit in one corner; "body=0,2" names the body instead and takes every other node as the badge.
 * "close=0,3" joins the two ends of those nodes ("close=all": of every open stroke), for a shape the outline leaves open.
 *
 * Every region the outline really encloses (strokes drawn at their real width) is filled; a stroke lying inside the fill
 * is cut out of it, one on its edge stays a plain stroke. The result is an explicit `solid` list in the icon's file:
 * look at it in the preview before keeping it, and run `npm run gen` afterwards.
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { ICONS } from "../packages/core/src/all.js";
import { subpathsOf } from "../packages/core/src/geometry.js";
import { autoSolid } from "../packages/core/src/solid.js";

const ICONS_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../packages/core/src/icons");
type P = [number, number];
const RES = 8,
  PAD = 3,
  N = (24 + 2 * PAD) * RES,
  HALF = 0.95;
const cell = (v: number) => Math.round((v + PAD) * RES);
const unit = (c: number) => c / RES - PAD;
const lit = (v: unknown) =>
  JSON.stringify(v)
    .replace(/"([a-zA-Z_]\w*)":/g, "$1: ")
    .replace(/,/g, ", ")
    .replace(/\{/g, "{ ")
    .replace(/\}/g, " }");
const r2 = (v: number) => Number(v.toFixed(2));
function simplify(pts: P[], tol: number): P[] {
  if (pts.length < 3) return pts;
  let far = 0,
    at = 0;
  const [a, b] = [pts[0], pts[pts.length - 1]];
  const dx = b[0] - a[0],
    dy = b[1] - a[1],
    len = Math.hypot(dx, dy) || 1;
  for (let i = 1; i < pts.length - 1; i++) {
    const d = Math.abs((pts[i][0] - a[0]) * dy - (pts[i][1] - a[1]) * dx) / len;
    if (d > far) {
      far = d;
      at = i;
    }
  }
  if (far <= tol) return [a, b];
  return [...simplify(pts.slice(0, at + 1), tol).slice(0, -1), ...simplify(pts.slice(at), tol)];
}
/** The solid of one icon drawn from its regions (see the file comment for the options), or undefined when nothing is enclosed. */
export function regionSolid(key: string, opts: string[]): any[] | undefined {
  const ic: any = ICONS[key];
  if (!ic) {
    console.log("NO ICON", key);
    return undefined;
  }
  const skip = new Set((opts.find((o) => o.startsWith("skip="))?.slice(5) ?? "").split(",").filter(Boolean).map(Number));
  const nodes: any[] = ic.nodes;
  const lines: P[][][] = nodes.map(([tag, attrs]) => subpathsOf(tag, attrs).map((s) => (s.closed ? [...s.points, s.points[0]] : s.points) as P[]));
  const boxes = lines.map((runs) => {
    const pts = runs.flat();
    return { x0: Math.min(...pts.map((q) => q[0])), y0: Math.min(...pts.map((q) => q[1])), x1: Math.max(...pts.map((q) => q[0])), y1: Math.max(...pts.map((q) => q[1])) };
  });
  // The badge: named nodes, or with "auto" the moving nodes that fit in one corner of the icon.
  const badgeOpt = opts.find((o) => o.startsWith("badge="))?.slice(6);
  const corner = (b: (typeof boxes)[number]) => b.x1 - b.x0 <= 9.5 && b.y1 - b.y0 <= 9.5 && Math.abs((b.x0 + b.x1) / 2 - 12) >= 3.5 && Math.abs((b.y0 + b.y1) / 2 - 12) >= 2.5;
  const badge = new Set<number>(
    badgeOpt === undefined
      ? []
      : badgeOpt === "auto"
        ? (() => {
            const cand = nodes.map((_, i) => i).filter((i) => nodes[i][2] && corner(boxes[i]));
            // keep the candidates of the corner the last one sits in
            const last = cand[cand.length - 1];
            if (last === undefined) return [];
            const side = (i: number) => `${(boxes[i].x0 + boxes[i].x1) / 2 > 12}${(boxes[i].y0 + boxes[i].y1) / 2 > 12}`;
            return cand.filter((i) => side(i) === side(last));
          })()
        : badgeOpt.split(",").map(Number),
  );
  // "body=0,2": every other node is the badge.
  const bodyOpt = opts.find((o) => o.startsWith("body="))?.slice(5);
  if (bodyOpt !== undefined) {
    const body = new Set(bodyOpt.split(",").map(Number));
    nodes.forEach((_, i) => body.has(i) || badge.add(i));
  }
  const clear = Number(opts.find((o) => o.startsWith("clear="))?.slice(6) ?? 3);
  const reach = Number(opts.find((o) => o.startsWith("reach="))?.slice(6) ?? 5);
  const badgeBox = badge.size
    ? {
        x0: Math.min(...[...badge].map((i) => boxes[i].x0)) - clear,
        y0: Math.min(...[...badge].map((i) => boxes[i].y0)) - clear,
        x1: Math.max(...[...badge].map((i) => boxes[i].x1)) + clear,
        y1: Math.max(...[...badge].map((i) => boxes[i].y1)) + clear,
      }
    : undefined;
  // walls: every cell within half a stroke of a centre line
  const grid = new Int16Array(N * N); // 0 unknown, -1 wall, -2 outside, >0 region
  const stamp = (x: number, y: number) => {
    const r = Math.ceil(HALF * RES);
    for (let j = -r; j <= r; j++)
      for (let i = -r; i <= r; i++)
        if (i * i + j * j <= HALF * RES * HALF * RES) {
          const cx = cell(x) + i,
            cy = cell(y) + j;
          if (cx >= 0 && cy >= 0 && cx < N && cy < N) grid[cy * N + cx] = -1;
        }
  };
  // "close=0,3": the open ends of those nodes are joined by a hairline wall, so a shape left open (a ring broken for a
  // check mark, a dome with no floor) is one region. "close=all" does it for every open stroke.
  const closeOpt = opts.find((o) => o.startsWith("close="))?.slice(6);
  if (closeOpt !== undefined) {
    const which = closeOpt === "all" ? lines.map((_, i) => i) : closeOpt.split(",").map(Number);
    for (const n of which)
      for (const run of lines[n]) {
        const [a, b] = [run[0], run[run.length - 1]];
        if (run.length < 3 || (a[0] === b[0] && a[1] === b[1])) continue;
        const steps = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * RES * 2);
        for (let k = 0; k <= steps; k++) {
          const cx = cell(a[0] + ((b[0] - a[0]) * k) / steps),
            cy = cell(a[1] + ((b[1] - a[1]) * k) / steps);
          for (const [i, j] of [
            [0, 0],
            [1, 0],
            [0, 1],
            [1, 1],
          ])
            if (cx + i >= 0 && cy + j >= 0 && cx + i < N && cy + j < N) grid[(cy + j) * N + cx + i] = -1;
        }
      }
  }
  // The badge and the room around it are one solid wall (a rounded box), so the body closes around it.
  if (badgeBox) {
    const r = Math.min(clear, 2);
    for (let cy = 0; cy < N; cy++)
      for (let cx = 0; cx < N; cx++) {
        const x = unit(cx),
          y = unit(cy);
        const dx = Math.max(badgeBox.x0 + r - x, 0, x - (badgeBox.x1 - r)),
          dy = Math.max(badgeBox.y0 + r - y, 0, y - (badgeBox.y1 - r));
        if (dx * dx + dy * dy <= r * r) grid[cy * N + cx] = -1;
      }
  }
  // An open end of the body near the bite is joined to it by a hairline wall, so the body is one closed region.
  if (badgeBox) {
    const r = Math.min(clear, 2);
    const hair = (x: number, y: number) => {
      const cx = cell(x),
        cy = cell(y);
      for (const [i, j] of [
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1],
      ])
        if (cx + i >= 0 && cy + j >= 0 && cx + i < N && cy + j < N) grid[(cy + j) * N + cx + i] = -1;
    };
    for (const [n, node] of lines.entries()) {
      if (badge.has(n)) continue;
      for (const run of node) {
        if (run.length < 2 || (run[0][0] === run[run.length - 1][0] && run[0][1] === run[run.length - 1][1])) continue;
        for (const [x, y] of [run[0], run[run.length - 1]]) {
          // nearest point of the rounded box
          const qx = Math.min(Math.max(x, badgeBox.x0 + r), badgeBox.x1 - r),
            qy = Math.min(Math.max(y, badgeBox.y0 + r), badgeBox.y1 - r);
          const d = Math.hypot(x - qx, y - qy);
          if (d <= r || d - r > reach) continue;
          const steps = Math.ceil(d * RES * 2);
          for (let k = 0; k <= steps; k++) hair(x + ((qx - x) * k) / steps, y + ((qy - y) * k) / steps);
        }
      }
    }
  }
  for (const [n, node] of lines.entries())
    for (const run of node) {
      if (badge.has(n)) continue;
      if (run.length === 1) stamp(run[0][0], run[0][1]);
      for (let k = 1; k < run.length; k++) {
        const [x0, y0] = run[k - 1],
          [x1, y1] = run[k];
        const steps = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * RES));
        for (let s = 0; s <= steps; s++) stamp(x0 + ((x1 - x0) * s) / steps, y0 + ((y1 - y0) * s) / steps);
      }
    }
  const flood = (start: number, label: number) => {
    let count = 0;
    const stack = [start];
    grid[start] = label;
    while (stack.length) {
      const c = stack.pop()!;
      count++;
      const x = c % N,
        y = (c - x) / N;
      for (const [i, j] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const nx = x + i,
          ny = y + j;
        if (nx < 0 || ny < 0 || nx >= N || ny >= N) continue;
        const n = ny * N + nx;
        if (grid[n] === 0) {
          grid[n] = label;
          stack.push(n);
        }
      }
    }
    return count;
  };
  flood(0, -2);
  const regions: { id: number; area: number; start: number }[] = [];
  for (let c = 0; c < N * N; c++)
    if (grid[c] === 0) {
      const id = regions.length + 1;
      regions.push({ id, area: flood(c, id) / (RES * RES), start: c });
    }
  // A small region next to a much bigger one is a hole (the inside of a handle, a window), unless "all" is given.
  const largest = Math.max(0, ...regions.map((r) => r.area));
  const all = opts.includes("all");
  // Is the outside within reach of the region across one stroke? Then it lies on the rim (a handle's eye); otherwise it is
  // nested in other regions (a window in a wall), which the fill covers and whose stroke is cut out of it.
  const rim = (id: number) => {
    const reach = Math.ceil((2 * HALF + 0.5) * RES);
    for (let c = 0; c < N * N; c++) {
      if (grid[c] !== id) continue;
      const x = c % N,
        y = (c - x) / N;
      for (const [i, j] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
        [0.7, 0.7],
        [-0.7, 0.7],
        [0.7, -0.7],
        [-0.7, -0.7],
      ]) {
        const nx = Math.round(x + i * reach),
          ny = Math.round(y + j * reach);
        if (nx < 0 || ny < 0 || nx >= N || ny >= N || grid[ny * N + nx] === -2) return true;
      }
    }
    return false;
  };
  const kept = regions.filter((r) => r.area >= 0.6 && !skip.has(r.id) && (all || r.area >= 7 || r.area >= 0.12 * largest || !rim(r.id)));
  if (opts[0] === "?") {
    for (const r of regions) console.log(key, "region", r.id, "area", r.area.toFixed(1), "at", unit(r.start % N).toFixed(1), unit(Math.floor(r.start / N)).toFixed(1));
    nodes.forEach((n, i) =>
      console.log(
        key,
        "node",
        i,
        badge.has(i) ? "BADGE" : "",
        n[2]?.r ?? "-",
        [boxes[i].x0, boxes[i].y0, boxes[i].x1, boxes[i].y1].map((v) => v.toFixed(1)).join(" "),
        String(n[1].d ?? n[0]).slice(0, 60),
      ),
    );
    return undefined;
  }
  if (!kept.length) {
    console.log("NO REGION", key);
    return undefined;
  }
  const keep = new Set(kept.map((r) => r.id));
  const at = (x: number, y: number) => {
    const cx = cell(x),
      cy = cell(y);
    return cx < 0 || cy < 0 || cx >= N || cy >= N ? -2 : grid[cy * N + cx];
  };
  // outline of a region: walk its outer edge (Moore neighbours), then simplify
  const trace = (id: number, start: number): P[] => {
    const inside = (x: number, y: number) => x >= 0 && y >= 0 && x < N && y < N && grid[y * N + x] === id;
    const sx = start % N,
      sy = Math.floor(start / N);
    const dirs = [
      [1, 0],
      [1, 1],
      [0, 1],
      [-1, 1],
      [-1, 0],
      [-1, -1],
      [0, -1],
      [1, -1],
    ];
    const pts: P[] = [];
    let x = sx,
      y = sy,
      dir = 6,
      guard = 0;
    do {
      pts.push([unit(x), unit(y)]);
      let found = false;
      for (let k = 0; k < 8; k++) {
        const d = (dir + 6 + k) % 8;
        const nx = x + dirs[d][0],
          ny = y + dirs[d][1];
        if (inside(nx, ny)) {
          x = nx;
          y = ny;
          dir = d;
          found = true;
          break;
        }
      }
      if (!found) break;
    } while ((x !== sx || y !== sy) && ++guard < 20000);
    // a closed ring: cut it at the point farthest from the start, simplify both halves
    let far = 0;
    pts.forEach((q, i) => {
      if (Math.hypot(q[0] - pts[0][0], q[1] - pts[0][1]) > Math.hypot(pts[far][0] - pts[0][0], pts[far][1] - pts[0][1])) far = i;
    });
    return [...simplify(pts.slice(0, far + 1), 0.09).slice(0, -1), ...simplify([...pts.slice(far), pts[0]], 0.09).slice(0, -1)];
  };
  // each stroke sample: inside the fill (kept regions all round), on its edge, or free
  const RING = [...Array(12)].map((_, k) => [Math.cos((k * Math.PI) / 6) * (HALF + 0.45), Math.sin((k * Math.PI) / 6) * (HALF + 0.45)]);
  const votes = new Map<number, Map<number, number>>();
  const classify = (p: P, node: number): "in" | "edge" | "free" => {
    let face = 0,
      out = 0;
    for (const [dx, dy] of RING) {
      const v = at(p[0] + dx, p[1] + dy);
      if (v > 0 && keep.has(v)) {
        face++;
        const m = votes.get(v) ?? new Map();
        m.set(node, (m.get(node) ?? 0) + 1);
        votes.set(v, m);
      } else if (v !== -1) out++;
    }
    return face === 0 ? "free" : out === 0 ? "in" : "edge";
  };
  const solid: any[] = [];
  const tail: any[] = [];
  nodes.forEach(([tag, attrs, m]: any, n: number) => {
    if (badge.has(n)) return;
    const kinds = { in: 0, edge: 0, free: 0 };
    const inner: P[][] = [];
    for (const run of lines[n]) {
      let current: P[] | undefined;
      const sample = (p: P) => {
        const k = classify(p, n);
        kinds[k]++;
        if (k === "in") (current ??= (inner.push([]), inner[inner.length - 1])).push(p);
        else current = undefined;
      };
      if (run.length === 1) sample(run[0]);
      for (let k = 1; k < run.length; k++) {
        const [x0, y0] = run[k - 1],
          [x1, y1] = run[k];
        const steps = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 4));
        for (let s = k === 1 ? 0 : 1; s <= steps; s++) sample([x0 + ((x1 - x0) * s) / steps, y0 + ((y1 - y0) * s) / steps]);
      }
    }
    const total = kinds.in + kinds.edge + kinds.free || 1;
    const { fill, ...own } = attrs;
    // A dot the outline fills (a tag's hole, an eye) is a hole once the body around it is filled.
    if (fill === "currentColor") tail.push(kinds.in / total > 0.9 ? [tag, own, m, "cut"] : [tag, attrs, m]);
    else if (kinds.in / total > 0.9) tail.push([tag, own, m, "cut"]);
    else if (kinds.edge / total < 0.08 && kinds.in > 0) tail.push([tag, own, m, "line"]);
    else {
      tail.push([tag, { ...own, fill: "none" }, m]);
      // A short stretch inside the fill is where an edge stroke turns a corner, not a detail: cutting it leaves a speck.
      const long = (run: P[]) => run.slice(1).reduce((sum, q, k) => sum + Math.hypot(q[0] - run[k][0], q[1] - run[k][1]), 0) >= 2.5;
      for (const run of inner)
        if (run.length >= 3 && long(run)) {
          const s = simplify(run, 0.05);
          tail.push(["path", { d: "M" + s.map((q) => r2(q[0]) + " " + r2(q[1])).join("L") }, m, "cut"]);
        }
    }
  });
  for (const r of kept) {
    const poly = trace(r.id, r.start);
    const by = [...(votes.get(r.id) ?? new Map<number, number>())].sort((a, b) => b[1] - a[1])[0]?.[0];
    solid.push(["path", { d: "M" + poly.map((q) => r2(q[0]) + " " + r2(q[1])).join("L") + "Z" }, by === undefined ? undefined : nodes[by][2]]);
  }
  // The badge as the automatic solid draws it on its own: closed shapes filled, strokes kept.
  if (badge.size) tail.push(...autoSolid([...badge].sort((a, b) => a - b).map((i) => nodes[i])).map((n: any) => (n[3] === "fill" || !n[3] ? [n[0], n[1], n[2]] : [...n])));
  return [...solid, ...tail];
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  for (const line of readFileSync(process.argv[2], "utf8")
    .split("\n")
    .filter((l) => l.trim() && !l.startsWith("#"))) {
    const [key, ...opts] = line.trim().split(/\s+/);
    const out = regionSolid(key, opts);
    if (!out) continue;

    const file = path.join(ICONS_DIR, key + ".ts");
    const src = readFileSync(file, "utf8");
    const pos = src.search(/\n  (\/\/[^\n]*\n  )*solid: \[/);
    const head = pos < 0 ? src.replace(/\n\}\);\s*$/, "") : src.slice(0, pos);
    const text = out
      .map((n) => "    [" + [JSON.stringify(n[0]), lit(n[1]), ...(n[2] || n[3] ? [n[2] ? lit(n[2]) : "undefined"] : []), ...(n[3] ? [JSON.stringify(n[3])] : [])].join(", ") + "],")
      .join("\n");
    writeFileSync(
      file,
      head + "\n  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.\n  solid: [\n" + text + "\n  ],\n});\n",
    );
    console.log("set", key, out.length, "nodes");
  }

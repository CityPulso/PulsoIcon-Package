import type { IconData, IconMotion, IconNode, SolidNode } from "pulsoicon-core";

import { subpathsOf } from "pulsoicon-core";

/**
 * Finds the arrows in an icon and checks that their motion follows them: a shaft draws from its tail towards the head,
 * and a part that travels or turns goes the way the arrow points.
 *
 * An arrow is a head (a V: one three-point run, or two equal strokes meeting at a point) plus a shaft that leaves the
 * tip straight backwards (or bends away from it, for curved arrows) and is at least as long as the head's arms.
 */

type Point = readonly [number, number];

const NEAR = 0.8;
const DRAWS = new Set(["draw", "drawBack", "drawOut", "redraw"]);

const dist = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const unit = (v: Point): Point => {
  const l = Math.hypot(v[0], v[1]) || 1;
  return [v[0] / l, v[1] / l];
};
const dot = (a: Point, b: Point) => a[0] * b[0] + a[1] * b[1];
const towards = (from: Point, to: Point): Point => unit([to[0] - from[0], to[1] - from[1]]);

interface Run {
  node: number;
  index: number;
  points: Point[];
  closed: boolean;
  bent: boolean;
}

interface Head {
  /** Nodes that draw the head (one for a three-point run, up to two for two strokes). */
  nodes: number[];
  runs: Run[];
  tip: Point;
  /** Unit vector the arrow points along. */
  dir: Point;
  arm: number;
}

interface Shaft {
  run: Run;
  /** The shaft's path starts at the tip (so drawing it forward would start at the head). */
  fromTip: boolean;
}

type Drawing = readonly (IconNode | SolidNode)[];

export interface ArrowFinding {
  /** The outline drawing (`nodes`) or the solid one (`solid`). */
  drawing: "outline" | "solid";
  kind: "move" | "turn" | "draw" | "head-early" | "grow";
  node: number;
  detail: string;
}

/** A V whose arms are equal and open between 55° and 125°. */
function vee(a: Point, tip: Point, b: Point): { dir: Point; arm: number } | undefined {
  const la = dist(a, tip);
  const lb = dist(b, tip);
  if (la < 1.5 || Math.abs(la - lb) / Math.max(la, lb) > 0.25) return undefined;
  const angle = (Math.acos(Math.max(-1, Math.min(1, dot(towards(tip, a), towards(tip, b))))) * 180) / Math.PI;
  if (angle < 55 || angle > 125) return undefined;
  return { dir: towards([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], tip), arm: Math.max(la, lb) };
}

function runsOf(nodes: Drawing): Run[] {
  return nodes.flatMap(([tag, attrs], node) =>
    subpathsOf(tag, attrs).map((s, index) => ({ node, index, points: s.points as Point[], closed: s.closed, bent: !!s.bent })),
  );
}

function headsOf(runs: readonly Run[]): Head[] {
  const heads: Head[] = [];
  for (const r of runs) {
    if (r.closed || r.bent || r.points.length !== 3) continue;
    const [a, tip, b] = r.points;
    const v = vee(a, tip, b);
    if (v) heads.push({ nodes: [r.node], runs: [r], tip, ...v });
  }
  // Two separate strokes meeting at a point (Tabler draws heads this way).
  const strokes = runs.filter((r) => !r.closed && !r.bent && r.points.length === 2);
  for (let i = 0; i < strokes.length; i++) {
    for (let j = i + 1; j < strokes.length; j++) {
      const s = strokes[i];
      const t = strokes[j];
      for (const tip of s.points) {
        const other = t.points.find((p) => dist(p, tip) < NEAR);
        if (!other) continue;
        const a = s.points.find((p) => p !== tip)!;
        const b = t.points.find((p) => p !== other)!;
        const v = vee(a, tip, b);
        if (v) heads.push({ nodes: [...new Set([s.node, t.node])], runs: [s, t], tip, ...v });
      }
    }
  }
  return heads;
}

/** Length of a run. */
const lengthOf = (points: readonly Point[]) => points.slice(1).reduce((sum, p, i) => sum + dist(points[i], p), 0);

/** The direction a run leaves `end` (its first or last point), measured a little way along so a tiny join doesn't decide it. */
function leaving(points: readonly Point[], fromStart: boolean): Point {
  const ordered = fromStart ? points : [...points].reverse();
  const start = ordered[0];
  const far = ordered.find((p) => dist(p, start) >= 1.5) ?? ordered[ordered.length - 1];
  return towards(start, far);
}

function shaftsOf(head: Head, runs: readonly Run[]): Shaft[] {
  const out: Shaft[] = [];
  for (const r of runs) {
    if (head.runs.includes(r) || r.closed || r.points.length < 2) continue;
    const first = r.points[0];
    const last = r.points[r.points.length - 1];
    const fromTip = dist(first, head.tip) < NEAR;
    if (!fromTip && dist(last, head.tip) >= NEAR) continue;
    const back = dot(leaving(r.points, fromTip), [-head.dir[0], -head.dir[1]]);
    if (back < (r.bent ? 0.5 : 0.85)) continue;
    if (!r.bent && lengthOf(r.points) < head.arm * 0.8) continue;
    out.push({ run: r, fromTip });
  }
  return out;
}

/** Direction a moving recipe sends its shape first, or undefined when it doesn't travel. */
function travel(m: IconMotion): Point | undefined {
  const x = m.x ?? 0;
  const y = m.y ?? 0;
  switch (m.r) {
    case "slide":
    case "shoot":
    case "bounce":
      return x || y ? unit([x, y]) : undefined;
    case "drop":
      return unit([-x, -(m.y || -1)]);
    case "rise":
    case "float":
      return [0, -1];
    case "lift":
      return unit([x, m.y || -1]);
    default:
      return undefined;
  }
}

/** Sense of a directional rotation: +1 clockwise, -1 counter-clockwise (the viewBox has y pointing down). */
function turnSense(m: IconMotion): number | undefined {
  if (m.r === "spin") return Math.sign(m.a || 360);
  if (m.r === "turn") return Math.sign(m.a || 90);
  return undefined;
}

/** Every arrow of an icon: a head and the shafts that lead into it. */
export function arrowsOf(nodes: Drawing, runs: readonly Run[] = runsOf(nodes)): { head: Head; shafts: Shaft[] }[] {
  return headsOf(runs)
    .map((head) => ({ head, shafts: shaftsOf(head, runs) }))
    .filter((a) => a.shafts.length);
}

/** Arrow motion problems in the outline drawing and, when the icon has one, in its solid drawing. */
export function arrowFindings(icon: IconData): ArrowFinding[] {
  return [...findingsIn(icon.nodes, "outline"), ...(icon.solid ? findingsIn(icon.solid, "solid") : [])];
}

function findingsIn(nodes: Drawing, drawing: ArrowFinding["drawing"]): ArrowFinding[] {
  const runs = runsOf(nodes);
  const found: Omit<ArrowFinding, "drawing">[] = [];
  const motionOf = (node: number) => nodes[node][2];
  const arrows = arrowsOf(nodes, runs);
  // A shaft with a head at both ends may travel either way.
  const headsPerRun = new Map<Run, number>();
  for (const a of arrows) for (const s of a.shafts) headsPerRun.set(s.run, (headsPerRun.get(s.run) ?? 0) + 1);

  for (const { head, shafts } of arrows) {
    const curved = shafts.some((s) => s.run.bent);
    const doubled = shafts.some((s) => (headsPerRun.get(s.run) ?? 0) > 1);
    const parts = new Set([...head.nodes, ...shafts.map((s) => s.run.node)]);
    for (const node of parts) {
      const m = motionOf(node);
      if (!m) continue;
      const t = travel(m);
      // A curved shaft travels along its bend, so only a straight arrow's shaft (and any head) must move the way the tip points.
      const bentPart = shafts.some((sh) => sh.run.node === node && sh.run.bent) && !head.nodes.includes(node);
      if (t && !bentPart && !doubled && dot(t, head.dir) < 0.3) {
        found.push({ kind: "move", node, detail: `${m.r} towards (${m.x ?? 0}, ${m.y ?? 0}), arrow points (${head.dir.map((v) => v.toFixed(2)).join(", ")})` });
      }
      const sense = turnSense(m);
      if (sense !== undefined && curved && !doubled) {
        const [ox, oy] = m.o ?? [12, 12];
        const want = Math.sign((head.tip[0] - ox) * head.dir[1] - (head.tip[1] - oy) * head.dir[0]);
        if (want && want !== sense) {
          found.push({ kind: "turn", node, detail: `${m.r} turns ${sense > 0 ? "clockwise" : "counter-clockwise"}, the arrow points ${want > 0 ? "clockwise" : "counter-clockwise"}` });
        }
      }
    }
    for (const shaft of shafts) {
      const node = shaft.run.node;
      const m = motionOf(node);
      // A shaft that grows (scales from its pivot) must grow out of its tail, so the pivot sits nearer the tail than the tip.
      if (m && (m.r === "grow" || m.r === "growX") && !doubled) {
        const tail = shaft.fromTip ? shaft.run.points[shaft.run.points.length - 1] : shaft.run.points[0];
        const pivot: Point = m.o ?? [12, 12];
        if (dist(pivot, tail) > dist(pivot, head.tip)) found.push({ kind: "grow", node, detail: `${m.r} from (${pivot.join(", ")}), nearer the head than the tail` });
      }
      if (m?.r === "drawOut" && !doubled) found.push({ kind: "draw", node, detail: `drawOut grows both ways, but only one end has a head → ${shaft.fromTip ? "drawBack" : "draw"}` });
      if (!m || !DRAWS.has(m.r) || m.r === "drawOut") continue;
      // The node draws its runs in path order: forward, the shaft must end at the tip and come before a head in the same path.
      const sameNodeHead = head.runs.find((r) => r.node === node);
      const headFirst = sameNodeHead ? sameNodeHead.index < shaft.run.index : undefined;
      const forwardOk = !shaft.fromTip && headFirst !== true;
      const backwardOk = shaft.fromTip && headFirst !== false;
      const want = forwardOk ? "draw" : backwardOk ? "drawBack" : undefined;
      if (want && m.r !== want) found.push({ kind: "draw", node, detail: `${m.r} → ${want} (the shaft ${shaft.fromTip ? "starts" : "ends"} at the head)` });
      // A head drawn on its own starts once the shaft has mostly arrived.
      for (const h of head.nodes) {
        const hm = motionOf(h);
        if (h !== node && hm && DRAWS.has(hm.r) && (hm.d ?? 0) < (m.d ?? 0) + 0.2 - 1e-9) {
          found.push({ kind: "head-early", node: h, detail: `head ${hm.r} at ${hm.d ?? 0}s, shaft ${m.r} at ${m.d ?? 0}s` });
        }
      }
    }
  }
  const seen = new Set<string>();
  return found
    .filter((f) => {
      const id = `${f.kind}:${f.node}`;
      if (seen.has(id)) return false;
      seen.add(id);
      return true;
    })
    .map((f) => ({ drawing, ...f }));
}

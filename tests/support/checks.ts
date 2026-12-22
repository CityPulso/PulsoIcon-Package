import type { IconData, IconNode, SolidNode } from "pulsoicon-core";

import { length, subpathsOf } from "pulsoicon-core";

/**
 * Finds the check marks in an icon and checks that they draw the way a hand writes them: from the end of the short
 * arm, down through the corner, up to the end of the long arm.
 *
 * A check is a corner at the bottom with a short straight arm going up to its left and a longer one going up to its
 * right, as one stroke or as two strokes meeting at the corner.
 */

type Point = readonly [number, number];

const DRAWS = new Set(["draw", "drawBack", "drawOut", "redraw"]);

const dist = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const straight = (points: readonly Point[]) => length(points) / (dist(points[0], points[points.length - 1]) || 1) < 1.06;

function isCheck(short: Point, corner: Point, long: Point): boolean {
  const ls = dist(short, corner);
  const ll = dist(long, corner);
  if (ls < 1 || ll / ls < 1.25) return false;
  if (!(short[0] < corner[0] && long[0] > corner[0] && short[1] < corner[1] && long[1] < corner[1])) return false;
  const cos = ((short[0] - corner[0]) * (long[0] - corner[0]) + (short[1] - corner[1]) * (long[1] - corner[1])) / (ls * ll);
  const angle = (Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI;
  return angle > 55 && angle < 125;
}

export interface CheckFinding {
  /** The outline drawing (`nodes`) or the solid one (`solid`). */
  drawing: "outline" | "solid";
  node: number;
  detail: string;
}

function findingsIn(nodes: readonly (IconNode | SolidNode)[], drawing: CheckFinding["drawing"]): CheckFinding[] {
  const findings: CheckFinding[] = [];
  const runs = nodes.flatMap(([tag, attrs, motion], node) =>
    attrs.stroke === "none" ? [] : subpathsOf(tag, attrs).map((s) => ({ node, points: s.points as Point[], closed: s.closed, recipe: motion?.r })),
  );
  for (const run of runs) {
    if (run.closed || run.points.length < 3 || !run.recipe || !DRAWS.has(run.recipe)) continue;
    const corner = run.points.reduce((best, p, k) => (p[1] > run.points[best][1] ? k : best), 0);
    if (corner === 0 || corner === run.points.length - 1) continue;
    if (!straight(run.points.slice(0, corner + 1)) || !straight(run.points.slice(corner))) continue;
    const first = run.points[0];
    const last = run.points[run.points.length - 1];
    const shortFirst = isCheck(first, run.points[corner], last);
    if (!shortFirst && !isCheck(last, run.points[corner], first)) continue;
    const wanted = shortFirst ? "draw" : "drawBack";
    if (run.recipe !== wanted) findings.push({ drawing, node: run.node, detail: `the check uses "${run.recipe}", so it starts at its long arm: use "${wanted}"` });
  }
  const strokes = runs.filter((r) => !r.closed && r.points.length === 2);
  for (const a of strokes) {
    for (const b of strokes) {
      if (a === b || !((a.recipe && DRAWS.has(a.recipe)) || (b.recipe && DRAWS.has(b.recipe)))) continue;
      const meets = a.points.some((corner, k) => b.points.some((other, j) => dist(corner, other) < 0.3 && isCheck(a.points[1 - k], corner, b.points[1 - j])));
      if (meets)
        findings.push({
          drawing,
          node: a.node,
          detail: `the check is two strokes (nodes ${a.node} and ${b.node}) that draw apart: make it one path from the short arm to the long arm`,
        });
    }
  }
  return findings;
}

/** Check-mark motion problems in the outline drawing and, when the icon has one, in its solid drawing. */
export function checkFindings(icon: IconData): CheckFinding[] {
  return [...findingsIn(icon.nodes, "outline"), ...(icon.solid ? findingsIn(icon.solid, "solid") : [])];
}

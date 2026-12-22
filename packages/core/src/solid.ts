import type { Box, Point, Subpath } from "./geometry.js";
import type { RecipeName } from "./recipes.js";
import type { IconData, IconNode, SolidNode } from "./types.js";

import { along, area, boxOf, distanceTo, insideOf, length, parsePath, pathPieces, subpathsOf } from "./geometry.js";

/** Stroke-drawing recipes have nothing to draw on a filled shape, so solid shapes pop in instead. */
export const SOLID_FALLBACK: Partial<Record<RecipeName, RecipeName>> = { draw: "pop", drawBack: "pop", drawOut: "pop", redraw: "pop" };

const DRAW_RECIPES = new Set<RecipeName>(["draw", "drawBack", "drawOut", "redraw"]);
const LINE_RECIPES = new Set<RecipeName>([...DRAW_RECIPES, "slide", "shoot"]);

/** The solid drawing of an icon: its designed `solid` list, or the one `autoSolid` derives from the outline. */
export const solidNodes = (data: IconData): readonly SolidNode[] =>
  data.solid ?? autoSolid(data.nodes, data.text ? "text" : data.key.startsWith("brand-") ? "wordmark" : undefined);

/**
 * SVG closes an open run when filling it, so some open runs fill like closed ones: a bell whose ends meet, a half sun
 * (an upright or level half arc becomes a half disc), a user's shoulders, and a van body whose open side is bridged by other strokes (its wheels).
 * Arches left open (a letter A, a U-turn arrow) and longer arcs (a spinner, which would become a pie slice) stay lines.
 */
function encloses({ points, closed, curved, bent }: Subpath, others: readonly (readonly Point[])[]): boolean {
  const enclosed = area(points);
  if (closed) return enclosed > 0.5;
  if (enclosed < 8) return false;
  const [x0, y0] = points[0];
  const [x1, y1] = points[points.length - 1];
  const gap = Math.hypot(x1 - x0, y1 - y0);
  if (gap <= 2) return true;
  if (curved) return Math.min(Math.abs(x1 - x0), Math.abs(y1 - y0)) < 0.5 && enclosed >= 0.3 * gap * gap && enclosed <= 0.5 * gap * gap;
  // Shoulders standing on the bottom edge (a user's body) are open only along the edge.
  if (bent && Math.abs(y1 - y0) < 0.5 && y0 >= 20.5 && gap >= 8) {
    const height = y0 - Math.min(...points.map(([, y]) => y));
    if (height > 3 && height < 0.8 * gap) return true;
  }
  if (gap > 0.45 * length(points)) return false;
  let bridged = 0;
  for (let k = 1; k < 10; k++) {
    const p: Point = [x1 + ((x0 - x1) * k) / 10, y1 + ((y0 - y1) * k) / 10];
    if (others.some((o) => distanceTo(p, o) <= 1.6)) bridged++;
  }
  return bridged >= 7;
}

const boxArea = (b: Box) => (b.x1 - b.x0) * (b.y1 - b.y0);

/**
 * A path drawn as a few runs with small gaps between them, which together go round once, is one outline that something
 * crosses (the slash of an "-off" icon breaks the shape it strikes through): its solid is the whole shape, so the runs
 * are joined across the gaps into one closed path.
 */
function rejoin(runs: readonly string[], slash: readonly Point[] | undefined): string[] | undefined {
  if (!slash || runs.length < 2 || runs.length > 4) return undefined;
  const lines = runs.map((d) => parsePath(d));
  if (lines.some((l) => l.length !== 1 || l[0].closed || l[0].points.length < 2)) return undefined;
  const points = lines.map((l) => l[0].points);
  const far = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  for (let k = 0; k < points.length; k++) {
    const end = points[k][points[k].length - 1];
    const next = points[(k + 1) % points.length][0];
    const gap = far(end, next);
    // Each gap is where the slash passes, and no run closes on itself.
    if (gap < 1.5 || gap > 4.6 || far(points[k][0], end) < 3 || distanceTo([(end[0] + next[0]) / 2, (end[1] + next[1]) / 2], slash) > 2.2) return undefined;
  }
  if (area(points.flat()) < 30) return undefined;
  return [
    `${runs[0]}${runs
      .slice(1)
      .map((d) => `L${d.slice(1)}`)
      .join("")}Z`,
  ];
}

/**
 * A frame with one corner left open for a badge (a picture with a plus at its bottom right): both ends stop on the
 * frame's sides, at right angles to each other. Its solid is the frame with that corner taken out as a square notch,
 * so the path is closed through the notch's inner corner instead of straight across (which would cut the badge in two).
 */
function notch(d: string): string | undefined {
  const runs = parsePath(d);
  if (runs.length !== 1 || runs[0].closed || runs[0].curved) return undefined;
  const { points } = runs[0];
  if (points.length < 4) return undefined;
  const [x0, y0] = points[0];
  const [x1, y1] = points[points.length - 1];
  if (Math.abs(x1 - x0) < 3 || Math.abs(y1 - y0) < 3) return undefined;
  const flat = (a: Point, b: Point) => Math.abs(a[1] - b[1]) < 0.05 && Math.abs(a[0] - b[0]) >= 1;
  const upright = (a: Point, b: Point) => Math.abs(a[0] - b[0]) < 0.05 && Math.abs(a[1] - b[1]) >= 1;
  const first: [Point, Point] = [points[0], points[1]];
  const last: [Point, Point] = [points[points.length - 2], points[points.length - 1]];
  // The inner corner lies on both end segments' cross lines: below / beside the end that runs flat, level with the other.
  const corner: Point | undefined = flat(...first) && upright(...last) ? [x0, y1] : upright(...first) && flat(...last) ? [x1, y0] : undefined;
  if (!corner) return undefined;
  const box = boxOf(runs);
  if (!box || area(points) < 40 || area([...points, corner]) < 0.55 * boxArea(box)) return undefined;
  // The ends must head for the missing corner, not away from it (an L or a step is no frame).
  const outer: Point = corner[0] === x0 ? [x1, y0] : [x0, y1];
  const towards = (from: Point, to: Point) => Math.hypot(outer[0] - to[0], outer[1] - to[1]) < Math.hypot(outer[0] - from[0], outer[1] - from[1]);
  if (!towards(points[1], points[0]) || !towards(points[points.length - 2], points[points.length - 1])) return undefined;
  return `${d}L${round(corner[0])} ${round(corner[1])}Z`;
}

const inside = (a: Box, b: Box) => a.x0 >= b.x0 - 0.01 && a.y0 >= b.y0 - 0.01 && a.x1 <= b.x1 + 0.01 && a.y1 <= b.y1 + 0.01;

/**
 * Without a designed solid drawing: shapes that enclose an area are filled, a filled shape lying inside a larger one
 * (a keyhole, a badge star) is cut out of it, and everything else is a line.
 * Each run of a path is its own shape, so overlapping runs merge. A `wordmark` (brand icon) also treats letters drawn as
 * circles or closed bowls as text; in `text` icons only shapes larger than a glyph (a badge around a letter) fill.
 */
export function autoSolid(nodes: readonly IconNode[], kind?: "text" | "wordmark"): SolidNode[] {
  const wordmark = kind === "wordmark";
  // The slash of an "-off" icon: one straight stroke right across the icon.
  const slash = nodes.map(([tag, attrs]) => subpathsOf(tag, attrs)).find((runs) => runs.length === 1 && runs[0].points.length === 2 && length(runs[0].points) >= 20)?.[0].points;
  const pieces = nodes.flatMap(([tag, attrs, m]) => {
    const runs = tag === "path" && !attrs.transform ? pathPieces(attrs.d ?? "") : [];
    const joined = rejoin(runs, slash);
    const split = joined ?? runs;
    const all: Readonly<Record<string, string>>[] = joined || split.length > 1 ? split.map((d) => ({ ...attrs, d })) : [attrs];
    return all.map((a) => {
      const notched = tag === "path" && !a.transform ? notch(a.d ?? "") : undefined;
      const own = notched ? { ...a, d: notched } : a;
      return { tag, attrs: own, m, subpaths: subpathsOf(tag, own) };
    });
  });
  // A shape left open where a badge sits (a bell, a clock or a cloud with a plus at its corner; a clipboard under its
  // clip) is that shape with a bite taken out: closed through the bite's inner corner when the opening is at a corner,
  // straight across when it is on one side.
  const lids = new Set<number>();
  // A body under a lid with a corner bitten off comes as two strokes hanging from the lid: its long side with the bottom,
  // and the short straight rest of the other side (a database with a badge). They close into one shape through the bite's inner corner.
  pieces.forEach((piece, i) => {
    if (piece.tag !== "path" || piece.attrs.transform || wordmark || piece.subpaths.length !== 1 || piece.subpaths[0].closed) return;
    const { points } = piece.subpaths[0];
    const own = boxOf(piece.subpaths);
    if (!own || boxArea(own) < 60 || points.length < 3) return;
    const on = (p: Point, o: Subpath) => distanceTo(p, [...o.points, o.points[0]]) < 0.6;
    // The lid is a round face: an ellipse, or a path that goes round once in arcs.
    const round_ = (other: (typeof pieces)[number]) =>
      other.tag === "ellipse" ||
      other.tag === "circle" ||
      (other.subpaths.length === 1 &&
        !!other.subpaths[0].curved &&
        Math.hypot(other.subpaths[0].points[0][0] - other.subpaths[0].points.at(-1)![0], other.subpaths[0].points[0][1] - other.subpaths[0].points.at(-1)![1]) < 0.1);
    const lid = pieces.findIndex((other, j) => j !== i && round_(other) && other.subpaths.some((o) => on(points[0], o) && !on(points[points.length - 1], o)));
    if (lid < 0) return;
    // The end standing on the lid first.
    const hung = (line: readonly Point[]): Point[] => (pieces[lid].subpaths.some((o) => on(line[0], o)) ? [line[0], line[1]] : [line[1], line[0]]);
    const end = points[points.length - 1];
    const side = pieces.find((other, j) => {
      if (j === i || j === lid || other.subpaths.length !== 1 || other.subpaths[0].closed || other.subpaths[0].points.length !== 2) return false;
      const [a, b] = hung(other.subpaths[0].points);
      return (
        pieces[lid].subpaths.some((o) => on(a, o) && !on(b, o)) &&
        Math.abs(b[0] - end[0]) >= 2 &&
        Math.abs(b[1] - end[1]) >= 2 &&
        Math.hypot(a[0] - points[0][0], a[1] - points[0][1]) > 6
      );
    });
    if (!side) return;
    const [near, far] = hung(side.subpaths[0].points);
    const d = `${piece.attrs.d}L${round(end[0])} ${round(far[1])}L${round(far[0])} ${round(far[1])}L${round(near[0])} ${round(near[1])}Z`;
    piece.attrs = { ...piece.attrs, d };
    piece.subpaths = subpathsOf(piece.tag, piece.attrs);
    lids.add(lid);
  });
  pieces.forEach((piece, i) => {
    if (piece.tag !== "path" || piece.attrs.transform || piece.subpaths.length !== 1 || piece.subpaths[0].closed) return;
    const { points } = piece.subpaths[0];
    const [x0, y0] = points[0];
    const [x1, y1] = points[points.length - 1];
    const gap = Math.hypot(x1 - x0, y1 - y0);
    const own = boxOf(piece.subpaths);
    const corner = Math.abs(x1 - x0) >= 3 && Math.abs(y1 - y0) >= 3;
    // A stroke that draws itself on, slides or shoots, or an arc that turns, is a line (an arrow, a spinner), whatever it encloses.
    const recipe = piece.m?.r;
    if (recipe && (LINE_RECIPES.has(recipe) || (piece.subpaths[0].curved && (recipe === "spin" || recipe === "turn")))) return;
    // Only a body: it covers most of its own box, and the opening is a small part of its outline.
    // In an icon with text, a part no larger than a glyph is a letter.
    if (own && kind === "text" && own.x1 - own.x0 <= 16.5 && own.y1 - own.y0 <= 16.5) return;
    if (!own || wordmark || gap <= 2 || gap > (corner ? 0.5 : 0.45) * length(points) || boxArea(own) < 60 || area(points) < (corner ? 0.4 : 0.55) * boxArea(own)) return;
    const middle: Point = [(x0 + x1) / 2, (y0 + y1) / 2];
    const outer = (
      [
        [x0, y1],
        [x1, y0],
      ] as Point[]
    ).filter((c) => !insideOf(c, points));
    const badge = pieces.findIndex((other, j) => {
      const box = j === i ? undefined : boxOf(other.subpaths);
      if (!box || boxArea(box) >= 0.5 * boxArea(own)) return false;
      const centre: Point = [(box.x0 + box.x1) / 2, (box.y0 + box.y1) / 2];
      // At a corner the badge may sit further out, towards the corner that was taken away.
      const reach = Math.min(Math.hypot(centre[0] - middle[0], centre[1] - middle[1]), ...(corner ? outer.map((c) => Math.hypot(centre[0] - c[0], centre[1] - c[1]) - 1) : []));
      const chord = [points[0], points[points.length - 1]];
      if (reach > gap / 2 + 2.5 || (corner && insideOf(centre, points) && distanceTo(centre, chord) > 1.5)) return false;
      // A badge stands clear of the shape; a stroke that touches one of its ends continues it (an arrowhead).
      return other.subpaths.every((o) => distanceTo(points[0], o.points) > 0.9 && distanceTo(points[points.length - 1], o.points) > 0.9);
    });
    // Or the open side is shut by one other part that both ends stand on (a box under its lid, a cylinder under its top).
    const lid = corner
      ? -1
      : pieces.findIndex((other, j) => {
          const box = j === i ? undefined : boxOf(other.subpaths);
          // The lid is the smaller part: an arch standing on a bigger body (a lock's shackle) is a handle, not a body.
          if (!box || boxArea(box) > boxArea(own)) return false;
          return other.subpaths.some((o) => {
            const ring = o.closed ? [...o.points, o.points[0]] : o.points;
            return ring.length > 2 && distanceTo(points[0], ring) < 0.6 && distanceTo(points[points.length - 1], ring) < 0.6;
          });
        });
    // An opening on one side is a bite only when it is small; a wide one is an arc or a letter with something in front of it.
    // An end standing on a closed part makes a stem, not a body (two notes under their beam); a wide opening on one side counts only for a full body with free ends (a cloud over a check).
    const free = pieces.every((other, j) => j === i || other.subpaths.every((o) => distanceTo(points[0], o.points) > 0.9 && distanceTo(points[points.length - 1], o.points) > 0.9));
    const headed = pieces.some(
      (other, j) =>
        j !== i &&
        other.subpaths.some(
          (o) => o.closed && (distanceTo(points[0], [...o.points, o.points[0]]) < 0.9 || distanceTo(points[points.length - 1], [...o.points, o.points[0]]) < 0.9),
        ),
    );
    if (lid < 0 && (badge < 0 || headed || (!corner && gap > 0.3 * length(points) && (!free || area(points) < 0.7 * boxArea(own))))) return;
    const inner = corner
      ? (
          [
            [x0, y1],
            [x1, y0],
          ] as Point[]
        ).find((c) => insideOf(c, points) && distanceTo(c, [points[0], points[points.length - 1]]) > 1)
      : undefined;
    // When that corner falls on the shape's own outline, the opening runs along two sides (a building without its ground
    // line and lower right wall): the bite is then cut around the badge itself, and the rest of both sides is restored.
    const around = (): string | undefined => {
      if (!corner) return undefined;
      const inner = (
        [
          [x0, y1],
          [x1, y0],
        ] as Point[]
      ).find((c) => distanceTo(c, points) <= 1);
      if (!inner) return undefined;
      const far: Point = inner[0] === x0 ? [x1, y0] : [x0, y1];
      let box: Box | undefined;
      pieces.forEach((other, j) => {
        const b = j === i ? undefined : boxOf(other.subpaths);
        if (!b || boxArea(b) >= 0.5 * boxArea(own)) return;
        const c: Point = [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2];
        if (Math.abs(c[0] - far[0]) > Math.abs(x1 - x0) / 2 + 1 || Math.abs(c[1] - far[1]) > Math.abs(y1 - y0) / 2 + 1 || insideOf(c, points)) return;
        box = box ? { x0: Math.min(box.x0, b.x0), y0: Math.min(box.y0, b.y0), x1: Math.max(box.x1, b.x1), y1: Math.max(box.y1, b.y1) } : b;
      });
      if (!box) return undefined;
      const nx = inner[0] < far[0] ? box.x0 - 3 : box.x1 + 3;
      const ny = inner[1] < far[1] ? box.y0 - 3 : box.y1 + 3;
      const between = (v: number, a: number, b: number) => v > Math.min(a, b) + 0.5 && v < Math.max(a, b) - 0.5;
      if (!between(nx, x0, x1) || !between(ny, y0, y1)) return undefined;
      // From the end, along its own side as far as the badge, round the badge, then along the other side to the start.
      return far[0] === x1
        ? `L${round(x1)} ${round(ny)}L${round(nx)} ${round(ny)}L${round(nx)} ${round(y0)}`
        : `L${round(nx)} ${round(y1)}L${round(nx)} ${round(ny)}L${round(x0)} ${round(ny)}`;
    };
    const d = `${piece.attrs.d}${around() ?? (inner ? `L${round(inner[0])} ${round(inner[1])}` : "")}Z`;
    piece.attrs = { ...piece.attrs, d };
    piece.subpaths = subpathsOf(piece.tag, piece.attrs);
    // A lid as wide as the body or narrower needs its edge cut out, or the two merge; a wider one shows by its overhang.
    // The same goes for a closed shape standing in an opening on one side (the triangle under an AirPlay screen).
    // A thin lid (a clip, a cap) would be eaten by the cut, so it simply joins the body.
    const shut = lid >= 0 ? lid : corner ? -1 : badge;
    const cover = shut >= 0 && pieces[shut].subpaths.some((o) => o.closed) ? boxOf(pieces[shut].subpaths) : undefined;
    const thick = !!cover && Math.min(cover.x1 - cover.x0, cover.y1 - cover.y0) > 5;
    if (cover && thick && cover.x1 - cover.x0 < own.x1 - own.x0 + 1.5 && cover.y1 - cover.y0 < own.y1 - own.y0 + 1.5) lids.add(shut);
  });
  const shapes = pieces.map(({ attrs, subpaths }, i) => {
    const others = pieces.flatMap((p, j) => (j === i ? [] : p.subpaths.map((s) => s.points)));
    // A wide open arc that draws itself on is a line, whatever it encloses (the half circle an arrow leaves or lands on).
    // An arch standing with both feet on one bigger closed part is a handle (a lock's shackle, the grip of a bag).
    const own = boxOf(subpaths);
    const handle =
      subpaths.length === 1 &&
      !subpaths[0].closed &&
      !!own &&
      pieces.some((other, j) => {
        const box = j === i ? undefined : boxOf(other.subpaths);
        if (!box || boxArea(box) <= boxArea(own)) return false;
        const [first, last] = [subpaths[0].points[0], subpaths[0].points[subpaths[0].points.length - 1]];
        return other.subpaths.some((o) => o.closed && distanceTo(first, [...o.points, o.points[0]]) < 0.6 && distanceTo(last, [...o.points, o.points[0]]) < 0.6);
      });
    const wide = (s: Subpath) => Math.hypot(s.points[s.points.length - 1][0] - s.points[0][0], s.points[s.points.length - 1][1] - s.points[0][1]) > 0.45 * length(s.points);
    const line = !!pieces[i].m && DRAW_RECIPES.has(pieces[i].m!.r) && subpaths.every((s) => !s.closed && s.curved && wide(s));
    return { filled: !line && !handle && subpaths.some((s) => encloses(s, others)), box: attrs.transform ? undefined : boxOf(subpaths) };
  });
  // A row of open strokes of one height, each narrower than tall, is lettering ("BMP"): filling would close the letters' counters.
  const glyph = (i: number) => {
    const { box } = shapes[i];
    const open = pieces[i].subpaths.every((s) => !s.closed);
    return !!box && open && box.y1 - box.y0 >= 5 && box.x1 - box.x0 <= 0.8 * (box.y1 - box.y0);
  };
  const lettering = shapes.map(
    ({ box }, i) => glyph(i) && shapes.some(({ box: b }, j) => j !== i && glyph(j) && !!box && !!b && Math.abs(b.y0 - box.y0) < 0.6 && Math.abs(b.y1 - box.y1) < 0.6),
  );
  // In wordmarks (and icons already showing text) letters may also be circles or closed bowls ("ag", "BSD"):
  // any glyph-sized pieces standing side by side without overlapping are a line of text.
  if (wordmark || lettering.some(Boolean)) {
    const letter = (b: Box | undefined) => !!b && b.y1 - b.y0 >= 3 && b.y1 - b.y0 <= 12 && b.x1 - b.x0 <= 1.3 * (b.y1 - b.y0) + 1;
    shapes.forEach(({ box }, i) => {
      const row = shapes.some(({ box: b }, j) => {
        if (j === i || !letter(box) || !letter(b) || !box || !b) return false;
        const shared = Math.min(box.y1, b.y1) - Math.max(box.y0, b.y0);
        const overlapX = Math.min(box.x1, b.x1) - Math.max(box.x0, b.x0);
        const apart = Math.max(box.x0, b.x0) - Math.min(box.x1, b.x1);
        return shared >= 0.5 * Math.min(box.y1 - box.y0, b.y1 - b.y0) && apart <= 5 && overlapX < 0.2 * Math.min(box.x1 - box.x0, b.x1 - b.x0);
      });
      if (row) lettering[i] = true;
    });
  }
  if (kind === "text") {
    // A closed shape holding another part (a box around a digit) is a container, and a small round one is a dot or a node: neither is a letter.
    const holds = (i: number) =>
      pieces[i].subpaths.some((s) => s.closed) &&
      shapes.some(({ box }, j) => {
        const own = shapes[i].box;
        // Wholly inside: a stroke crossing the shape's own outline (the tail of a Q) belongs to the letter.
        return j !== i && !!box && !!own && inside(box, own) && pieces[i].subpaths.some((s) => pieces[j].subpaths.every((o) => o.points.every((q) => insideOf(q, s.points))));
      });
    const dot = (box: Box, i: number) => box.x1 - box.x0 <= 2.5 && Math.abs(box.x1 - box.x0 - (box.y1 - box.y0)) < 0.3 && area(pieces[i].subpaths[0].points) > 0.7 * boxArea(box);
    shapes.forEach(({ box }, i) => {
      if (box && box.y1 - box.y0 <= 16.5 && box.x1 - box.x0 <= 16.5 && !holds(i) && !dot(box, i)) lettering[i] = true;
    });
  }
  lettering.forEach((l, i) => l && (shapes[i].filled = false));
  // Rings crossing around one centre (atom orbits) would fill into a blob, so they stay strokes.
  const centre = (b: Box) => [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2];
  const crossing = shapes.map(
    ({ filled, box }, i) =>
      filled &&
      box &&
      shapes.some(({ filled: f, box: b }, j) => {
        if (j === i || !f || !b) return false;
        const [x0, y0] = centre(box);
        const [x1, y1] = centre(b);
        if (Math.hypot(x1 - x0, y1 - y0) >= 1 || boxArea(b) > 2 * boxArea(box) || boxArea(box) > 2 * boxArea(b)) return false;
        // Same centre and size: crossing unless one shape is the other's outline (a ring inside a disc).
        const a = area(pieces[i].subpaths[0].points);
        const other = area(pieces[j].subpaths[0].points);
        return (
          Math.min(a, other) > 0.6 * Math.max(a, other) &&
          !pieces[i].subpaths.every((s) => along(s.points).every((p) => pieces[j].subpaths.some((t) => insideOf(p, t.points) || distanceTo(p, t.points) < 0.5)))
        );
      }),
  );
  crossing.forEach((c, i) => c && (shapes[i].filled = false));
  const nested = shapes.map(
    ({ filled, box }, i) =>
      filled &&
      shapes.some(
        (other, j) =>
          j !== i &&
          other.filled &&
          box &&
          other.box &&
          inside(box, other.box) &&
          boxArea(other.box) > boxArea(box) &&
          pieces[j].subpaths.some((s) => insideOf([(box.x0 + box.x1) / 2, (box.y0 + box.y1) / 2], s.points)),
      ),
  );
  const areas = pieces.flatMap((p, i) => (shapes[i].filled && !nested[i] ? p.subpaths.map((s) => [...s.points, s.points[0]]) : []));
  // A line running through a filled area is a detail cut out of it; one along its edge or outside is simply drawn.
  const crosses = (subpaths: readonly Subpath[]) => subpaths.some((s) => along(s.points).some((p) => areas.some((ring) => insideOf(p, ring) && distanceTo(p, ring) > 1.2)));
  return pieces.flatMap(({ tag, attrs, m, subpaths }, i): SolidNode[] => {
    if (!shapes[i].filled) return [crosses(subpaths) ? [tag, attrs, m, "line"] : [tag, { ...attrs, fill: "none" }, m, "fill"]];
    if (nested[i]) return [[tag, attrs, m, "cut"]];
    // A filled lid keeps its edge: without it the lid and the body it shuts would merge into one lump.
    if (lids.has(i))
      return [
        [tag, attrs, m, "fill"],
        [tag, attrs, m, "cut"],
      ];
    const gap = wheelGap(subpaths, i);
    return gap
      ? [
          [tag, attrs, m, "fill"],
          ["circle", gap, m, "cut"],
        ]
      : [[tag, attrs, m, "fill"]];
  });

  /**
   * A round part overlapping another fill (a wheel on a body, the front one of two overlapping circles) is set apart
   * from it by a ring cut around it, instead of merging into one blob.
   */
  function wheelGap(subpaths: readonly Subpath[], i: number): Record<string, string> | undefined {
    const box = shapes[i].box;
    if (!box || subpaths.length !== 1) return undefined;
    const r = (box.x1 - box.x0) / 2;
    const enclosed = area(subpaths[0].points);
    if (Math.abs(box.y1 - box.y0 - 2 * r) > 0.3 || enclosed < 0.9 * Math.PI * r * r || enclosed > 1.1 * Math.PI * r * r) return undefined;
    const centre: Point = [(box.x0 + box.x1) / 2, (box.y0 + box.y1) / 2];
    const behind = (j: number, other: Box) => boxArea(other) > boxArea(box) || (j < i && boxArea(other) >= 0.5 * boxArea(box));
    const touches = shapes.some(
      (other, j) =>
        j !== i &&
        other.filled &&
        !nested[j] &&
        other.box &&
        behind(j, other.box) &&
        pieces[j].subpaths.some((s) => insideOf(centre, s.points) || distanceTo(centre, [...s.points, s.points[0]]) < r + 1),
    );
    return touches ? { cx: `${round(centre[0])}`, cy: `${round(centre[1])}`, r: `${round(r + 2)}` } : undefined;
  }
}

const round = (v: number) => Number(v.toFixed(3));

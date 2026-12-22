import { icon } from "../icon.js";

export const FunnelX = icon("FunnelX", "funnel-x", {
  nodes: [
    [
      "path",
      { d: "M12.531 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14v6a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341l.427-.473" },
      { r: "jelly", a: 0.08, o: [9, 3] },
    ],
    ["path", { d: "m16.5 3.5 5 5" }, { r: "draw", d: 0.1, o: [19, 6] }],
    ["path", { d: "m21.5 3.5-5 5" }, { r: "draw", d: 0.2, o: [19, 6] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M13.38 3.38L13.38 9.5L13.75 10.63L14.5 11.25L13.5 12.25L13 13.25L13 21L11 20L11 13.25L10.5 12.25L3 4L12.75 4Z" }, { r: "jelly", a: 0.08, o: [9, 3] }],
    [
      "path",
      { d: "M12.531 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14v6a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341l.427-.473", fill: "none" },
      { r: "jelly", a: 0.08, o: [9, 3] },
    ],
    ["path", { d: "m16.5 3.5 5 5", fill: "none" }, { r: "draw", d: 0.1, o: [19, 6] }],
    ["path", { d: "m21.5 3.5-5 5", fill: "none" }, { r: "draw", d: 0.2, o: [19, 6] }],
  ],
});

import { icon } from "../icon.js";

export const FunnelPlus = icon("FunnelPlus", "funnel-plus", {
  nodes: [
    [
      "path",
      { d: "M13.354 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14v6a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341l1.218-1.348" },
      { r: "jelly", a: 0.08, o: [9, 3] },
    ],
    ["path", { d: "M16 6h6" }, { r: "spin", d: 0.1, a: 90, o: [19, 6] }],
    ["path", { d: "M19 3v6" }, { r: "spin", d: 0.1, a: 90, o: [19, 6] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M3 4L12.88 4L12.88 10L13.25 11.13L14 11.75L13.5 12.25L13 13.25L13 21L11 20L11 13.25L10.5 12.25Z" }, { r: "jelly", a: 0.08, o: [9, 3] }],
    [
      "path",
      { d: "M13.354 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14v6a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341l1.218-1.348", fill: "none" },
      { r: "jelly", a: 0.08, o: [9, 3] },
    ],
    ["path", { d: "M16 6h6", fill: "none" }, { r: "spin", d: 0.1, a: 90, o: [19, 6] }],
    ["path", { d: "M19 3v6", fill: "none" }, { r: "spin", d: 0.1, a: 90, o: [19, 6] }],
  ],
});

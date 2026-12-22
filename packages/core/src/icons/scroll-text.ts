import { icon } from "../icon.js";

export const ScrollText = icon("ScrollText", "scroll-text", {
  nodes: [
    ["path", { d: "M15 12h-5" }, { r: "growX", d: 0.18, o: [10, 12] }],
    ["path", { d: "M15 8h-5" }, { r: "growX", d: 0.1, o: [10, 8] }],
    ["path", { d: "M19 17V5a2 2 0 0 0-2-2H4" }, { r: "jelly", a: 0.06, o: [12, 12] }],
    ["path", { d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" }, { r: "jelly", a: 0.06, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M6.88 4L17.13 4L17.5 4.13L17.88 4.5L18 4.88L18 16L10.5 16L9.75 16.38L9.38 16.75L9 17.5L9 19L8.75 19.63L8 20L7.25 19.63L7 19L7 4.5L6.88 4.38Z" },
      { r: "jelly", a: 0.06, o: [12, 12] },
    ],
    ["path", { d: "M11 18L21 18L21 19.13L20.88 19.5L20.5 19.88L20.13 20L10.88 20L10.88 19.63L11 19.5Z" }, { r: "jelly", a: 0.06, o: [12, 12] }],
    ["path", { d: "M15 12h-5" }, { r: "growX", d: 0.18, o: [10, 12] }, "cut"],
    ["path", { d: "M15 8h-5" }, { r: "growX", d: 0.1, o: [10, 8] }, "cut"],
    ["path", { d: "M19 17V5a2 2 0 0 0-2-2H4", fill: "none" }, { r: "jelly", a: 0.06, o: [12, 12] }],
    [
      "path",
      { d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3", fill: "none" },
      { r: "jelly", a: 0.06, o: [12, 12] },
    ],
    ["path", { d: "M19 17L11 17L10.62 17.08L10.29 17.29L10.08 17.62L10 18L10 19L9.85 19.77L9.41 20.41L9.25 20.52" }, { r: "jelly", a: 0.06, o: [12, 12] }, "cut"],
  ],
});

import { icon } from "../icon.js";

export const Grid2x2Sparkle = icon("Grid2x2Sparkle", "grid-2x2-sparkle", {
  nodes: [
    ["path", { d: "M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M18 21.5a3.5 3.5 0 0 1 3.5-3.5a3.5 3.5 0 0 1-3.5-3.5a3.5 3.5 0 0 1-3.5 3.5a3.5 3.5 0 0 1 3.5 3.5" }, { r: "twinkle", d: 0.15, o: [18, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4.88 4L11 4L11 11L4 11L4 4.88L4.13 4.5L4.5 4.13Z" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M13 4L19.13 4L19.5 4.13L19.88 4.5L20 4.88L20 11L13 11Z" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M4 13L11 13L11 20L4.88 20L4.5 19.88L4.13 19.5L4 19.13Z" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3", fill: "none" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M12 3.5L12 11.75" }, { r: "press", a: 0.04, o: [12, 12] }, "cut"],
    ["path", { d: "M11.75 12L3.5 12" }, { r: "press", a: 0.04, o: [12, 12] }, "cut"],
    ["path", { d: "M18 21.5a3.5 3.5 0 0 1 3.5-3.5a3.5 3.5 0 0 1-3.5-3.5a3.5 3.5 0 0 1-3.5 3.5a3.5 3.5 0 0 1 3.5 3.5", fill: "none" }, { r: "twinkle", d: 0.15, o: [18, 18] }],
  ],
});

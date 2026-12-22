import { icon } from "../icon.js";

// Adapted from Tabler Icons "photo-compare" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const PhotoCompare = icon("PhotoCompare", "photo-compare", {
  nodes: [
    ["path", { d: "M15 8h.01" }, { r: "pop", d: 0.1, o: [15, 8] }],
    ["path", { d: "M11 3h-5a3 3 0 0 0 -3 3v12a3 3 0 0 0 3 3h5" }],
    ["path", { d: "M15 3h3a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-3" }],
    ["path", { d: "M3 16l5 -5c.928 -.893 2.072 -.893 3 0" }],
    ["path", { d: "M15 13c.928 -.893 2.072 -.893 3 0l3 3" }],
    ["path", { d: "M11 2v20" }, { r: "slide", x: 1, a: 2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5.63 4L10 4L10 9.38L8.63 9.38L7.75 9.88L4 13.63L4 5.63L4.5 4.63Z" }],
    ["path", { d: "M9.25 11.38L10 11.5L10 20L5.63 20L5.25 19.75L5 19.75L4.5 19.38L4 18.38L4 16.38L8.75 11.63Z" }],
    ["path", { d: "M15 8h.01", fill: "none" }, { r: "pop", d: 0.1, o: [15, 8] }],
    ["path", { d: "M11 3h-5a3 3 0 0 0 -3 3v12a3 3 0 0 0 3 3h5", fill: "none" }],
    ["path", { d: "M15 3h3a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-3", fill: "none" }],
    ["path", { d: "M3 16l5 -5c.928 -.893 2.072 -.893 3 0", fill: "none" }],
    ["path", { d: "M3.52 15.48L8.36 10.71L8.73 10.5L9.5 10.33L9.89 10.37L10.46 10.6" }, undefined, "cut"],
    ["path", { d: "M15 13c.928 -.893 2.072 -.893 3 0l3 3", fill: "none" }],
    ["path", { d: "M11 2v20", fill: "none" }, { r: "slide", x: 1, a: 2 }],
  ],
});

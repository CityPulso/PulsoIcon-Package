import { icon } from "../icon.js";

export const Headset = icon("Headset", "headset", {
  nodes: [
    [
      "path",
      { d: "M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" },
      { r: "swing", a: 6, o: [12, 10] },
    ],
    ["path", { d: "M21 16v2a4 4 0 0 1-4 4h-5" }, { r: "redraw", d: 0.1, o: [16.5, 19] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 12L6.13 12L6.5 12.13L6.88 12.5L7 12.88L7 16.13L6.88 16.5L6.5 16.88L6.13 17L4.88 17L4.5 16.88L4.13 16.5L4 16.13Z" }, { r: "swing", a: 6, o: [12, 10] }],
    [
      "path",
      { d: "M17.88 12L20 12L20 16.13L19.88 16.5L19.5 16.88L19.13 17L17.88 17L17.5 16.88L17.13 16.5L17 16.13L17 12.88L17.13 12.5L17.5 12.13Z" },
      { r: "swing", a: 6, o: [12, 10] },
    ],
    [
      "path",
      { d: "M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z", fill: "none" },
      { r: "swing", a: 6, o: [12, 10] },
    ],
    ["path", { d: "M20.41 17.41L20.11 17.66" }, { r: "swing", a: 6, o: [12, 10] }, "cut"],
    ["path", { d: "M21 16v2a4 4 0 0 1-4 4h-5", fill: "none" }, { r: "redraw", d: 0.1, o: [16.5, 19] }],
  ],
});

import { icon } from "../icon.js";

// Adapted from Tabler Icons "presentation-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const PresentationOff = icon("PresentationOff", "presentation-off", {
  nodes: [
    ["path", { d: "M3 4h1m4 0h13" }],
    ["path", { d: "M4 4v10a2 2 0 0 0 2 2h10m3.42 -.592c.359 -.362 .58 -.859 .58 -1.408v-10" }, { r: "pulse", a: 0.04, o: [12, 10] }],
    ["path", { d: "M12 16v4" }],
    ["path", { d: "M9 20h6" }],
    ["path", { d: "M8 12l2 -2m4 0l2 -2" }, { r: "draw", d: 0.25, o: [12, 12] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5 6.38L8.63 10L7.13 11.5L7 11.75L7.13 12.5L7.75 13L8.25 13L10 11.38L13.63 15L5.88 15L5.5 14.88L5.13 14.5L5 14.13Z" }, { r: "pulse", a: 0.04, o: [12, 10] }],
    ["path", { d: "M3 4h1m4 0h13", fill: "none" }],
    ["path", { d: "M4 4v10a2 2 0 0 0 2 2h10m3.42 -.592c.359 -.362 .58 -.859 .58 -1.408v-10", fill: "none" }, { r: "pulse", a: 0.04, o: [12, 10] }],
    ["path", { d: "M12 16v4" }, undefined, "line"],
    ["path", { d: "M9 20h6", fill: "none" }],
    ["path", { d: "M8 12l2 -2m4 0l2 -2" }, { r: "draw", d: 0.25, o: [12, 12] }, "line"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
});

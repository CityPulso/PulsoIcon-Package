import { icon } from "../icon.js";

// Adapted from Tabler Icons "directions-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const DirectionsOff = icon("DirectionsOff", "directions-off", {
  nodes: [
    ["path", { d: "M12 21v-4" }],
    ["path", { d: "M12 13v-1" }],
    ["path", { d: "M12 5v-2" }],
    ["path", { d: "M10 21h4" }],
    ["path", { d: "M8 8v1h1m4 0h6l2 -2l-2 -2h-10" }, { r: "slide", x: 1, a: 1.5, o: [14, 7] }],
    ["path", { d: "M14 14v3h-8l-2 -2l2 -2h7" }, { r: "slide", d: 0.1, x: -1, a: 1.5, o: [9, 15] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6.38 14L12.63 14L13 14.38L13 16L6.38 16L5.38 15Z" }, { r: "slide", d: 0.1, x: -1, a: 1.5, o: [9, 15] }],
    ["path", { d: "M12 21v-4" }, undefined, "line"],
    ["path", { d: "M12 13v-1" }, undefined, "line"],
    ["path", { d: "M12 5v-2", fill: "none" }],
    ["path", { d: "M10 21h4", fill: "none" }],
    ["path", { d: "M8 8v1h1m4 0h6l2 -2l-2 -2h-10", fill: "none" }, { r: "slide", x: 1, a: 1.5, o: [14, 7] }],
    ["path", { d: "M14 14v3h-8l-2 -2l2 -2h7", fill: "none" }, { r: "slide", d: 0.1, x: -1, a: 1.5, o: [9, 15] }],
    ["path", { d: "M14 14.75L14 15.75" }, { r: "slide", d: 0.1, x: -1, a: 1.5, o: [9, 15] }, "cut"],
    ["path", { d: "M11.25 13L12.25 13" }, { r: "slide", d: 0.1, x: -1, a: 1.5, o: [9, 15] }, "cut"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
});

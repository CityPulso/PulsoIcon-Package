import { icon } from "../icon.js";

// Adapted from Tabler Icons "text-orientation" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const TextOrientation = icon("TextOrientation", "text-orientation", {
  nodes: [
    ["path", { d: "M9 15l-5 -5c-1.367 -1.367 -1.367 -3.633 0 -5s3.633 -1.367 5 0l5 5" }, { r: "tilt", a: 8, o: [9, 9] }],
    ["path", { d: "M5.5 11.5l5 -5" }, { r: "tilt", a: 8, o: [9, 9] }],
    ["path", { d: "M21 12l-9 9" }, { r: "slide", x: 1, y: -1, a: 1.5 }],
    ["path", { d: "M21 12v4" }, { r: "slide", x: 1, y: -1, a: 1.5 }],
    ["path", { d: "M21 12h-4" }, { r: "slide", x: 1, y: -1, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6.13 5L7.38 5.13L8.25 5.63L9.13 6.5L5.5 10.13L4.38 8.88L4 7.88L4 7.13L4.13 7L4.13 6.63L4.63 5.75L5.13 5.38Z" }, { r: "tilt", a: 8, o: [9, 9] }],
    ["path", { d: "M9 15l-5 -5c-1.367 -1.367 -1.367 -3.633 0 -5s3.633 -1.367 5 0l5 5", fill: "none" }, { r: "tilt", a: 8, o: [9, 9] }],
    ["path", { d: "M5.5 11.5l5 -5", fill: "none" }, { r: "tilt", a: 8, o: [9, 9] }],
    ["path", { d: "M21 12l-9 9", fill: "none" }, { r: "slide", x: 1, y: -1, a: 1.5 }],
    ["path", { d: "M21 12v4", fill: "none" }, { r: "slide", x: 1, y: -1, a: 1.5 }],
    ["path", { d: "M21 12h-4", fill: "none" }, { r: "slide", x: 1, y: -1, a: 1.5 }],
  ],
});

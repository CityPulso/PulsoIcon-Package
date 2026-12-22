import { icon } from "../icon.js";

// Adapted from Tabler Icons "camper" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Camper = icon("Camper", "camper", {
  nodes: [
    ["path", { d: "M5 18a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }, { r: "spin", o: [7, 18] }],
    ["path", { d: "M15 18a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }, { r: "spin", o: [17, 18] }],
    ["path", { d: "M5 18h-1a1 1 0 0 1 -1 -1v-11a2 2 0 0 1 2 -2h12a4 4 0 0 1 4 4h-18" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M9 18h6" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M19 18h1a1 1 0 0 0 1 -1v-4l-3 -5" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M21 13h-7" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M14 8v10" }, { r: "slide", x: 1, a: 1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4.88 5L17.25 5L17.38 5.13L18.25 5.25L19 5.75L19.75 6.75L19.75 7L4 7L4 5.88L4.13 5.5L4.5 5.13Z" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M4 9L13 9L13 17L9.88 17L9.38 16.13L8.88 15.63L8 15.13L7.63 15.13L7.5 15L6.5 15L5.5 15.38L4.63 16.13L4.25 16.88L4 17Z" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M15 9L17.5 9L17.75 9.63L19.25 12L15 12Z" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M15 14L20 14L20 17L19.75 16.88L19.38 16.13L18.88 15.63L18 15.13L16.5 15L16.38 15.13L16 15.13L15 15.75Z" }, { r: "spin", o: [17, 18] }],
    ["path", { d: "M5 18a2 2 0 1 0 4 0a2 2 0 0 0 -4 0", fill: "none" }, { r: "spin", o: [7, 18] }],
    ["path", { d: "M15 18a2 2 0 1 0 4 0a2 2 0 0 0 -4 0", fill: "none" }, { r: "spin", o: [17, 18] }],
    ["path", { d: "M5 18h-1a1 1 0 0 1 -1 -1v-11a2 2 0 0 1 2 -2h12a4 4 0 0 1 4 4h-18", fill: "none" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M19 8L3.5 8" }, { r: "slide", x: 1, a: 1 }, "cut"],
    ["path", { d: "M9 18h6", fill: "none" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M19 18h1a1 1 0 0 0 1 -1v-4l-3 -5", fill: "none" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M18.5 8.83L18 8" }, { r: "slide", x: 1, a: 1 }, "cut"],
    ["path", { d: "M21 13h-7" }, { r: "slide", x: 1, a: 1 }, "line"],
    ["path", { d: "M14 8v10" }, { r: "slide", x: 1, a: 1 }, "cut"],
  ],
});

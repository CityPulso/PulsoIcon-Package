import { icon } from "../icon.js";

// Adapted from Tabler Icons "bulldozer" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Bulldozer = icon("Bulldozer", "bulldozer", {
  nodes: [
    ["path", { d: "M2 17a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M12 17a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M19 13v4a2 2 0 0 0 2 2h1" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M14 19h-10" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M4 15h10" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M9 11v-5h2a3 3 0 0 1 3 3v6" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M5 15v-3a1 1 0 0 1 1 -1h8" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M19 17h-3" }, { r: "slide", x: 1, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M10 7L11.38 7L12.38 7.5L13 8.63L13 10L10 10Z" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M6 12L13 12L13 14L6 14Z" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M4 16L4.63 16.25L5 17L4.75 17.63L4 18L3.38 17.75L3 17L3.25 16.38Z" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M6.88 16L11.13 16L11.13 16.38L11 16.5L11.13 18L6.88 18L6.88 17.63L7 17.5Z" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M14 16L14.63 16.25L15 17L14.75 17.63L14 18L13.38 17.75L13 17L13.25 16.38Z" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M2 17a2 2 0 1 0 4 0a2 2 0 0 0 -4 0", fill: "none" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M5.25 18.52L5.41 18.41L5.85 17.77L6 17L5.85 16.23L5.74 16.07L5.41 15.59L4.77 15.15" }, { r: "slide", x: 1, a: 1.5 }, "cut"],
    ["path", { d: "M12 17a2 2 0 1 0 4 0a2 2 0 0 0 -4 0", fill: "none" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M12 17L12.15 17.77L12.59 18.41L12.75 18.52" }, { r: "slide", x: 1, a: 1.5 }, "cut"],
    ["path", { d: "M13.81 15.04L13.23 15.15L12.59 15.59L12.15 16.23L12 17" }, { r: "slide", x: 1, a: 1.5 }, "cut"],
    ["path", { d: "M19 13v4a2 2 0 0 0 2 2h1", fill: "none" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M14 19h-10", fill: "none" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M4 15h10", fill: "none" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M5 15L13.75 15" }, { r: "slide", x: 1, a: 1.5 }, "cut"],
    ["path", { d: "M9 11v-5h2a3 3 0 0 1 3 3v6", fill: "none" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M5 15v-3a1 1 0 0 1 1 -1h8", fill: "none" }, { r: "slide", x: 1, a: 1.5 }],
    ["path", { d: "M9 11L13.5 11" }, { r: "slide", x: 1, a: 1.5 }, "cut"],
    ["path", { d: "M19 17h-3", fill: "none" }, { r: "slide", x: 1, a: 1.5 }],
  ],
});

import { icon } from "../icon.js";

// Adapted from Tabler Icons "tir" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Tir = icon("Tir", "tir", {
  nodes: [
    ["path", { d: "M3 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "spin", o: [5, 17] }],
    ["path", { d: "M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "spin", o: [17, 17] }],
    ["path", { d: "M7 18h8m4 0h2v-6a5 7 0 0 0 -5 -7h-1l1.5 7h4.5" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M12 18v-13h3" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M3 17l0 -5l9 0" }, { r: "slide", x: 1, a: 1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M13 6L14.13 6L14.25 6.25L14.25 6.75L14.5 7.25L15 10.25L15.25 10.75L15.38 11.88L15.63 12.5L16.25 13L20 13L20 17L19.88 16L19.38 15.13L18.5 14.38L17.5 14L16.5 14L15.5 14.38L14.38 15.5L14.13 16L14 17L13 17Z",
      },
      { r: "slide", x: 1, a: 1 },
    ],
    ["path", { d: "M16.25 6.13L16.75 6.13L17.38 6.38L18.75 7.63L19.5 9.13L19.75 9.88L19.88 11L17.38 11L17.25 10.25L17 9.75L16.5 6.75Z" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M4 13L11 13L11 17L8 17L7.88 16L7.38 15.13L6.88 14.63L6 14.13L5.63 14.13L5.5 14L4 14.13Z" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M3 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "spin", o: [5, 17] }],
    ["path", { d: "M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "spin", o: [17, 17] }],
    ["path", { d: "M7 18h8m4 0h2v-6a5 7 0 0 0 -5 -7h-1l1.5 7h4.5", fill: "none" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M15.1 5.48L16.5 12L20.5 12" }, { r: "slide", x: 1, a: 1 }, "cut"],
    ["path", { d: "M12 18v-13h3", fill: "none" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M12 17.5L12 12" }, { r: "slide", x: 1, a: 1 }, "cut"],
    ["path", { d: "M3 17l0 -5l9 0", fill: "none" }, { r: "slide", x: 1, a: 1 }],
  ],
});

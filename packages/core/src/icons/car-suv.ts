import { icon } from "../icon.js";

// Adapted from Tabler Icons "car-suv" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CarSuv = icon("CarSuv", "car-suv", {
  nodes: [
    ["path", { d: "M5 17a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }, { r: "spin", o: [7, 17] }],
    ["path", { d: "M16 17a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }, { r: "spin", o: [18, 17] }],
    ["path", { d: "M5 9l2 -4h7.438a2 2 0 0 1 1.94 1.515l.622 2.485h3a2 2 0 0 1 2 2v3" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M10 9v-4" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M2 7v4" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M22.001 14.001a4.992 4.992 0 0 0 -4.001 -2.001a4.992 4.992 0 0 0 -4 2h-3a4.998 4.998 0 0 0 -8.003 .003" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M5 12v-3h13" }, { r: "slide", x: 1, a: 1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M7.63 6L9 6L9 8L6.63 8Z" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M11 6L14.63 6L15.13 6.25L15.38 6.63L15.63 8L11 8Z" }, { r: "slide", x: 1, a: 1 }],
    [
      "path",
      {
        d: "M6 10L20.13 10L20.5 10.13L20.88 10.5L21 11.75L20 11.25L19.63 11.25L19 11L17 11L16.88 11.13L16 11.25L15.25 11.63L14.25 12.25L13.5 13L11.38 13L10.75 12.25L8.88 11.25L7.88 11.13L7.75 11L6.25 11L6 11.13Z",
      },
      { r: "slide", x: 1, a: 1 },
    ],
    ["path", { d: "M5 17a2 2 0 1 0 4 0a2 2 0 0 0 -4 0", fill: "none" }, { r: "spin", o: [7, 17] }],
    ["path", { d: "M16 17a2 2 0 1 0 4 0a2 2 0 0 0 -4 0", fill: "none" }, { r: "spin", o: [18, 17] }],
    ["path", { d: "M5 9l2 -4h7.438a2 2 0 0 1 1.94 1.515l.622 2.485h3a2 2 0 0 1 2 2v3", fill: "none" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M10 9v-4" }, { r: "slide", x: 1, a: 1 }, "line"],
    ["path", { d: "M2 7v4", fill: "none" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M22.001 14.001a4.992 4.992 0 0 0 -4.001 -2.001a4.992 4.992 0 0 0 -4 2h-3a4.998 4.998 0 0 0 -8.003 .003", fill: "none" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M5 12v-3h13", fill: "none" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M5.75 9L16.75 9" }, { r: "slide", x: 1, a: 1 }, "cut"],
  ],
});

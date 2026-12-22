import { icon } from "../icon.js";

// Adapted from Tabler Icons "brand-dcos" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BrandDcos = icon("BrandDcos", "brand-dcos", {
  nodes: [["path", { d: "M3 18l18 -12h-18l9 14l9 -14v10l-18 -10l0 12" }, { r: "draw" }]],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6.75 7L17.63 7L14 9.5L13.63 9.63L12.88 10.25L12.63 10.25L11.5 9.5L10.13 8.88L7.25 7.13Z" }, { r: "draw" }],
    ["path", { d: "M6 8.88L7.13 9.38L8.88 10.5L10.88 11.5L9.13 12.75L8.63 12.88Z" }, { r: "draw" }],
    ["path", { d: "M4 9.38L5.5 11.88L5.88 12.25L6.25 13L7 14L6.88 14.25L6.5 14.38L6.13 14.75L5.75 14.88L4 16.13Z" }, { r: "draw" }],
    ["path", { d: "M20 9.38L20 14.25L19.88 14.25L17.88 13.13L17.75 12.88L18.5 11.88Z" }, { r: "draw" }],
    ["path", { d: "M17.38 9.63L17.5 9.63L16.13 11.63L16 12L14.75 11.38Z" }, { r: "draw" }],
    [
      "path",
      { d: "M12.88 12.63L14.88 13.75L14.5 14.13L14 15.13L13.63 15.5L13.13 16.5L12.75 16.88L12 18.13L11.25 16.88L10.88 16.5L10.38 15.5L10 15.13L9.88 14.63Z" },
      { r: "draw" },
    ],
    ["path", { d: "M3 18l18 -12h-18l9 14l9 -14v10l-18 -10l0 12", fill: "none" }, { r: "draw" }],
    ["path", { d: "M8.59 14.28L18.52 7.66" }, { r: "draw" }, "cut"],
    ["path", { d: "M4.75 8.72L8.24 14.15" }, { r: "draw" }, "cut"],
    ["path", { d: "M16.43 13.1L19.25 8.72" }, { r: "draw" }, "cut"],
    ["path", { d: "M16.01 13.23L6.04 7.69" }, { r: "draw" }, "cut"],
  ],
});

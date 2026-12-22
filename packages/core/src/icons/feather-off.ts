import { icon } from "../icon.js";

// Adapted from Tabler Icons "feather-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const FeatherOff = icon("FeatherOff", "feather-off", {
  nodes: [
    ["path", { d: "M4 20l8 -8" }, { r: "draw" }],
    ["path", { d: "M14 5v5h5" }, { r: "sway", a: 6, o: [5, 19] }],
    ["path", { d: "M9 11v4h4" }, { r: "sway", a: 6, o: [5, 19] }],
    ["path", { d: "M6 13v5h5" }, { r: "sway", a: 6, o: [5, 19] }],
    ["path", { d: "M6 13l3.502 -3.502m2.023 -2.023l2.475 -2.475" }, { r: "sway", a: 6, o: [5, 19] }],
    ["path", { d: "M19 10c.638 -.636 1 -1.515 1 -2.486a3.515 3.515 0 0 0 -3.517 -3.514c-.97 0 -1.847 .367 -2.483 1" }, { r: "sway", a: 6, o: [5, 19] }],
    ["path", { d: "M11 18l3.499 -3.499m2.008 -2.008l2.493 -2.493" }, { r: "sway", a: 6, o: [5, 19] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M16.13 5L17.25 5.13L18 5.5L18.63 6.13L19 7.25L19 7.88L18.5 9L15 9L15 5.5Z" }, { r: "sway", a: 6, o: [5, 19] }],
    ["path", { d: "M8 12.38L8 14.63L7 15.63L7 13.38Z" }, { r: "draw" }],
    ["path", { d: "M9.38 16L11.63 16L10.63 17L8.38 17Z" }, { r: "draw" }],
    ["path", { d: "M4 20l8 -8" }, { r: "draw" }, "line"],
    ["path", { d: "M14 5v5h5", fill: "none" }, { r: "sway", a: 6, o: [5, 19] }],
    ["path", { d: "M14 5.75L14 6.75" }, { r: "sway", a: 6, o: [5, 19] }, "cut"],
    ["path", { d: "M17.25 10L18.25 10" }, { r: "sway", a: 6, o: [5, 19] }, "cut"],
    ["path", { d: "M9 11v4h4", fill: "none" }, { r: "sway", a: 6, o: [5, 19] }],
    ["path", { d: "M9 13.25L9 15L10.75 15" }, { r: "sway", a: 6, o: [5, 19] }, "cut"],
    ["path", { d: "M6 13v5h5", fill: "none" }, { r: "sway", a: 6, o: [5, 19] }],
    ["path", { d: "M6 13l3.502 -3.502m2.023 -2.023l2.475 -2.475", fill: "none" }, { r: "sway", a: 6, o: [5, 19] }],
    ["path", { d: "M19 10c.638 -.636 1 -1.515 1 -2.486a3.515 3.515 0 0 0 -3.517 -3.514c-.97 0 -1.847 .367 -2.483 1", fill: "none" }, { r: "sway", a: 6, o: [5, 19] }],
    ["path", { d: "M11 18l3.499 -3.499m2.008 -2.008l2.493 -2.493", fill: "none" }, { r: "sway", a: 6, o: [5, 19] }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.2 }],
  ],
});

import { icon } from "../icon.js";

// Adapted from Tabler Icons "license-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const LicenseOff = icon("LicenseOff", "license-off", {
  nodes: [
    [
      "path",
      { d: "M15 21h-9a3 3 0 0 1 -3 -3v-1h10v2a2 2 0 1 0 4 0v-2m0 -4v-8a2 2 0 1 1 2 2h-2m2 -4h-11a3 3 0 0 0 -.864 .126m-2.014 2.025a3 3 0 0 0 -.122 .849v11" },
      { r: "wobble", a: 4, o: [12, 12] },
    ],
    ["path", { d: "M11 7h2" }, { r: "draw", d: 0.2, o: [12, 12] }],
    ["path", { d: "M9 11h2" }, { r: "draw", d: 0.3, o: [12, 12] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M6 7.38L8.63 10L8 10.75L8.13 11.5L8.75 12L10.63 12L16 17.38L16 19L15.63 19.75L15 20L14.25 19.63L14 19L14 16.75L13.25 16L6 16Z" },
      { r: "wobble", a: 4, o: [12, 12] },
    ],
    ["path", { d: "M4 18L12 18L12 19.5L12.13 19.63L12.13 20L5.63 20L4.5 19.38L4 18.38Z" }, { r: "wobble", a: 4, o: [12, 12] }],
    [
      "path",
      { d: "M15 21h-9a3 3 0 0 1 -3 -3v-1h10v2a2 2 0 1 0 4 0v-2m0 -4v-8a2 2 0 1 1 2 2h-2m2 -4h-11a3 3 0 0 0 -.864 .126m-2.014 2.025a3 3 0 0 0 -.122 .849v11", fill: "none" },
      { r: "wobble", a: 4, o: [12, 12] },
    ],
    ["path", { d: "M5 17L13 17L13 19L13.15 19.77L13.59 20.41L13.75 20.52" }, { r: "wobble", a: 4, o: [12, 12] }, "cut"],
    ["path", { d: "M17 18.75L17 17.75" }, { r: "wobble", a: 4, o: [12, 12] }, "cut"],
    ["path", { d: "M11 7h2", fill: "none" }, { r: "draw", d: 0.2, o: [12, 12] }],
    ["path", { d: "M9 11h2", fill: "none" }, { r: "draw", d: 0.3, o: [12, 12] }],
    ["path", { d: "M9 11L10.25 11" }, { r: "draw", d: 0.3, o: [12, 12] }, "cut"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
});

import { icon } from "../icon.js";

// Adapted from Tabler Icons "magnet-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const MagnetOff = icon("MagnetOff", "magnet-off", {
  nodes: [
    [
      "path",
      {
        d: "M7 3a2 2 0 0 1 2 2m0 4v4a3 3 0 0 0 5.552 1.578m.448 -3.578v-6a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v8a7.99 7.99 0 0 1 -.424 2.577m-1.463 2.584a8 8 0 0 1 -14.113 -5.161v-8c0 -.297 .065 -.58 .181 -.833",
      },
      { r: "shake", a: 2, o: [12, 12] },
    ],
    ["path", { d: "M4 8h4" }, { r: "shake", a: 2, o: [12, 12] }],
    ["path", { d: "M15 8h4" }, { r: "shake", a: 2, o: [12, 12] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M16.88 4L18.13 4L18.5 4.13L18.88 4.5L19 4.88L19 7L16 7L16 4.88L16.13 4.5L16.5 4.13Z" }, { r: "shake", a: 2, o: [12, 12] }],
    [
      "path",
      {
        d: "M5 9L7.63 9L8 9.38L8 13.63L8.13 13.75L8.13 14.25L8.63 15.25L9.75 16.38L11.38 17L12.63 17L12.75 16.88L13.25 16.88L14.63 16L16.63 18.13L15.75 18.88L14.13 19.63L13.13 19.75L13 19.88L12 19.88L11.88 20L9.5 19.5L7.88 18.63L6.25 17L5.75 16L5.75 15.75L5.38 15.25L5.38 14.75L5.13 14L5.13 13.25L5 13.13Z",
      },
      { r: "shake", a: 2, o: [12, 12] },
    ],
    [
      "path",
      {
        d: "M7 3a2 2 0 0 1 2 2m0 4v4a3 3 0 0 0 5.552 1.578m.448 -3.578v-6a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v8a7.99 7.99 0 0 1 -.424 2.577m-1.463 2.584a8 8 0 0 1 -14.113 -5.161v-8c0 -.297 .065 -.58 .181 -.833",
        fill: "none",
      },
      { r: "shake", a: 2, o: [12, 12] },
    ],
    ["path", { d: "M9 9.75L9 10.75" }, { r: "shake", a: 2, o: [12, 12] }, "cut"],
    ["path", { d: "M4 8h4", fill: "none" }, { r: "shake", a: 2, o: [12, 12] }],
    ["path", { d: "M6.25 8L7.25 8" }, { r: "shake", a: 2, o: [12, 12] }, "cut"],
    ["path", { d: "M15 8h4", fill: "none" }, { r: "shake", a: 2, o: [12, 12] }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});

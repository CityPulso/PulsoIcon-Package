import { icon } from "../icon.js";

// Adapted from Tabler Icons "music-pin" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const MusicPin = icon("MusicPin", "music-pin", {
  nodes: [
    ["path", { d: "M3 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" }],
    ["path", { d: "M9 17v-13h10v7" }],
    ["path", { d: "M9 8h10" }],
    ["path", { d: "M21.121 20.121a3 3 0 1 0 -4.242 0c.418 .419 1.125 1.045 2.121 1.879c1.051 -.89 1.759 -1.516 2.121 -1.879" }, { r: "bounce", x: 0, y: -1, a: 1.5, o: [19, 19] }],
    ["path", { d: "M19 18v.01" }, { r: "bounce", x: 0, y: -1, a: 1.5, o: [19, 19] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M10 5L18 5L18 7L10 7Z" }],
    ["path", { d: "M6 15L7.13 15.38L7.63 15.88L8 17L7.63 18.13L7.13 18.63L6 19L4.88 18.63L4.38 18.13L4 17L4.38 15.88L4.88 15.38Z" }],
    [
      "path",
      {
        d: "M18.63 16.13L19.38 16.13L20.13 16.38L20.63 17L20.88 17.63L20.88 18.5L20.63 19L20.25 19.63L19.13 20.63L18.88 20.63L17.75 19.63L17.13 18.5L17.13 17.63L17.38 17L17.88 16.38Z",
      },
      { r: "bounce", x: 0, y: -1, a: 1.5, o: [19, 19] },
    ],
    ["path", { d: "M3 17a3 3 0 1 0 6 0a3 3 0 0 0 -6 0", fill: "none" }],
    ["path", { d: "M8.51 15.46L8.12 14.88" }, undefined, "cut"],
    ["path", { d: "M9 17v-13h10v7", fill: "none" }],
    ["path", { d: "M9 8h10", fill: "none" }],
    [
      "path",
      { d: "M21.121 20.121a3 3 0 1 0 -4.242 0c.418 .419 1.125 1.045 2.121 1.879c1.051 -.89 1.759 -1.516 2.121 -1.879", fill: "none" },
      { r: "bounce", x: 0, y: -1, a: 1.5, o: [19, 19] },
    ],
    ["path", { d: "M19 18v.01" }, { r: "bounce", x: 0, y: -1, a: 1.5, o: [19, 19] }, "cut"],
  ],
});

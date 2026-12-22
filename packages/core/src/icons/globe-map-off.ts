import { icon } from "../icon.js";

// Adapted from Tabler Icons "world-map-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const GlobeMapOff = icon("GlobeMapOff", "globe-map-off", {
  nodes: [
    ["path", { d: "M20 8h-2a2 2 0 0 0 -2 2c0 .55 -.222 1.049 -.582 1.41" }, { r: "wobble", a: 4, o: [12, 12] }],
    ["path", { d: "M3 12h3a2 2 0 0 1 2 2v.5a1.5 1.5 0 0 0 1.5 1.5a1.5 1.5 0 0 1 1.5 1.5v3.25" }, { r: "wobble", a: 4, o: [12, 12] }],
    ["path", { d: "M15 20.5v-3.5c0 -.546 .219 -1.04 .573 -1.401m3.427 -.599h1.5" }, { r: "wobble", a: 4, o: [12, 12] }],
    ["path", { d: "M5.635 5.637a9 9 0 0 0 12.724 12.732" }, { r: "wobble", a: 4, o: [12, 12] }],
    ["path", { d: "M20.04 16.043a9 9 0 0 0 -12.084 -12.083" }, { r: "wobble", a: 4, o: [12, 12] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M5.75 7.25L14.25 15.63L14 16.38L14 19.5L13.88 19.63L13.38 19.63L12 20L12 16.88L11.63 16.13L10.88 15.38L10.13 15L9.38 15L9 14.63L9 13.38L8.88 13L8.38 12.13L7.88 11.63L6.63 11L4.25 11L4.63 9Z",
      },
      { r: "wobble", a: 4, o: [12, 12] },
    ],
    [
      "path",
      {
        d: "M4.25 13L6.13 13L6.5 13.13L6.88 13.5L7 13.88L7 15.13L7.38 15.88L8.13 16.63L8.88 17L9.63 17L10 17.38L10 19.5L9.5 19.5L8.75 19.25L7.38 18.25L6.63 17.88L6.13 17.38L6 17L5.38 16.25L4.63 15Z",
      },
      { r: "wobble", a: 4, o: [12, 12] },
    ],
    ["path", { d: "M20 8h-2a2 2 0 0 0 -2 2c0 .55 -.222 1.049 -.582 1.41", fill: "none" }, { r: "wobble", a: 4, o: [12, 12] }],
    ["path", { d: "M3 12h3a2 2 0 0 1 2 2v.5a1.5 1.5 0 0 0 1.5 1.5a1.5 1.5 0 0 1 1.5 1.5v3.25" }, { r: "wobble", a: 4, o: [12, 12] }, "cut"],
    ["path", { d: "M15 20.5v-3.5c0 -.546 .219 -1.04 .573 -1.401m3.427 -.599h1.5", fill: "none" }, { r: "wobble", a: 4, o: [12, 12] }],
    ["path", { d: "M15 20L15 19.5" }, { r: "wobble", a: 4, o: [12, 12] }, "cut"],
    ["path", { d: "M15.01 16.8L15.24 16.06" }, { r: "wobble", a: 4, o: [12, 12] }, "cut"],
    ["path", { d: "M5.635 5.637a9 9 0 0 0 12.724 12.732", fill: "none" }, { r: "wobble", a: 4, o: [12, 12] }],
    ["path", { d: "M20.04 16.043a9 9 0 0 0 -12.084 -12.083", fill: "none" }, { r: "wobble", a: 4, o: [12, 12] }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
});

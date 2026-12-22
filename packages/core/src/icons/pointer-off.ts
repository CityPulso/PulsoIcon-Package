import { icon } from "../icon.js";

export const PointerOff = icon("PointerOff", "pointer-off", {
  nodes: [
    ["path", { d: "M10 4.5V4a2 2 0 0 0-2.41-1.957" }, { r: "wobble", a: 6, o: [12, 16] }],
    ["path", { d: "M13.9 8.4a2 2 0 0 0-1.26-1.295" }, { r: "wobble", a: 6, o: [12, 16] }],
    ["path", { d: "M21.7 16.2A8 8 0 0 0 22 14v-3a2 2 0 1 0-4 0v-1a2 2 0 0 0-3.63-1.158" }, { r: "wobble", a: 6, o: [12, 16] }],
    ["path", { d: "m7 15-1.8-1.8a2 2 0 0 0-2.79 2.86L6 19.7a7.74 7.74 0 0 0 6 2.3h2a8 8 0 0 0 5.657-2.343" }, { r: "wobble", a: 6, o: [12, 16] }],
    ["path", { d: "M6 6v8" }, { r: "wobble", a: 6, o: [12, 16] }],
    ["path", { d: "m2 2 20 20" }, { r: "draw", d: 0.1, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M7 8.38L18.13 19.5L17.88 19.88L16.63 20.5L15.38 20.88L14.75 20.88L14.63 21L10.88 21L10.75 20.88L10.13 20.88L9.63 20.63L9.25 20.63L7.38 19.63L3.13 15.38L2.88 14.75L3 14.63L3 14.25L3.63 13.75L4.13 13.75L4.63 14L6.75 16L7.25 16L7.88 15.5L8 14.75L7 13.63Z",
      },
      { r: "wobble", a: 6, o: [12, 16] },
    ],
    ["path", { d: "M10 4.5V4a2 2 0 0 0-2.41-1.957", fill: "none" }, { r: "wobble", a: 6, o: [12, 16] }],
    ["path", { d: "M13.9 8.4a2 2 0 0 0-1.26-1.295", fill: "none" }, { r: "wobble", a: 6, o: [12, 16] }],
    ["path", { d: "M21.7 16.2A8 8 0 0 0 22 14v-3a2 2 0 1 0-4 0v-1a2 2 0 0 0-3.63-1.158", fill: "none" }, { r: "wobble", a: 6, o: [12, 16] }],
    ["path", { d: "m7 15-1.8-1.8a2 2 0 0 0-2.79 2.86L6 19.7a7.74 7.74 0 0 0 6 2.3h2a8 8 0 0 0 5.657-2.343", fill: "none" }, { r: "wobble", a: 6, o: [12, 16] }],
    ["path", { d: "M7 15L5.2 13.2" }, { r: "wobble", a: 6, o: [12, 16] }, "cut"],
    ["path", { d: "M6 6v8", fill: "none" }, { r: "wobble", a: 6, o: [12, 16] }],
    ["path", { d: "M6 12.75L6 14" }, { r: "wobble", a: 6, o: [12, 16] }, "cut"],
    ["path", { d: "m2 2 20 20", fill: "none" }, { r: "draw", d: 0.1, o: [12, 12] }],
  ],
});

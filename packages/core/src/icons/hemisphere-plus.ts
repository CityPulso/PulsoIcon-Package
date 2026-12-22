import { icon } from "../icon.js";

// Adapted from Tabler Icons "hemisphere-plus" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const HemispherePlus = icon("HemispherePlus", "hemisphere-plus", {
  nodes: [
    ["path", { d: "M3 9a9 3 0 1 0 18 0a9 3 0 1 0 -18 0" }, { r: "wobble", d: 0, o: [12, 12] }],
    ["path", { d: "M3 9a9 9 0 0 0 9 9m8.396 -5.752a8.978 8.978 0 0 0 .604 -3.248" }, { r: "wobble", d: 0, o: [12, 12] }],
    ["path", { d: "M16 19h6" }, { r: "spin", d: 0.15, a: 180, o: [19, 19] }],
    ["path", { d: "M19 16v6" }, { r: "spin", d: 0.15, a: 180, o: [19, 19] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11.38 7L14.5 7.13L14.63 7.25L15.5 7.25L16.13 7.5L17.75 7.75L19.63 8.63L19.88 9L19.63 9.38L18.13 10.13L17.25 10.25L16.63 10.5L16.13 10.5L15.5 10.75L14.63 10.75L14.5 10.88L12.75 10.88L12.63 11L9.5 10.88L9.38 10.75L8.5 10.75L7.88 10.5L6.25 10.25L4.38 9.38L4.13 9L4.38 8.63L6.25 7.75L6.75 7.75L8.5 7.25L11.25 7.13Z",
      },
      { r: "wobble", d: 0, o: [12, 12] },
    ],
    ["path", { d: "M3 9a9 3 0 1 0 18 0a9 3 0 1 0 -18 0", fill: "none" }, { r: "wobble", d: 0, o: [12, 12] }],
    ["path", { d: "M3.69 10.15L4.55 10.58" }, { r: "wobble", d: 0, o: [12, 12] }, "cut"],
    ["path", { d: "M19.45 10.58L20.31 10.15L20.43 9.96" }, { r: "wobble", d: 0, o: [12, 12] }, "cut"],
    ["path", { d: "M3 9a9 9 0 0 0 9 9m8.396 -5.752a8.978 8.978 0 0 0 .604 -3.248", fill: "none" }, { r: "wobble", d: 0, o: [12, 12] }],
    ["path", { d: "M16 19h6", fill: "none" }, { r: "spin", d: 0.15, a: 180, o: [19, 19] }],
    ["path", { d: "M19 16v6", fill: "none" }, { r: "spin", d: 0.15, a: 180, o: [19, 19] }],
  ],
});

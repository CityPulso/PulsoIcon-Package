import { icon } from "../icon.js";

// Adapted from Tabler Icons "device-nintendo" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const DeviceNintendo = icon("DeviceNintendo", "device-nintendo", {
  nodes: [
    ["path", { d: "M10 20v-16h-3a4 4 0 0 0 -4 4v8a4 4 0 0 0 4 4h3" }, { r: "slide", d: 0, x: -1, y: 0, a: 1, o: [6.5, 12] }],
    ["path", { d: "M14 20v-16h3a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-3" }, { r: "slide", d: 0, x: 1, y: 0, a: 1, o: [17.5, 12] }],
    ["path", { d: "M17.5 15.5h.01" }, { r: "slide", d: 0, x: 1, y: 0, a: 1, o: [17.5, 15.5] }],
    ["path", { d: "M6.5 8.5h.01" }, { r: "slide", d: 0, x: -1, y: 0, a: 1, o: [6.5, 8.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M6.75 5L9 5L9 19L6.75 19L6.63 18.88L5.75 18.75L4.75 18L4.25 17.25L4.13 16.38L4 16.25L4 7.75L4.13 7.63L4.13 7.13L4.25 6.75L5 5.75L5.75 5.25L6.63 5.13Z" },
      { r: "slide", d: 0, x: -1, y: 0, a: 1, o: [6.5, 12] },
    ],
    [
      "path",
      {
        d: "M15 5L17.25 5L17.38 5.13L18.25 5.25L19.25 6L19.75 6.75L19.88 7.63L20 7.75L20 16.25L19.88 16.38L19.88 16.88L19.75 17.25L19 18.25L18.25 18.75L17.38 18.88L17.25 19L15 19Z",
      },
      { r: "slide", d: 0, x: 1, y: 0, a: 1, o: [17.5, 12] },
    ],
    ["path", { d: "M10 20v-16h-3a4 4 0 0 0 -4 4v8a4 4 0 0 0 4 4h3", fill: "none" }, { r: "slide", d: 0, x: -1, y: 0, a: 1, o: [6.5, 12] }],
    ["path", { d: "M14 20v-16h3a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-3", fill: "none" }, { r: "slide", d: 0, x: 1, y: 0, a: 1, o: [17.5, 12] }],
    ["path", { d: "M17.5 15.5h.01" }, { r: "slide", d: 0, x: 1, y: 0, a: 1, o: [17.5, 15.5] }, "cut"],
    ["path", { d: "M6.5 8.5h.01" }, { r: "slide", d: 0, x: -1, y: 0, a: 1, o: [6.5, 8.5] }, "cut"],
  ],
});

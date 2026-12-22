import { icon } from "../icon.js";

// Adapted from Tabler Icons "car-garage" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CarGarage = icon("CarGarage", "car-garage", {
  nodes: [
    ["path", { d: "M5 20a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }, { r: "slide", x: -1, y: 0, a: 1.5 }],
    ["path", { d: "M15 20a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" }, { r: "slide", x: -1, y: 0, a: 1.5 }],
    ["path", { d: "M5 20h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5" }, { r: "slide", x: -1, y: 0, a: 1.5 }],
    ["path", { d: "M3 6l9 -4l9 4" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5.75 10L11 10L11 13L4.5 13Z" }, { r: "slide", x: -1, y: 0, a: 1.5 }],
    [
      "path",
      {
        d: "M4 15L19.13 15L19.5 15.13L19.88 15.5L20 15.88L20 19L19.75 18.88L19.38 18.13L18.88 17.63L18 17.13L17.63 17.13L17.5 17L16.5 17L15.5 17.38L14.63 18.13L14.13 19L9.88 19L9.38 18.13L8.5 17.38L7.5 17L6.5 17L6.38 17.13L6 17.13L5.13 17.63L4.63 18.13L4.25 18.88L4 19Z",
      },
      { r: "slide", x: -1, y: 0, a: 1.5 },
    ],
    ["path", { d: "M5 20a2 2 0 1 0 4 0a2 2 0 0 0 -4 0", fill: "none" }, { r: "slide", x: -1, y: 0, a: 1.5 }],
    ["path", { d: "M15 20a2 2 0 1 0 4 0a2 2 0 0 0 -4 0", fill: "none" }, { r: "slide", x: -1, y: 0, a: 1.5 }],
    ["path", { d: "M5 20h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5", fill: "none" }, { r: "slide", x: -1, y: 0, a: 1.5 }],
    ["path", { d: "M3.5 14L12 14" }, { r: "slide", x: -1, y: 0, a: 1.5 }, "cut"],
    ["path", { d: "M16.75 14L17.25 14" }, { r: "slide", x: -1, y: 0, a: 1.5 }, "cut"],
    ["path", { d: "M3 6l9 -4l9 4", fill: "none" }],
  ],
});

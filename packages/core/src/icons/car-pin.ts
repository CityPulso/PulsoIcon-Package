import { icon } from "../icon.js";

// Adapted from Tabler Icons "car-pin" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CarPin = icon("CarPin", "car-pin", {
  nodes: [
    ["path", { d: "M5 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }],
    ["path", { d: "M5 17h-2v-6l2 -5h9l4 5h1c.013 0 .025 0 .038 0" }],
    ["path", { d: "M12.072 17h-3.072" }],
    ["path", { d: "M3 11h15" }],
    ["path", { d: "M12 11v-5" }],
    ["path", { d: "M21.121 20.121a3 3 0 1 0 -4.242 0c.418 .419 1.125 1.045 2.121 1.879c1.051 -.89 1.759 -1.516 2.121 -1.879" }, { r: "bounce", y: -1, a: 2 }],
    ["path", { d: "M19 18v.01" }, { r: "bounce", y: -1, a: 2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5.75 7L11 7L11 10L4.5 10Z" }],
    ["path", { d: "M13 7L13.5 7L13.88 7.38L15.88 10L13 10Z" }],
    ["path", { d: "M7 16L7.63 16.25L8 17L7.75 17.63L7 18L6.38 17.75L6 17L6.25 16.38Z" }],
    [
      "path",
      {
        d: "M18.63 16.13L19.38 16.13L20.13 16.38L20.63 17L20.88 17.63L20.88 18.5L20.63 19L20.25 19.63L19.13 20.63L18.88 20.63L17.75 19.63L17.13 18.5L17.13 17.63L17.38 17L17.88 16.38Z",
      },
      { r: "bounce", y: -1, a: 2 },
    ],
    ["path", { d: "M5 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }],
    ["path", { d: "M5 17h-2v-6l2 -5h9l4 5h1c.013 0 .025 0 .038 0", fill: "none" }],
    ["path", { d: "M12.072 17h-3.072", fill: "none" }],
    ["path", { d: "M3 11h15", fill: "none" }],
    ["path", { d: "M12 11v-5", fill: "none" }],
    ["path", { d: "M12 10.5L12 6.5" }, undefined, "cut"],
    ["path", { d: "M21.121 20.121a3 3 0 1 0 -4.242 0c.418 .419 1.125 1.045 2.121 1.879c1.051 -.89 1.759 -1.516 2.121 -1.879", fill: "none" }, { r: "bounce", y: -1, a: 2 }],
    ["path", { d: "M19 18v.01" }, { r: "bounce", y: -1, a: 2 }, "cut"],
  ],
});

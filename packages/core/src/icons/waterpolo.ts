import { icon } from "../icon.js";

// Adapted from Tabler Icons "waterpolo" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Waterpolo = icon("Waterpolo", "waterpolo", {
  nodes: [
    ["path", { d: "M5 8l3 4l5 1l7 -1" }],
    [
      "path",
      {
        d: "M3 18.75a2.4 2.4 0 0 0 1 .25a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 1 -.25",
      },
      { r: "slide", d: 0.1, x: 1, a: 1 },
    ],
    ["path", { d: "M12 16l1 -3" }],
    ["path", { d: "M11.007 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }],
    ["path", { d: "M5.007 3.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0" }, { r: "bounce", y: -1, a: 2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6.5 3L6.88 3.13L7 3.38L6.88 3.88L6.5 4L6 3.5Z" }, { r: "bounce", y: -1, a: 2 }],
    ["path", { d: "M13 8L13.63 8.25L14 9L13.75 9.63L13 10L12.38 9.75L12 9L12.25 8.38Z" }],
    ["path", { d: "M5 8l3 4l5 1l7 -1", fill: "none" }],
    [
      "path",
      {
        d: "M3 18.75a2.4 2.4 0 0 0 1 .25a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 1 -.25",
        fill: "none",
      },
      { r: "slide", d: 0.1, x: 1, a: 1 },
    ],
    ["path", { d: "M12 16l1 -3", fill: "none" }],
    ["path", { d: "M11.007 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }],
    ["path", { d: "M5.007 3.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0", fill: "none" }, { r: "bounce", y: -1, a: 2 }],
  ],
});

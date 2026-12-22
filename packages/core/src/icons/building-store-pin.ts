import { icon } from "../icon.js";

// Adapted from Tabler Icons "building-store-pin" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BuildingStorePin = icon("BuildingStorePin", "building-store-pin", {
  nodes: [
    ["path", { d: "M3 21h9.673" }],
    ["path", { d: "M3 7v1a3 3 0 0 0 6 0v-1" }],
    ["path", { d: "M9 8a3 3 0 0 0 6 0v-1" }],
    ["path", { d: "M15 8a3 3 0 0 0 6 0v-1h-18l2 -4h14l2 4" }],
    ["path", { d: "M5 21l0 -10.15" }],
    ["path", { d: "M19 11v-.15" }],
    ["path", { d: "M9 21v-4c0 -1.105 .895 -2 2 -2h1.673h.327" }],
    ["path", { d: "M21.121 20.121a3 3 0 1 0 -4.242 0c.418 .419 1.125 1.045 2.121 1.879c1.051 -.89 1.759 -1.516 2.121 -1.879" }, { r: "bounce", y: -1, a: 2 }],
    ["path", { d: "M19 18v.01" }, { r: "bounce", y: -1, a: 2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5.63 4L18.38 4L19.38 6L4.63 6Z" }],
    ["path", { d: "M4 8L8 8L7.63 9.13L7.13 9.63L6 10L4.88 9.63L4.38 9.13Z" }],
    ["path", { d: "M10 8L14 8L13.63 9.13L13.13 9.63L12 10L10.88 9.63L10.38 9.13Z" }],
    ["path", { d: "M16 8L20 8L19.63 9.13L19.13 9.63L18 10L16.88 9.63L16.38 9.13Z" }],
    [
      "path",
      {
        d: "M18.63 16.13L19.38 16.13L20.13 16.38L20.63 17L20.88 17.63L20.88 18.5L20.63 19L20.25 19.63L19.13 20.63L18.88 20.63L17.75 19.63L17.13 18.5L17.13 17.63L17.38 17L17.88 16.38Z",
      },
      { r: "bounce", y: -1, a: 2 },
    ],
    ["path", { d: "M3 21h9.673", fill: "none" }],
    ["path", { d: "M3 7v1a3 3 0 0 0 6 0v-1", fill: "none" }],
    ["path", { d: "M8.51 9.54L8.77 9.15L9 8L9 7" }, undefined, "cut"],
    ["path", { d: "M9 8a3 3 0 0 0 6 0v-1", fill: "none" }],
    ["path", { d: "M9 8L9.23 9.15L9.49 9.54" }, undefined, "cut"],
    ["path", { d: "M14.51 9.54L14.77 9.15L15 8L15 7" }, undefined, "cut"],
    ["path", { d: "M15 8a3 3 0 0 0 6 0v-1h-18l2 -4h14l2 4", fill: "none" }],
    ["path", { d: "M15 8L15.23 9.15L15.49 9.54" }, undefined, "cut"],
    ["path", { d: "M20.25 7L3.75 7" }, undefined, "cut"],
    ["path", { d: "M5 21l0 -10.15", fill: "none" }],
    ["path", { d: "M19 11v-.15", fill: "none" }],
    ["path", { d: "M9 21v-4c0 -1.105 .895 -2 2 -2h1.673h.327", fill: "none" }],
    ["path", { d: "M21.121 20.121a3 3 0 1 0 -4.242 0c.418 .419 1.125 1.045 2.121 1.879c1.051 -.89 1.759 -1.516 2.121 -1.879", fill: "none" }, { r: "bounce", y: -1, a: 2 }],
    ["path", { d: "M19 18v.01" }, { r: "bounce", y: -1, a: 2 }, "cut"],
  ],
});

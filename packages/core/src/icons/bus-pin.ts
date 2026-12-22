import { icon } from "../icon.js";

// Adapted from Tabler Icons "bus-pin" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BusPin = icon("BusPin", "bus-pin", {
  nodes: [
    ["path", { d: "M4 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }],
    ["path", { d: "M4 17h-2v-11c0 -.552 .448 -1 1 -1h14c2.683 0 4.872 2.958 4.995 6.671c.004 .109 .005 .219 .005 .329" }],
    ["path", { d: "M12.072 17h-4.072" }],
    ["path", { d: "M16 5l1.329 6.202" }],
    ["path", { d: "M2 10l15 0" }],
    ["path", { d: "M7 5l0 5" }],
    ["path", { d: "M12 5l0 5" }],
    ["path", { d: "M21.121 20.121a3 3 0 1 0 -4.242 0c.418 .419 1.125 1.045 2.121 1.879c1.051 -.89 1.759 -1.516 2.121 -1.879" }, { r: "bounce", y: -1, a: 2 }],
    ["path", { d: "M19 18v.01" }, { r: "bounce", y: -1, a: 2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M3 6L6 6L6 9L3 9Z" }],
    ["path", { d: "M8 6L11 6L11 9L8 9Z" }],
    ["path", { d: "M13 6L15.13 6L15.63 7.88L15.75 9L13 9Z" }],
    ["path", { d: "M6 16L6.63 16.25L7 17L6.75 17.63L6 18L5.38 17.75L5 17L5.25 16.38Z" }],
    [
      "path",
      {
        d: "M18.63 16.13L19.38 16.13L20.13 16.38L20.63 17L20.88 17.63L20.88 18.5L20.63 19L20.25 19.63L19.13 20.63L18.88 20.63L17.75 19.63L17.13 18.5L17.13 17.63L17.38 17L17.88 16.38Z",
      },
      { r: "bounce", y: -1, a: 2 },
    ],
    ["path", { d: "M4 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }],
    ["path", { d: "M4 17h-2v-11c0 -.552 .448 -1 1 -1h14c2.683 0 4.872 2.958 4.995 6.671c.004 .109 .005 .219 .005 .329", fill: "none" }],
    ["path", { d: "M12.072 17h-4.072", fill: "none" }],
    ["path", { d: "M16 5l1.329 6.202", fill: "none" }],
    ["path", { d: "M2 10l15 0", fill: "none" }],
    ["path", { d: "M7 5l0 5", fill: "none" }],
    ["path", { d: "M7 5.5L7 9.5" }, undefined, "cut"],
    ["path", { d: "M12 5l0 5", fill: "none" }],
    ["path", { d: "M12 5.5L12 9.5" }, undefined, "cut"],
    ["path", { d: "M21.121 20.121a3 3 0 1 0 -4.242 0c.418 .419 1.125 1.045 2.121 1.879c1.051 -.89 1.759 -1.516 2.121 -1.879", fill: "none" }, { r: "bounce", y: -1, a: 2 }],
    ["path", { d: "M19 18v.01" }, { r: "bounce", y: -1, a: 2 }, "cut"],
  ],
});

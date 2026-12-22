import { icon } from "../icon.js";

// Adapted from Tabler Icons "device-tablet-down" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const DeviceTabletDown = icon("DeviceTabletDown", "device-tablet-down", {
  nodes: [
    ["path", { d: "M12.5 21h-6.5a1 1 0 0 1 -1 -1v-16a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v8" }],
    ["path", { d: "M19 16v6" }, { r: "slide", d: 0.1, x: 0, y: 1, a: 1.5, o: [19, 19] }],
    ["path", { d: "M22 19l-3 3l-3 -3" }, { r: "slide", d: 0.1, x: 0, y: 1, a: 1.5, o: [19, 20.5] }],
    ["path", { d: "M11 17a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M6 4L18 4L18 12.25L18.63 12.88L15 12.88L14.88 13L14.38 13L13.88 13.25L13.25 13.88L13 14.38L12.88 15.25L12.5 15L11.5 15L10.75 15.38L10.38 15.75L10 16.5L10 17.5L10.38 18.25L10.75 18.63L11.5 19L12.5 19L12.88 18.75L12.88 20.13L12.75 20L6 20Z",
      },
    ],
    ["path", { d: "M12.5 21h-6.5a1 1 0 0 1 -1 -1v-16a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v8", fill: "none" }],
    ["path", { d: "M11 17a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" }, undefined, "cut"],
    ["path", { d: "M19 16v6", fill: "none" }, { r: "slide", d: 0.1, x: 0, y: 1, a: 1.5, o: [19, 19] }],
    ["path", { d: "M22 19l-3 3l-3 -3", fill: "none" }, { r: "slide", d: 0.1, x: 0, y: 1, a: 1.5, o: [19, 20.5] }],
  ],
});

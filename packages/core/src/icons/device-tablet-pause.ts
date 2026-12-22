import { icon } from "../icon.js";

// Adapted from Tabler Icons "device-tablet-pause" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const DeviceTabletPause = icon("DeviceTabletPause", "device-tablet-pause", {
  nodes: [
    ["path", { d: "M13 21h-7a1 1 0 0 1 -1 -1v-16a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v9.5" }],
    ["path", { d: "M17 17v5" }, { r: "press", d: 0.1, a: 0.3, o: [19, 19.5] }],
    ["path", { d: "M21 17v5" }, { r: "press", d: 0.1, a: 0.3, o: [19, 19.5] }],
    ["path", { d: "M11 17a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M6 4L18 4L18 13.75L18.13 13.88L16 13.88L14.88 14.25L14.25 14.88L14 15.38L13.88 16.38L13.63 15.75L13.25 15.38L12.5 15L11.5 15L10.75 15.38L10.38 15.75L10 16.5L10 17.5L10.38 18.25L10.75 18.63L11.5 19L12.5 19L13.25 18.63L13.63 18.25L13.88 17.63L13.88 20.63L13.25 20L6 20Z",
      },
    ],
    ["path", { d: "M13 21h-7a1 1 0 0 1 -1 -1v-16a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v9.5", fill: "none" }],
    ["path", { d: "M11 17a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" }, undefined, "cut"],
    ["path", { d: "M17 17v5", fill: "none" }, { r: "press", d: 0.1, a: 0.3, o: [19, 19.5] }],
    ["path", { d: "M21 17v5", fill: "none" }, { r: "press", d: 0.1, a: 0.3, o: [19, 19.5] }],
  ],
});

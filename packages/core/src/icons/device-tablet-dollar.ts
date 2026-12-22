import { icon } from "../icon.js";

// Adapted from Tabler Icons "device-tablet-dollar" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const DeviceTabletDollar = icon("DeviceTabletDollar", "device-tablet-dollar", {
  nodes: [
    ["path", { d: "M13 21h-7a1 1 0 0 1 -1 -1v-16a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v6" }],
    ["path", { d: "M11 17a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" }],
    ["path", { d: "M21 15h-2.5a1.5 1.5 0 0 0 0 3h1a1.5 1.5 0 0 1 0 3h-2.5" }, { r: "flip", d: 0.1, o: [19, 18] }],
    ["path", { d: "M19 21v1m0 -8v1" }, { r: "flip", d: 0.1, o: [19, 18] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M6 4L18 4L18 10.25L18.63 10.88L16 10.88L15.88 11L15.38 11L14.88 11.25L14.25 11.88L13.88 13L13.88 16.38L13.63 15.75L13.25 15.38L12.5 15L11.5 15L10.75 15.38L10.38 15.75L10 16.5L10 17.5L10.38 18.25L10.75 18.63L11.5 19L12.5 19L13.25 18.63L13.63 18.25L13.88 17.63L13.88 20.63L13.25 20L6 20Z",
      },
    ],
    ["path", { d: "M13 21h-7a1 1 0 0 1 -1 -1v-16a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v6", fill: "none" }],
    ["path", { d: "M11 17a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" }, undefined, "cut"],
    ["path", { d: "M21 15h-2.5a1.5 1.5 0 0 0 0 3h1a1.5 1.5 0 0 1 0 3h-2.5", fill: "none" }, { r: "flip", d: 0.1, o: [19, 18] }],
    ["path", { d: "M19 21v 1", fill: "none" }, { r: "flip", d: 0.1, o: [19, 18] }],
    ["path", { d: "M19 14v 1", fill: "none" }, { r: "flip", d: 0.1, o: [19, 18] }],
  ],
});

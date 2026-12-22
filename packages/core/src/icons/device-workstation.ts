import { icon } from "../icon.js";

// Adapted from Tabler Icons "device-workstation" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const DeviceWorkstation = icon("DeviceWorkstation", "device-workstation", {
  nodes: [
    ["path", { d: "M7.07 20l-4.84 -4.617a.79 .79 0 0 1 -.065 -1.041l2.835 -3.342" }],
    ["path", { d: "M9 20h-5" }],
    [
      "path",
      {
        d: "M6.398 8.063l-1.302 -.896a.95 .95 0 0 0 -1.318 .245l-.611 .889a.95 .95 0 0 0 .245 1.318l1.302 .896c1.041 .716 .635 3.505 2.735 4.949l4.551 -6.62c-2.067 -1.42 -4.559 -.065 -5.602 -.781",
      },
      { r: "swing", a: 10, o: [5, 11] },
    ],
    ["path", { d: "M9 4h10a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-7" }],
    ["path", { d: "M13 20h4" }],
    ["path", { d: "M15 16v4" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M4.5 8.13L4.75 8.13L5.88 9L6.5 9.25L9.13 9.25L9.25 9.13L10.38 9.25L10.38 9.5L7.5 13.5L7.38 13.88L7.25 13.88L6.63 12.5L6.5 11.63L6.13 10.63L5.25 9.63L4.13 8.88L4.13 8.63Z",
      },
      { r: "swing", a: 10, o: [5, 11] },
    ],
    ["path", { d: "M7.07 20l-4.84 -4.617a.79 .79 0 0 1 -.065 -1.041l2.835 -3.342", fill: "none" }],
    ["path", { d: "M9 20h-5", fill: "none" }],
    [
      "path",
      {
        d: "M6.398 8.063l-1.302 -.896a.95 .95 0 0 0 -1.318 .245l-.611 .889a.95 .95 0 0 0 .245 1.318l1.302 .896c1.041 .716 .635 3.505 2.735 4.949l4.551 -6.62c-2.067 -1.42 -4.559 -.065 -5.602 -.781",
        fill: "none",
      },
      { r: "swing", a: 10, o: [5, 11] },
    ],
    ["path", { d: "M4.88 10.69L5.04 10.87L5.42 11.81" }, { r: "swing", a: 10, o: [5, 11] }, "cut"],
    ["path", { d: "M9 4h10a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-7", fill: "none" }],
    ["path", { d: "M13 20h4", fill: "none" }],
    ["path", { d: "M15 16v4", fill: "none" }],
  ],
});

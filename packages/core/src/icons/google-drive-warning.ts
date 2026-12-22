import { icon } from "../icon.js";

// Adapted from Iconoir "google-drive-warning" (MIT, Copyright (c) 2021 Luca Burgio).
export const GoogleDriveWarning = icon("GoogleDriveWarning", "google-drive-warning", {
  nodes: [
    [
      "path",
      {
        d: "M9.14286 3.00375L14.8571 3M9.14286 3.00375L2 15.0038M9.14286 3.00375L14.0446 12.5M14.8571 3L5.575 21M14.8571 3L21.5 14M5.575 21L2 15.0038M5.575 21H12.0036M2 15.0038H12.5",
      },
    ],
    ["path", { d: "M18 16L18 18" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M18 22.01L18.01 21.9989" }, { r: "pop", d: 0.35, o: [18, 22] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M9 5.13L9.13 5.13L9.38 5.75L9.63 6L9.63 6.25L10.88 8.5L9 12.25L8.75 12.5L8.5 13.25L8 14L3.75 14L5.38 11.38L5.63 10.75L6.75 9.13Z" }],
    ["path", { d: "M3.75 16L7 16L5.5 19Z" }],
    [
      "path",
      {
        d: "M9.14286 3.00375L14.8571 3M9.14286 3.00375L2 15.0038M9.14286 3.00375L14.0446 12.5M14.8571 3L5.575 21M14.8571 3L21.5 14M5.575 21L2 15.0038M5.575 21H12.0036M2 15.0038H12.5",
        fill: "none",
      },
    ],
    ["path", { d: "M11.42 7.42L11.76 8.08" }, undefined, "cut"],
    ["path", { d: "M11.8 8.93L11.46 9.59" }, undefined, "cut"],
    ["path", { d: "M9.08 14.2L8.86 14.63" }, undefined, "cut"],
    ["path", { d: "M3.25 15L8.25 15" }, undefined, "cut"],
    ["path", { d: "M18 16L18 18", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M18 22.01L18.01 21.9989", fill: "none" }, { r: "pop", d: 0.35, o: [18, 22] }],
  ],
});

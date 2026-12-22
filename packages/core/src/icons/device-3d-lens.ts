import { icon } from "../icon.js";

// Adapted from Tabler Icons "device-3d-lens" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Device3dLens = icon("Device3dLens", "device-3d-lens", {
  nodes: [
    ["path", { d: "M18.005 14.64a3.98 3.98 0 0 0 .995 -2.64" }, { r: "draw", d: 0.3 }],
    ["path", { d: "M12 4v16" }],
    ["path", { d: "M15 5v14a7 7 0 0 0 0 -14" }, { r: "flip", d: 0, o: [15, 12] }],
    ["path", { d: "M9 5v14a7 7 0 0 1 0 -14" }, { r: "flip", d: 0.1, o: [9, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M7.75 6.25L8 6.25L8 17.75L6.63 17.5L6.25 17.13L4.75 16.25L4.63 15.88L3.5 14.38L3.13 12.13L3 12L3.13 11.88L3.5 9.63L3.88 9.25L4.75 7.75L5.13 7.63L6.63 6.5L7.63 6.38Z" },
      { r: "flip", d: 0.1, o: [9, 12] },
    ],
    [
      "path",
      {
        d: "M16 6.25L17.38 6.5L17.75 6.88L19.25 7.75L19.38 8.13L20.5 9.63L20.88 11.88L21 12L20.88 12.13L20.5 14.38L20.13 14.75L19.25 16.25L18.88 16.38L17.38 17.5L16.38 17.63L16.25 17.75L16 17.75Z",
      },
      { r: "flip", d: 0, o: [15, 12] },
    ],
    ["path", { d: "M18.005 14.64a3.98 3.98 0 0 0 .995 -2.64" }, { r: "draw", d: 0.3 }, "cut"],
    ["path", { d: "M12 4v16", fill: "none" }],
    ["path", { d: "M15 5v14a7 7 0 0 0 0 -14", fill: "none" }, { r: "flip", d: 0, o: [15, 12] }],
    ["path", { d: "M9 5v14a7 7 0 0 1 0 -14", fill: "none" }, { r: "flip", d: 0.1, o: [9, 12] }],
  ],
});

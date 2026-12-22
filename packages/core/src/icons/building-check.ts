import { icon } from "../icon.js";

// Adapted from Tabler Icons "building-check" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BuildingCheck = icon("BuildingCheck", "building-check", {
  nodes: [
    ["path", { d: "M3 21h8.537" }],
    ["path", { d: "M9 8l1 0" }],
    ["path", { d: "M9 12l1 0" }],
    ["path", { d: "M9 16l1 0" }],
    ["path", { d: "M14 8l1 0" }],
    ["path", { d: "M14 12l1 0" }],
    ["path", { d: "M5 21v-16c0 -1.105 .895 -2 2 -2h10c1.105 0 2 .895 2 2v8.536" }],
    ["path", { d: "M15 19l2 2l4 -4" }, { r: "draw" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M6.88 4L17.13 4L17.5 4.13L17.88 4.5L18 4.88L18 13.75L18.13 13.88L15.25 13.88L15.25 13L16 12.25L15.88 11.5L15.25 11L13.75 11L13.13 11.5L13 12.25L13.5 12.88L13.88 13L13.88 14L13.38 14L12.75 14.38L10.88 12.63L11 11.75L10.5 11.13L10.25 11L8.75 11L8 11.75L8 12.25L8.5 12.88L10.13 13.13L12.25 14.88L12 15.38L12 15.88L11 15.88L10.88 15.5L10.25 15L8.75 15L8 15.75L8.13 16.5L8.75 17L10.25 17L11 16.25L11.88 16.25L11.88 20.13L11.75 20L6 20L6 4.88L6.13 4.5L6.5 4.13Z",
      },
    ],
    ["path", { d: "M14.25 13L14.88 13L14.88 13.88L14.25 13.88Z" }],
    ["path", { d: "M3 21h8.537", fill: "none" }],
    ["path", { d: "M9 8l1 0" }, undefined, "cut"],
    ["path", { d: "M9 12l1 0" }, undefined, "cut"],
    ["path", { d: "M9 16l1 0" }, undefined, "cut"],
    ["path", { d: "M14 8l1 0" }, undefined, "cut"],
    ["path", { d: "M14 12l1 0" }, undefined, "cut"],
    ["path", { d: "M5 21v-16c0 -1.105 .895 -2 2 -2h10c1.105 0 2 .895 2 2v8.536", fill: "none" }],
    ["path", { d: "M15 19l2 2l4 -4", fill: "none" }, { r: "draw" }],
  ],
});

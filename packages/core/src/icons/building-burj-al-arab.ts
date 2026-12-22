import { icon } from "../icon.js";

// Adapted from Tabler Icons "building-burj-al-arab" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BuildingBurjAlArab = icon("BuildingBurjAlArab", "building-burj-al-arab", {
  nodes: [
    ["path", { d: "M3 21h18" }],
    ["path", { d: "M7 21v-18" }],
    ["path", { d: "M7 4c5.675 .908 10 5.613 10 11.28a11 11 0 0 1 -1.605 5.72" }, { r: "draw", d: 0.05 }],
    ["path", { d: "M5 9h12" }, { r: "growX", d: 0.35, o: [7, 9] }],
    ["path", { d: "M7 13h4" }, { r: "growX", d: 0.45, o: [7, 13] }],
    ["path", { d: "M7 17h4" }, { r: "growX", d: 0.55, o: [7, 17] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M8 5.25L9.5 5.75L10.75 6.38L11.5 7L11.88 7.13L12.75 8L8 8Z" }, { r: "draw", d: 0.05 }],
    [
      "path",
      {
        d: "M8 10L14.5 10L15.25 11.5L15.38 12.25L15.63 12.63L15.63 13L15.88 13.63L15.88 14.75L16 14.88L16 16.13L15.88 16.25L15.75 17.5L15.25 19.13L14.75 20L8 20L8 18L11.25 18L12 17.25L11.88 16.5L11.25 16L8 16L8 14L11.25 14L12 13.25L11.88 12.5L11.25 12L8 12Z",
      },
      { r: "draw", d: 0.05 },
    ],
    ["path", { d: "M3 21h18", fill: "none" }],
    ["path", { d: "M7 21v-18", fill: "none" }],
    ["path", { d: "M7 4c5.675 .908 10 5.613 10 11.28a11 11 0 0 1 -1.605 5.72", fill: "none" }, { r: "draw", d: 0.05 }],
    ["path", { d: "M15.2 9.28L15.53 9.86" }, { r: "draw", d: 0.05 }, "cut"],
    ["path", { d: "M15.84 20.18L15.67 20.51" }, { r: "draw", d: 0.05 }, "cut"],
    ["path", { d: "M5 9h12", fill: "none" }, { r: "growX", d: 0.35, o: [7, 9] }],
    ["path", { d: "M7.25 9L14.25 9" }, { r: "growX", d: 0.35, o: [7, 9] }, "cut"],
    ["path", { d: "M7 13h4" }, { r: "growX", d: 0.45, o: [7, 13] }, "line"],
    ["path", { d: "M7 17h4" }, { r: "growX", d: 0.55, o: [7, 17] }, "line"],
  ],
});

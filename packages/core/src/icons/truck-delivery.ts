import { icon } from "../icon.js";

// Adapted from Tabler Icons "truck-delivery" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const TruckDelivery = icon("TruckDelivery", "truck-delivery", {
  nodes: [
    ["path", { d: "M5 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "spin", o: [7, 17] }],
    ["path", { d: "M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "spin", o: [17, 17] }],
    ["path", { d: "M5 17h-2v-4m-1 -8h11v12m-4 0h6m4 0h2v-6h-8m0 -5h5l3 5" }],
    ["path", { d: "M3 9l4 0" }, { r: "slide", x: 1, a: 1.5 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M14 7L17.5 7L17.75 7.63L19.25 10L14 10Z" }],
    ["path", { d: "M14 12L20 12L20 16L19.75 15.88L19.38 15.13L18.88 14.63L18 14.13L17.63 14.13L17.5 14L16.5 14L15.5 14.38L14.63 15.13L14.25 15.88L14 16Z" }],
    ["path", { d: "M7 16L7.63 16.25L8 17L7.75 17.63L7 18L6.38 17.75L6 17L6.25 16.38Z" }, { r: "spin", o: [7, 17] }],
    ["path", { d: "M17 16L17.63 16.25L18 17L17.75 17.63L17 18L16.38 17.75L16 17L16.25 16.38Z" }, { r: "spin", o: [17, 17] }],
    ["path", { d: "M5 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "spin", o: [7, 17] }],
    ["path", { d: "M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "spin", o: [17, 17] }],
    ["path", { d: "M18.96 16.81L18.85 16.23L18.41 15.59L17.77 15.15L17 15L16.23 15.15L15.59 15.59L15.15 16.23L15.04 16.81" }, { r: "spin", o: [17, 17] }, "cut"],
    ["path", { d: "M5 17h-2v-4m-1 -8h11v12m-4 0h6m4 0h2v-6h-8m0 -5h5l3 5", fill: "none" }],
    ["path", { d: "M20.25 11L13.5 11" }, undefined, "cut"],
    ["path", { d: "M3 9l4 0", fill: "none" }, { r: "slide", x: 1, a: 1.5 }],
  ],
});

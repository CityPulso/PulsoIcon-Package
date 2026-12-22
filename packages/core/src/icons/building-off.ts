import { icon } from "../icon.js";

// Adapted from Tabler Icons "building-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BuildingOff = icon("BuildingOff", "building-off", {
  nodes: [
    ["path", { d: "M3 21h18" }],
    ["path", { d: "M9 12h1" }, { r: "blink", d: 0.1, o: [9.5, 12] }],
    ["path", { d: "M9 16h1" }, { r: "blink", d: 0.2, o: [9.5, 16] }],
    ["path", { d: "M14 8h1" }, { r: "blink", d: 0.15, o: [14.5, 8] }],
    ["path", { d: "M14 16h1" }, { r: "blink", d: 0.25, o: [14.5, 16] }],
    ["path", { d: "M5 21v-16" }],
    ["path", { d: "M7 3h10c1 0 2 1 2 2v10" }],
    ["path", { d: "M19 19v2" }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M6 7.38L9.63 11L8.75 11L8.5 11.13L8 11.75L8.13 12.5L8.75 13L10.25 13L11 12.38L13.63 15L13 15.75L13.13 16.5L13.75 17L15.25 17L15.5 16.88L18 19.38L18 20L6 20Z" },
      { r: "draw", d: 0.15 },
    ],
    ["path", { d: "M3 21h18", fill: "none" }],
    ["path", { d: "M9 12h1" }, { r: "blink", d: 0.1, o: [9.5, 12] }, "cut"],
    ["path", { d: "M9 16h1" }, { r: "blink", d: 0.2, o: [9.5, 16] }, "cut"],
    ["path", { d: "M14 8h1", fill: "none" }, { r: "blink", d: 0.15, o: [14.5, 8] }],
    ["path", { d: "M14 16h1" }, { r: "blink", d: 0.25, o: [14.5, 16] }, "cut"],
    ["path", { d: "M5 21v-16", fill: "none" }],
    ["path", { d: "M7 3h10c1 0 2 1 2 2v10", fill: "none" }],
    ["path", { d: "M19 19v2", fill: "none" }],
    ["path", { d: "M19 19.75L19 20.5" }, undefined, "cut"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});

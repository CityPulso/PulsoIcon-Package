import { icon } from "../icon.js";

// Adapted from Tabler Icons "details-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const DetailsOff = icon("DetailsOff", "details-off", {
  nodes: [
    ["path", { d: "M5 19h14" }],
    ["path", { d: "M20.986 16.984a2 2 0 0 0 -.146 -.734l-7.1 -12.25a2 2 0 0 0 -3.5 0l-.821 1.417m-1.469 2.534l-4.81 8.299a2 2 0 0 0 1.75 2.75" }, { r: "wobble", o: [12, 12] }],
    ["path", { d: "M12 3v5m0 4v7" }, { r: "grow", o: [12, 19] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M8.13 9.63L11 12.38L11 18L4.75 18L4.13 17.5L4 17.13L4.13 16.5L4.75 15.63Z" }, { r: "wobble", o: [12, 12] }],
    ["path", { d: "M13 14.38L16.63 18L13 18Z" }, { r: "draw", d: 0.2 }],
    ["path", { d: "M5 19h14", fill: "none" }],
    [
      "path",
      { d: "M20.986 16.984a2 2 0 0 0 -.146 -.734l-7.1 -12.25a2 2 0 0 0 -3.5 0l-.821 1.417m-1.469 2.534l-4.81 8.299a2 2 0 0 0 1.75 2.75", fill: "none" },
      { r: "wobble", o: [12, 12] },
    ],
    ["path", { d: "M12 3v5m0 4v7", fill: "none" }, { r: "grow", o: [12, 19] }],
    ["path", { d: "M12 12.75L12 18.5" }, { r: "grow", o: [12, 19] }, "cut"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.2 }],
  ],
});

import { icon } from "../icon.js";

// Adapted from Tabler Icons "battery-vertical-exclamation" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BatteryVerticalExclamation = icon("BatteryVerticalExclamation", "battery-vertical-exclamation", {
  nodes: [
    [
      "path",
      {
        d: "M17 12v-5c0 -1.105 -.895 -2 -2 -2h-.5c-.276 0 -.5 -.224 -.5 -.5s-.224 -.5 -.5 -.5h-3c-.276 0 -.5 .224 -.5 .5s-.224 .5 -.5 .5h-.5c-1.105 0 -2 .895 -2 2v11c0 1.105 .895 2 2 2h6",
      },
      { r: "draw", d: 0 },
    ],
    ["path", { d: "M19 16v3" }, { r: "draw", d: 0.2 }],
    ["path", { d: "M19 22v.01" }, { r: "pop", d: 0.4, o: [19, 22] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11 5L13 5L13.75 5.88L14 6L15.13 6L15.5 6.13L15.88 6.5L16 6.88L16 12.25L16.5 12.88L17.25 13.13L16.88 13.25L16.25 13.88L16 14.38L16 14.88L15.88 15L15.88 19.63L15.25 19L8.88 19L8.5 18.88L8.13 18.5L8 18.13L8 6.88L8.13 6.5L8.5 6.13L8.88 6L10 6Z",
      },
      { r: "draw", d: 0 },
    ],
    [
      "path",
      {
        d: "M17 12v-5c0 -1.105 -.895 -2 -2 -2h-.5c-.276 0 -.5 -.224 -.5 -.5s-.224 -.5 -.5 -.5h-3c-.276 0 -.5 .224 -.5 .5s-.224 .5 -.5 .5h-.5c-1.105 0 -2 .895 -2 2v11c0 1.105 .895 2 2 2h6",
        fill: "none",
      },
      { r: "draw", d: 0 },
    ],
    ["path", { d: "M19 16v3", fill: "none" }, { r: "draw", d: 0.2 }],
    ["path", { d: "M19 22v.01", fill: "none" }, { r: "pop", d: 0.4, o: [19, 22] }],
  ],
});

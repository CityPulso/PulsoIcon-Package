import { icon } from "../icon.js";

// Adapted from Tabler Icons "battery-vertical-charging" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BatteryVerticalCharging = icon("BatteryVerticalCharging", "battery-vertical-charging", {
  nodes: [
    [
      "path",
      { d: "M7 18v-11a2 2 0 0 1 2 -2h.5a.5 .5 0 0 0 .5 -.5a.5 .5 0 0 1 .5 -.5h3a.5 .5 0 0 1 .5 .5a.5 .5 0 0 0 .5 .5h.5a2 2 0 0 1 2 2v11a2 2 0 0 1 -2 2h-6a2 2 0 0 1 -2 -2" },
      { r: "pulse", d: 0, a: 0.05, o: [12, 12] },
    ],
    ["path", { d: "M12.667 8l-2.667 4h4l-2.667 4" }, { r: "flicker", d: 0.1 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M11 5L13 5L14 6L15.13 6L15.5 6.13L15.88 6.5L16 6.88L16 18.13L15.88 18.5L15.5 18.88L15.13 19L8.88 19L8.5 18.88L8.13 18.5L8 18.13L8 6.88L8.13 6.5L8.5 6.13L8.88 6L10 6Z",
      },
      { r: "pulse", d: 0, a: 0.05, o: [12, 12] },
    ],
    [
      "path",
      {
        d: "M7 18v-11a2 2 0 0 1 2 -2h.5a.5 .5 0 0 0 .5 -.5a.5 .5 0 0 1 .5 -.5h3a.5 .5 0 0 1 .5 .5a.5 .5 0 0 0 .5 .5h.5a2 2 0 0 1 2 2v11a2 2 0 0 1 -2 2h-6a2 2 0 0 1 -2 -2",
        fill: "none",
      },
      { r: "pulse", d: 0, a: 0.05, o: [12, 12] },
    ],
    ["path", { d: "M12.667 8l-2.667 4h4l-2.667 4" }, { r: "flicker", d: 0.1 }, "cut"],
  ],
});

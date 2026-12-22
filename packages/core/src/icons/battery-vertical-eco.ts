import { icon } from "../icon.js";

// Adapted from Tabler Icons "battery-vertical-eco" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BatteryVerticalEco = icon("BatteryVerticalEco", "battery-vertical-eco", {
  nodes: [
    [
      "path",
      { d: "M7 18v-11c0 -1.105 .895 -2 2 -2h.5c.276 0 .5 -.224 .5 -.5s.224 -.5 .5 -.5h3c.276 0 .5 .224 .5 .5s.224 .5 .5 .5h.5c1.105 0 2 .895 2 2v1m-8 12c-1.105 0 -2 -.895 -2 -2" },
      { r: "draw", d: 0 },
    ],
    ["path", { d: "M13 17.143c0 -2.84 2.09 -5.143 4.667 -5.143h2.333v.857c0 2.84 -2.09 5.143 -4.667 5.143h-2.333l0 -.857" }, { r: "sway", d: 0.05, o: [13, 20] }],
    ["path", { d: "M13 21v-3" }, { r: "sway", d: 0.05, o: [13, 20] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M17.5 13L19 13L18.75 14.38L17.88 15.88L16.88 16.63L16.63 16.63L16.25 16.88L14 17L14.25 15.63L15.13 14.13L16.13 13.38Z" }, { r: "sway", d: 0.05, o: [13, 20] }],
    [
      "path",
      {
        d: "M7 18v-11c0 -1.105 .895 -2 2 -2h.5c.276 0 .5 -.224 .5 -.5s.224 -.5 .5 -.5h3c.276 0 .5 .224 .5 .5s.224 .5 .5 .5h.5c1.105 0 2 .895 2 2v1m-8 12c-1.105 0 -2 -.895 -2 -2",
        fill: "none",
      },
      { r: "draw", d: 0 },
    ],
    ["path", { d: "M13 17.143c0 -2.84 2.09 -5.143 4.667 -5.143h2.333v.857c0 2.84 -2.09 5.143 -4.667 5.143h-2.333l0 -.857", fill: "none" }, { r: "sway", d: 0.05, o: [13, 20] }],
    ["path", { d: "M13 21v-3", fill: "none" }, { r: "sway", d: 0.05, o: [13, 20] }],
  ],
});

import { icon } from "../icon.js";

// Adapted from Tabler Icons "gas-station-pin" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const GasStationPin = icon("GasStationPin", "gas-station-pin", {
  nodes: [
    ["path", { d: "M14 11h1c.518 0 .991 .197 1.346 .521" }],
    ["path", { d: "M20 11.072v-2.072l-3 -3" }],
    ["path", { d: "M4 20v-14c0 -1.105 .895 -2 2 -2h6c1.105 0 2 .895 2 2v7.101" }],
    ["path", { d: "M3 20h9.291" }],
    ["path", { d: "M18 7v1a1 1 0 0 0 1 1h1" }],
    ["path", { d: "M4 11l10 0" }],
    ["path", { d: "M21.121 20.121a3 3 0 1 0 -4.242 0c.418 .419 1.125 1.045 2.121 1.879c1.051 -.89 1.759 -1.516 2.121 -1.879" }, { r: "bounce", y: -1, a: 2 }],
    ["path", { d: "M19 18v.01" }, { r: "bounce", y: -1, a: 2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5.88 5L12.13 5L12.5 5.13L12.88 5.5L13 5.88L13 10L5 10L5 5.88L5.13 5.5L5.5 5.13Z" }],
    [
      "path",
      {
        d: "M18.63 16.13L19.38 16.13L20.13 16.38L20.63 17L20.88 17.63L20.88 18.5L20.63 19L20.25 19.63L19.13 20.63L18.88 20.63L17.75 19.63L17.13 18.5L17.13 17.63L17.38 17L17.88 16.38Z",
      },
      { r: "bounce", y: -1, a: 2 },
    ],
    ["path", { d: "M14 11h1c.518 0 .991 .197 1.346 .521", fill: "none" }],
    ["path", { d: "M20 11.072v-2.072l-3 -3", fill: "none" }],
    ["path", { d: "M4 20v-14c0 -1.105 .895 -2 2 -2h6c1.105 0 2 .895 2 2v7.101", fill: "none" }],
    ["path", { d: "M3 20h9.291", fill: "none" }],
    ["path", { d: "M18 7v1a1 1 0 0 0 1 1h1", fill: "none" }],
    ["path", { d: "M4 11l10 0", fill: "none" }],
    ["path", { d: "M21.121 20.121a3 3 0 1 0 -4.242 0c.418 .419 1.125 1.045 2.121 1.879c1.051 -.89 1.759 -1.516 2.121 -1.879", fill: "none" }, { r: "bounce", y: -1, a: 2 }],
    ["path", { d: "M19 18v.01" }, { r: "bounce", y: -1, a: 2 }, "cut"],
  ],
});

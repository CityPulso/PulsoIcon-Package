import { icon } from "../icon.js";

// Adapted from Tabler Icons "gas-station-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const GasStationOff = icon("GasStationOff", "gas-station-off", {
  nodes: [
    ["path", { d: "M15 11a2 2 0 0 1 2 2m3 3v-7l-3 -3" }, { r: "swing", d: 0, a: 8, o: [17, 6] }],
    ["path", { d: "M4 20v-14c0 -.548 .22 -1.044 .577 -1.405m3.423 -.595h4a2 2 0 0 1 2 2v4m0 4v6" }, { r: "pulse", d: 0, a: 0.04, o: [9, 12] }],
    ["path", { d: "M3 20h12" }, { r: "pulse", d: 0, a: 0.04, o: [9, 12] }],
    ["path", { d: "M18 7v1a1 1 0 0 0 1 1h1" }, { r: "swing", d: 0, a: 8, o: [17, 6] }],
    ["path", { d: "M4 11h7" }, { r: "pulse", d: 0, a: 0.04, o: [9, 12] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5 6.38L8.63 10L5 10Z" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M5 12L10.63 12L13 14.38L13 19L5 19Z" }, { r: "pulse", d: 0, a: 0.04, o: [9, 12] }],
    ["path", { d: "M15 11a2 2 0 0 1 2 2m3 3v-7l-3 -3", fill: "none" }, { r: "swing", d: 0, a: 8, o: [17, 6] }],
    ["path", { d: "M4 20v-14c0 -.548 .22 -1.044 .577 -1.405m3.423 -.595h4a2 2 0 0 1 2 2v4m0 4v6", fill: "none" }, { r: "pulse", d: 0, a: 0.04, o: [9, 12] }],
    ["path", { d: "M14 14.75L14 15.75" }, { r: "pulse", d: 0, a: 0.04, o: [9, 12] }, "cut"],
    ["path", { d: "M3 20h12", fill: "none" }, { r: "pulse", d: 0, a: 0.04, o: [9, 12] }],
    ["path", { d: "M18 7v1a1 1 0 0 0 1 1h1", fill: "none" }, { r: "swing", d: 0, a: 8, o: [17, 6] }],
    ["path", { d: "M4 11h7", fill: "none" }, { r: "pulse", d: 0, a: 0.04, o: [9, 12] }],
    ["path", { d: "M4.5 11L10.25 11" }, { r: "pulse", d: 0, a: 0.04, o: [9, 12] }, "cut"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});

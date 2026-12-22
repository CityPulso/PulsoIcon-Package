import { icon } from "../icon.js";

// Adapted from Tabler Icons "temperature-celsius" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ThermometerCelsius = icon("ThermometerCelsius", "thermometer-celsius", {
  nodes: [
    ["path", { d: "M4 8a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "pop", o: [6, 8] }],
    ["path", { d: "M20 9a3 3 0 0 0 -3 -3h-1a3 3 0 0 0 -3 3v6a3 3 0 0 0 3 3h1a3 3 0 0 0 3 -3" }, { r: "draw", d: 0.15, o: [16.5, 12] }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M4 8a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "pop", o: [6, 8] }],
    ["path", { d: "M20 9a3 3 0 0 0 -3 -3h-1a3 3 0 0 0 -3 3v6a3 3 0 0 0 3 3h1a3 3 0 0 0 3 -3", fill: "none" }, { r: "draw", d: 0.15, o: [16.5, 12] }],
  ],
});

import { icon } from "../icon.js";

// Adapted from Tabler Icons "temperature-fahrenheit" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ThermometerFahrenheit = icon("ThermometerFahrenheit", "thermometer-fahrenheit", {
  nodes: [
    ["path", { d: "M4 8a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "pop", o: [6, 8] }],
    ["path", { d: "M13 12l5 0" }, { r: "draw", d: 0.15, o: [15.5, 12] }],
    ["path", { d: "M20 6h-6a1 1 0 0 0 -1 1v11" }, { r: "draw", d: 0.1, o: [16.5, 12] }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M4 8a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", fill: "none" }, { r: "pop", o: [6, 8] }],
    ["path", { d: "M13 12l5 0", fill: "none" }, { r: "draw", d: 0.15, o: [15.5, 12] }],
    ["path", { d: "M20 6h-6a1 1 0 0 0 -1 1v11", fill: "none" }, { r: "draw", d: 0.1, o: [16.5, 12] }],
  ],
});

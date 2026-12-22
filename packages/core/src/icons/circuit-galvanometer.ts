import { icon } from "../icon.js";

// Adapted from Tabler Icons "circuit-galvanometer" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CircuitGalvanometer = icon("CircuitGalvanometer", "circuit-galvanometer", {
  nodes: [
    ["path", { d: "M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" }, { r: "pulse", o: [12, 12] }],
    ["path", { d: "M5 12h-3" }],
    ["path", { d: "M19 12h3" }],
    ["path", { d: "M9 15l6 -6" }, { r: "tilt", d: 0.1, a: 14, o: [12, 12] }],
    ["path", { d: "M12 9h3v3" }, { r: "tilt", d: 0.1, a: 14, o: [12, 12] }],
  ],
});

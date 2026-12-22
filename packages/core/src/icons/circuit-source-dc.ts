import { icon } from "../icon.js";

// Adapted from Tabler Icons "circuit-source-dc" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CircuitSourceDc = icon("CircuitSourceDc", "circuit-source-dc", {
  nodes: [
    ["path", { d: "M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" }, { r: "pulse", o: [12, 12] }],
    ["path", { d: "M5 12h-3" }],
    ["path", { d: "M19 12h3" }],
    ["path", { d: "M10.5 9.5h3" }, { r: "pop", o: [12, 9.5] }],
    ["path", { d: "M12 8v3" }, { r: "pop", o: [12, 9.5] }],
    ["path", { d: "M10.5 15h3" }, { r: "pop", d: 0.15, o: [12, 15] }],
  ],
});

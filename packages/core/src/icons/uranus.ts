import { icon } from "../icon.js";

// Adapted from Tabler Icons "uranus" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Uranus = icon("Uranus", "uranus", {
  nodes: [
    ["path", { d: "M6 4v9" }, { r: "draw" }],
    ["path", { d: "M18 4v9" }, { r: "draw" }],
    ["path", { d: "M6 8.5h12" }, { r: "draw", d: 0.15 }],
    ["path", { d: "M12 4v11.5" }, { r: "draw", d: 0.3 }],
    ["path", { d: "M9.5 18a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0" }, { r: "pop", d: 0.45, o: [12, 18] }],
  ],
});

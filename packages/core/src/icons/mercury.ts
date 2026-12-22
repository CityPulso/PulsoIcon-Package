import { icon } from "../icon.js";

// Adapted from Tabler Icons "mercury" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Mercury = icon("Mercury", "mercury", {
  nodes: [
    ["path", { d: "M9 3a3 3 0 0 0 6 0" }, { r: "draw" }],
    ["path", { d: "M8.5 12a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0" }, { r: "pulse", a: 0.1, o: [12, 12] }],
    ["path", { d: "M12 15.5v5.5" }, { r: "draw", d: 0.2 }],
    ["path", { d: "M9.5 18.5h5" }, { r: "draw", d: 0.35 }],
  ],
});

import { icon } from "../icon.js";

// Adapted from Tabler Icons "border-all-open-right" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BorderAllOpenRight = icon("BorderAllOpenRight", "border-all-open-right", {
  nodes: [
    ["path", { d: "M17 4h-11a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h11" }, { r: "draw" }],
    ["path", { d: "M4 12h13" }, { r: "growX", d: 0.15, o: [4, 12] }],
    ["path", { d: "M12 4v16" }, { r: "grow", d: 0.25, o: [12, 12] }],
  ],
});

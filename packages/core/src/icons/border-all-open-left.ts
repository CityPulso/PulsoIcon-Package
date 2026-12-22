import { icon } from "../icon.js";

// Adapted from Tabler Icons "border-all-open-left" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BorderAllOpenLeft = icon("BorderAllOpenLeft", "border-all-open-left", {
  nodes: [
    ["path", { d: "M7 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-11" }, { r: "draw" }],
    ["path", { d: "M7 12h13" }, { r: "growX", d: 0.15, o: [20, 12] }],
    ["path", { d: "M12 4v16" }, { r: "grow", d: 0.25, o: [12, 12] }],
  ],
});

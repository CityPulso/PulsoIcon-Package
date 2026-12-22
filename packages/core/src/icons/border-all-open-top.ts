import { icon } from "../icon.js";

// Adapted from Tabler Icons "border-all-open-top" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BorderAllOpenTop = icon("BorderAllOpenTop", "border-all-open-top", {
  nodes: [
    ["path", { d: "M4 7v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-11" }, { r: "draw" }],
    ["path", { d: "M4 12h16" }, { r: "growX", d: 0.15, o: [12, 12] }],
    ["path", { d: "M12 7v13" }, { r: "grow", d: 0.25, o: [12, 20] }],
  ],
});

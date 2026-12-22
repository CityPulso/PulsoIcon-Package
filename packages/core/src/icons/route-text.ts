import { icon } from "../icon.js";

// Adapted from Tabler Icons "route-text" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const RouteText = icon("RouteText", "route-text", {
  nodes: [
    ["path", { d: "M3 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "pop", o: [5, 5] }],
    ["path", { d: "M17 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }, { r: "pop", d: 0.4, o: [19, 19] }],
    ["path", { d: "M5 7v9a3 3 0 0 0 3 3h5" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M19 17v-9a3 3 0 0 0 -3 -3h-5" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M9 10h6" }, { r: "growX", d: 0.3, o: [9, 10] }],
    ["path", { d: "M9 14h3" }, { r: "growX", d: 0.4, o: [9, 14] }],
  ],
});

import { icon } from "../icon.js";

// Adapted from Tabler Icons "map-key" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const MapKey = icon("MapKey", "map-key", {
  nodes: [
    ["path", { d: "M11.229 18.114l-2.229 -1.114l-6 3v-13l6 -3l6 3l6 -3v7.085" }],
    ["path", { d: "M9 4v13" }],
    ["path", { d: "M15 7v6.685" }],
    ["path", { d: "M17 20l-1 -1" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
    ["path", { d: "M18.586 18.414a2 2 0 0 0 2.828 -2.828a2 2 0 1 0 -2.828 2.828" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
    ["path", { d: "M14 21l1 1l3.5 -3.5" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
  ],
});

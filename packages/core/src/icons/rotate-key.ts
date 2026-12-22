import { icon } from "../icon.js";

// Adapted from Tabler Icons "rotate-key" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const RotateKey = icon("RotateKey", "rotate-key", {
  nodes: [
    ["path", { d: "M13 4.05a8 8 0 0 1 6.95 6.95" }],
    ["path", { d: "M10.187 19.792a8 8 0 0 1 -1.187 -15.242m-5 -.5h5v5" }],
    ["path", { d: "M17 20l-1 -1" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
    ["path", { d: "M18.586 18.414a2 2 0 0 0 2.828 -2.828a2 2 0 1 0 -2.828 2.828" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
    ["path", { d: "M14 21l1 1l3.5 -3.5" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
  ],
});

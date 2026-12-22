import { icon } from "../icon.js";

// Adapted from Tabler Icons "photo-key" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const PhotoKey = icon("PhotoKey", "photo-key", {
  nodes: [
    ["path", { d: "M15 8h.01" }],
    ["path", { d: "M10 21h-4c-1.657 0 -3 -1.343 -3 -3v-12c0 -1.657 1.343 -3 3 -3h12c1.657 0 3 1.343 3 3v5.085" }],
    ["path", { d: "M3 16l5 -5c.928 -.893 2.072 -.893 3 0l3.532 3.532" }],
    ["path", { d: "M14 14l1 -1c.376 -.361 .787 -.577 1.204 -.645" }],
    ["path", { d: "M17 20l-1 -1" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
    ["path", { d: "M18.586 18.414a2 2 0 0 0 2.828 -2.828a2 2 0 1 0 -2.828 2.828" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
    ["path", { d: "M14 21l1 1l3.5 -3.5" }, { r: "turn", d: 0.1, a: 45, o: [20, 17] }],
  ],
});

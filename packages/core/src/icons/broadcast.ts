import { icon } from "../icon.js";

// Adapted from Tabler Icons "broadcast" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Broadcast = icon("Broadcast", "broadcast", {
  nodes: [
    ["path", { d: "M18.364 19.364a9 9 0 1 0 -12.728 0" }, { r: "fade", d: 0.25, o: [12, 13] }],
    ["path", { d: "M15.536 16.536a5 5 0 1 0 -7.072 0" }, { r: "fade", d: 0.1, o: [12, 13] }],
    ["path", { d: "M11 13a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" }, { r: "pop", d: 0, o: [12, 13] }],
  ],
  // Strokes only: filling would close the shapes this icon is made of.
  solid: [
    ["path", { d: "M18.364 19.364a9 9 0 1 0 -12.728 0", fill: "none" }, { r: "fade", d: 0.25, o: [12, 13] }],
    ["path", { d: "M15.536 16.536a5 5 0 1 0 -7.072 0", fill: "none" }, { r: "fade", d: 0.1, o: [12, 13] }],
    ["path", { d: "M11 13a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", fill: "none" }, { r: "pop", d: 0, o: [12, 13] }],
  ],
});

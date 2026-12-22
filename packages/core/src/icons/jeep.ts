import { icon } from "../icon.js";

// Drawn after Phosphor Icons "jeep" (MIT, Copyright (c) 2023 Phosphor Icons).
export const Jeep = icon("Jeep", "jeep", {
  nodes: [
    ["path", { d: "M4 11l1.6-5.3A1 1 0 0 1 6.6 5h10.8a1 1 0 0 1 1 .7L20 11" }, { r: "bounce", y: -1, a: 1, o: [12, 8] }],
    ["path", { d: "M2 11h20" }, { r: "bounce", y: -1, a: 1, o: [12, 11] }],
    ["path", { d: "M4 11v6a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-6" }, { r: "bounce", y: -1, a: 1, o: [12, 14] }],
    ["path", { d: "M5 18v2a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-2" }],
    ["path", { d: "M16 18v2a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-2" }],
    ["path", { d: "M10.5 13.5v2" }, { r: "bounce", y: -1, a: 1, o: [12, 14] }],
    ["path", { d: "M13.5 13.5v2" }, { r: "bounce", y: -1, a: 1, o: [12, 14] }],
    ["path", { d: "M7 14.5h.01" }, { r: "flicker", d: 0.15, o: [7, 14.5] }],
    ["path", { d: "M17 14.5h.01" }, { r: "flicker", d: 0.21, o: [17, 14.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6.63 6L17.38 6L18.63 10L5.38 10Z" }, { r: "bounce", y: -1, a: 1, o: [12, 8] }],
    ["path", { d: "M5 12L19 12L19 17L5 17Z" }, { r: "bounce", y: -1, a: 1, o: [12, 14] }],
    ["path", { d: "M4 11l1.6-5.3A1 1 0 0 1 6.6 5h10.8a1 1 0 0 1 1 .7L20 11", fill: "none" }, { r: "bounce", y: -1, a: 1, o: [12, 8] }],
    ["path", { d: "M2 11h20" }, { r: "bounce", y: -1, a: 1, o: [12, 11] }, "line"],
    ["path", { d: "M4 11v6a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-6", fill: "none" }, { r: "bounce", y: -1, a: 1, o: [12, 14] }],
    ["path", { d: "M5 18v2a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-2", fill: "none" }],
    ["path", { d: "M16 18v2a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-2", fill: "none" }],
    ["path", { d: "M10.5 13.5v2" }, { r: "bounce", y: -1, a: 1, o: [12, 14] }, "cut"],
    ["path", { d: "M13.5 13.5v2" }, { r: "bounce", y: -1, a: 1, o: [12, 14] }, "cut"],
    ["path", { d: "M7 14.5h.01" }, { r: "flicker", d: 0.15, o: [7, 14.5] }, "cut"],
    ["path", { d: "M17 14.5h.01" }, { r: "flicker", d: 0.21, o: [17, 14.5] }, "cut"],
  ],
});

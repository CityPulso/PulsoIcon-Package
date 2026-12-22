import { icon } from "../icon.js";

// Adapted from Tabler Icons "color-swatch-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const ColorSwatchOff = icon("ColorSwatchOff", "color-swatch-off", {
  nodes: [
    ["path", { d: "M13 13v4a4 4 0 0 0 6.832 2.825m1.168 -2.825v-12a2 2 0 0 0 -2 -2h-4a2 2 0 0 0 -2 2v4" }],
    ["path", { d: "M13 7.35l-2 -2a2 2 0 0 0 -2.11 -.461m-2.13 1.874l-1.416 1.415a2 2 0 0 0 0 2.828l9 9" }, { r: "turn", a: -12, o: [12, 17] }],
    ["path", { d: "M7.3 13h-2.3a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h12" }, { r: "turn", d: 0.05, a: -6, o: [12, 17] }],
    ["path", { d: "M17 17v.01" }, { r: "pop", d: 0.15, o: [17, 17] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6.75 8.13L12 13.38L12 16.25L5.88 10.13L5.75 9.75L5.88 9.13Z" }, { r: "turn", a: -12, o: [12, 17] }],
    ["path", { d: "M4.88 14L6.88 14L12.88 20L4.88 20L4.5 19.88L4.13 19.5L4 19.13L4 14.88L4.13 14.5L4.5 14.13Z" }, { r: "turn", d: 0.05, a: -6, o: [12, 17] }],
    ["path", { d: "M14 15.38L18.25 19.63L18.13 19.75L16.75 20L16.63 19.88L15.75 19.75L15 19.25L14.13 17.88Z" }],
    ["path", { d: "M13 13v4a4 4 0 0 0 6.832 2.825m1.168 -2.825v-12a2 2 0 0 0 -2 -2h-4a2 2 0 0 0 -2 2v4", fill: "none" }],
    ["path", { d: "M13 13.75L13 17L13.17 18.16L13.67 19.22L14.46 20.09L15.07 20.46" }, undefined, "cut"],
    ["path", { d: "M13 7.35l-2 -2a2 2 0 0 0 -2.11 -.461m-2.13 1.874l-1.416 1.415a2 2 0 0 0 0 2.828l9 9", fill: "none" }, { r: "turn", a: -12, o: [12, 17] }],
    ["path", { d: "M6.23 11.89L14.34 20.01" }, { r: "turn", a: -12, o: [12, 17] }, "cut"],
    ["path", { d: "M7.3 13h-2.3a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h12", fill: "none" }, { r: "turn", d: 0.05, a: -6, o: [12, 17] }],
    ["path", { d: "M17 17v.01", fill: "none" }, { r: "pop", d: 0.15, o: [17, 17] }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});

import { icon } from "../icon.js";

export const HeadphoneOff = icon("HeadphoneOff", "headphone-off", {
  nodes: [
    ["path", { d: "M21 14h-1.343" }, { r: "pulse", a: 0.05, o: [12, 12] }],
    ["path", { d: "M9.128 3.47A9 9 0 0 1 21 12v3.343" }, { r: "pulse", a: 0.05, o: [12, 12] }],
    ["path", { d: "m2 2 20 20" }, { r: "draw", d: 0.15, o: [12, 12] }],
    ["path", { d: "M20.414 20.414A2 2 0 0 1 19 21h-1a2 2 0 0 1-2-2v-3" }, { r: "pulse", a: 0.05, o: [12, 12] }],
    ["path", { d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 2.636-6.364" }, { r: "pulse", a: 0.05, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 15L6.13 15L6.5 15.13L6.88 15.5L7 15.88L7 19.13L6.88 19.5L6.5 19.88L6.13 20L4.88 20L4.5 19.88L4.13 19.5L4 19.13Z" }, { r: "pulse", a: 0.05, o: [12, 12] }],
    ["path", { d: "M21 14h-1.343", fill: "none" }, { r: "pulse", a: 0.05, o: [12, 12] }],
    ["path", { d: "M9.128 3.47A9 9 0 0 1 21 12v3.343", fill: "none" }, { r: "pulse", a: 0.05, o: [12, 12] }],
    ["path", { d: "m2 2 20 20", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
    ["path", { d: "M20.414 20.414A2 2 0 0 1 19 21h-1a2 2 0 0 1-2-2v-3", fill: "none" }, { r: "pulse", a: 0.05, o: [12, 12] }],
    ["path", { d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 2.636-6.364", fill: "none" }, { r: "pulse", a: 0.05, o: [12, 12] }],
  ],
});

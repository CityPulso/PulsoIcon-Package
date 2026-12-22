import { icon } from "../icon.js";

// Adapted from Tabler Icons "traffic-cone-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const TrafficConeOff = icon("TrafficConeOff", "traffic-cone-off", {
  nodes: [
    ["path", { d: "M4 20h16" }],
    ["path", { d: "M9.4 10h.6m4 0h.6" }, { r: "wobble", a: 4, o: [12, 20] }],
    ["path", { d: "M7.8 15h7.2" }, { r: "wobble", a: 4, o: [12, 20] }],
    ["path", { d: "M6 20l3.5 -10.5" }, { r: "wobble", a: 4, o: [12, 20] }],
    ["path", { d: "M10.5 6.5l.5 -1.5h2l2 6m2 6l1 3" }, { r: "wobble", a: 4, o: [12, 20] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M10 11.38L12.63 14L9.13 14Z" }, { r: "draw", d: 0.15, o: [12, 12] }],
    ["path", { d: "M8.38 16L14.63 16L16.13 17.5L16.63 19L7.38 19Z" }],
    ["path", { d: "M4 20h16", fill: "none" }],
    ["path", { d: "M9.4 10h.6m4 0h.6", fill: "none" }, { r: "wobble", a: 4, o: [12, 20] }],
    ["path", { d: "M7.8 15h7.2", fill: "none" }, { r: "wobble", a: 4, o: [12, 20] }],
    ["path", { d: "M8.3 15L14.26 15" }, { r: "wobble", a: 4, o: [12, 20] }, "cut"],
    ["path", { d: "M6 20l3.5 -10.5", fill: "none" }, { r: "wobble", a: 4, o: [12, 20] }],
    ["path", { d: "M10.5 6.5l.5 -1.5h2l2 6m2 6l1 3" }, { r: "wobble", a: 4, o: [12, 20] }, "line"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
});

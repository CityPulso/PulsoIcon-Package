import { icon } from "../icon.js";

export const TestTubes = icon("TestTubes", "test-tubes", {
  nodes: [
    ["path", { d: "M9 2v17.5A2.5 2.5 0 0 1 6.5 22A2.5 2.5 0 0 1 4 19.5V2" }, { r: "sway", a: 8, o: [6.5, 2] }],
    ["path", { d: "M20 2v17.5a2.5 2.5 0 0 1-2.5 2.5a2.5 2.5 0 0 1-2.5-2.5V2" }, { r: "sway", d: 0.08, a: -8, o: [17.5, 2] }],
    ["path", { d: "M3 2h7" }, { r: "sway", a: 8, o: [6.5, 2] }],
    ["path", { d: "M14 2h7" }, { r: "sway", d: 0.08, a: -8, o: [17.5, 2] }],
    ["path", { d: "M9 16H4" }, { r: "redraw", d: 0.1, o: [6.5, 16] }],
    ["path", { d: "M20 16h-5" }, { r: "redraw", d: 0.18, o: [17.5, 16] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M5 3L8 3L8 15L5 15Z" }, { r: "sway", a: 8, o: [6.5, 2] }],
    ["path", { d: "M16 3L19 3L19 15L16 15Z" }, { r: "sway", d: 0.08, a: -8, o: [17.5, 2] }],
    ["path", { d: "M5 17L8 17L8 19.75L7.75 20.38L7.38 20.75L6.75 21L6.25 21L5.63 20.75L5.25 20.38L5 19.75Z" }, { r: "sway", a: 8, o: [6.5, 2] }],
    ["path", { d: "M16 17L19 17L19 19.75L18.75 20.38L18.38 20.75L17.75 21L17.25 21L16.63 20.75L16.25 20.38L16 19.75Z" }, { r: "sway", d: 0.08, a: -8, o: [17.5, 2] }],
    ["path", { d: "M9 2v17.5A2.5 2.5 0 0 1 6.5 22A2.5 2.5 0 0 1 4 19.5V2", fill: "none" }, { r: "sway", a: 8, o: [6.5, 2] }],
    ["path", { d: "M20 2v17.5a2.5 2.5 0 0 1-2.5 2.5a2.5 2.5 0 0 1-2.5-2.5V2", fill: "none" }, { r: "sway", d: 0.08, a: -8, o: [17.5, 2] }],
    ["path", { d: "M3 2h7", fill: "none" }, { r: "sway", a: 8, o: [6.5, 2] }],
    ["path", { d: "M14 2h7", fill: "none" }, { r: "sway", d: 0.08, a: -8, o: [17.5, 2] }],
    ["path", { d: "M9 16H4", fill: "none" }, { r: "redraw", d: 0.1, o: [6.5, 16] }],
    ["path", { d: "M8.5 16L4.5 16" }, { r: "redraw", d: 0.1, o: [6.5, 16] }, "cut"],
    ["path", { d: "M20 16h-5", fill: "none" }, { r: "redraw", d: 0.18, o: [17.5, 16] }],
    ["path", { d: "M19.5 16L15.5 16" }, { r: "redraw", d: 0.18, o: [17.5, 16] }, "cut"],
  ],
});

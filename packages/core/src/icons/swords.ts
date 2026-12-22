import { icon } from "../icon.js";

export const Swords = icon("Swords", "swords", {
  nodes: [
    ["path", { d: "m13 19 6-6" }, { r: "turn", a: -12, o: [20, 20] }],
    ["path", { d: "M14.5 17.5 3.586 6.586A2 2 0 013 5.172V3h2.172a2 2 0 011.414.586L17.5 14.5" }, { r: "turn", a: 12, o: [4, 20] }],
    ["path", { d: "m14.828 6.172 2.586-2.586A2 2 0 0118.828 3H21v2.172a2 2 0 01-.586 1.414l-2.586 2.586" }, { r: "turn", a: -12, o: [20, 20] }],
    ["path", { d: "m16 16 4 4" }, { r: "turn", a: -12, o: [20, 20] }],
    ["path", { d: "m19 21 2-2" }, { r: "turn", a: -12, o: [20, 20] }],
    ["path", { d: "m5 14 4 4" }, { r: "turn", a: 12, o: [4, 20] }],
    ["path", { d: "m5 21-2-2" }, { r: "turn", a: 12, o: [4, 20] }],
    ["path", { d: "M7.5 16.5 4 20" }, { r: "turn", a: 12, o: [4, 20] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 4L5.38 4L5.88 4.25L16.13 14.5L14.5 16.13L4.25 5.88L4 5.38Z" }, { r: "turn", a: 12, o: [4, 20] }],
    ["path", { d: "m13 19 6-6", fill: "none" }, { r: "turn", a: -12, o: [20, 20] }],
    ["path", { d: "M14.5 17.5 3.586 6.586A2 2 0 013 5.172V3h2.172a2 2 0 011.414.586L17.5 14.5", fill: "none" }, { r: "turn", a: 12, o: [4, 20] }],
    ["path", { d: "m14.828 6.172 2.586-2.586A2 2 0 0118.828 3H21v2.172a2 2 0 01-.586 1.414l-2.586 2.586", fill: "none" }, { r: "turn", a: -12, o: [20, 20] }],
    ["path", { d: "m16 16 4 4", fill: "none" }, { r: "turn", a: -12, o: [20, 20] }],
    ["path", { d: "m19 21 2-2", fill: "none" }, { r: "turn", a: -12, o: [20, 20] }],
    ["path", { d: "m5 14 4 4", fill: "none" }, { r: "turn", a: 12, o: [4, 20] }],
    ["path", { d: "m5 21-2-2", fill: "none" }, { r: "turn", a: 12, o: [4, 20] }],
    ["path", { d: "M7.5 16.5 4 20", fill: "none" }, { r: "turn", a: 12, o: [4, 20] }],
  ],
});

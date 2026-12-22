import { icon } from "../icon.js";

export const Gavel = icon("Gavel", "gavel", {
  nodes: [
    ["path", { d: "m14 13-8.381 8.38a1 1 0 0 1-3.001-3l8.384-8.381" }, { r: "fade", o: [7.998, 16] }],
    ["path", { d: "m16 16 6-6" }, { r: "press", d: 0.2, a: 0.08, o: [19, 13] }],
    ["path", { d: "m21.5 10.5-8-8" }, { r: "turn", a: -25, o: [16, 16] }],
    ["path", { d: "m8 8 6-6" }, { r: "turn", a: -25, o: [16, 16] }],
    ["path", { d: "m8.5 7.5 8 8" }, { r: "turn", a: -25, o: [16, 16] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M13.5 3.88L20.13 10.5L16.5 14.13L9.88 7.5Z" }, { r: "turn", a: -25, o: [16, 16] }],
    ["path", { d: "M11 11.38L12.63 13L5 20.63L4.13 21L4 20.88L3.63 20.88L3.13 20.38L3.13 20L3 19.88L3.38 19Z" }, { r: "fade", o: [7.998, 16] }],
    ["path", { d: "m14 13-8.381 8.38a1 1 0 0 1-3.001-3l8.384-8.381", fill: "none" }, { r: "fade", o: [7.998, 16] }],
    ["path", { d: "m16 16 6-6", fill: "none" }, { r: "press", d: 0.2, a: 0.08, o: [19, 13] }],
    ["path", { d: "m21.5 10.5-8-8", fill: "none" }, { r: "turn", a: -25, o: [16, 16] }],
    ["path", { d: "m8 8 6-6", fill: "none" }, { r: "turn", a: -25, o: [16, 16] }],
    ["path", { d: "m8.5 7.5 8 8", fill: "none" }, { r: "turn", a: -25, o: [16, 16] }],
    ["path", { d: "M11.11 10.11L13.89 12.89" }, { r: "turn", a: -25, o: [16, 16] }, "cut"],
  ],
});

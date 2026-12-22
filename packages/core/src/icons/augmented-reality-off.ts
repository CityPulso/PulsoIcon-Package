import { icon } from "../icon.js";

// Adapted from Tabler Icons "augmented-reality-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const AugmentedRealityOff = icon("AugmentedRealityOff", "augmented-reality-off", {
  nodes: [
    ["path", { d: "M4 8v-2c0 -.557 .228 -1.061 .595 -1.424" }, { r: "pulse", a: 0.06, o: [12, 12] }],
    ["path", { d: "M4 16v2a2 2 0 0 0 2 2h2" }, { r: "pulse", a: 0.06, o: [12, 12] }],
    ["path", { d: "M16 4h2a2 2 0 0 1 2 2v2" }, { r: "pulse", a: 0.06, o: [12, 12] }],
    ["path", { d: "M16 20h2c.558 0 1.062 -.228 1.425 -.596" }, { r: "pulse", a: 0.06, o: [12, 12] }],
    ["path", { d: "M12 12.5l.312 -.195m2.457 -1.536l1.231 -.769" }, { r: "turn", a: 20, o: [12, 13] }],
    ["path", { d: "M9.225 9.235l-1.225 .765l4 2.5v4.5l3.076 -1.923m.924 -3.077v-2l-4 -2.5l-.302 .189" }, { r: "turn", a: 20, o: [12, 13] }],
    ["path", { d: "M8 10v4.5l4 2.5" }, { r: "turn", a: 20, o: [12, 13] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.2 }],
  ],
  // The cube is one filled hexagon with its inner edges cut out; the corners keep the gaps the slash makes in the outline.
  solid: [
    ["path", { d: "M4 8v-2c0 -.557 .228 -1.061 .595 -1.424", fill: "none" }, { r: "pulse", a: 0.06, o: [12, 12] }],
    ["path", { d: "M4 16v2a2 2 0 0 0 2 2h2", fill: "none" }, { r: "pulse", a: 0.06, o: [12, 12] }],
    ["path", { d: "M16 4h2a2 2 0 0 1 2 2v2", fill: "none" }, { r: "pulse", a: 0.06, o: [12, 12] }],
    ["path", { d: "M16 20h2c.558 0 1.062 -.228 1.425 -.596", fill: "none" }, { r: "pulse", a: 0.06, o: [12, 12] }],
    ["path", { d: "M12 7.5l4 2.5v4.5l-4 2.5l-4 -2.5v-4.5z" }, { r: "turn", a: 20, o: [12, 13] }],
    ["path", { d: "M8 10l4 2.5l4 -2.5M12 12.5v4.5" }, { r: "turn", a: 20, o: [12, 13] }, "cut"],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.2 }, "line"],
  ],
});

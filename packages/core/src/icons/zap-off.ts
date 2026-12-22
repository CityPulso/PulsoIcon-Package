import { icon } from "../icon.js";

export const ZapOff = icon("ZapOff", "zap-off", {
  nodes: [
    ["path", { d: "M10.768 5.111 13.44 2.44a1.5 1.5 0 012.474 1.561l-1.633 4.625" }, { r: "flicker", o: [12, 12] }],
    ["path", { d: "m18.889 13.232.672-.672A1.5 1.5 0 0018.5 10h-2.844" }, { r: "flicker", o: [12, 12] }],
    ["path", { d: "m2 2 20 20" }, { r: "draw", d: 0.1, o: [12, 12] }],
    ["path", { d: "m7.94 7.94-3.5 3.499A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l5.5-5.5" }, { r: "flicker", o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M8 9.38L14.63 16L10.13 20.63L9.5 21L9 20.5L11 14.88L11 14.13L10.75 13.63L10 13L5.5 13L5 12.63L5.38 11.88Z" }, { r: "flicker", o: [12, 12] }],
    ["path", { d: "M10.768 5.111 13.44 2.44a1.5 1.5 0 012.474 1.561l-1.633 4.625", fill: "none" }, { r: "flicker", o: [12, 12] }],
    ["path", { d: "m18.889 13.232.672-.672A1.5 1.5 0 0018.5 10h-2.844", fill: "none" }, { r: "flicker", o: [12, 12] }],
    ["path", { d: "m2 2 20 20", fill: "none" }, { r: "draw", d: 0.1, o: [12, 12] }],
    ["path", { d: "m7.94 7.94-3.5 3.499A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l5.5-5.5", fill: "none" }, { r: "flicker", o: [12, 12] }],
    ["path", { d: "M9.5 14L9.73 14.06L9.91 14.21" }, { r: "flicker", o: [12, 12] }, "cut"],
  ],
});

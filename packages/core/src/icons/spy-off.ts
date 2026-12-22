import { icon } from "../icon.js";

// Adapted from Tabler Icons "spy-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const SpyOff = icon("SpyOff", "spy-off", {
  nodes: [
    ["path", { d: "M3 11h8m4 0h6" }, { r: "lift", y: -1, a: 0, o: [12, 11] }],
    ["path", { d: "M5 11v-4c0 -.571 .16 -1.105 .437 -1.56m2.563 -1.44h8a3 3 0 0 1 3 3v4" }, { r: "lift", y: -1, a: 0, o: [12, 11] }],
    ["path", { d: "M4 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" }, { r: "blink", o: [7, 17] }],
    ["path", { d: "M14.88 14.877a3 3 0 1 0 4.239 4.247m.59 -3.414a3.012 3.012 0 0 0 -1.425 -1.422" }, { r: "blink", o: [17, 17] }],
    ["path", { d: "M10 17h4" }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6 7.38L8.63 10L6 10Z" }, { r: "draw", d: 0.2 }],
    ["path", { d: "M7 15L8.13 15.38L8.63 15.88L9 17L8.63 18.13L8.13 18.63L7 19L5.88 18.63L5.38 18.13L5 17L5.38 15.88L5.88 15.38Z" }, { r: "blink", o: [7, 17] }],
    ["path", { d: "M15.13 16.5L17.5 18.88L17.13 18.88L17 19L15.88 18.63L15.38 18.13L15.13 17.63L15.13 17.13L15 17L15.13 16.88Z" }, { r: "blink", o: [17, 17] }],
    ["path", { d: "M3 11h8m4 0h6", fill: "none" }, { r: "lift", y: -1, a: 0, o: [12, 11] }],
    ["path", { d: "M5 11v-4c0 -.571 .16 -1.105 .437 -1.56m2.563 -1.44h8a3 3 0 0 1 3 3v4", fill: "none" }, { r: "lift", y: -1, a: 0, o: [12, 11] }],
    ["path", { d: "M4 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0", fill: "none" }, { r: "blink", o: [7, 17] }],
    ["path", { d: "M14.88 14.877a3 3 0 1 0 4.239 4.247m.59 -3.414a3.012 3.012 0 0 0 -1.425 -1.422", fill: "none" }, { r: "blink", o: [17, 17] }],
    ["path", { d: "M10 17h4", fill: "none" }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.2 }],
  ],
});

import { icon } from "../icon.js";

// Adapted from Tabler Icons "eyeglass-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const EyeglassOff = icon("EyeglassOff", "eyeglass-off", {
  nodes: [
    ["path", { d: "M5.536 5.546l-2.536 8.454" }, { r: "pulse", a: 0.03, o: [12, 12] }],
    ["path", { d: "M16 4h2l3 10" }, { r: "pulse", a: 0.03, o: [12, 12] }],
    ["path", { d: "M10 16h4" }, { r: "pulse", a: 0.03, o: [12, 12] }],
    ["path", { d: "M19.426 19.423a3.5 3.5 0 0 1 -5.426 -2.923v-2.5m4 0h3v2.5c0 .157 -.01 .312 -.03 .463" }, { r: "blink", d: 0.1, o: [17.5, 16.5] }],
    ["path", { d: "M10 16.5a3.5 3.5 0 0 1 -7 0v-2.5h7v2.5" }, { r: "blink", d: 0.1, o: [6.5, 16.5] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M6 7.5L13 14.38L13 15L11 15L11 13.75L10.25 13L4.38 13Z" }, { r: "draw", d: 0.15, o: [12, 12] }],
    [
      "path",
      { d: "M4 15L9 15L9 16.5L8.63 17.75L8.25 18.25L7.13 18.88L6.63 18.88L6.5 19L5.25 18.63L4.75 18.25L4.25 17.5L4.13 16.63L4 16.5Z" },
      { r: "blink", d: 0.1, o: [6.5, 16.5] },
    ],
    ["path", { d: "M5.536 5.546l-2.536 8.454", fill: "none" }, { r: "pulse", a: 0.03, o: [12, 12] }],
    ["path", { d: "M16 4h2l3 10", fill: "none" }, { r: "pulse", a: 0.03, o: [12, 12] }],
    ["path", { d: "M10 16h4", fill: "none" }, { r: "pulse", a: 0.03, o: [12, 12] }],
    ["path", { d: "M19.426 19.423a3.5 3.5 0 0 1 -5.426 -2.923v-2.5m4 0h3v2.5c0 .157 -.01 .312 -.03 .463" }, { r: "blink", d: 0.1, o: [17.5, 16.5] }, "line"],
    ["path", { d: "M10 16.5a3.5 3.5 0 0 1 -7 0v-2.5h7v2.5", fill: "none" }, { r: "blink", d: 0.1, o: [6.5, 16.5] }],
    ["path", { d: "M3.5 14L10 14L10 16" }, { r: "blink", d: 0.1, o: [6.5, 16.5] }, "cut"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
});

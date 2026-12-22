import { icon } from "../icon.js";

// Adapted from Tabler Icons "hearts-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const HeartsOff = icon("HeartsOff", "hearts-off", {
  nodes: [
    ["path", { d: "M14.017 18l-2.017 2l-7.5 -7.428a5 5 0 0 1 .49 -7.586m3.01 -1a5 5 0 0 1 4 2.018a5 5 0 0 1 8.153 5.784" }, { r: "beat", o: [12, 13] }],
    [
      "path",
      { d: "M11.814 11.814a2.81 2.81 0 0 0 -.007 3.948l4.182 4.238l2.01 -2.021m1.977 -1.99l.211 -.212a2.81 2.81 0 0 0 0 -3.948a2.747 2.747 0 0 0 -3.91 -.007l-.283 .178" },
      { r: "beat", o: [12, 13] },
    ],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M5 6.38L10.5 11.88L10 13L10 14.63L10.75 16.13L12.63 18L12 18.63L4.88 11.5L4.38 10.75L4 9.5L4 8.63L4.13 8.5L4.13 7.88L4.5 7.25L4.5 7Z" },
      { r: "beat", o: [12, 13] },
    ],
    ["path", { d: "M12 13.5L16.5 17.88L16.38 18.25L16 18.63L12.25 14.75L12 14Z" }, { r: "beat", o: [12, 13] }],
    ["path", { d: "M14.017 18l-2.017 2l-7.5 -7.428a5 5 0 0 1 .49 -7.586m3.01 -1a5 5 0 0 1 4 2.018a5 5 0 0 1 8.153 5.784", fill: "none" }, { r: "beat", o: [12, 13] }],
    [
      "path",
      {
        d: "M11.814 11.814a2.81 2.81 0 0 0 -.007 3.948l4.182 4.238l2.01 -2.021m1.977 -1.99l.211 -.212a2.81 2.81 0 0 0 0 -3.948a2.747 2.747 0 0 0 -3.91 -.007l-.283 .178",
        fill: "none",
      },
      { r: "beat", o: [12, 13] },
    ],
    ["path", { d: "M11.47 12.24L11.21 12.72L11.05 13.24L11 13.79L11.05 14.33L11.21 14.85L11.46 15.34L11.81 15.76L13.9 17.88" }, { r: "beat", o: [12, 13] }, "cut"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.2 }],
  ],
});

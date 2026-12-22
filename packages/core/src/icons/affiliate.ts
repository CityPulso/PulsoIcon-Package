import { icon } from "../icon.js";

// Adapted from Tabler Icons "affiliate" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Affiliate = icon("Affiliate", "affiliate", {
  nodes: [
    ["path", { d: "M5.931 6.936l1.275 4.249m5.607 5.609l4.251 1.275" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M11.683 12.317l5.759 -5.759" }, { r: "draw", d: 0.2 }],
    ["path", { d: "M4 5.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0" }, { r: "pop", d: 0.1, o: [5.5, 5.5] }],
    ["path", { d: "M17 5.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0" }, { r: "pop", d: 0.2, o: [18.5, 5.5] }],
    ["path", { d: "M17 18.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0" }, { r: "pop", d: 0.3, o: [18.5, 18.5] }],
    ["path", { d: "M4 15.5a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0" }, { r: "pulse", o: [8.5, 15.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M8.5 12L8.63 12.13L9.75 12.25L10.63 12.75L11.25 13.38L11.63 14L11.88 15.38L12 15.5L11.88 15.63L11.75 16.75L11.25 17.63L10.63 18.25L10 18.63L8.63 18.88L8.5 19L8.38 18.88L7.25 18.75L6.38 18.25L5.75 17.63L5.38 17L5.13 15.63L5 15.5L5.13 15.38L5.25 14.25L5.75 13.38L6.38 12.75L7 12.38L8.38 12.13Z",
      },
      { r: "pulse", o: [8.5, 15.5] },
    ],
    ["path", { d: "M5.931 6.936l1.275 4.249m5.607 5.609l4.251 1.275", fill: "none" }, { r: "draw", d: 0.1 }],
    ["path", { d: "M11.683 12.317l5.759 -5.759", fill: "none" }, { r: "draw", d: 0.2 }],
    ["path", { d: "M4 5.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0", fill: "none" }, { r: "pop", d: 0.1, o: [5.5, 5.5] }],
    ["path", { d: "M17 5.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0", fill: "none" }, { r: "pop", d: 0.2, o: [18.5, 5.5] }],
    ["path", { d: "M17 18.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0", fill: "none" }, { r: "pop", d: 0.3, o: [18.5, 18.5] }],
    ["path", { d: "M4 15.5a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0", fill: "none" }, { r: "pulse", o: [8.5, 15.5] }],
  ],
});

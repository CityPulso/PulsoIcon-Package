import { icon } from "../icon.js";

// Adapted from Tabler Icons "cash-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CashOff = icon("CashOff", "cash-off", {
  nodes: [
    ["path", { d: "M13 9h6a2 2 0 0 1 2 2v6m-2 2h-10a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2" }, { r: "slide", x: 0.5, y: -0.5, a: 1.5, o: [14, 14] }],
    ["path", { d: "M12.582 12.59a2 2 0 0 0 2.83 2.826" }, { r: "slide", x: 0.5, y: -0.5, a: 1.5, o: [14, 14] }],
    ["path", { d: "M17 9v-2a2 2 0 0 0 -2 -2h-6m-4 0a2 2 0 0 0 -2 2v6a2 2 0 0 0 2 2h2" }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4.5 6.13L4.75 6.13L7.25 8.63L6.63 9.13L6 10.38L6 14L4.88 14L4.5 13.88L4.13 13.5L4 13.13L4 6.88L4.13 6.5Z" }],
    [
      "path",
      {
        d: "M8.5 10.13L8.75 10.13L11.25 12.63L11 13.5L11.13 15L11.5 15.63L12.38 16.5L13 16.88L13.5 16.88L13.63 17L14.5 17L15.38 16.75L16.63 18L8.88 18L8.5 17.88L8.13 17.5L8 17.13L8 10.88L8.13 10.5Z",
      },
      { r: "slide", x: 0.5, y: -0.5, a: 1.5, o: [14, 14] },
    ],
    ["path", { d: "M13 9h6a2 2 0 0 1 2 2v6m-2 2h-10a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2", fill: "none" }, { r: "slide", x: 0.5, y: -0.5, a: 1.5, o: [14, 14] }],
    ["path", { d: "M7 15L7.04 10.61L7.24 10.06L7.59 9.59L7.89 9.34L8.42 9.1" }, { r: "slide", x: 0.5, y: -0.5, a: 1.5, o: [14, 14] }, "cut"],
    ["path", { d: "M12.582 12.59a2 2 0 0 0 2.83 2.826", fill: "none" }, { r: "slide", x: 0.5, y: -0.5, a: 1.5, o: [14, 14] }],
    [
      "path",
      { d: "M12.27 13.08L12.16 13.24L12.02 14L12.18 14.75L12.61 15.39L13.25 15.82L14.01 15.98L14.76 15.84L14.93 15.73" },
      { r: "slide", x: 0.5, y: -0.5, a: 1.5, o: [14, 14] },
      "cut",
    ],
    ["path", { d: "M17 9v-2a2 2 0 0 0 -2 -2h-6m-4 0a2 2 0 0 0 -2 2v6a2 2 0 0 0 2 2h2", fill: "none" }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
});

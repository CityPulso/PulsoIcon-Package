import { icon } from "../icon.js";

// Adapted from Tabler Icons "cash-pause" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const CashPause = icon("CashPause", "cash-pause", {
  nodes: [
    ["path", { d: "M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3" }],
    ["path", { d: "M13 19h-5c-.552 0 -1 -.448 -1 -1v-8c0 -.552 .448 -1 1 -1h12c.552 0 1 .448 1 1v3" }],
    ["path", { d: "M15.823 13.176c-.314 -.694 -1.012 -1.176 -1.823 -1.176c-1.105 0 -2 .895 -2 2c0 .811 .482 1.509 1.176 1.823" }],
    ["path", { d: "M17 17v5" }, { r: "press", a: 0.25, o: [19, 19.5] }],
    ["path", { d: "M21 17v5" }, { r: "press", a: 0.25, o: [19, 19.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 6L16 6L16 8L7.5 8L6.75 8.38L6.38 8.75L6 9.5L6 14L4 14Z" }],
    [
      "path",
      {
        d: "M8 10L16.88 10L16.88 13.88L16.5 13.88L16.88 13.38L16.88 12.88L16.63 12.38L15.88 11.63L14.63 11L13.38 11L12.25 11.5L11.5 12.25L11.13 13L11 13.38L11 14.63L11.63 15.88L12.38 16.63L12.88 16.88L13.38 16.88L13.88 16.5L13.88 18.63L13.25 18L8 18Z",
      },
    ],
    ["path", { d: "M17.25 10L20 10L20 13.25L20.63 13.88L17.25 13.88Z" }],
    ["path", { d: "M13.88 13L14.5 13.13L15.38 14L14.88 14.25L14.25 14.88L14 15.38L13.13 14.5L13 14.13L13.13 13.5L13.5 13.13Z" }],
    ["path", { d: "M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3", fill: "none" }],
    ["path", { d: "M13 19h-5c-.552 0 -1 -.448 -1 -1v-8c0 -.552 .448 -1 1 -1h12c.552 0 1 .448 1 1v3", fill: "none" }],
    ["path", { d: "M7 15L7 10L7.08 9.61L7.44 9.17L8 9L17 9" }, undefined, "cut"],
    ["path", { d: "M15.823 13.176c-.314 -.694 -1.012 -1.176 -1.823 -1.176c-1.105 0 -2 .895 -2 2c0 .811 .482 1.509 1.176 1.823" }, undefined, "cut"],
    ["path", { d: "M17 17v5", fill: "none" }, { r: "press", a: 0.25, o: [19, 19.5] }],
    ["path", { d: "M21 17v5", fill: "none" }, { r: "press", a: 0.25, o: [19, 19.5] }],
  ],
});

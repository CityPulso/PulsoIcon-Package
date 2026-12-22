import { icon } from "../icon.js";

// Adapted from Tabler Icons "gift-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const GiftOff = icon("GiftOff", "gift-off", {
  nodes: [
    ["path", { d: "M12 8h8a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4m-4 0h-8a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1h4" }, { r: "lift", y: -1, a: 1, o: [12, 10] }],
    ["path", { d: "M12 12v9" }],
    ["path", { d: "M19 12v3m0 4a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-7" }],
    [
      "path",
      { d: "M7.5 8a2.5 2.5 0 0 1 -2.457 -2.963m2.023 -2c.14 -.023 .286 -.037 .434 -.037c1.974 -.034 3.76 1.95 4.5 5c.74 -3.05 2.526 -5.034 4.5 -5a2.5 2.5 0 1 1 0 5" },
      { r: "lift", y: -1, a: 1.5, o: [12, 6] },
    ],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M16.25 4L17 4.13L17.63 4.5L18 5.5L17.63 6.5L16.5 7L13.38 7L13.88 5.88L14.5 5L15.5 4.25Z" }, { r: "lift", y: -1, a: 1.5, o: [12, 6] }],
    ["path", { d: "M4 9L7.63 9L9.63 11L4 11Z" }, { r: "lift", y: -1, a: 1, o: [12, 10] }],
    ["path", { d: "M6 13L11 13L11 20L6.88 20L6.5 19.88L6.13 19.5L6 19.13Z" }],
    ["path", { d: "M13 14.38L17.88 19.25L17.88 19.5L17.5 19.88L17.13 20L13 20Z" }, { r: "draw", d: 0.15, o: [12, 12] }],
    ["path", { d: "M12 8h8a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4m-4 0h-8a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1h4", fill: "none" }, { r: "lift", y: -1, a: 1, o: [12, 10] }],
    ["path", { d: "M11.25 12L5 12" }, { r: "lift", y: -1, a: 1, o: [12, 10] }, "cut"],
    ["path", { d: "M5.25 8L7.25 8" }, { r: "lift", y: -1, a: 1, o: [12, 10] }, "cut"],
    ["path", { d: "M12 12v9", fill: "none" }],
    ["path", { d: "M12 12.75L12 20.5" }, undefined, "cut"],
    ["path", { d: "M19 12v3m0 4a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-7", fill: "none" }],
    [
      "path",
      {
        d: "M7.5 8a2.5 2.5 0 0 1 -2.457 -2.963m2.023 -2c.14 -.023 .286 -.037 .434 -.037c1.974 -.034 3.76 1.95 4.5 5c.74 -3.05 2.526 -5.034 4.5 -5a2.5 2.5 0 1 1 0 5",
        fill: "none",
      },
      { r: "lift", y: -1, a: 1.5, o: [12, 6] },
    ],
    ["path", { d: "M7.32 7.98L6.44 7.76L6.13 7.57" }, { r: "lift", y: -1, a: 1.5, o: [12, 6] }, "cut"],
    ["path", { d: "M12.32 6.91L12.57 6.32" }, { r: "lift", y: -1, a: 1.5, o: [12, 6] }, "cut"],
    ["path", { d: "M18.4 7.07L18.07 7.4" }, { r: "lift", y: -1, a: 1.5, o: [12, 6] }, "cut"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15, o: [12, 12] }],
  ],
});

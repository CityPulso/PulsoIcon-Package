import { icon } from "../icon.js";

// Adapted from Tabler Icons "test-pipe-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const TestPipeOff = icon("TestPipeOff", "test-pipe-off", {
  nodes: [
    [
      "path",
      {
        d: "M20 8.04a803.533 803.533 0 0 0 -4 3.96m-2 2c-1.085 1.085 -3.125 3.14 -6.122 6.164a2.857 2.857 0 0 1 -4.041 -4.04c3.018 -3 5.073 -5.037 6.163 -6.124m2 -2c.872 -.872 2.191 -2.205 3.959 -4",
      },
      { r: "sway", a: 8, o: [18, 6] },
    ],
    ["path", { d: "M7 13h6" }, { r: "sway", a: 8, o: [18, 6] }],
    ["path", { d: "M19 15l1.5 1.6m-.74 3.173a2 2 0 0 1 -2.612 -2.608" }, { r: "sway", a: 8, o: [18, 6] }],
    ["path", { d: "M15 3l6 6" }, { r: "sway", a: 8, o: [18, 6] }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.2 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M7.38 14L12.63 14L7.25 19.38L6.5 19.88L6 19.88L5.88 20L5.75 19.88L5.25 19.88L4.75 19.63L4.13 18.75L4.13 18.25L4 18.13L4.13 18L4.13 17.5L4.63 16.75Z" },
      { r: "sway", a: 8, o: [18, 6] },
    ],
    [
      "path",
      {
        d: "M20 8.04a803.533 803.533 0 0 0 -4 3.96m-2 2c-1.085 1.085 -3.125 3.14 -6.122 6.164a2.857 2.857 0 0 1 -4.041 -4.04c3.018 -3 5.073 -5.037 6.163 -6.124m2 -2c.872 -.872 2.191 -2.205 3.959 -4",
        fill: "none",
      },
      { r: "sway", a: 8, o: [18, 6] },
    ],
    ["path", { d: "M7 13h6", fill: "none" }, { r: "sway", a: 8, o: [18, 6] }],
    ["path", { d: "M7.75 13L8.75 13" }, { r: "sway", a: 8, o: [18, 6] }, "cut"],
    ["path", { d: "M11.25 13L12.25 13" }, { r: "sway", a: 8, o: [18, 6] }, "cut"],
    ["path", { d: "M19 15l1.5 1.6m-.74 3.173a2 2 0 0 1 -2.612 -2.608", fill: "none" }, { r: "sway", a: 8, o: [18, 6] }],
    ["path", { d: "M15 3l6 6", fill: "none" }, { r: "sway", a: 8, o: [18, 6] }],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.2 }],
  ],
});

import { icon } from "../icon.js";

// Adapted from Tabler Icons "macro" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const Macro = icon("Macro", "macro", {
  nodes: [
    ["path", { d: "M6 15a6 6 0 1 0 12 0" }, { r: "sway", d: 0.05, a: 5, o: [12, 21] }],
    ["path", { d: "M18 15a6 6 0 0 0 -6 6" }, { r: "sway", d: 0.1, a: 5, o: [12, 21] }],
    ["path", { d: "M12 21a6 6 0 0 0 -6 -6" }, { r: "sway", d: 0.1, a: 5, o: [12, 21] }],
    ["path", { d: "M12 21v-10" }, { r: "grow", d: 0, o: [12, 21] }],
    ["path", { d: "M12 11a5 5 0 0 1 -5 -5v-3l3 2l2 -2l2 2l3 -2v3a5 5 0 0 1 -5 5" }, { r: "sway", d: 0.15, a: 10, o: [12, 11] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M12 4.38L13.75 6L14.25 6L16 4.88L16 6.38L15.88 6.5L15.75 7.38L15.38 8.13L14.13 9.38L13.38 9.75L12.5 9.88L12.38 10L11 9.88L9.88 9.38L9.38 9L8.63 8.13L8.25 7.38L8.13 6.5L8 6.38L8 4.88L9.25 5.75L9.75 6L10.25 6Z",
      },
      { r: "sway", d: 0.15, a: 10, o: [12, 11] },
    ],
    [
      "path",
      { d: "M7.25 16.25L7.88 16.38L9 17L10.25 18.38L10.63 19.13L10.75 19.75L10.13 19.63L9.13 18.88L8.75 18.75L8.25 18.25L8.13 17.88L7.5 17.13Z" },
      { r: "sway", d: 0.05, a: 5, o: [12, 21] },
    ],
    [
      "path",
      { d: "M16.5 16.25L16.75 16.25L16.63 16.88L15.88 17.88L15.75 18.25L15.25 18.75L14.88 18.88L14.13 19.5L13.25 19.75L13.38 19.13L14 18L15 17Z" },
      { r: "sway", d: 0.05, a: 5, o: [12, 21] },
    ],
    ["path", { d: "M6 15a6 6 0 1 0 12 0", fill: "none" }, { r: "sway", d: 0.05, a: 5, o: [12, 21] }],
    ["path", { d: "M18 15a6 6 0 0 0 -6 6", fill: "none" }, { r: "sway", d: 0.1, a: 5, o: [12, 21] }],
    ["path", { d: "M13.16 17.48L12.46 18.7L12.12 19.83" }, { r: "sway", d: 0.1, a: 5, o: [12, 21] }, "cut"],
    ["path", { d: "M12 21a6 6 0 0 0 -6 -6", fill: "none" }, { r: "sway", d: 0.1, a: 5, o: [12, 21] }],
    ["path", { d: "M11.88 19.83L11.54 18.7L10.84 17.48" }, { r: "sway", d: 0.1, a: 5, o: [12, 21] }, "cut"],
    ["path", { d: "M12 21v-10" }, { r: "grow", d: 0, o: [12, 21] }, "line"],
    ["path", { d: "M12 11a5 5 0 0 1 -5 -5v-3l3 2l2 -2l2 2l3 -2v3a5 5 0 0 1 -5 5", fill: "none" }, { r: "sway", d: 0.15, a: 10, o: [12, 11] }],
  ],
});

import { icon } from "../icon.js";

export const Trees = icon("Trees", "trees", {
  nodes: [
    ["path", { d: "M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z" }, { r: "sway", a: 6, o: [7, 22] }],
    ["path", { d: "M7 16v6" }, { r: "sway", a: 6, o: [7, 22] }],
    ["path", { d: "M13 19v3" }, { r: "sway", d: 0.08, a: -6, o: [16, 22] }],
    ["path", { d: "M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5" }, { r: "sway", d: 0.08, a: -6, o: [16, 22] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M7 8L8.13 8.38L8.63 8.88L8.88 9.38L9.13 10.75L9.5 11.13L10.25 11.5L10.75 12.25L10.88 12.63L10.75 13.75L9.63 14.88L9.13 14.88L9 15L5 15L3.88 14.63L3.25 13.75L3.13 13.38L3.25 12.25L3.75 11.5L4.5 11.13L4.88 10.75L5.13 9.38L5.38 8.88L5.88 8.38Z",
      },
      { r: "sway", a: 6, o: [7, 22] },
    ],
    ["path", { d: "M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z", fill: "none" }, { r: "sway", a: 6, o: [7, 22] }],
    ["path", { d: "M7 16v6" }, { r: "sway", a: 6, o: [7, 22] }, "line"],
    ["path", { d: "M13 19v3", fill: "none" }, { r: "sway", d: 0.08, a: -6, o: [16, 22] }],
    ["path", { d: "M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5", fill: "none" }, { r: "sway", d: 0.08, a: -6, o: [16, 22] }],
  ],
});
